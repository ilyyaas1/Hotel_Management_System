package org.ilyass.hotelmanagementsystem.Services;

import org.ilyass.hotelmanagementsystem.Dtos.UserRequest;
import org.ilyass.hotelmanagementsystem.Models.User;
import org.ilyass.hotelmanagementsystem.Repositories.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    
    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<User> getUsers() {
        return userRepository.findAll();
    }
    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new UsernameNotFoundException("User with id " + id + " not found"));
    }

    public User findUserByEmail(String email) {
        return userRepository.findByEmail(email).orElseThrow(()->new UsernameNotFoundException("User with email " + email + " not found"));
    }
    public User saveUser(User user) {
        return userRepository.save(user);
    }
    @Transactional
    public User updateUser(String email , UserRequest updateUserRequest) {
        User  user = findUserByEmail(email);
        if(updateUserRequest.getName() != null) {
            user.setName(updateUserRequest.getName());
        }
        if(updateUserRequest.getEmail() != null) {
            user.setEmail(updateUserRequest.getEmail());
        }

        if(updateUserRequest.getPassword() != null) {
            // CRITICAL: Hash the password before saving
            user.setPassword(passwordEncoder.encode(updateUserRequest.getPassword()));
        }


        return userRepository.save(user);
    }
    public User getCurrentUser(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated() || authentication.getPrincipal() == null) {
            throw new UsernameNotFoundException("No authenticated user found");
        }
        String email;
        if (authentication.getPrincipal() instanceof UserDetails) {
            email = ((UserDetails) authentication.getPrincipal()).getUsername();
        } else {
            email = authentication.getPrincipal().toString();
        }
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
    }
    public void deleteUser(User user) {
        userRepository.delete(user);
    }

}

