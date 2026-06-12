package com.reverse.collectionops.dto.response;

import com.reverse.collectionops.enums.ActivityType;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ActivityResponse {
    private Long id;
    private ActivityType activityType;
    private String description;
    private LocalDateTime createdAt;
}
