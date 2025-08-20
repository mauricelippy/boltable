import React, { useState } from 'react';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';
import { animationOptions } from '../../types/animationOptions';
import Button from '../UI/Button';
import AnimationPreview from '../UI/AnimationPreview';

const AnimationsSection: React.FC = () => {
  const { selectedAnimations, setSelectedAnimations, setCurrentStep } = useBoltBuilder();
  const [hoveredAnimation, setHoveredAnimation] = useState<string | null>(null);

  const handleSelectAnimation = (animationId: string) => {
    setSelectedAnimations(prev => {
      const isSelected = prev.some(a => a === animationId);
      if (isSelected) {
        return prev.filter(a => a !== animationId);
      }
      return [...prev, animationId];
    });
  };

  const handleContinue = () => {
    setCurrentStep('preview');
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-1 text-white">UI/UX Animations</h2>
        <p className="text-gray-300 text-sm">Select the animations you want to include in your design.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {animationOptions.map((animation) => {
          const Icon = animation.icon;
          const isSelected = selectedAnimations.includes(animation.id);
          const isHovered = hoveredAnimation === animation.id;

          return (
            <div
              key={animation.id}
              onClick={() => handleSelectAnimation(animation.id)}
              onMouseEnter={() => setHoveredAnimation(animation.id)}
              onMouseLeave={() => setHoveredAnimation(null)}
              className={`
                relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer
                ${isSelected ? 'ring-2 ring-teal-500 scale-[1.02]' : 'hover:scale-[1.02]'}
              `}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20" />
              
              <div className="relative p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="w-8 h-8 text-teal-500/80" />
                  <h3 className="text-lg font-bold text-white">{animation.title}</h3>
                </div>

                <p className="text-sm text-gray-300 mb-4">{animation.description}</p>

                <div className="aspect-video bg-black/20 rounded-lg overflow-hidden">
                  <AnimationPreview 
                    type={animation.id} 
                    isActive={isHovered || isSelected}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between pt-8">
        <Button
          onClick={() => setCurrentStep('visuals')}
          className="border border-white/20 bg-white/5 text-white hover:bg-white/10"
        >
          Back to Visuals
        </Button>

        <Button
          onClick={handleContinue}
          className="bg-teal-600 hover:bg-teal-700 text-white"
        >
          Continue to Preview
        </Button>
      </div>
    </div>
  );
};

export default AnimationsSection;