package com.reverse.collectionops.repository;

import com.reverse.collectionops.entity.Booking;
import com.reverse.collectionops.enums.BookingStatus;
import com.reverse.collectionops.enums.Priority;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long>, JpaSpecificationExecutor<Booking> {

    long countByStatus(BookingStatus status);

    long countByPriority(Priority priority);

    @Query("SELECT AVG(b.estimatedPackageCount) FROM Booking b")
    Double findAveragePackageCount();

    @Query("SELECT b FROM Booking b LEFT JOIN FETCH b.assignment WHERE b.id = :id")
    Optional<Booking> findByIdWithAssignment(@Param("id") Long id);
}
