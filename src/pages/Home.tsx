import { Link } from 'react-router-dom';
import { useAuthStore } from '../store';

/**
 * Home - Public welcome page
 */
export const Home = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4">
      <h1 className="text-4xl font-bold text-slate-800 mb-4">
        Welcome to UTP Auth Challenge
      </h1>
      <p className="text-slate-600 text-lg mb-8 text-center max-w-md">
        A React application with OAuth2 authentication and course management.
      </p>

      {!isAuthenticated && (
        <Link
          to="/login"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg transition-colors"
        >
          Get Started
        </Link>
      )}

      {isAuthenticated && (
        <Link
          to="/my-courses"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-lg transition-colors"
        >
          View My Courses
        </Link>
      )}
    </div>
  );
};
