import React, { useState } from 'react';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';
import { functionalityOptions } from '../../types/options';
import Button from '../UI/Button';
import { Check, ChevronRight } from 'lucide-react';
import FeaturePopup from '../UI/FeaturePopup';

interface PopupState {
  isOpen: boolean;
  option: typeof functionalityOptions[0] | null;
}

const FunctionalitySection: React.FC = () => {
  const { selectedFunctionality, setSelectedFunctionality, setCurrentStep } = useBoltBuilder();
  const [popup, setPopup] = useState<PopupState>({ isOpen: false, option: null });
  
  const handleToggleFunctionality = (funcId: string) => {
    const func = functionalityOptions.find(f => f.id === funcId);
    if (!func) return;
    
    setSelectedFunctionality(prev => {
      // For functionality tiers, ensure only one can be selected
      if (func.category === 'functionality') {
        const withoutTiers = prev.filter(item => !item.tier); // Keep only technical requirements
        return [...withoutTiers, func];
      }
      
      // For technical requirements, allow multiple selections
      const isAlreadySelected = prev.some(item => item.id === funcId);
      if (isAlreadySelected) {
        return prev.filter(item => item.id !== funcId);
      }
      return [...prev, func];
    });
  };

  const handleShowDetails = (e: React.MouseEvent, option: typeof functionalityOptions[0]) => {
    e.stopPropagation();
    setPopup({ isOpen: true, option });
  };
  
  const handleContinue = () => {
    setCurrentStep('visuals');
  };

  const tiers = ['basic', 'standard', 'advanced', 'enterprise'];
  const functionalityTiers = functionalityOptions.filter(f => f.category === 'functionality');
  const technicalRequirements = functionalityOptions.filter(f => f.category === 'technical');
  
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-1 text-white">Functionality</h2>
        <p className="text-gray-300 text-sm">Select a functionality tier and technical requirements for your project.</p>
      </div>
      
      {/* Functionality Tiers */}
      <div>
        <h3 className="text-xl font-semibold mb-2 text-white/90">Functionality</h3>
        <p className="text-sm text-gray-400 mb-6">Choose one tier that best fits your needs</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier) => {
            const tierOption = functionalityTiers.find(f => f.tier === tier);
            if (!tierOption) return null;
            
            const isSelected = selectedFunctionality.some(f => f.id === tierOption.id);
            
            return (
              <div
                key={tier}
                onClick={() => handleToggleFunctionality(tierOption.id)}
                className={`
                  relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer group
                  ${isSelected ? 'ring-2 ring-teal-500 scale-[1.02]' : 'hover:scale-[1.02]'}
                `}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20" />
                
                <div className="relative p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-bold text-white">
                      {tier === 'basic' ? 'Basic Functionality' :
                       tier === 'standard' ? 'Standard Functionality' :
                       tier === 'advanced' ? 'Advanced Functionality' :
                       'Enterprise Functionality'}
                    </h4>
                    {isSelected && (
                      <div className="bg-teal-500/20 p-1 rounded-full">
                        <Check className="w-5 h-5 text-teal-500" />
                      </div>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-300 mb-4 flex-grow">{tierOption.description}</p>
                  
                  <button
                    onClick={(e) => handleShowDetails(e, tierOption)}
                    className="inline-flex items-center text-sm text-teal-400 hover:text-teal-300 transition-colors mt-auto"
                  >
                    View Features
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Technical Requirements */}
      <div>
        <h3 className="text-xl font-semibold mb-2 text-white/90">Technical Requirements</h3>
        <p className="text-sm text-gray-400 mb-6">Select multiple technical features as needed</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technicalRequirements.map((requirement) => {
            const isSelected = selectedFunctionality.some(f => f.id === requirement.id);
            
            return (
              <div
                key={requirement.id}
                onClick={() => handleToggleFunctionality(requirement.id)}
                className={`
                  relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer group
                  ${isSelected ? 'ring-2 ring-teal-500 scale-[1.02]' : 'hover:scale-[1.02]'}
                `}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20" />
                
                <div className="relative p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-bold text-white">{requirement.title}</h4>
                    {isSelected && (
                      <div className="bg-teal-500/20 p-1 rounded-full">
                        <Check className="w-5 h-5 text-teal-500" />
                      </div>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-300 mb-4 flex-grow">{requirement.description}</p>
                  
                  <button
                    onClick={(e) => handleShowDetails(e, requirement)}
                    className="inline-flex items-center text-sm text-teal-400 hover:text-teal-300 transition-colors mt-auto"
                  >
                    View Features
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="flex justify-between pt-8">
        <Button
          onClick={() => setCurrentStep('typography')}
          className="border border-white/20 bg-white/5 text-white hover:bg-white/10"
        >
          Back to Typography
        </Button>
        
        <Button
          onClick={handleContinue}
          className="bg-teal-600 hover:bg-teal-700 text-white"
        >
          Continue to Visuals
        </Button>
      </div>

      <FeaturePopup
        isOpen={popup.isOpen}
        onClose={() => setPopup({ isOpen: false, option: null })}
        title={popup.option?.title || ''}
        description={popup.option?.description || ''}
        features={popup.option?.features || []}
        tier={popup.option?.tier}
      />
    </div>
  );
};

export default FunctionalitySection;