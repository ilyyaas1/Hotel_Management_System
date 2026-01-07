package org.ilyass.hotelmanagementsystem.Controllers;


import org.ilyass.hotelmanagementsystem.Dtos.ReservationResponse;
import org.ilyass.hotelmanagementsystem.Dtos.UserRequest;
import org.ilyass.hotelmanagementsystem.Dtos.UserResponse;
import org.ilyass.hotelmanagementsystem.Models.User;
import org.ilyass.hotelmanagementsystem.Services.UserService;
import org.ilyass.hotelmanagementsystem.mapers.UserMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final UserMapper userMapper;

    public UserController(UserService  userService,UserMapper userMapper) {
        this.userService = userService;
        this.userMapper = userMapper;

    }


    @GetMapping("/me")
    public ResponseEntity<UserResponse> me(Authentication authentication) {
        User user = userService.getCurrentUser(authentication);

        return ResponseEntity.ok(userMapper.userToUserResponse(user));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserResponse>> getUsers() {
        List<UserResponse> responses  = userService.getUsers()
                .stream()
                .map((user->{
                    return userMapper.userToUserResponse(user);
                })).toList();

        return ResponseEntity.ok(responses);
    }
    @GetMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserResponse> getUserById(@PathVariable Long id) {
        User user  = userService.getUserById(id);

        return ResponseEntity.ok(userMapper.userToUserResponse(user));
    }
    @PutMapping("/update")
    public ResponseEntity<UserResponse> updateUser(
            Authentication authentication,
            @RequestBody UserRequest request
    ) {
        User user = userService.getCurrentUser(authentication);
        String email = user.getEmail();
        User updatedUser = userService.updateUser(email, request);

        return ResponseEntity.ok(userMapper.userToUserResponse(updatedUser));
    }

    @DeleteMapping("/delete")
    public ResponseEntity<String> deleteUser(Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        userService.deleteUser(user);

        return ResponseEntity.ok(" User Deleted successfully");

    }



}