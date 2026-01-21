import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar, ProtectedRoute } from './components';
import { Home, Login, Account, Courses } from './pages';

/**
 * App - Root component with routing configuration
 *
 * Route structure:
 * - / (Public) - Welcome page
 * - /login (Public) - Authentication page
 * - /my-account (Private) - User profile
 * - /my-courses (Private) - Course list
 *
 * ProtectedRoute uses React Router's Outlet pattern to wrap
 * private routes, redirecting unauthenticated users to /login.
 */
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100">
        <Navbar />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} index />
          <Route path="/login" element={<Login />} />

          {/* Protected routes - require authentication */}
          <Route element={<ProtectedRoute />}>
            <Route path="/my-account" element={<Account />} />
            <Route path="/my-courses" element={<Courses />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
