package com.coffeeweb.auth;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Business logic for user registration and login with BCrypt password hashing and JWT issuance.
 */
@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    /**
     * Registers a new user account, hashes the password with BCrypt, and issues a JWT.
     */
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (request == null || isBlank(request.username()) || isBlank(request.email()) || isBlank(request.password())) {
            throw new IllegalArgumentException("Username, email, and password are required.");
        }

        String normalizedUsername = request.username().trim();
        String normalizedEmail = request.email().trim().toLowerCase();

        if (userRepository.existsByUsername(normalizedUsername)) {
            throw new IllegalArgumentException("Username is already taken.");
        }
        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new IllegalArgumentException("Email is already registered.");
        }

        String encodedPassword = passwordEncoder.encode(request.password());
        User user = new User(
                normalizedUsername,
                normalizedEmail,
                encodedPassword,
                request.fullName() != null ? request.fullName().trim() : null,
                "USER"
        );

        User saved = userRepository.save(user);
        String token = jwtUtil.generateToken(saved.getUsername(), saved.getRole());

        return new AuthResponse(
                token,
                "Bearer",
                saved.getUsername(),
                saved.getEmail(),
                saved.getRole(),
                jwtUtil.getExpirationMs()
        );
    }

    /**
     * Authenticates a user by username or email and returns a signed JWT on success.
     */
    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        if (request == null || isBlank(request.usernameOrEmail()) || isBlank(request.password())) {
            throw new IllegalArgumentException("Username/email and password are required.");
        }

        String identifier = request.usernameOrEmail().trim();
        User user = userRepository.findByUsername(identifier)
                .or(() -> userRepository.findByEmail(identifier.toLowerCase()))
                .orElseThrow(() -> new BadCredentialsException("Invalid username or password."));

        if (!user.isEnabled()) {
            throw new BadCredentialsException("Account is disabled.");
        }

        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new BadCredentialsException("Invalid username or password.");
        }

        String token = jwtUtil.generateToken(user.getUsername(), user.getRole());

        return new AuthResponse(
                token,
                "Bearer",
                user.getUsername(),
                user.getEmail(),
                user.getRole(),
                jwtUtil.getExpirationMs()
        );
    }

    private static boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    public record RegisterRequest(
            String username,
            String email,
            String password,
            String fullName
    ) {
    }

    public record LoginRequest(
            String usernameOrEmail,
            String password
    ) {
    }

    public record AuthResponse(
            String accessToken,
            String tokenType,
            String username,
            String email,
            String role,
            long expiresInMs
    ) {
    }
}
