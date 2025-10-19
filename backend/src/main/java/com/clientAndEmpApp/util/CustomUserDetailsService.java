package com.clientAndEmpApp.util;


import com.clientAndEmpApp.model.User;
import com.clientAndEmpApp.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String input) throws UsernameNotFoundException {
        // Try email first, then username
        User user = userRepository.findByEmail(input)
                .orElseGet(() -> userRepository.findByUsername(input)
                        .orElseThrow(() -> new UsernameNotFoundException("User not found: " + input)));

        // decide what you want as principal (email or username). Here we’ll use email.
        return org.springframework.security.core.userdetails.User
                .withUsername(user.getEmail()) // or .getUsername() if you prefer
                .password(user.getPassword())
                .roles(user.getRole().name())
                .build();
    }

}
