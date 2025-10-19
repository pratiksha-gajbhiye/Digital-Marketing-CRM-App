package com.clientAndEmpApp.service;

import com.clientAndEmpApp.model.AppUser;

public interface ProfileService {
    AppUser findByUsername(String username);
    AppUser updateUser(Long id, AppUser user);
}