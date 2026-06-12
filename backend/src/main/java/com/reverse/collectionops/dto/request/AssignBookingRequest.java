package com.reverse.collectionops.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class AssignBookingRequest {

    @NotBlank(message = "Agent name is required")
    @Size(max = 150)
    private String agentName;

    @NotBlank(message = "Vehicle ID is required")
    @Size(max = 50)
    private String vehicleId;
}
