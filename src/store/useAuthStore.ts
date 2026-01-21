import { create } from "zustand";
import { persist } from "zustand/middleware";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import type {
  AuthState,
  AuthActions,
  AuthResponse,
  DecodedToken,
  LoginCredentials,
  User,
} from "../types/auth";

const TOKEN_URL =
  "https://sso-dev.utp.edu.pe/auth/realms/xpedition/protocol/openid-connect/token";

const LOGOUT_URL =
  "https://sso-dev.utp.edu.pe/auth/realms/xpedition/protocol/openid-connect/logout";

// Client ID for Keycloak - typically provided by your IdP configuration mel-web
const CLIENT_ID = "mel-web";

/**
 * Extracts user information from JWT token
 * jwt-decode parses the token payload without validating signature
 * (validation happens server-side)
 */
const extractUserFromToken = (token: string): User | null => {
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    return {
      sub: decoded.sub,
      email: decoded.email || "",
      name: decoded.name || "",
      preferredUsername: decoded.preferred_username || "",
      givenName: decoded.given_name || "",
      // familyName: decoded.family_name || "",
    };
  } catch {
    return null;
  }
};

/**
 * Checks if token is expired
 */
const isTokenExpired = (token: string): boolean => {
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    // exp is in seconds, Date.now() is in milliseconds
    return decoded.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

type AuthStore = AuthState & AuthActions;

/**
 * useAuthStore - Centralized authentication state management
 *
 * Uses Zustand's persist middleware to automatically save/restore
 * the token from localStorage. This ensures the user stays logged in
 * across page refreshes.
 */
export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      /**
       * Login using OAuth2 password grant flow
       * Sends credentials to Keycloak and stores the access token
       */
      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true, error: null });

        try {
          // Keycloak expects application/x-www-form-urlencoded
          const params = new URLSearchParams({
            grant_type: "password",
            client_id: CLIENT_ID,
            username: credentials.username,
            password: credentials.password,
          });

          const response = await axios.post<AuthResponse>(TOKEN_URL, params, {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          });

          const { access_token, refresh_token } = response.data;
          const user = extractUserFromToken(access_token);

          set({
            token: access_token,
            refreshToken: refresh_token,
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          // Handle 401 Unauthorized (invalid credentials)
          let errorMessage = "Login failed. Please try again.";

          if (axios.isAxiosError(error)) {
            if (error.response?.status === 401) {
              errorMessage = "Invalid username or password.";
            } else if (error.response?.data?.error_description) {
              errorMessage = error.response.data.error_description;
            }
          }

          set({
            token: null,
            refreshToken: null,
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: errorMessage,
          });
        }
      },

      /**
       * Logout - Calls Keycloak logout endpoint and clears local auth state
       * Uses refresh_token to invalidate the session on the IdP
       */
      logout: async () => {
        const { refreshToken } = get();

        // Clear local state immediately for better UX
        set({
          token: null,
          refreshToken: null,
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });

        // Call Keycloak logout endpoint to invalidate session
        if (refreshToken) {
          try {
            const params = new URLSearchParams({
              client_id: CLIENT_ID,
              refresh_token: refreshToken,
            });

            await axios.post(LOGOUT_URL, params, {
              headers: {
                "Content-Type": "application/x-www-form-urlencoded",
              },
            });
          } catch {
            // Logout endpoint failure is non-critical
            // Local state is already cleared, session will expire naturally
            console.warn("Keycloak logout endpoint call failed");
          }
        }
      },

      /**
       * Clear error message (useful after displaying error to user)
       */
      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: "auth-storage", // localStorage key
      // Persist tokens - user can be derived from token on rehydration
      partialize: (state) => ({
        token: state.token,
        refreshToken: state.refreshToken,
      }),
      // On rehydration, reconstruct user from token if valid
      onRehydrateStorage: () => (state) => {
        if (state?.token) {
          if (isTokenExpired(state.token)) {
            // Token expired, clear auth state
            state.token = null;
            state.refreshToken = null;
            state.user = null;
            state.isAuthenticated = false;
          } else {
            // Token valid, extract user info
            state.user = extractUserFromToken(state.token);
            state.isAuthenticated = true;
          }
        }
      },
    },
  ),
);
