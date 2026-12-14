package com.careerpilot.job;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "job_applications")
public class JobApplication {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false) private String company;
    @Column(nullable = false) private String role;
    private String location;
    private String jobUrl;
    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private ApplicationStatus status = ApplicationStatus.SAVED;
    private LocalDate appliedDate;
    @Column(length = 1000) private String notes;

    protected JobApplication() {}

    public JobApplication(String company, String role, String location, String jobUrl,
                          ApplicationStatus status, LocalDate appliedDate, String notes) {
        this.company = company; this.role = role; this.location = location;
        this.jobUrl = jobUrl; this.status = status == null ? ApplicationStatus.SAVED : status;
        this.appliedDate = appliedDate; this.notes = notes;
    }
    public Long getId() { return id; }
    public String getCompany() { return company; }
    public String getRole() { return role; }
    public String getLocation() { return location; }
    public String getJobUrl() { return jobUrl; }
    public ApplicationStatus getStatus() { return status; }
    public LocalDate getAppliedDate() { return appliedDate; }
    public String getNotes() { return notes; }
    public void update(String company, String role, String location, String jobUrl,
                       ApplicationStatus status, LocalDate appliedDate, String notes) {
        this.company = company; this.role = role; this.location = location; this.jobUrl = jobUrl;
        this.status = status; this.appliedDate = appliedDate; this.notes = notes;
    }
}
