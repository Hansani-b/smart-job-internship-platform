
package com.hansani.smartjob.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hansani.smartjob.dto.JobResponseDto;
import com.hansani.smartjob.entity.Job;
import com.hansani.smartjob.service.JobService;

@RestController
@RequestMapping("/api/admin/jobs")
public class AdminJobController {

    private final JobService jobService;

    public AdminJobController(JobService jobService) {
        this.jobService = jobService;
    }

    // Get all pending jobs
    @GetMapping("/pending")
    public ResponseEntity<List<JobResponseDto>> getPendingJobs() {

        List<JobResponseDto> jobs = jobService.getPendingJobs()
                .stream()
                .map(this::toDto)
                .toList();

        return ResponseEntity.ok(jobs);
    }

    // Approve a job
    @PutMapping("/{jobId}/approve")
    public ResponseEntity<?> approveJob(@PathVariable Long jobId) {

        try {
            Job job = jobService.approveJob(jobId);

            return ResponseEntity.ok(toDto(job));

        } catch (RuntimeException e) {
            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }

    // Reject a job
    @PutMapping("/{jobId}/reject")
    public ResponseEntity<?> rejectJob(@PathVariable Long jobId) {

        try {
            Job job = jobService.rejectJob(jobId);

            return ResponseEntity.ok(toDto(job));

        } catch (RuntimeException e) {
            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }

    private JobResponseDto toDto(Job job) {

        return new JobResponseDto(
                job.getId(),
                job.getTitle(),
                job.getDescription(),
                job.getJobType(),
                job.getLocation(),
                job.getSalary(),
                job.getDeadline(),
                job.getStatus(),
                job.getCompany().getId(),
                job.getCompany().getCompanyName()
        );
    }
}