package com.reverse.collectionops.dto.response;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class AssignmentResponse {
    private Long id;
    private String agentName;
    private String vehicleId;
    private LocalDateTime assignedAt;
}
