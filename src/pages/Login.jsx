import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { Check } from 'lucide-react';

export default function Login() {
  const { login, user } = useTasks();
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('Password123'); // Prefill default for easy demo
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }

    const result = login(email.trim(), password);
    if (!result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4 transition-colors duration-200">
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-8 max-w-md w-full shadow-lg space-y-6">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-600 dark:bg-indigo-500 text-white shadow-md shadow-indigo-100 dark:shadow-none">
            <Check size={26} strokeWidth={3.5} />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white font-sans mt-2">
            Welcome to TaskFlow
          </h1>
          <p className="text-sm text-slate-400 dark:text-slate-500">
            Simulated workspace for maya.chen@example.com
          </p>
        </div>

        {/* Error banner */}
        {error && (
          <div className="p-3.5 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/30 rounded-2xl text-xs text-red-600 dark:text-red-400 font-semibold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/65 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 dark:text-white transition text-sm font-medium"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/65 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 dark:text-white transition text-sm"
            />
          </div>

          {/* Login CTA */}
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white rounded-2xl text-sm font-bold shadow-md hover:shadow-lg active:scale-95 transition-all duration-100"
          >
            Log in
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-xs text-slate-400 dark:text-slate-500 leading-normal">
            For this demo, login inputs are prefilled. <br />
            Username: <code className="dark:bg-slate-900/60 dark:text-slate-400">maya.chen@example.com</code> <br />
            Password: <code className="dark:bg-slate-900/60 dark:text-slate-400">Password123</code>
          </p>
        </div>
      </div>
    </div>
  );
}
