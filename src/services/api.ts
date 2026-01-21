import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const BASE_URL = "https://yyydm3hgm7.execute-api.us-east-1.amazonaws.com/dev";

/**
 * Axios instance configured for the courses API
 *
 * Uses a request interceptor to automatically attach the auth token
 * from our Zustand store to every outgoing request.
 */
export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request interceptor - runs before every request
 *
 * We use getState() instead of the hook because interceptors
 * run outside of React components. getState() gives us direct
 * access to the current Zustand store state.
 */
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;

    if (token) {
      config.headers.authorization = "Bearer" + " " + token;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

/**
 * Response interceptor - handles common error scenarios
 *
 * 401: Unauthorized - token invalid/expired
 * 403: Forbidden - user lacks permission
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear auth state
      useAuthStore.getState().logout();
    }

    return Promise.reject(error);
  },
);
