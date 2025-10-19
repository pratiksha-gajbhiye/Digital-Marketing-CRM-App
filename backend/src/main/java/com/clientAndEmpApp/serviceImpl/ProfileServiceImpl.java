
package com.clientAndEmpApp.serviceImpl;

import com.clientAndEmpApp.model.AppUser;
import com.clientAndEmpApp.repository.AppUserRepository;
import com.clientAndEmpApp.service.ProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class ProfileServiceImpl implements ProfileService {

    @Autowired
    private AppUserRepository appUserRepo;

    @Override
    public AppUser findByUsername(String username) {
        return appUserRepo.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
    }

    @Override
    public AppUser updateUser(Long id, AppUser updatedUser) {
        AppUser existingUser = appUserRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        existingUser.setFirstName(updatedUser.getFirstName());
        existingUser.setLastName(updatedUser.getLastName());
        existingUser.setEmail(updatedUser.getEmail());
        existingUser.setAddress(updatedUser.getAddress());
        existingUser.setCity(updatedUser.getCity());
        existingUser.setCountry(updatedUser.getCountry());
        existingUser.setPostalCode(updatedUser.getPostalCode());
        existingUser.setAbout(updatedUser.getAbout());

        return appUserRepo.save(existingUser);
    }
}
