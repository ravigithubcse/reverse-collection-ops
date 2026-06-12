package com.reverse.collectionops.mapper;

import com.reverse.collectionops.dto.response.ActivityResponse;
import com.reverse.collectionops.dto.response.AssignmentResponse;
import com.reverse.collectionops.dto.response.BookingResponse;
import com.reverse.collectionops.entity.Booking;
import com.reverse.collectionops.entity.BookingActivity;
import com.reverse.collectionops.entity.BookingAssignment;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface BookingMapper {
    BookingResponse toResponse(Booking booking);
    List<BookingResponse> toResponseList(List<Booking> bookings);
    AssignmentResponse toAssignmentResponse(BookingAssignment assignment);
    ActivityResponse toActivityResponse(BookingActivity activity);
}
