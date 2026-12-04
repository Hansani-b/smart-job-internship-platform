package com.hansani.smartjob.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hansani.smartjob.service.AuthService;
import com.hansani.smartjob.entity.User;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

  @PostMapping("/login")
public ResponseEntity<?> login(@RequestBody LoginRequest request) {

    try {
        String token = authService.login(
                request.getEmail(),
                request.getPassword()
        );

        User user = authService.getUserByEmail(request.getEmail());

        return ResponseEntity.ok(
                java.util.Map.of(
                "token", token,
                "email", user.getEmail(),
                "role", user.getRole()
                )
        );

    } catch (RuntimeException e) {
        return ResponseEntity
                .status(401)
                .body(e.getMessage());
    }
}

    public static class LoginRequest {

        private String email;
        private String password;

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public String getPassword() {
            return password;
        }

        public void setPassword(String password) {
            this.password = password;
        }
    }
}
