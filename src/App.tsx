import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar, ProtectedRoute } from './components';
import { Home, Login, Account, Courses } from './pages';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100">
        <Navbar />
        <Routes>
          {/* Publicos */}
          <Route path="/" element={<Home />} index />
          <Route path="/login" element={<Login />} />

          {/* Protegidos */}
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
