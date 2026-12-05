package com.socialpostple.socialpost.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.socialpostple.socialpost.entity.PasswordResetToken;

public interface PasswordResetTokenRepository
        extends JpaRepository<PasswordResetToken, Long> {

    Optional<PasswordResetToken> findByTokenHash(String tokenHash);

    void deleteByUser_Id(Long userId);
}