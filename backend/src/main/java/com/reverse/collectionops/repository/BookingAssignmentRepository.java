package com.reverse.collectionops.repository;

import com.reverse.collectionops.entity.BookingAssignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BookingAssignmentRepository extends JpaRepository<BookingAssignment, Long> {
    Optional<BookingAssignment> findByBookingId(Long bookingId);
}
