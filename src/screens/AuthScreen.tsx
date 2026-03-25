import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Brain } from 'lucide-react';

export function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = useStore((state) => state.login);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login(email);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white h-full p-8 justify-center">
      <div className="flex justify-center mb-8">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
          <Brain className="text-white" size={32} />
        </div>
      </div>
      
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
        {isLogin ? 'Welcome back' : 'Create account'}
      </h1>
      <p className="text-center text-gray-500 mb-8">
        {isLogin ? 'Enter your details to access your insights.' : 'Start discovering your behavioral patterns.'}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
            placeholder="you@example.com"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
            placeholder="••••••••"
            required
            minLength={8}
          />
        </div>

        {isLogin && (
          <div className="flex justify-end">
            <button type="button" className="text-sm text-blue-600 font-medium">Forgot password?</button>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-gray-900 text-white rounded-xl py-4 font-semibold text-lg mt-4 active:scale-95 transition-transform"
        >
          {isLogin ? 'Sign In' : 'Sign Up'}
        </button>
      </form>

      <div className="mt-8 text-center">
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-gray-500 font-medium"
        >
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span className="text-blue-600">{isLogin ? 'Sign up' : 'Sign in'}</span>
        </button>
      </div>
    </div>
  );
}
