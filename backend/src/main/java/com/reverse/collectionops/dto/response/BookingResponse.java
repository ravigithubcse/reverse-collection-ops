package com.reverse.collectionops.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.reverse.collectionops.enums.BookingStatus;
import com.reverse.collectionops.enums.CollectionType;
import com.reverse.collectionops.enums.Priority;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class BookingResponse {
    private Long id;
    private String customerName;
    private String phoneNumber;
    private String email;
    private String address;
    private CollectionType collectionType;
    private Integer estimatedPackageCount;
    private LocalDate preferredCollectionDate;
    private String notes;
    private BookingStatus status;
    private Priority priority;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private AssignmentResponse assignment;
    private List<ActivityResponse> activities;
}
