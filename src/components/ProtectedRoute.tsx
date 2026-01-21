import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store';

/**
 * ProtectedRoute - Guards routes that require authentication
 *
 * Uses Outlet to render child routes when authenticated.
 * Redirects to /login when not authenticated, preserving
 * the intended destination in location state for redirect after login.
 */
export const ProtectedRoute = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
