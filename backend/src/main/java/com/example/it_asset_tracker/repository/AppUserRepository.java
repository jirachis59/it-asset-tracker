
package com.example.it_asset_tracker.repository;

import com.example.it_asset_tracker.entity.AppUser;
import com.example.it_asset_tracker.enums.UserRole;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AppUserRepository extends JpaRepository<AppUser, Long> {

    Optional<AppUser> findByUsername(String username);

    boolean existsByUsername(String username);

    boolean existsByUsernameAndIdNot(String username, Long id);

    List<AppUser> findByRole(UserRole role);

    Optional<AppUser> findByIdAndRole(Long id, UserRole role);

    List<AppUser> findByRoleAndActiveTrue(UserRole role);

    List<AppUser> findByRoleAndUsernameContainingIgnoreCase(
            UserRole role,
            String username
    );
}
