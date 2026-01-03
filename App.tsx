
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './views/Home';
import Explore from './views/Explore';
import SubmitProject from './views/SubmitProject';
import Profile from './views/Profile';
import Auth from './views/Auth';
import { User, UserRole } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage if exists
  useEffect(() => {
    const savedUser = localStorage.getItem('venturer_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('venturer_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('venturer_user');
    setCurrentView('home');
  };

  const handleUpdateUser = (updated: User) => {
    setUser(updated);
    localStorage.setItem('venturer_user', JSON.stringify(updated));
  };

  const toggleRole = () => {
    if (user) {
      const newRole = user.role === UserRole.VOLUNTEER ? UserRole.HOST : UserRole.VOLUNTEER;
      handleUpdateUser({ ...user, role: newRole });
    }
  };

  const renderView = () => {
    switch(currentView) {
      case 'home':
        return <Home onExplore={() => setCurrentView('explore')} />;
      case 'explore':
        return <Explore user={user} />;
      case 'submit':
        return <SubmitProject />;
      case 'profile':
        return user ? <Profile user={user} onUpdateUser={handleUpdateUser} onLogout={handleLogout} /> : <Home onExplore={() => setCurrentView('explore')} />;
      case 'auth':
        return <Auth onLogin={handleLogin} onNavigateHome={() => setCurrentView('home')} />;
      default:
        return <Home onExplore={() => setCurrentView('explore')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        onNavigate={setCurrentView} 
        currentView={currentView} 
        user={user} 
        onLogout={handleLogout}
        onToggleRole={toggleRole}
      />
      
      <main className="flex-grow">
        {renderView()}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-venturer-gradient rounded-lg flex items-center justify-center mr-2">
                    <i className="fa-solid fa-v text-white font-bold"></i>
                </div>
                <span className="text-xl font-extrabold text-white tracking-tight">VENTURERS</span>
              </div>
              <p className="text-sm leading-relaxed mb-6">
                Connecting world-changers with meaningful local initiatives across the land of the Pharaohs.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-white transition-colors"><i className="fa-brands fa-instagram text-xl"></i></a>
                <a href="#" className="hover:text-white transition-colors"><i className="fa-brands fa-linkedin text-xl"></i></a>
                <a href="#" className="hover:text-white transition-colors"><i className="fa-brands fa-facebook text-xl"></i></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">For Volunteers</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">How it Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Group Opportunities</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety Protocols</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Matchmaking</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">For Partners</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">NGO Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Verification Process</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Impact Reporting</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Newsletter</h4>
              <p className="text-sm mb-4">Stay updated with new impactful stories and projects.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-slate-800 border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  <i className="fa-solid fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs">
            <p>© 2024 Venturers Social Impact. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Code of Conduct</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
