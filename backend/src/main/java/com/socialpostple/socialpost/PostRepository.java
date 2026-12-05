package com.socialpostple.socialpost;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface PostRepository extends JpaRepository<Post, Long> {

    List<Post> findByUser_Id(Long userId);

    Optional<Post> findByIdAndUser_Id(Long id, Long userId);

}