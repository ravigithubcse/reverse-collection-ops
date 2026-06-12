package com.reverse.collectionops.mapper;

import com.reverse.collectionops.dto.response.ActivityResponse;
import com.reverse.collectionops.dto.response.AssignmentResponse;
import com.reverse.collectionops.dto.response.BookingResponse;
import com.reverse.collectionops.entity.Booking;
import com.reverse.collectionops.entity.BookingActivity;
import com.reverse.collectionops.entity.BookingAssignment;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Manual mapper replacing MapStruct to avoid annotation-processor ordering
 * issues between Lombok and MapStruct in Eclipse/JDT environments.
 * Works identically in Maven, Eclipse, IntelliJ — no APT configuration needed.
 */
@Component
public class BookingMapper {

    public BookingResponse toResponse(Booking booking) {
        if (booking == null) return null;

        BookingResponse r = new BookingResponse();
        r.setId(booking.getId());
        r.setCustomerName(booking.getCustomerName());
        r.setPhoneNumber(booking.getPhoneNumber());
        r.setEmail(booking.getEmail());
        r.setAddress(booking.getAddress());
        r.setCollectionType(booking.getCollectionType());
        r.setEstimatedPackageCount(booking.getEstimatedPackageCount());
        r.setPreferredCollectionDate(booking.getPreferredCollectionDate());
        r.setNotes(booking.getNotes());
        r.setStatus(booking.getStatus());
        r.setPriority(booking.getPriority());
        r.setCreatedAt(booking.getCreatedAt());
        r.setUpdatedAt(booking.getUpdatedAt());
        r.setAssignment(toAssignmentResponse(booking.getAssignment()));
        return r;
    }

    public List<BookingResponse> toResponseList(List<Booking> bookings) {
        if (bookings == null) return List.of();
        return bookings.stream().map(this::toResponse).collect(Collectors.toList());
    }

    public AssignmentResponse toAssignmentResponse(BookingAssignment assignment) {
        if (assignment == null) return null;

        AssignmentResponse r = new AssignmentResponse();
        r.setId(assignment.getId());
        r.setAgentName(assignment.getAgentName());
        r.setVehicleId(assignment.getVehicleId());
        r.setAssignedAt(assignment.getAssignedAt());
        return r;
    }

    public ActivityResponse toActivityResponse(BookingActivity activity) {
        if (activity == null) return null;

        ActivityResponse r = new ActivityResponse();
        r.setId(activity.getId());
        r.setActivityType(activity.getActivityType());
        r.setDescription(activity.getDescription());
        r.setCreatedAt(activity.getCreatedAt());
        return r;
    }
}
