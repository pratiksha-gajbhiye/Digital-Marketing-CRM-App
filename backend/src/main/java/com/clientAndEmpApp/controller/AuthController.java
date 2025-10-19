package com.clientAndEmpApp.controller;

import java.util.Collections;
import java.util.Map;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.clientAndEmpApp.dto.AuthRequest;
import com.clientAndEmpApp.dto.AuthResponse;
import com.clientAndEmpApp.dto.RegisterRequest;
import com.clientAndEmpApp.enum1.Role;
import com.clientAndEmpApp.model.User;
import com.clientAndEmpApp.repository.UserRepository;
import com.clientAndEmpApp.util.JwtService;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken.Payload;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.jackson2.JacksonFactory;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000") // 👈 allow React dev origin

public class AuthController {

    @Autowired private AuthenticationManager authManager;
    @Autowired private JwtService jwtService;
    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());

        userRepository.save(user);

        String jwt = jwtService.generateToken(user);
        return ResponseEntity.ok(new AuthResponse(jwt, user.getRole().name()));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        authManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                        .orElseThrow();
        
        // mark user online
        user.setOnline(true);
        userRepository.save(user);

        String jwt = jwtService.generateToken(user);
        return ResponseEntity.ok(new AuthResponse(jwt, user.getRole().name()));
    }
    
    @PutMapping("/status/{id}")
    public ResponseEntity<User> updateOnlineStatus(@PathVariable Long id,
                                                   @RequestParam boolean online) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setOnline(online);
        return ResponseEntity.ok(userRepository.save(user));
    }
    
//    @PostMapping("/google")
//    public ResponseEntity<?> googleAuth(@RequestBody Map<String, String> body) {
//        String idTokenString = body.get("token");
//
//        GoogleIdTokenVerifier verifier = new GoogleIdTokenVerifier.Builder(new NetHttpTransport(), new JacksonFactory())
//                .setAudience(Collections.singletonList("YOUR_GOOGLE_CLIENT_ID"))
//                .build();
//
//        GoogleIdToken idToken;
//        try {
//            idToken = verifier.verify(idTokenString);
//            if (idToken != null) {
//                Payload payload = idToken.getPayload();
//
//                String email = payload.getEmail();
//                String name = (String) payload.get("name");
//
//                // Check if user exists
//                User user = userRepository.findByEmail(email).orElseGet(() -> {
//                    // Create new user if not found
//                    User newUser = new User();
//                    newUser.setUsername(name);
//                    newUser.setEmail(email);
//                    newUser.setRole(Role.ADMIN);
//                    newUser.setPassword(passwordEncoder.encode(UUID.randomUUID().toString())); // dummy password
//                    return userRepository.save(newUser);
//                });
//
//                String jwt = jwtService.generateToken(user);
//                return ResponseEntity.ok(Map.of("jwt", jwt, "role", user.getRole()));
//
//            } else {
//                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid ID token.");
//            }
//        } catch (Exception e) {
//            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Token verification failed.");
//        }
//    }

}
