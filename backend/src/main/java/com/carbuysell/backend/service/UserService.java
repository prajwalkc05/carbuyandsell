package com.carbuysell.backend.service;

import com.carbuysell.backend.model.User;
import com.carbuysell.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    public void saveUser(User user) {
        userRepository.save(user);
    }
    private final UserRepository userRepository;

    public UserService(UserRepository repo) {
        this.userRepository= repo;
    }

    public User findByUsername(String username) {
        return userRepository.findByUsername(username);
    }
}
