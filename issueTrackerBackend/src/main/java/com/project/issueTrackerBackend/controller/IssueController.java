package com.project.issueTrackerBackend.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/issues")
public class IssueController {

    @GetMapping
    public String test() {
        return "controller works";
    }
}