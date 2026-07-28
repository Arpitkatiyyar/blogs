import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import axios from 'axios';
import HomePage from './pages/HomePage';
import PostPage from './pages/PostPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CreatePostPage from './pages/CreatePostPage';

const api = axios.create({ baseURL: '/api' });

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('blogUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData, token) => {
    localStorage.setItem('blogToken', token);
    localStorage.setItem('blogUser', JSON.stringify(userData));
    setUser(userData);
    navigate('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('blogToken');
    localStorage.removeItem('blogUser');
    setUser(null);
    navigate('/login');
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-xl">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-xl font-semibold">Blog Platform</Link>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-slate-300 hover:text-white">Home</Link>
            {user ? (
              <>
                <Link to="/create" className="text-slate-300 hover:text-white">New Post</Link>
                <span className="text-sm text-slate-400">{user.username}</span>
                <button onClick={handleLogout} className="rounded bg-slate-800 px-3 py-2 text-sm">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-300 hover:text-white">Login</Link>
                <Link to="/register" className="rounded bg-indigo-600 px-3 py-2 text-sm">Register</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage user={user} api={api} />} />
          <Route path="/post/:id" element={<PostPage user={user} api={api} />} />
          <Route path="/login" element={user ? <Navigate to="/" /> : <LoginPage onLogin={handleLogin} api={api} />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <RegisterPage onLogin={handleLogin} api={api} />} />
          <Route path="/create" element={user ? <CreatePostPage user={user} api={api} /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
