package com.project.issueTrackerBackend.service;

import com.project.issueTrackerBackend.dto.IssueRequest;
import com.project.issueTrackerBackend.dto.IssueResponse;
import com.project.issueTrackerBackend.exception.IssueNotFoundException;
import com.project.issueTrackerBackend.model.Issue;
import com.project.issueTrackerBackend.model.Status;
import com.project.issueTrackerBackend.repository.IssueRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class IssueService {

    private final IssueRepository issueRepository;

    @Transactional
    public IssueResponse createIssue(IssueRequest request) {
        Issue issue = new Issue();
        issue.setTitle(request.getTitle().trim());
        issue.setDescription(request.getDescription());
        if (request.getStatus() != null) {
            issue.setStatus(request.getStatus());
        }
        if (request.getPriority() != null) {
            issue.setPriority(request.getPriority());
        }
        return new IssueResponse(issueRepository.save(issue));
    }

    @Transactional(readOnly = true)
    public List<IssueResponse> getIssues(Status status, String search) {
        boolean hasSearch = search != null && !search.isBlank();
        List<Issue> issues;

        if (status != null && hasSearch) {
            issues = issueRepository.findByStatusAndTitleContainingIgnoreCase(status, search.trim());
        } else if (status != null) {
            issues = issueRepository.findByStatus(status);
        } else if (hasSearch) {
            issues = issueRepository.findByTitleContainingIgnoreCase(search.trim());
        } else {
            issues = issueRepository.findAll();
        }

        return issues.stream().map(IssueResponse::new).toList();
    }

    @Transactional(readOnly = true)
    public IssueResponse getIssueById(Long id) {
        return new IssueResponse(findOrThrow(id));
    }

    @Transactional
    public IssueResponse updateIssue(Long id, IssueRequest request) {
        Issue issue = findOrThrow(id);
        issue.setTitle(request.getTitle().trim());
        issue.setDescription(request.getDescription());
        if (request.getStatus() != null) {
            issue.setStatus(request.getStatus());
        }
        if (request.getPriority() != null) {
            issue.setPriority(request.getPriority());
        }
        return new IssueResponse(issueRepository.save(issue));
    }

    @Transactional
    public void deleteIssue(Long id) {
        Issue issue = findOrThrow(id);
        issueRepository.delete(issue);
    }

    private Issue findOrThrow(Long id) {
        return issueRepository.findById(id)
                .orElseThrow(() -> new IssueNotFoundException(id));
    }
}