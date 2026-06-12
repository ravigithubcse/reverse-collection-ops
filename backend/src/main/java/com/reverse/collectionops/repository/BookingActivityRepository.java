package com.reverse.collectionops.repository;

import com.reverse.collectionops.entity.BookingActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingActivityRepository extends JpaRepository<BookingActivity, Long> {
    List<BookingActivity> findByBookingIdOrderByCreatedAtAsc(Long bookingId);
}
