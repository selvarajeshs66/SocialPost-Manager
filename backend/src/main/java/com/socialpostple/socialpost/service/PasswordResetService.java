
package com.socialpostple.socialpost.service;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.socialpostple.socialpost.entity.User;
import com.socialpostple.socialpost.entity.PasswordResetToken;
import com.socialpostple.socialpost.repository.UserRepository;
import com.socialpostple.socialpost.repository.PasswordResetTokenRepository;

import java.time.LocalDateTime;

@Service
public class PasswordResetService {

    private final PasswordEncoder passwordEncoder;

    private final UserRepository userRepository;
    private final PasswordResetTokenRepository tokenRepository;
    private final JavaMailSender mailSender;

    private final SecureRandom secureRandom = new SecureRandom();

    @Value("${spring.mail.username}")
    private String senderEmail;

    @Value("${app.frontend-url:http://localhost:5173}")
    private String frontendUrl;

  public PasswordResetService(
        UserRepository userRepository,
        PasswordResetTokenRepository tokenRepository,
        JavaMailSender mailSender,
        PasswordEncoder passwordEncoder) {

    this.userRepository = userRepository;
    this.tokenRepository = tokenRepository;
    this.mailSender = mailSender;
    this.passwordEncoder = passwordEncoder;
}
    @Transactional
    public void sendPasswordResetEmail(String email) {

        User user = userRepository.findByEmail(email);

        if (user == null) {
            return;
        }

        // Remove previous reset tokens
        tokenRepository.deleteByUser_Id(user.getId());

        // Generate a secure random token
        byte[] randomBytes = new byte[32];
        secureRandom.nextBytes(randomBytes);

        String rawToken = Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(randomBytes);

        // Store only the SHA-256 hash
        PasswordResetToken resetToken = new PasswordResetToken();

        resetToken.setTokenHash(hashToken(rawToken));
        resetToken.setUser(user);
        resetToken.setExpiryDate(
                LocalDateTime.now().plusMinutes(15)
        );
        resetToken.setUsed(false);

        tokenRepository.save(resetToken);

        // Create reset link
        String resetLink = frontendUrl
                + "/reset-password?token=" + rawToken;

        // Send email
        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom(senderEmail);
        message.setTo(email);
        message.setSubject("SocialPost - Password Reset");

        message.setText(
                "Hello " + user.getName() + ",\n\n"
                + "We received a request to reset your password.\n\n"
                + "Click the link below to reset your password:\n"
                + resetLink + "\n\n"
                + "This link expires in 15 minutes.\n\n"
                + "If you did not request this, you can ignore this email."
        );

        mailSender.send(message);
    }

    private String hashToken(String token) {

        try {
            MessageDigest digest =
                    MessageDigest.getInstance("SHA-256");

            byte[] hash = digest.digest(
                    token.getBytes(StandardCharsets.UTF_8)
            );

            return java.util.HexFormat.of().formatHex(hash);

        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(
                    "Unable to hash reset token", e
            );
        }
    }
    @Transactional
public void resetPassword(String rawToken, String newPassword) {

    if (rawToken == null || rawToken.isBlank()) {
        throw new IllegalArgumentException("Invalid reset token");
    }

    if (newPassword == null || newPassword.length() < 8) {
        throw new IllegalArgumentException(
                "Password must contain at least 8 characters"
        );
    }

    String tokenHash = hashToken(rawToken);

    PasswordResetToken resetToken = tokenRepository
            .findByTokenHash(tokenHash)
            .orElseThrow(() ->
                    new IllegalArgumentException("Invalid reset token"));

    if (resetToken.isUsed()
            || resetToken.getExpiryDate() == null
            || !resetToken.getExpiryDate().isAfter(LocalDateTime.now())) {

        throw new IllegalArgumentException(
                "Reset link is invalid or expired"
        );
    }

    User user = resetToken.getUser();

    user.setPassword(passwordEncoder.encode(newPassword));
    userRepository.save(user);

    resetToken.setUsed(true);
    tokenRepository.save(resetToken);
}
}
