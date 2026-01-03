
import React, { useState, useEffect } from 'react';
import { Project, ProjectCategory, User } from '../types';
import ProjectCard from '../components/ProjectCard';
import { matchProjects } from '../services/geminiService';

const ALL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Eco-Farming in Luxor',
    description: 'Help local farmers implement sustainable irrigation techniques and organic pest control in the historical valley.',
    location: 'Luxor, Egypt',
    category: ProjectCategory.AGRICULTURE,
    imageUrl: 'https://images.unsplash.com/photo-1595152230551-0975669527e0?q=80&w=2070&auto=format&fit=crop',
    verified: true,
    minDuration: '2 weeks',
    availableSlots: 4,
    rating: 4.8,
    tags: ['Sustainable', 'Outdoors']
  },
  {
    id: '2',
    title: 'Education for All - Cairo Slums',
    description: 'Provide English and IT literacy classes for underprivileged children in the heart of Cairo.',
    location: 'Cairo, Egypt',
    category: ProjectCategory.EDUCATION,
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop',
    verified: true,
    minDuration: '1 month',
    availableSlots: 2,
    rating: 4.9,
    tags: ['Teaching', 'Urban']
  },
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
  },
  {
    id: '4',
    title: 'Dahab Community Arts',
    description: 'Work with local artists to renovate community centers with murals and craft workshops for youth.',
    location: 'Dahab, Egypt',
    category: ProjectCategory.COMMUNITY_DEV,
    imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=2070&auto=format&fit=crop',
    verified: true,
    minDuration: '3 weeks',
    availableSlots: 5,
    rating: 4.6,
    tags: ['Arts', 'Youth']
  },
  {
    id: '5',
    title: 'Alexandria School Support',
    description: 'Support local teachers in Alexandria by assisting with sports and arts programs.',
    location: 'Alexandria, Egypt',
    category: ProjectCategory.EDUCATION,
    imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop',
    verified: false,
    minDuration: '2 months',
    availableSlots: 3,
    rating: 4.5,
    tags: ['Teaching', 'Alex']
  },
  {
    id: '6',
    title: 'Sinai Desert Healthcare',
    description: 'Mobile medical units for Bedouin communities in the South Sinai desert.',
    location: 'Sinai, Egypt',
    category: ProjectCategory.HEALTHCARE,
    imageUrl: 'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=2070&auto=format&fit=crop',
    verified: true,
    minDuration: '2 weeks',
    availableSlots: 2,
    rating: 5.0,
    tags: ['Medical', 'Remote']
  }
];

interface ExploreProps {
  user: User | null;
}

const Explore: React.FC<ExploreProps> = ({ user }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Smart Match State
  const [isMatchModalOpen, setIsMatchModalOpen] = useState(false);
  const [matchingSkills, setMatchingSkills] = useState('');
  const [matchingInterests, setMatchingInterests] = useState('');
  const [isMatching, setIsMatching] = useState(false);
  const [matchingResult, setMatchingResult] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setMatchingSkills(user.skills.join(', '));
      setMatchingInterests(user.interests.join(', '));
    }
  }, [user]);

  const handleSmartMatch = async () => {
    if (!matchingSkills || !matchingInterests) {
      alert("Please enter both skills and interests for a better match!");
      return;
    }
    setIsMatching(true);
    const result = await matchProjects(matchingInterests, matchingSkills);
    setMatchingResult(result);
    setIsMatching(false);
  };

  const filteredProjects = ALL_PROJECTS.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900">Explore <span className="gradient-text">Impact</span></h1>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative flex-1 sm:w-64">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input 
              type="text" 
              placeholder="Search by city or skill..." 
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none cursor-pointer"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {Object.values(ProjectCategory).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.length > 0 ? (
          filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} onClick={() => {}} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="text-6xl text-slate-200 mb-4">
              <i className="fa-solid fa-folder-open"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-600">No projects found matching your criteria.</h3>
            <button 
                onClick={() => {setSearchTerm(''); setSelectedCategory('All');}}
                className="mt-4 text-blue-600 font-bold hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Smart Match Modal */}
      {isMatchModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <i className="fa-solid fa-sparkles text-blue-600"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">AI Impact Matcher</h2>
                </div>
                <button 
                  onClick={() => { setIsMatchModalOpen(false); setMatchingResult(null); }}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <i className="fa-solid fa-xmark text-xl"></i>
                </button>
              </div>

              {!matchingResult ? (
                <div className="space-y-6">
                  <p className="text-slate-600 text-sm">Tell Gemini what you're good at and what you care about. We'll find the perfect projects in Egypt for you.</p>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">My Skills</label>
                    <textarea 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]"
                      placeholder="e.g. Graphic design, Teaching English, First aid, Construction..."
                      value={matchingSkills}
                      onChange={(e) => setMatchingSkills(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">My Interests</label>
                    <textarea 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]"
                      placeholder="e.g. Ocean conservation, Rural development, Children's education..."
                      value={matchingInterests}
                      onChange={(e) => setMatchingInterests(e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={handleSmartMatch}
                    disabled={isMatching}
                    className="w-full bg-venturer-gradient text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-blue-200 flex items-center justify-center gap-3 hover:opacity-90 transition-all disabled:opacity-50"
                  >
                    {isMatching ? (
                      <>
                        <i className="fa-solid fa-circle-notch fa-spin"></i>
                        Searching Projects...
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-wand-magic-sparkles"></i>
                        Find My Match
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="animate-in slide-in-from-bottom-4 duration-500">
                  <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl mb-8 max-h-[400px] overflow-y-auto custom-scrollbar">
                    <h3 className="text-blue-800 font-bold mb-4 flex items-center gap-2">
                      <i className="fa-solid fa-robot"></i>
                      Gemini's Recommendations:
                    </h3>
                    <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">
                      {matchingResult}
                    </div>
                  </div>
                  <button 
                    onClick={() => setMatchingResult(null)}
                    className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-200 transition-all"
                  >
                    Try Another Search
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating Match Assistant FAB */}
      <div className="fixed bottom-8 right-8 z-40 group">
        <div className="absolute bottom-full right-0 mb-4 w-72 bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all pointer-events-none">
            <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-robot text-blue-600"></i>
                </div>
                <div className="text-sm font-bold text-slate-900 leading-tight">Gemini Matching</div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Not sure where to start? Tell me about your skills and I'll find your perfect impact match.
            </p>
            <button 
              onClick={() => setIsMatchModalOpen(true)}
              className="w-full bg-venturer-gradient text-white py-2 rounded-xl text-xs font-bold shadow-lg pointer-events-auto"
            >
                Try Smart Match
            </button>
        </div>
        <button 
          onClick={() => setIsMatchModalOpen(true)}
          className="w-16 h-16 bg-venturer-gradient text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        >
            <i className="fa-solid fa-sparkles text-2xl"></i>
        </button>
      </div>
    </div>
  );
};

export default Explore;
