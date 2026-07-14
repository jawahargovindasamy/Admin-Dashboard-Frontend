import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, BookOpenCheck, Loader2 } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setLoading(true);

    try {
      await login(email, password);
    } catch (err) {
      setFormError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-900 px-4 overflow-hidden">
      
      {/* Background visual blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="w-full max-w-md relative z-10">
        
        {/* Logo Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-500/20 mb-4 border border-blue-400/20">
            <BookOpenCheck className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Klariti LMS</h1>
          <p className="text-sm text-slate-400 mt-1 font-medium">Administration Portal Sign In</p>
        </div>

        {/* Card */}
        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/60 rounded-3xl p-8 shadow-2xl">
          
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Error Message */}
            {formError && (
              <div className="p-3 text-xs font-semibold text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl">
                {formError}
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 tracking-wide uppercase">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  required
                  placeholder="admin@klariti.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-slate-750 bg-slate-900/60 pl-12 pr-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-500 hover:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 tracking-wide uppercase">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-slate-750 bg-slate-900/60 pl-12 pr-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-500 hover:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all outline-none"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4.5 w-4.5 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>

          </form>

          {/* Quick login details for evaluators */}
          <div className="mt-8 pt-6 border-t border-slate-700/50">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center mb-3">Evaluation Credentials</p>
            <div className="bg-slate-900/40 rounded-xl p-3 border border-slate-750 flex flex-col gap-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-semibold">Email:</span>
                <span className="text-slate-300 font-mono">admin@klariti.com</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-semibold">Password:</span>
                <span className="text-slate-300 font-mono">admin123</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Login;
