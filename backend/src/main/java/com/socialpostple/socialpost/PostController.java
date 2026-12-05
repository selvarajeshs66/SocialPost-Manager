package com.socialpostple.socialpost;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.socialpostple.socialpost.entity.User;
import com.socialpostple.socialpost.repository.UserRepository;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class PostController {

    private final PostRepository postRepository;
    private final UserRepository userRepository;

    public PostController(
            PostRepository postRepository,
            UserRepository userRepository) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
    }

    // Get all posts belonging to the logged-in user
    @GetMapping("/api/posts")
    public ResponseEntity<List<Post>> getAllPosts(
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        return ResponseEntity.ok(
                postRepository.findByUser_Id(user.getId())
        );
    }

    // Get one post belonging to the logged-in user
    @GetMapping("/api/posts/{id}")
    public ResponseEntity<Post> getPostById(
            @PathVariable Long id,
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        return postRepository.findByIdAndUser_Id(id, user.getId())
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Create a post for the logged-in user
    @PostMapping("/api/posts")
    public ResponseEntity<Post> createPost(
            @RequestBody Post post,
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        post.setId(null);
        post.setUser(user);

        return ResponseEntity.ok(postRepository.save(post));
    }

    // Update only the logged-in user's post
    @PutMapping("/api/posts/{id}")
    public ResponseEntity<Post> updatePost(
            @PathVariable Long id,
            @RequestBody Post updatedPost,
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Post existingPost = postRepository
                .findByIdAndUser_Id(id, user.getId())
                .orElse(null);

        if (existingPost == null) {
            return ResponseEntity.notFound().build();
        }

        existingPost.setTitle(updatedPost.getTitle());
        existingPost.setCaption(updatedPost.getCaption());
        existingPost.setPlatform(updatedPost.getPlatform());
        existingPost.setStatus(updatedPost.getStatus());
        existingPost.setImage(updatedPost.getImage());

        return ResponseEntity.ok(postRepository.save(existingPost));
    }

    // Delete only the logged-in user's post
    @DeleteMapping("/api/posts/{id}")
    public ResponseEntity<Void> deletePost(
            @PathVariable Long id,
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Post post = postRepository
                .findByIdAndUser_Id(id, user.getId())
                .orElse(null);

        if (post == null) {
            return ResponseEntity.notFound().build();
        }

        postRepository.delete(post);

        return ResponseEntity.noContent().build();
    }

    // Find the currently logged-in user using JWT email
    private User getCurrentUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName());
    }

    @GetMapping("/api")
    public String welcome() {
        return "Welcome to SocialPost Manager API!";
    }
}