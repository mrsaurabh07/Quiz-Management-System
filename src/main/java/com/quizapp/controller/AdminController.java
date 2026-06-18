package com.quizapp.controller;

import com.quizapp.entity.User;
import com.quizapp.repository.ResultRepository;
import com.quizapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ResultRepository resultRepository;

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @DeleteMapping("/users/{id}")
public String deleteUser(@PathVariable Long id) {

    resultRepository.deleteAll(
            resultRepository.findByUserId(id)
    );

    userRepository.deleteById(id);

    return "User deleted successfully";
}
    @PutMapping("/users/{id}/role")
    public String updateRole(@PathVariable Long id,
                             @RequestParam String role) {

        User user = userRepository.findById(id)
                .orElseThrow();

        user.setRole(role.toUpperCase());

        userRepository.save(user);

        return "Role updated successfully";
    }
}