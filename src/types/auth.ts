// User information extracted from JWT token
export interface User {
  sub: string;
  email: string;
  name: string;
  preferredUsername: string;
  givenName: string;
  // familyName: string;
}

// Keycloak token response
export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  refresh_expires_in: number;
  token_type: string;
  scope: string;
}

// Decoded JWT token payload from Keycloak
export interface DecodedToken {
  sub: string;
  email?: string;
  name?: string;
  preferred_username?: string;
  given_name?: string;
  family_name?: string;
  exp: number;
  iat: number;
}

// Login credentials
export interface LoginCredentials {
  username: string;
  password: string;
}

// Auth store state
export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Auth store actions
export interface AuthActions {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}
