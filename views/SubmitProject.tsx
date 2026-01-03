
import React, { useState } from 'react';
import { verifyProjectContent } from '../services/geminiService';

const SubmitProject: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Community Development',
    location: '',
    description: '',
  });
  const [isVerifying, setIsVerifying] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleVerify = async () => {
    if (!formData.title || !formData.description) {
      alert("Please enter a title and description first.");
      return;
    }
    setIsVerifying(true);
    const result = await verifyProjectContent(formData.title, formData.description);
    setAiFeedback(result);
    setIsVerifying(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
          <i className="fa-solid fa-check"></i>
        </div>
        <h2 className="text-3xl font-bold mb-4">Application Submitted!</h2>
        <p className="text-slate-600 mb-8">
          Our team is now reviewing your project. We'll reach out within 48 hours for the verification meeting.
        </p>
        <button 
            onClick={() => window.location.reload()}
            className="bg-venturer-gradient text-white px-8 py-3 rounded-xl font-bold shadow-lg"
        >
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-3">Host a Project</h1>
        <p className="text-slate-600">Share your impact with the world. Join Egypt's most trusted network.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-blue-600 p-6 text-white flex items-center">
            <i className="fa-solid fa-sparkles mr-3"></i>
            <span className="text-sm font-medium opacity-90">AI-Powered Verification: Gemini 3 checks your submission for clarity and impact.</span>
        </div>
        
        <form className="p-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Project Title</label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="e.g. Nile River Cleanup Initiative"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option>Community Development</option>
                <option>Education</option>
                <option>Environment</option>
                <option>Healthcare</option>
                <option>Agriculture</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Location (City/Region)</label>
            <input 
              type="text" 
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g. Aswan, Upper Egypt"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Detailed Description</label>
            <textarea 
              rows={5}
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="Describe your goals, activities, and what volunteers will do..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="flex flex-col gap-4">
            <button 
              type="button"
              onClick={handleVerify}
              disabled={isVerifying}
              className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center"
            >
              {isVerifying ? (
                <>
                  <i className="fa-solid fa-circle-notch fa-spin mr-2"></i>
                  Gemini is analyzing...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                  Optimize with AI Assistant
                </>
              )}
            </button>

            {aiFeedback && (
              <div className={`p-4 rounded-2xl border ${aiFeedback.score > 7 ? 'bg-green-50 border-green-100' : 'bg-orange-50 border-orange-100'}`}>
                <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-slate-800">Gemini Score: {aiFeedback.score}/10</span>
                    <i className={`fa-solid ${aiFeedback.score > 7 ? 'fa-circle-check text-green-500' : 'fa-triangle-exclamation text-orange-500'}`}></i>
                </div>
                <p className="text-sm text-slate-600 italic">"{aiFeedback.feedback}"</p>
                {aiFeedback.suggestedTitle && (
                    <div className="mt-2 text-xs text-blue-600 font-medium cursor-pointer" onClick={() => setFormData({...formData, title: aiFeedback.suggestedTitle})}>
                        Suggest Title: {aiFeedback.suggestedTitle}
                    </div>
                )}
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-venturer-gradient text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-blue-200 hover:opacity-90 transition-all"
            >
              Submit for Verification
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubmitProject;
