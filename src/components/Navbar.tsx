import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-slate-800 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          <Link to="/" className="text-xl font-bold hover:text-slate-300 transition-colors">
            UTP Auth
          </Link>


          <div className="flex items-center gap-6">
            {isAuthenticated ? (
              <>

                {user?.name && (
                  <span className="text-slate-300 text-sm hidden sm:block">
                    Hola, {user.name}
                  </span>
                )}

                <NavLink
                  to="/my-account"
                  className={({ isActive }) => isActive ? 'hover:text-slate-300 font-bold transition-colors' : 'hover:text-slate-300 transition-colors'}
                >
                  My Account
                </NavLink>

                <NavLink
                  to="/my-courses"
                  // className="hover:text-slate-300 transition-colors"
                  className={({ isActive }) => isActive ? 'hover:text-slate-300 font-bold transition-colors' : 'hover:text-slate-300 transition-colors'}
                >
                  My Courses
                </NavLink>

                <button
                  onClick={handleLogout}
                  className="bg-red-800 hover:bg-red-700 px-4 py-2 rounded-md transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-blue-800 hover:bg-blue-700 px-4 py-2 rounded-md transition-colors"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
