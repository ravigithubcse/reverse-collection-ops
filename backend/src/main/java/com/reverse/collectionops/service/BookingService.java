package com.reverse.collectionops.service;

import com.reverse.collectionops.dto.request.AssignBookingRequest;
import com.reverse.collectionops.dto.request.CreateBookingRequest;
import com.reverse.collectionops.dto.request.UpdateBookingStatusRequest;
import com.reverse.collectionops.dto.response.BookingResponse;
import com.reverse.collectionops.dto.response.DashboardResponse;
import com.reverse.collectionops.dto.response.PagedResponse;
import com.reverse.collectionops.enums.BookingStatus;

public interface BookingService {
    BookingResponse createBooking(CreateBookingRequest request);
    PagedResponse<BookingResponse> getAllBookings(String search, BookingStatus status, int page, int size, String sortBy, String sortDir);
    BookingResponse getBookingById(Long id);
    BookingResponse updateBookingStatus(Long id, UpdateBookingStatusRequest request);
    BookingResponse assignBooking(Long id, AssignBookingRequest request);
    DashboardResponse getDashboardMetrics();
}
