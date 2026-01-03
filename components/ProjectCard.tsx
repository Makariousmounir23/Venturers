
import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <div 
      onClick={() => onClick(project.id)}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 cursor-pointer group"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600 shadow-sm uppercase tracking-wider">
          {project.category}
        </div>
        {project.verified && (
          <div className="absolute top-4 right-4 bg-green-500 text-white w-7 h-7 rounded-full flex items-center justify-center shadow-md">
            <i className="fa-solid fa-check text-xs"></i>
          </div>
        )}
      </div>
      
      <div className="p-5">
        <div className="flex items-center text-slate-500 text-xs mb-2">
          <i className="fa-solid fa-location-dot mr-1"></i>
          {project.location}
          <span className="mx-2">•</span>
          <i className="fa-solid fa-clock mr-1"></i>
          Min. {project.minDuration}
        </div>
        
        <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-slate-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {project.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((n) => (
              <img 
                key={n} 
                src={`https://picsum.photos/seed/${project.id}${n}/32/32`} 
                className="w-8 h-8 rounded-full border-2 border-white" 
                alt="Volunteer"
              />
            ))}
            <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500">
              +12
            </div>
          </div>
          <span className="text-blue-600 font-bold text-sm">Join Project</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
