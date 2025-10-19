package com.clientAndEmpApp.controller;

import com.clientAndEmpApp.model.AppUser;
import com.clientAndEmpApp.service.ProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
@CrossOrigin(origins = "http://localhost:3000")

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    @Autowired
    private ProfileService profileService;

    @GetMapping("/me")
    public ResponseEntity<AppUser> getProfile(@RequestParam String username) {
        return ResponseEntity.ok(profileService.findByUsername(username));
    }

    @PutMapping("/{id}")
    public ResponseEntity<AppUser> updateProfile(@PathVariable Long id, @RequestBody AppUser updatedUser) {
        return ResponseEntity.ok(profileService.updateUser(id, updatedUser));
    }
}
