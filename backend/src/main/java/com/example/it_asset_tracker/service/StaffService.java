
package com.example.it_asset_tracker.service;

import com.example.it_asset_tracker.dto.user.CreateStaffRequest;
import com.example.it_asset_tracker.dto.user.ResetStaffPasswordRequest;
import com.example.it_asset_tracker.dto.user.StaffResponse;
import com.example.it_asset_tracker.dto.user.UpdateStaffRequest;
import com.example.it_asset_tracker.entity.AppUser;
import com.example.it_asset_tracker.enums.UserRole;
import com.example.it_asset_tracker.repository.AppUserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class StaffService {

    private final AppUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public StaffService(
            AppUserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional(readOnly = true)
    public List<StaffResponse> getAllStaff() {
        return userRepository.findByRole(UserRole.STAFF)
                .stream()
                .map(StaffResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<StaffResponse> searchStaff(String username) {
        if (username == null || username.isBlank()) {
            return getAllStaff();
        }

        return userRepository
                .findByRoleAndUsernameContainingIgnoreCase(
                        UserRole.STAFF,
                        username.trim()
                )
                .stream()
                .map(StaffResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<StaffResponse> getActiveStaff() {
        return userRepository.findByRoleAndActiveTrue(UserRole.STAFF)
                .stream()
                .map(StaffResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public StaffResponse getStaffById(Long id) {
        return StaffResponse.from(findStaff(id));
    }

    @Transactional
    public StaffResponse createStaff(CreateStaffRequest request) {
        String username = request.username().trim();

        if (userRepository.existsByUsername(username)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Username is already taken"
            );
        }

        String hashedPassword =
                passwordEncoder.encode(request.password());

        AppUser staff = new AppUser(
                username,
                hashedPassword,
                UserRole.STAFF
        );

        return StaffResponse.from(userRepository.save(staff));
    }

    @Transactional
    public StaffResponse updateStaff(
            Long id,
            UpdateStaffRequest request
    ) {
        AppUser staff = findStaff(id);
        String username = request.username().trim();

        if (userRepository.existsByUsernameAndIdNot(username, id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Username is already taken"
            );
        }

        staff.setUsername(username);

        return StaffResponse.from(userRepository.save(staff));
    }

    @Transactional
    public void resetStaffPassword(
            Long id,
            ResetStaffPasswordRequest request
    ) {
        AppUser staff = findStaff(id);

        staff.setPassword(
                passwordEncoder.encode(request.newPassword())
        );

        userRepository.save(staff);
    }

    @Transactional
    public StaffResponse updateStaffStatus(Long id, boolean active) {
        AppUser staff = findStaff(id);

        staff.setActive(active);

        return StaffResponse.from(userRepository.save(staff));
    }

    private AppUser findStaff(Long id) {
        return userRepository.findByIdAndRole(id, UserRole.STAFF)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Staff account not found"
                ));
    }
}
