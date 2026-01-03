
import React from 'react';
import { Project, ProjectCategory } from '../types';
import ProjectCard from '../components/ProjectCard';

const FEATURED_PROJECTS: Project[] = [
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
  }
];

interface HomeProps {
  onExplore: () => void;
}

const Home: React.FC<HomeProps> = ({ onExplore }) => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path fill="#4F46E5" d="M47.1,-63.1C60.1,-55.4,69.1,-41.3,73.1,-26.4C77.1,-11.5,76,4.3,71.4,19C66.8,33.7,58.7,47.4,46.7,56.8C34.7,66.3,18.8,71.6,2.2,68.5C-14.4,65.4,-31.7,53.9,-44.6,40.8C-57.5,27.7,-66,13,-68.2,-2.9C-70.4,-18.8,-66.3,-35.8,-55.7,-46.8C-45.1,-57.8,-28.1,-62.8,-11.9,-61.2C4.3,-59.6,20.5,-51.4,35.2,-57.2C40.1,-59.1,44.1,-65,47.1,-63.1Z" transform="translate(100 100)" />
            </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
              Travel with <span className="gradient-text">Purpose</span> <br />
              Across Egypt
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Connect with verified local NGOs, schools, and sustainable initiatives. Help communities grow while discovering the authentic Egypt beyond the pyramids.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={onExplore}
                className="w-full sm:w-auto bg-venturer-gradient text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all shadow-xl shadow-blue-200"
              >
                Find Your Project
              </button>
              <button className="w-full sm:w-auto bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all">
                How it Works
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-extrabold text-blue-600 mb-1">500+</div>
              <div className="text-slate-500 font-medium">Volunteers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-extrabold text-blue-600 mb-1">120+</div>
              <div className="text-slate-500 font-medium">Verified Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-extrabold text-blue-600 mb-1">12k+</div>
              <div className="text-slate-500 font-medium">Impact Hours</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-extrabold text-blue-600 mb-1">24/7</div>
              <div className="text-slate-500 font-medium">Local Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Popular Opportunities</h2>
              <p className="text-slate-600">Hand-picked experiences with the highest local impact.</p>
            </div>
            <button 
              onClick={onExplore}
              className="mt-6 md:mt-0 text-blue-600 font-bold hover:underline"
            >
              View All Projects <i className="fa-solid fa-arrow-right ml-1"></i>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} onClick={() => {}} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose Venturers?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We solve common volunteering hurdles so you can focus on making an impact.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Verified Local Projects', icon: 'fa-shield-check', desc: 'Every project is personally vetted for safety, impact, and transparency.' },
              { title: 'Safe & Organized', icon: 'fa-map-location-dot', desc: 'Full orientation, airport pickups, and 24/7 local coordinators provided.' },
              { title: 'Community Driven', icon: 'fa-people-group', desc: 'Join a vibrant community of like-minded travelers and locals.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:-translate-y-2 transition-transform">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                  <i className={`fa-solid ${item.icon} text-2xl text-blue-600`}></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
