
package com.example.it_asset_tracker.dto.user;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ResetStaffPasswordRequest(

        @NotBlank(message = "New password is required")
        @Size(
                min = 12,
                max = 72,
                message = "Password must be between 12 and 72 characters"
        )
        String newPassword

) {
}
