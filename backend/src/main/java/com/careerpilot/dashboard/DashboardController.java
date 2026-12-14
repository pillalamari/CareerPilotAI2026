package com.careerpilot.dashboard;

import com.careerpilot.job.*;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {
    private final JobApplicationRepository repository;
    public DashboardController(JobApplicationRepository repository) { this.repository = repository; }

    @GetMapping public Map<String, Long> summary() {
        var jobs = repository.findAll();
        return Map.of(
            "total", (long) jobs.size(),
            "applied", jobs.stream().filter(j -> j.getStatus() == ApplicationStatus.APPLIED).count(),
            "interviews", jobs.stream().filter(j -> j.getStatus() == ApplicationStatus.INTERVIEW).count(),
            "offers", jobs.stream().filter(j -> j.getStatus() == ApplicationStatus.OFFER).count()
        );
    }
}
