package com.reverse.collectionops.service.impl;

import com.reverse.collectionops.dto.request.AssignBookingRequest;
import com.reverse.collectionops.dto.request.CreateBookingRequest;
import com.reverse.collectionops.dto.request.UpdateBookingStatusRequest;
import com.reverse.collectionops.dto.response.BookingResponse;
import com.reverse.collectionops.dto.response.DashboardResponse;
import com.reverse.collectionops.dto.response.PagedResponse;
import com.reverse.collectionops.entity.Booking;
import com.reverse.collectionops.entity.BookingActivity;
import com.reverse.collectionops.entity.BookingAssignment;
import com.reverse.collectionops.enums.ActivityType;
import com.reverse.collectionops.enums.BookingStatus;
import com.reverse.collectionops.enums.Priority;
import com.reverse.collectionops.exception.BookingNotFoundException;
import com.reverse.collectionops.exception.BusinessException;
import com.reverse.collectionops.mapper.BookingMapper;
import com.reverse.collectionops.repository.BookingActivityRepository;
import com.reverse.collectionops.repository.BookingAssignmentRepository;
import com.reverse.collectionops.repository.BookingRepository;
import com.reverse.collectionops.service.BookingService;
import com.reverse.collectionops.specification.BookingSpecification;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class BookingServiceImpl implements BookingService {

    private static final int HIGH_PRIORITY_THRESHOLD = 100;

    private final BookingRepository bookingRepository;
    private final BookingAssignmentRepository assignmentRepository;
    private final BookingActivityRepository activityRepository;
    private final BookingMapper bookingMapper;

    @Override
    public BookingResponse createBooking(CreateBookingRequest request) {
        log.info("Creating booking for customer: {}", request.getCustomerName());

        Priority priority = request.getEstimatedPackageCount() > HIGH_PRIORITY_THRESHOLD
                ? Priority.HIGH : Priority.NORMAL;

        Booking booking = Booking.builder()
                .customerName(request.getCustomerName())
                .phoneNumber(request.getPhoneNumber())
                .email(request.getEmail())
                .address(request.getAddress())
                .collectionType(request.getCollectionType())
                .estimatedPackageCount(request.getEstimatedPackageCount())
                .preferredCollectionDate(request.getPreferredCollectionDate())
                .notes(request.getNotes())
                .status(BookingStatus.PENDING)
                .priority(priority)
                .build();

        Booking saved = bookingRepository.save(booking);

        String activityDesc = "Booking created for " + request.getCustomerName()
                + (priority == Priority.HIGH
                    ? " — HIGH PRIORITY (" + request.getEstimatedPackageCount() + " packages)"
                    : "");

        activityRepository.save(BookingActivity.builder()
                .booking(saved)
                .activityType(ActivityType.BOOKING_CREATED)
                .description(activityDesc)
                .build());

        log.info("Booking created with id: {}, priority: {}", saved.getId(), priority);
        return getBookingById(saved.getId());
    }

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<BookingResponse> getAllBookings(String search, BookingStatus status,
            int page, int size, String sortBy, String sortDir) {

        Sort sort = sortDir.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);
        Specification<Booking> spec = BookingSpecification.withFilters(search, status);
        Page<Booking> bookingPage = bookingRepository.findAll(spec, pageable);

        List<BookingResponse> content = bookingMapper.toResponseList(bookingPage.getContent());

        return PagedResponse.<BookingResponse>builder()
                .content(content)
                .page(bookingPage.getNumber())
                .size(bookingPage.getSize())
                .totalElements(bookingPage.getTotalElements())
                .totalPages(bookingPage.getTotalPages())
                .last(bookingPage.isLast())
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public BookingResponse getBookingById(Long id) {
        Booking booking = bookingRepository.findByIdWithAssignment(id)
                .orElseThrow(() -> new BookingNotFoundException(id));
        BookingResponse response = bookingMapper.toResponse(booking);
        List<BookingActivity> activities = activityRepository.findByBookingIdOrderByCreatedAtAsc(id);
        response.setActivities(activities.stream().map(bookingMapper::toActivityResponse).toList());
        return response;
    }

    @Override
    public BookingResponse updateBookingStatus(Long id, UpdateBookingStatusRequest request) {
        log.info("Updating booking {} status to {}", id, request.getStatus());

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new BookingNotFoundException(id));

        validateStatusTransition(booking.getStatus(), request.getStatus());

        BookingStatus previous = booking.getStatus();
        booking.setStatus(request.getStatus());
        bookingRepository.save(booking);

        ActivityType activityType;
        String description;

        switch (request.getStatus()) {
            case COLLECTED -> {
                activityType = ActivityType.COLLECTION_COMPLETED;
                description = "Collection completed successfully";
            }
            case CANCELLED -> {
                activityType = ActivityType.BOOKING_CANCELLED;
                description = "Booking cancelled (was: " + previous + ")";
            }
            default -> {
                activityType = ActivityType.STATUS_UPDATED;
                description = "Status updated from " + previous + " to " + request.getStatus();
            }
        }

        activityRepository.save(BookingActivity.builder()
                .booking(booking)
                .activityType(activityType)
                .description(description)
                .build());

        return getBookingById(id);
    }

    @Override
    public BookingResponse assignBooking(Long id, AssignBookingRequest request) {
        log.info("Assigning booking {} to agent: {}", id, request.getAgentName());

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new BookingNotFoundException(id));

        if (booking.getStatus() == BookingStatus.COLLECTED || booking.getStatus() == BookingStatus.CANCELLED) {
            throw new BusinessException("Cannot assign a booking with status: " + booking.getStatus());
        }

        // Remove existing assignment if any
        assignmentRepository.findByBookingId(id).ifPresent(assignmentRepository::delete);
        assignmentRepository.flush();

        BookingAssignment assignment = BookingAssignment.builder()
                .booking(booking)
                .agentName(request.getAgentName())
                .vehicleId(request.getVehicleId())
                .build();
        assignmentRepository.save(assignment);

        booking.setStatus(BookingStatus.ASSIGNED);
        booking.setAssignment(assignment);
        bookingRepository.save(booking);

        activityRepository.save(BookingActivity.builder()
                .booking(booking)
                .activityType(ActivityType.ASSIGNED)
                .description("Assigned to agent " + request.getAgentName() + " | Vehicle: " + request.getVehicleId())
                .build());

        return getBookingById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardResponse getDashboardMetrics() {
        long total = bookingRepository.count();
        long pending = bookingRepository.countByStatus(BookingStatus.PENDING);
        long assigned = bookingRepository.countByStatus(BookingStatus.ASSIGNED);
        long collected = bookingRepository.countByStatus(BookingStatus.COLLECTED);
        long cancelled = bookingRepository.countByStatus(BookingStatus.CANCELLED);
        long highPriority = bookingRepository.countByPriority(Priority.HIGH);
        Double avg = bookingRepository.findAveragePackageCount();

        return DashboardResponse.builder()
                .totalBookings(total)
                .pending(pending)
                .assigned(assigned)
                .collected(collected)
                .cancelled(cancelled)
                .averagePackagesPerBooking(avg != null ? Math.round(avg * 10.0) / 10.0 : 0.0)
                .highPriorityBookings(highPriority)
                .build();
    }

    private void validateStatusTransition(BookingStatus current, BookingStatus next) {
        if (current == BookingStatus.CANCELLED) {
            throw new BusinessException("Cannot update a cancelled booking");
        }
        if (current == BookingStatus.COLLECTED && next != BookingStatus.COLLECTED) {
            throw new BusinessException("Cannot change status of a completed booking");
        }
    }
}
