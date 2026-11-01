
package com.example.it_asset_tracker.dto.user;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateStaffRequest(

        @NotBlank(message = "Username is required")
        @Size(
                min = 3,
                max = 50,
                message = "Username must be between 3 and 50 characters"
        )
        String username

) {
    public UpdateStaffRequest {
        if (username != null) {
            username = username.trim();
        }
    }
}
