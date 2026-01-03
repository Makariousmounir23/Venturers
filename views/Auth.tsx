
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
  onNavigateHome: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin, onNavigateHome }) => {
  const [isSignUp, setIsSignUp] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: name || 'Volunteering Explorer',
      email: email,
      role: UserRole.VOLUNTEER,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email || 'user'}`,
      skills: ['Social Media', 'Content Writing'],
      interests: ['Animal Welfare', 'Education'],
      pastProjects: []
    };
    onLogin(mockUser);
    onNavigateHome();
  };

  return (
    <div className="max-w-md mx-auto py-20 px-4">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-venturer-gradient h-2" />
        <div className="p-10">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
              {isSignUp ? 'Join Venturers' : 'Welcome Back'}
            </h1>
            <p className="text-slate-500">Become part of Egypt's social impact network.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp && (
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
              <input 
                type="email" 
                required
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
              <input 
                type="password" 
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-venturer-gradient text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-blue-200 mt-4 hover:opacity-90 transition-all"
            >
              {isSignUp ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-slate-500">{isSignUp ? 'Already have an account?' : "Don't have an account?"}</span>
            <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="ml-2 text-blue-600 font-bold hover:underline"
            >
                {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
