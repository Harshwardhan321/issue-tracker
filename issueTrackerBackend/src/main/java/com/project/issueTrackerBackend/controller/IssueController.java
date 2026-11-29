package com.project.issueTrackerBackend.controller;

import com.project.issueTrackerBackend.dto.IssueRequest;
import com.project.issueTrackerBackend.dto.IssueResponse;
import com.project.issueTrackerBackend.model.Status;
import com.project.issueTrackerBackend.service.IssueService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/issues")
@RequiredArgsConstructor
public class IssueController {

    private final IssueService issueService;

    @PostMapping
    public ResponseEntity<IssueResponse> createIssue(@Valid @RequestBody IssueRequest request) {
        IssueResponse created = issueService.createIssue(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping
    public List<IssueResponse> getIssues(
            @RequestParam(required = false) Status status,
            @RequestParam(required = false) String search) {
        return issueService.getIssues(status, search);
    }

    @GetMapping("/{id}")
    public IssueResponse getIssueById(@PathVariable Long id) {
        return issueService.getIssueById(id);
    }

    @PutMapping("/{id}")
    public IssueResponse updateIssue(@PathVariable Long id, @Valid @RequestBody IssueRequest request) {
        return issueService.updateIssue(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIssue(@PathVariable Long id) {
        issueService.deleteIssue(id);
        return ResponseEntity.noContent().build();
    }
}