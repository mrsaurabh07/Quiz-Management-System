package com.quizapp.controller;

import com.quizapp.dto.AuthResponse;
import com.quizapp.dto.LoginRequest;
import com.quizapp.dto.RegisterRequest;
import com.quizapp.entity.User;
import com.quizapp.repository.UserRepository;
import com.quizapp.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    private final JwtService jwtService;

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException("Invalid password");
        }

//        return new AuthResponse(
//                "ok",
//                user.getId(),
//                user.getUserName(),
//                user.getRole()
//        );

        String token = jwtService.generateToken(user.getEmail());

        return new AuthResponse(
                token,
                user.getId(),
                user.getUserName(),
                user.getRole()
        );
    }


    @PostMapping("/register")
public String register(@Valid @RequestBody RegisterRequest request) {

    if(userRepository.findByEmail(request.getEmail()).isPresent()){
    throw new RuntimeException("Email already registered");
}
    User user = new User();

    user.setUserName(request.getUsername());
    user.setEmail(request.getEmail());

    // save encrypted password
    user.setPassword(passwordEncoder.encode(request.getPassword()));

    user.setRole("USER");

    userRepository.save(user);

    return "Registration Successful";
}
}