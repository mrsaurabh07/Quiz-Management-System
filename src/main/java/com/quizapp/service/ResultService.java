package com.quizapp.service;

import com.quizapp.dto.AnswerRequest;
import com.quizapp.dto.QuizSubmissionRequest;
import com.quizapp.entity.Question;
import com.quizapp.entity.Quiz;
import com.quizapp.entity.Result;
import com.quizapp.entity.User;
import com.quizapp.repository.QuestionRepository;
import com.quizapp.repository.QuizRepository;
import com.quizapp.repository.ResultRepository;
import com.quizapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ResultService {

    private final ResultRepository resultRepository;
    private final UserRepository userRepository;
    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;

    public Result submitQuiz(QuizSubmissionRequest request) {

        int score = 0;

        for (AnswerRequest answer : request.getAnswers()) {

            Question question =
                    questionRepository.findById(answer.getQuestionId())
                            .orElseThrow();

            if (question.getCorrectAnswer()
                    .equals(answer.getSelectedAnswer())) {

                score++;
            }
        }

        User user = userRepository.findById(request.getUserId())
                .orElseThrow();

        Quiz quiz = quizRepository.findById(request.getQuizId())
                .orElseThrow();

        Result result = new Result();

        result.setUser(user);
        result.setQuiz(quiz);
        result.setScore(score);
        result.setAttemptDate(LocalDateTime.now());

        return resultRepository.save(result);
    }


    public List<Result> getUserResults(Long userId) {
        return resultRepository.findByUserId(userId);
    }

    public List<Result> getLeaderboard() {
        return resultRepository.getLeaderboard();
    }
}