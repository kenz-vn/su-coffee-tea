package com.coffeeweb.auth;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * Unit tests covering {@link AuthService}, {@link JwtUtil}, and {@link AuthController}.
 */
@ExtendWith(MockitoExtension.class)
class AuthTests {

    private static final String TEST_SECRET =
            "TestJwtSecretKeyForSuCoffeeTeaAuthenticationUnitTests2026!";

    @Mock
    private UserRepository userRepository;

    private PasswordEncoder passwordEncoder;
    private JwtUtil jwtUtil;
    private AuthService authService;
    private AuthController authController;

    @BeforeEach
    void setUp() {
        passwordEncoder = new BCryptPasswordEncoder();
        jwtUtil = new JwtUtil(TEST_SECRET, 3_600_000L);
        authService = new AuthService(userRepository, passwordEncoder, jwtUtil);
        authController = new AuthController(authService);
    }

    @Test
    void register_shouldHashPasswordWithBCryptAndReturnJwt() {
        when(userRepository.existsByUsername("kien")).thenReturn(false);
        when(userRepository.existsByEmail("kien@sucoffee.vn")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        AuthService.RegisterRequest request = new AuthService.RegisterRequest(
                "kien", "kien@sucoffee.vn", "Secret@123", "Kien Nguyen"
        );

        AuthService.AuthResponse response = authService.register(request);

        assertNotNull(response.accessToken());
        assertEquals("Bearer", response.tokenType());
        assertEquals("kien", response.username());
        assertEquals("USER", response.role());
        assertTrue(jwtUtil.validateToken(response.accessToken()));
        assertEquals("kien", jwtUtil.extractUsername(response.accessToken()));

        verify(userRepository).save(any(User.class));
    }

    @Test
    void register_shouldRejectDuplicateUsername() {
        when(userRepository.existsByUsername("kien")).thenReturn(true);

        AuthService.RegisterRequest request = new AuthService.RegisterRequest(
                "kien", "kien@sucoffee.vn", "Secret@123", "Kien Nguyen"
        );

        IllegalArgumentException ex = assertThrows(
                IllegalArgumentException.class,
                () -> authService.register(request)
        );
        assertEquals("Username is already taken.", ex.getMessage());
    }

    @Test
    void login_shouldVerifyBCryptPasswordAndReturnJwt() {
        String hashedPassword = passwordEncoder.encode("Secret@123");
        User user = new User("kien", "kien@sucoffee.vn", hashedPassword, "Kien Nguyen", "ADMIN");
        assertNotEquals("Secret@123", user.getPassword());

        when(userRepository.findByUsername("kien")).thenReturn(Optional.of(user));

        AuthService.AuthResponse response = authService.login(
                new AuthService.LoginRequest("kien", "Secret@123")
        );

        assertNotNull(response.accessToken());
        assertEquals("kien", response.username());
        assertEquals("ADMIN", response.role());
        assertEquals("ADMIN", jwtUtil.extractRole(response.accessToken()));
    }

    @Test
    void login_shouldThrowBadCredentialsWhenPasswordMismatch() {
        String hashedPassword = passwordEncoder.encode("Secret@123");
        User user = new User("kien", "kien@sucoffee.vn", hashedPassword, "Kien Nguyen", "USER");

        when(userRepository.findByUsername("kien")).thenReturn(Optional.of(user));

        assertThrows(
                BadCredentialsException.class,
                () -> authService.login(new AuthService.LoginRequest("kien", "WrongPassword"))
        );
    }

    @Test
    void jwtUtil_shouldRejectInvalidOrExpiredToken() {
        assertFalse(jwtUtil.validateToken("invalid.jwt.token"));

        JwtUtil expiredJwtUtil = new JwtUtil(TEST_SECRET, -1_000L);
        String expiredToken = expiredJwtUtil.generateToken("kien", "USER");
        assertFalse(jwtUtil.validateToken(expiredToken));
    }

    @Test
    void controller_shouldReturnCreatedOnRegisterAndOkOnLogin() {
        when(userRepository.existsByUsername("kien")).thenReturn(false);
        when(userRepository.existsByEmail("kien@sucoffee.vn")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        ResponseEntity<AuthService.AuthResponse> registerRes = authController.register(
                new AuthService.RegisterRequest("kien", "kien@sucoffee.vn", "Secret@123", "Kien")
        );
        assertEquals(HttpStatus.CREATED, registerRes.getStatusCode());
        assertNotNull(registerRes.getBody());

        String hashed = passwordEncoder.encode("Secret@123");
        when(userRepository.findByUsername("kien"))
                .thenReturn(Optional.of(new User("kien", "kien@sucoffee.vn", hashed, "Kien", "USER")));

        ResponseEntity<AuthService.AuthResponse> loginRes = authController.login(
                new AuthService.LoginRequest("kien", "Secret@123")
        );
        assertEquals(HttpStatus.OK, loginRes.getStatusCode());
        assertNotNull(loginRes.getBody());
        assertEquals("kien", loginRes.getBody().username());
    }
}
