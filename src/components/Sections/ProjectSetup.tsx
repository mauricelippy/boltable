import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';
import Button from '../UI/Button';
import InfoModal from '../UI/InfoModal';
import DescriptionInfoModal from '../UI/DescriptionInfoModal';

const ProjectSetup: React.FC = () => {
  const { projectInfo, setProjectInfo, setCurrentStep } = useBoltBuilder();
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showDescriptionInfoModal, setShowDescriptionInfoModal] = useState(false);
  
  const [errors, setErrors] = useState<{
    name?: string;
    description?: string;
  }>({});
  
  const [showSuccess, setShowSuccess] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: {name?: string; description?: string} = {};
    
    if (!projectInfo.name.trim()) {
      newErrors.name = 'Please enter a project name';
    }
    
    if (!projectInfo.description.trim()) {
      newErrors.description = 'Please enter a project description';
    }
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setCurrentStep('layout');
      }, 1500);
    }
  };
  
  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-2xl font-bold text-white">Project Setup</h2>
        <button
          onClick={() => setShowInfoModal(true)}
          className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors group"
        >
          <Info size={18} className="text-purple-400 group-hover:text-purple-300 transition-colors" />
        </button>
      </div>
      
      {showSuccess && (
        <div className="bg-white/10 border-l-4 border-white/40 text-white p-4 mb-6 rounded animate-fade-in backdrop-blur-sm">
          <p>Project saved successfully!</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6 border border-white/20 relative z-10 space-y-6">
        <div>
          <label 
            htmlFor="project-name" 
            className="block text-sm font-medium text-gray-300 mb-1"
          >
            Project/Website Name *
          </label>
          <input
            id="project-name"
            type="text"
            value={projectInfo.name}
            onChange={(e) => setProjectInfo({...projectInfo, name: e.target.value})}
            className={`
              w-full px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white placeholder-gray-400
              focus:ring-2 focus:ring-white/25 focus:border-transparent
              transition-all duration-200
              ${errors.name ? 'border-red-500/50' : 'border-white/20'}
            `}
            placeholder="e.g. The Photography Co"
          />
          {errors.name && (
            <p className="text-red-400 text-sm mt-1">{errors.name}</p>
          )}
        </div>
        
        <div>
          <div className="flex items-center gap-2 mb-1">
            <label 
              htmlFor="project-description" 
              className="block text-sm font-medium text-gray-300"
            >
              Project Description *
            </label>
            <button
              type="button"
              onClick={() => setShowDescriptionInfoModal(true)}
              className="p-1 rounded-full bg-white/10 hover:bg-white/20 transition-colors group"
            >
              <Info size={16} className="text-purple-400 group-hover:text-purple-300 transition-colors" />
            </button>
          </div>
          <textarea
            id="project-description"
            value={projectInfo.description}
            onChange={(e) => setProjectInfo({...projectInfo, description: e.target.value})}
            rows={4}
            className={`
              w-full px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white placeholder-gray-400
              focus:ring-2 focus:ring-white/25 focus:border-transparent
              transition-all duration-200
              ${errors.description ? 'border-red-500/50' : 'border-white/20'}
            `}
            placeholder="A website to showcase my photography portfolio"
          />
          {errors.description && (
            <p className="text-red-400 text-sm mt-1">{errors.description}</p>
          )}
        </div>

        <div>
          <label 
            htmlFor="project-type" 
            className="block text-sm font-medium text-gray-300 mb-1"
          >
            Type of Project
          </label>
          <select
            id="project-type"
            value={projectInfo.type}
            onChange={(e) => setProjectInfo({...projectInfo, type: e.target.value})}
            className="
              w-full px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white
              focus:ring-2 focus:ring-white/25 focus:border-transparent
              transition-all duration-200
            "
          >
            <option value="Website">Website</option>
            <option value="Web App">Web App</option>
            <option value="Mobile App">Mobile App</option>
            <option value="Dashboard">Dashboard</option>
          </select>
        </div>
        
        <div>
          <label 
            htmlFor="website-purpose" 
            className="block text-sm font-medium text-gray-300 mb-1"
          >
            Purpose
          </label>
          <select
            id="website-purpose"
            value={projectInfo.purpose}
            onChange={(e) => setProjectInfo({...projectInfo, purpose: e.target.value})}
            className="
              w-full px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white
              focus:ring-2 focus:ring-white/25 focus:border-transparent
              transition-all duration-200
            "
          >
            <option value="Portfolio">Portfolio</option>
            <option value="Business">Business</option>
            <option value="E-commerce">E-commerce</option>
            <option value="Personal">Personal</option>
            <option value="Blog">Blog</option>
            <option value="Social Media">Social Media</option>
            <option value="Education">Education</option>
            <option value="News and Entertainment">News and Entertainment</option>
            <option value="Events">Events</option>
          </select>
        </div>
        
        <div className="flex justify-end pt-4">
          <Button type="submit">
            Save & Continue
          </Button>
        </div>
      </form>

      <InfoModal 
        isOpen={showInfoModal}
        onClose={() => setShowInfoModal(false)}
      />

      <DescriptionInfoModal
        isOpen={showDescriptionInfoModal}
        onClose={() => setShowDescriptionInfoModal(false)}
      />
    </div>
  );
};

export default ProjectSetup;