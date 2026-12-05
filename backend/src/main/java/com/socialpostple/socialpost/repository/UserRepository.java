package com.socialpostple.socialpost.repository;

import com.socialpostple.socialpost.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByEmail(String email);

}
