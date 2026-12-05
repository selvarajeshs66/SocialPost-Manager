package com.socialpostple.socialpost.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.socialpostple.socialpost.dto.ForgotPasswordRequest;
import com.socialpostple.socialpost.dto.ResetPasswordRequest;
import com.socialpostple.socialpost.service.PasswordResetService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class PasswordResetController {

    private final PasswordResetService passwordResetService;

    public PasswordResetController(
            PasswordResetService passwordResetService) {
        this.passwordResetService = passwordResetService;
    }

    // Request a password reset email
    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, String>> forgotPassword(
            @RequestBody ForgotPasswordRequest request) {

        if (request.getEmail() == null ||
                request.getEmail().isBlank()) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", "Email is required")
            );
        }

        passwordResetService.sendPasswordResetEmail(
                request.getEmail()
        );

        return ResponseEntity.ok(
                Map.of(
                    "message",
                    "If an account exists with that email, a reset link will be sent."
                )
        );
    }

    // Reset the user's password
    @PostMapping("/reset-password")
    public ResponseEntity<Map<String, String>> resetPassword(
            @RequestBody ResetPasswordRequest request) {

        try {
            passwordResetService.resetPassword(
                    request.getToken(),
                    request.getNewPassword()
            );

            return ResponseEntity.ok(
                    Map.of("message", "Password reset successful")
            );

        } catch (IllegalArgumentException error) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", error.getMessage())
            );
        }
    }
}