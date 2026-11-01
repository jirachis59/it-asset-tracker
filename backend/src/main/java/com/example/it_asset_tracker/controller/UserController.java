
package com.example.it_asset_tracker.controller;

import com.example.it_asset_tracker.dto.user.CreateStaffRequest;
import com.example.it_asset_tracker.dto.user.ResetStaffPasswordRequest;
import com.example.it_asset_tracker.dto.user.StaffResponse;
import com.example.it_asset_tracker.dto.user.UpdateStaffRequest;
import com.example.it_asset_tracker.service.StaffService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@SecurityRequirement(name = "bearerAuth")
public class UserController {

    private final StaffService staffService;

    public UserController(StaffService staffService) {
        this.staffService = staffService;
    }

    // List all staff accounts or search by username.
    @GetMapping
    public ResponseEntity<List<StaffResponse>> getAllStaff(
            @RequestParam(required = false) String search
    ) {
        return ResponseEntity.ok(
                staffService.searchStaff(search)
        );
    }

    // List active staff accounts for asset assignment.
    @GetMapping("/active")
    public ResponseEntity<List<StaffResponse>> getActiveStaff() {
        return ResponseEntity.ok(staffService.getActiveStaff());
    }

    // View one staff account.
    @GetMapping("/{id}")
    public ResponseEntity<StaffResponse> getStaffById(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                staffService.getStaffById(id)
        );
    }

    // Create a staff account.
    @PostMapping
    public ResponseEntity<StaffResponse> createStaff(
            @Valid @RequestBody CreateStaffRequest request
    ) {
        StaffResponse response = staffService.createStaff(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Edit a staff username.
    @PutMapping("/{id}")
    public ResponseEntity<StaffResponse> updateStaff(
            @PathVariable Long id,
            @Valid @RequestBody UpdateStaffRequest request
    ) {
        return ResponseEntity.ok(
                staffService.updateStaff(id, request)
        );
    }

    // Reset a staff password.
    @PutMapping("/{id}/password")
    public ResponseEntity<Map<String, String>> resetStaffPassword(
            @PathVariable Long id,
            @Valid @RequestBody ResetStaffPasswordRequest request
    ) {
        staffService.resetStaffPassword(id, request);

        return ResponseEntity.ok(
                Map.of("message", "Staff password reset successfully")
        );
    }

    // Activate or deactivate a staff account.
    @PatchMapping("/{id}/status")
    public ResponseEntity<StaffResponse> updateStaffStatus(
            @PathVariable Long id,
            @RequestParam boolean active
    ) {
        return ResponseEntity.ok(
                staffService.updateStaffStatus(id, active)
        );
    }
}
