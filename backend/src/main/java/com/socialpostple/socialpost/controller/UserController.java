package com.socialpostple.socialpost.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import com.socialpostple.socialpost.entity.User;
import com.socialpostple.socialpost.service.UserService;
import com.socialpostple.socialpost.dto.LoginRequest;
import com.socialpostple.socialpost.security.JwtService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserService userService;
    private final JwtService jwtService;

  public UserController(UserService userService, JwtService jwtService) {
    this.userService = userService;
    this.jwtService = jwtService;
}

    @PostMapping("/register")
    public ResponseEntity<String> registerUser(@RequestBody User user) {

        userService.registerUser(user);

        return ResponseEntity.ok("Registration successful");
    }
 @PostMapping("/login")
public ResponseEntity<String> loginUser(@RequestBody LoginRequest request) {

    User user = userService.loginUser(
        request.getEmail(),
        request.getPassword()
    );

    String token = jwtService.generateToken(user.getEmail());

    return ResponseEntity.ok(token);
}
}