
package com.example.it_asset_tracker.dto.user;

import com.example.it_asset_tracker.entity.AppUser;
import com.example.it_asset_tracker.enums.UserRole;

public record StaffResponse(
        Long id,
        String username,
        UserRole role,
        boolean active
) {
    public static StaffResponse from(AppUser user) {
        return new StaffResponse(
                user.getId(),
                user.getUsername(),
                user.getRole(),
                user.isActive()
        );
    }
}
