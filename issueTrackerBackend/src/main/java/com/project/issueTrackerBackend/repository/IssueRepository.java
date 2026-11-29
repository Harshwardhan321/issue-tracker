package com.project.issueTrackerBackend.repository;

import com.project.issueTrackerBackend.model.Issue;
import com.project.issueTrackerBackend.model.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IssueRepository extends JpaRepository<Issue, Long> {

    List<Issue> findByStatus(Status status);

    List<Issue> findByTitleContainingIgnoreCase(String title);

    List<Issue> findByStatusAndTitleContainingIgnoreCase(Status status, String title);
}