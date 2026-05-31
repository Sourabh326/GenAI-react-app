import { useState } from 'react';

export default function LoginForm({ onLogin, error }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin({ username: username.trim(), password });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-8 rounded-3xl border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-black/30 backdrop-blur">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Daily Task Tracker</p>
          <h1 className="text-3xl font-semibold text-white">Welcome back</h1>
          <p className="text-slate-400">
            Login with your account to view and manage your daily tasks. Use the built-in admin/user accounts for now.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-300" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
              placeholder="admin or user"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-300" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
              placeholder="admin or user"
            />
          </div>

          {error && (
            <div className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-200 ring-1 ring-red-500/20">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-2xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Sign in
          </button>
        </form>

        <div className="rounded-2xl border border-slate-800 bg-slate-800/80 p-4 text-sm text-slate-300">
          <p className="font-medium text-slate-100">Test accounts</p>
          <div className="mt-3 grid gap-2 text-slate-400">
            <p>
              <span className="font-semibold text-slate-100">Admin:</span> admin / admin
            </p>
            <p>
              <span className="font-semibold text-slate-100">User:</span> user / user
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
