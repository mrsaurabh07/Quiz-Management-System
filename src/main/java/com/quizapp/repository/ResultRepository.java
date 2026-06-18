package com.quizapp.repository;

import com.quizapp.entity.Result;
import com.quizapp.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ResultRepository extends JpaRepository<Result, Long> {

    List<Result> findByUserId(Long userId);

    void deleteAllByUser(User user);

    @Query("""
        SELECT r
        FROM Result r
        ORDER BY r.score DESC
    """)
    List<Result> getLeaderboard();
}