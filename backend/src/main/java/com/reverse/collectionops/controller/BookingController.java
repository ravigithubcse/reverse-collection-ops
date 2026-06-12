package com.reverse.collectionops.controller;

import com.reverse.collectionops.dto.request.AssignBookingRequest;
import com.reverse.collectionops.dto.request.CreateBookingRequest;
import com.reverse.collectionops.dto.request.UpdateBookingStatusRequest;
import com.reverse.collectionops.dto.response.ApiResponse;
import com.reverse.collectionops.dto.response.BookingResponse;
import com.reverse.collectionops.dto.response.DashboardResponse;
import com.reverse.collectionops.dto.response.PagedResponse;
import com.reverse.collectionops.enums.BookingStatus;
import com.reverse.collectionops.service.BookingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "REVERSE Collection Operations", description = "APIs for managing collection bookings")
public class BookingController {

    private final BookingService bookingService;

    @PostMapping("/bookings")
    @Operation(summary = "Create a new collection booking")
    public ResponseEntity<ApiResponse<BookingResponse>> createBooking(
            @Valid @RequestBody CreateBookingRequest request) {
        BookingResponse response = bookingService.createBooking(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Booking created successfully", response));
    }

    @GetMapping("/bookings")
    @Operation(summary = "Get all bookings with optional search, filter, pagination")
    public ResponseEntity<ApiResponse<PagedResponse<BookingResponse>>> getAllBookings(
            @Parameter(description = "Search by name, email or phone")
            @RequestParam(required = false) String search,
            @Parameter(description = "Filter by status")
            @RequestParam(required = false) BookingStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        PagedResponse<BookingResponse> result = bookingService.getAllBookings(search, status, page, size, sortBy, sortDir);
        return ResponseEntity.ok(ApiResponse.success("Bookings retrieved successfully", result));
    }

    @GetMapping("/bookings/{id}")
    @Operation(summary = "Get booking details by ID")
    public ResponseEntity<ApiResponse<BookingResponse>> getBookingById(@PathVariable Long id) {
        BookingResponse response = bookingService.getBookingById(id);
        return ResponseEntity.ok(ApiResponse.success("Booking retrieved successfully", response));
    }

    @PatchMapping("/bookings/{id}/status")
    @Operation(summary = "Update booking status")
    public ResponseEntity<ApiResponse<BookingResponse>> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateBookingStatusRequest request) {
        BookingResponse response = bookingService.updateBookingStatus(id, request);
        return ResponseEntity.ok(ApiResponse.success("Booking status updated successfully", response));
    }

    @PostMapping("/bookings/{id}/assign")
    @Operation(summary = "Assign a booking to a collection agent")
    public ResponseEntity<ApiResponse<BookingResponse>> assignBooking(
            @PathVariable Long id,
            @Valid @RequestBody AssignBookingRequest request) {
        BookingResponse response = bookingService.assignBooking(id, request);
        return ResponseEntity.ok(ApiResponse.success("Booking assigned successfully", response));
    }

    @GetMapping("/dashboard")
    @Operation(summary = "Get operations dashboard metrics")
    public ResponseEntity<ApiResponse<DashboardResponse>> getDashboard() {
        DashboardResponse response = bookingService.getDashboardMetrics();
        return ResponseEntity.ok(ApiResponse.success("Dashboard metrics retrieved successfully", response));
    }
}
