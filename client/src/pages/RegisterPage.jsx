import { useState } from 'react';

const RegisterPage = ({ onLogin, api }) => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      const res = await api.post('/auth/register', form);
      onLogin(res.data.user, res.data.token);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-800 bg-slate-900 p-8">
      <h1 className="mb-6 text-2xl font-semibold">Register</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Username" className="w-full rounded border border-slate-700 bg-slate-950 p-3" required />
        <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full rounded border border-slate-700 bg-slate-950 p-3" required />
        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password" className="w-full rounded border border-slate-700 bg-slate-950 p-3" required />
        {error && <p className="text-sm text-rose-400">{error}</p>}
        <button type="submit" className="w-full rounded bg-indigo-600 px-4 py-2">Register</button>
      </form>
    </div>
  );
};

export default RegisterPage;
