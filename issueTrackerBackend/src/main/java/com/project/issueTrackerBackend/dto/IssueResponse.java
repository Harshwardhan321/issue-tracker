package com.project.issueTrackerBackend.dto;

import com.project.issueTrackerBackend.model.Issue;
import com.project.issueTrackerBackend.model.Priority;
import com.project.issueTrackerBackend.model.Status;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class IssueResponse {

    private final Long id;
    private final String title;
    private final String description;
    private final Status status;
    private final Priority priority;
    private final LocalDateTime createdAt;
    private final LocalDateTime updatedAt;

    public IssueResponse(Issue issue) {
        this.id = issue.getId();
        this.title = issue.getTitle();
        this.description = issue.getDescription();
        this.status = issue.getStatus();
        this.priority = issue.getPriority();
        this.createdAt = issue.getCreatedAt();
        this.updatedAt = issue.getUpdatedAt();
    }
}