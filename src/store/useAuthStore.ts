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

// Client ID mel-web de postman
const CLIENT_ID = "mel-web";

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

const isTokenExpired = (token: string): boolean => {
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    return decoded.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

type AuthStore = AuthState & AuthActions;

/**
 * useAuthStore - Administracion centralizada del estado de autenticación Zustand
 *
 */
export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // estado inicial
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      /**
       * Login
       */
      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true, error: null });

        try {
          // Keycloak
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
          let errorMessage = "Login failed. Please try again.";

          if (axios.isAxiosError(error)) {
            if (error.response?.status === 401) {
              errorMessage = "Credenciales Incorrectas";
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
       * Logout - invalidar token
       */
      logout: async () => {
        const { refreshToken } = get();

        // limpiar estado
        set({
          token: null,
          refreshToken: null,
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });

        // notificar a keycloak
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
            // logs para ver error al invalidar token

            console.warn("Keycloak logout endpoint call failed");
          }
        }
      },

      /**
       * limpiar errores
       */
      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        token: state.token,
        refreshToken: state.refreshToken,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.token) {
          if (isTokenExpired(state.token)) {
            state.token = null;
            state.refreshToken = null;
            state.user = null;
            state.isAuthenticated = false;
          } else {
            state.user = extractUserFromToken(state.token);
            state.isAuthenticated = true;
          }
        }
      },
    },
  ),
);
