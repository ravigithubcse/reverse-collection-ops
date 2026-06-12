package com.reverse.collectionops.dto.request;

import com.reverse.collectionops.enums.CollectionType;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

@Data
public class CreateBookingRequest {

    @NotBlank(message = "Customer name is required")
    @Size(max = 150, message = "Customer name must not exceed 150 characters")
    private String customerName;

    @NotBlank(message = "Phone number is required")
    @Size(max = 20, message = "Phone number must not exceed 20 characters")
    private String phoneNumber;

    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    @Size(max = 150)
    private String email;

    @NotBlank(message = "Address is required")
    @Size(max = 500)
    private String address;

    @NotNull(message = "Collection type is required")
    private CollectionType collectionType;

    @NotNull(message = "Estimated package count is required")
    @Min(value = 1, message = "Package count must be at least 1")
    private Integer estimatedPackageCount;

    @NotNull(message = "Preferred collection date is required")
    @FutureOrPresent(message = "Collection date must be today or in the future")
    private LocalDate preferredCollectionDate;

    @Size(max = 1000)
    private String notes;
}
