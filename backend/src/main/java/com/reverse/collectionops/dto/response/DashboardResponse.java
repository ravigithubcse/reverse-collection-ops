package com.reverse.collectionops.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardResponse {
    private long totalBookings;
    private long pending;
    private long assigned;
    private long collected;
    private long cancelled;
    private double averagePackagesPerBooking;
    private long highPriorityBookings;
}
