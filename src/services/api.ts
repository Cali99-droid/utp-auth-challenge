import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const BASE_URL = "https://yyydm3hgm7.execute-api.us-east-1.amazonaws.com/dev";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // si expiró token
      useAuthStore.getState().logout();
    }

    return Promise.reject(error);
  },
);
