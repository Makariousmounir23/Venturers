
import React, { useState } from 'react';
import { User, UserRole, Project, ProjectCategory } from '../types';

interface ProfileProps {
  user: User;
  onUpdateUser: (updated: User) => void;
  onLogout: () => void;
}

// Mock saved projects
const MOCK_SAVED_PROJECTS: Project[] = [
  {
    id: '3',
    title: 'Red Sea Marine Conservation',
    description: 'Join professional divers in monitoring coral health and conducting beach cleanup operations in Hurghada.',
    location: 'Hurghada, Egypt',
    category: ProjectCategory.ENVIRONMENT,
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop',
    verified: true,
    minDuration: '1 week',
    availableSlots: 6,
    rating: 4.7,
    tags: ['Ocean', 'Environment']
  }
];

const Profile: React.FC<ProfileProps> = ({ user, onUpdateUser, onLogout }) => {
  const [newSkill, setNewSkill] = useState('');
  const [newInterest, setNewInterest] = useState('');

  const addSkill = () => {
    if (newSkill.trim()) {
      onUpdateUser({ ...user, skills: [...user.skills, newSkill.trim()] });
      setNewSkill('');
    }
  };

  const addInterest = () => {
    if (newInterest.trim()) {
      onUpdateUser({ ...user, interests: [...user.interests, newInterest.trim()] });
      setNewInterest('');
    }
  };

  const removeItem = (type: 'skills' | 'interests', index: number) => {
    const list = [...user[type]];
    list.splice(index, 1);
    onUpdateUser({ ...user, [type]: list });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Sidebar - Profile Card */}
        <div className="w-full lg:w-1/3">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 text-center sticky top-24">
            <div className="relative inline-block mb-6">
                <img src={user.avatar} className="w-32 h-32 rounded-full object-cover border-4 border-blue-50 shadow-lg mx-auto" />
                <button className="absolute bottom-0 right-0 bg-white shadow-md rounded-full w-9 h-9 flex items-center justify-center text-slate-500 hover:text-blue-600">
                    <i className="fa-solid fa-camera text-sm"></i>
                </button>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-1">{user.name}</h2>
            <p className="text-slate-500 mb-6">{user.email}</p>
            
            <div className="flex justify-center gap-3 mb-8">
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${user.role === UserRole.VOLUNTEER ? 'bg-blue-100 text-blue-600' : 'bg-indigo-100 text-indigo-600'}`}>
                    {user.role}
                </span>
                <span className="bg-slate-100 text-slate-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    Member Since 2024
                </span>
            </div>

            <button 
                onClick={onLogout}
                className="w-full text-red-500 font-bold py-3 rounded-xl border border-red-100 hover:bg-red-50 transition-all flex items-center justify-center gap-2"
            >
                <i className="fa-solid fa-right-from-bracket"></i>
                Log Out
            </button>
          </div>
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-2/3 space-y-10">
          {/* Stats Section */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <div className="text-slate-500 text-sm mb-1 uppercase tracking-widest font-bold">Hours</div>
                <div className="text-3xl font-extrabold text-blue-600">42</div>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <div className="text-slate-500 text-sm mb-1 uppercase tracking-widest font-bold">Projects</div>
                <div className="text-3xl font-extrabold text-blue-600">3</div>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <div className="text-slate-500 text-sm mb-1 uppercase tracking-widest font-bold">Rating</div>
                <div className="text-3xl font-extrabold text-blue-600">5.0</div>
            </div>
          </div>

          {/* Skills & Interests */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-2">
                <i className="fa-solid fa-puzzle-piece text-blue-600"></i>
                Skills & Experience
            </h3>
            
            <div className="mb-8">
                <div className="flex gap-2 mb-4">
                    <input 
                        type="text"
                        placeholder="Add a skill (e.g. Teaching, Gardening)"
                        className="flex-1 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    />
                    <button onClick={addSkill} className="bg-slate-900 text-white px-6 rounded-xl font-bold">Add</button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {user.skills.map((skill, idx) => (
                        <span key={idx} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 group">
                            {skill}
                            <i onClick={() => removeItem('skills', idx)} className="fa-solid fa-xmark text-blue-300 hover:text-blue-600 cursor-pointer"></i>
                        </span>
                    ))}
                </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-2 pt-4 border-t border-slate-50">
                <i className="fa-solid fa-heart text-red-500"></i>
                Interests & Causes
            </h3>
            <div>
                <div className="flex gap-2 mb-4">
                    <input 
                        type="text"
                        placeholder="Add a cause (e.g. Animal Welfare)"
                        className="flex-1 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                        value={newInterest}
                        onChange={(e) => setNewInterest(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addInterest()}
                    />
                    <button onClick={addInterest} className="bg-slate-900 text-white px-6 rounded-xl font-bold">Add</button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {user.interests.map((interest, idx) => (
                        <span key={idx} className="bg-orange-50 text-orange-700 px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 group">
                            {interest}
                            <i onClick={() => removeItem('interests', idx)} className="fa-solid fa-xmark text-orange-300 hover:text-orange-600 cursor-pointer"></i>
                        </span>
                    ))}
                </div>
            </div>
          </div>

          {/* Past/Saved Projects */}
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center justify-between">
                <span>My Saved Projects</span>
                <span className="text-sm text-blue-600 hover:underline cursor-pointer font-bold">Manage All</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {MOCK_SAVED_PROJECTS.map(project => (
                    <div key={project.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden flex shadow-sm hover:shadow-md transition-all">
                        <img src={project.imageUrl} className="w-24 object-cover" />
                        <div className="p-4">
                            <h4 className="font-bold text-slate-900 text-sm mb-1">{project.title}</h4>
                            <p className="text-xs text-slate-500 mb-2">{project.location}</p>
                            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full uppercase tracking-tighter">
                                {project.category}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
