package com.quizapp.controller;

import com.quizapp.repository.QuestionRepository;
import com.quizapp.repository.QuizRepository;
import com.quizapp.repository.ResultRepository;
import com.quizapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final UserRepository userRepository;
    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;
    private final ResultRepository resultRepository;

    @GetMapping
    public Map<String, Long> getStats() {

        Map<String, Long> stats = new HashMap<>();

        stats.put("users", userRepository.count());
        stats.put("quizzes", quizRepository.count());
        stats.put("questions", questionRepository.count());
        stats.put("results", resultRepository.count());

        return stats;
    }

//    @RestController
//    @RequestMapping("/api/dashboard")
//    public class DashboardControllerr {
//
//        @GetMapping
//        public String dashboard() {
//            return "Welcome to Quiz Dashboard";
//        }
//    }
}