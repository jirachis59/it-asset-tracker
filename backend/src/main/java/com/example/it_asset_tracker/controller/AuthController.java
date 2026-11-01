
package com.example.it_asset_tracker.controller;

import java.util.Map;

import com.example.it_asset_tracker.dto.auth.AuthResponse;
import com.example.it_asset_tracker.dto.auth.LoginRequest;
import com.example.it_asset_tracker.dto.auth.RegisterRequest;
import com.example.it_asset_tracker.dto.auth.RegisterResponse;
import com.example.it_asset_tracker.service.AuthService;
import com.example.it_asset_tracker.service.LoginResult;

import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final String ACCESS_TOKEN_COOKIE = "ACCESS_TOKEN";

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @GetMapping("/csrf")
    public ResponseEntity<Map<String, String>> csrf(CsrfToken csrfToken) {

        return ResponseEntity.ok(
                Map.of("token", csrfToken.getToken())
        );
    }

    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        RegisterResponse response = authService.register(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest request,
            HttpServletResponse servletResponse) {

        LoginResult result = authService.login(request);

        ResponseCookie cookie = ResponseCookie
                .from(ACCESS_TOKEN_COOKIE, result.accessToken())
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(result.response().expiresIn())
                .sameSite("Lax")
                .build();

        servletResponse.addHeader(
                HttpHeaders.SET_COOKIE,
                cookie.toString()
        );

        return ResponseEntity.ok(result.response());
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(
            HttpServletResponse servletResponse) {

        ResponseCookie accessCookie = ResponseCookie
                .from(ACCESS_TOKEN_COOKIE, "")
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(0)
                .sameSite("Lax")
                .build();

        ResponseCookie csrfCookie = ResponseCookie
                .from("XSRF-TOKEN", "")
                .httpOnly(false)
                .secure(false)
                .path("/")
                .maxAge(0)
                .sameSite("Lax")
                .build();

        servletResponse.addHeader(
                HttpHeaders.SET_COOKIE,
                accessCookie.toString()
        );

        servletResponse.addHeader(
                HttpHeaders.SET_COOKIE,
                csrfCookie.toString()
        );

        return ResponseEntity.noContent().build();
    }
}
