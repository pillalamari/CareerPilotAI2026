package com.careerpilot.job;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:5173")
public class JobController {
    private final JobApplicationRepository repository;
    public JobController(JobApplicationRepository repository) { this.repository = repository; }

    @GetMapping public List<JobApplication> all() {
        return repository.findAll().stream()
            .sorted((a, b) -> Long.compare(b.getId(), a.getId())).toList();
    }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public JobApplication create(@Valid @RequestBody JobRequest request) {
        return repository.save(new JobApplication(request.company().trim(), request.role().trim(),
            request.location(), request.jobUrl(), request.status(), request.appliedDate(), request.notes()));
    }
    @PutMapping("/{id}")
    public JobApplication update(@PathVariable Long id, @Valid @RequestBody JobRequest request) {
        JobApplication job = repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found"));
        job.update(request.company().trim(), request.role().trim(), request.location(), request.jobUrl(),
            request.status(), request.appliedDate(), request.notes());
        return repository.save(job);
    }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { repository.deleteById(id); }
}
