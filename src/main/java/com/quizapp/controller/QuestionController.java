package com.quizapp.controller;

import com.quizapp.entity.Question;
import com.quizapp.service.QuestionService;
import lombok.RequiredArgsConstructor;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
@RequiredArgsConstructor
public class QuestionController {

    private final QuestionService questionService;

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/quiz/{quizId}")
    public Question addQuestion(
            @PathVariable Long quizId,
            @RequestBody Question question) {

        return questionService.addQuestion(
                quizId,
                question);
    }

    @GetMapping("/quiz/{quizId}")
    public List<Question> getQuestions(
            @PathVariable Long quizId) {

        return questionService
                .getQuestionsByQuiz(quizId);
    }

    @DeleteMapping("/{id}")
    public void deleteQuestion(
            @PathVariable Long id) {

        questionService.deleteQuestion(id);
    }
}