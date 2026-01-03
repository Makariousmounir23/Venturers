
import React from 'react';
import { User, UserRole } from '../types';

interface NavbarProps {
  onNavigate: (view: string) => void;
  currentView: string;
  user: User | null;
  onLogout: () => void;
  onToggleRole: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView, user, onLogout, onToggleRole }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-8 h-8 bg-venturer-gradient rounded-lg flex items-center justify-center mr-2 shadow-lg">
                <i className="fa-solid fa-v text-white font-bold"></i>
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">VENTURERS</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onNavigate('explore')}
              className={`${currentView === 'explore' ? 'text-blue-600' : 'text-slate-600'} hover:text-blue-600 font-medium transition-colors`}
            >
              Explore
            </button>
            
            {user?.role === UserRole.HOST ? (
               <button 
                onClick={() => onNavigate('submit')}
                className={`${currentView === 'submit' ? 'text-blue-600' : 'text-slate-600'} hover:text-blue-600 font-medium transition-colors`}
              >
                Host Project
              </button>
            ) : (
              <button 
                onClick={() => onNavigate('how-it-works')}
                className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
              >
                How It Works
              </button>
            )}

            {user ? (
              <div className="flex items-center space-x-4 border-l border-slate-200 pl-8">
                <button 
                  onClick={onToggleRole}
                  className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-bold hover:bg-slate-200 transition-all uppercase tracking-wider"
                >
                  Switch to {user.role === UserRole.VOLUNTEER ? 'Host' : 'Volunteer'}
                </button>
                <div 
                  onClick={() => onNavigate('profile')}
                  className={`w-9 h-9 rounded-full cursor-pointer ring-2 ring-offset-2 transition-all ${currentView === 'profile' ? 'ring-blue-500' : 'ring-transparent hover:ring-slate-300'}`}
                >
                  <img src={user.avatar} className="w-full h-full rounded-full object-cover" alt="User Profile" />
                </div>
              </div>
            ) : (
              <button 
                onClick={() => onNavigate('auth')}
                className="bg-venturer-gradient text-white px-6 py-2 rounded-full font-semibold hover:opacity-90 transition-all shadow-md shadow-blue-200"
              >
                Sign In
              </button>
            )}
          </div>
          
          <div className="md:hidden flex items-center">
            <button className="text-slate-600 p-2">
              <i className="fa-solid fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
