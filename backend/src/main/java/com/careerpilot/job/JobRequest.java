package com.careerpilot.job;

import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;

public record JobRequest(
    @NotBlank String company,
    @NotBlank String role,
    String location,
    String jobUrl,
    ApplicationStatus status,
    LocalDate appliedDate,
    String notes
) {}
