import { Link } from 'react-router-dom';
import { useAuthStore } from '../store';

export const Home = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4">
      <h1 className="text-4xl font-bold text-slate-800 mb-4">
        Bienvenido a UTP Auth
      </h1>
      <p className="text-slate-600 text-lg mb-8 text-center max-w-md">
        Aplicacion React con autenticación OAuth2 y administrador de cursos.
      </p>

      {!isAuthenticated && (
        <Link
          to="/login"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg transition-colors"
        >
          Empezar
        </Link>
      )}

      {isAuthenticated && (
        <Link
          to="/my-courses"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-lg transition-colors"
        >
          Ver mis Cursos
        </Link>
      )}
    </div>
  );
};
