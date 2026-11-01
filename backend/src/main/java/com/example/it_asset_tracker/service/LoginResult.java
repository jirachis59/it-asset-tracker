package com.example.it_asset_tracker.service;

import com.example.it_asset_tracker.dto.auth.AuthResponse;

public record LoginResult(
        String accessToken,
        AuthResponse response
) {
}