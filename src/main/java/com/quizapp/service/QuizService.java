package com.quizapp.service;

import com.quizapp.entity.Quiz;
import com.quizapp.repository.QuizRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizRepository quizRepository;

    public Quiz createQuiz(Quiz quiz) {

        if (quiz.getTitle() == null ||
                quiz.getTitle().trim().isEmpty()) {

            throw new RuntimeException("Quiz title cannot be empty");
        }

        if (quiz.getDescription() == null ||
                quiz.getDescription().trim().isEmpty()) {

            throw new RuntimeException("Quiz description cannot be empty");
        }

        return quizRepository.save(quiz);
    }

    public List<Quiz> getAllQuizzes() {
        return quizRepository.findAll();
    }

    public Quiz getQuizById(Long id) {
        return quizRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Quiz Not Found"));
    }

    public Quiz updateQuiz(Long id, Quiz updatedQuiz) {

        if (updatedQuiz.getTitle() == null ||
                updatedQuiz.getTitle().trim().isEmpty()) {

            throw new RuntimeException("Quiz title cannot be empty");
        }

        if (updatedQuiz.getDescription() == null ||
                updatedQuiz.getDescription().trim().isEmpty()) {

            throw new RuntimeException("Quiz description cannot be empty");
        }

        Quiz quiz = getQuizById(id);

        quiz.setTitle(updatedQuiz.getTitle());
        quiz.setDescription(updatedQuiz.getDescription());

        return quizRepository.save(quiz);
    }

    public void deleteQuiz(Long id) {
        quizRepository.deleteById(id);
    }
}