package com.quizapp.controller;

import com.quizapp.dto.QuizSubmissionRequest;
import com.quizapp.entity.Result;
import com.quizapp.service.ResultService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/results")
@RequiredArgsConstructor
public class ResultController {

    private final ResultService resultService;

    @PostMapping("/submit")
    public Result submitQuiz(
            @RequestBody QuizSubmissionRequest request) {

        return resultService.submitQuiz(request);
    }

    @GetMapping("/user/{userId}")
    public List<Result> getUserResults(
            @PathVariable Long userId) {

        return resultService.getUserResults(userId);
    }

    @GetMapping("/leaderboard")
    public List<Result> leaderboard() {
        return resultService.getLeaderboard();
    }
}