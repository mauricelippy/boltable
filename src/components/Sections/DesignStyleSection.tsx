import React, { useState } from 'react';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';
import { designStyleOptions, visualEffectOptions } from '../../types/options';
import { Star, Sparkles, Palette, Layers, Zap } from 'lucide-react';
import Button from '../UI/Button';
import StyleBox from '../DesignStyles/StyleBox';

const DesignStyleSection: React.FC = () => {
  const { 
    selectedDesignStyle, 
    setSelectedDesignStyle, 
    selectedVisualEffects,
    setSelectedVisualEffects,
    setCurrentStep 
  } = useBoltBuilder();
  
  const [hoveredStyle, setHoveredStyle] = useState<string | null>(null);
  
  const handleSelectStyle = (styleId: string) => {
    const style = designStyleOptions.find(style => style.id === styleId);
    setSelectedDesignStyle(style || null);
  };

  const handleSelectVisualEffect = (effectId: string) => {
    const effect = visualEffectOptions.find(e => e.id === effectId);
    if (!effect) return;

    setSelectedVisualEffects(prev => {
      const isAlreadySelected = prev.some(e => e.id === effect.id);
      if (isAlreadySelected) {
        return prev.filter(e => e.id !== effect.id);
      } else {
        return [...prev, effect];
      }
    });
  };

  const getEffectIcon = (category: string) => {
    const iconClass = "w-6 h-6 text-white/80";
    switch (category) {
      case 'shadow':
        return <Layers className={iconClass} />;
      case 'blur':
        return <Sparkles className={iconClass} />;
      case 'gradient':
        return <Palette className={iconClass} />;
      case 'border':
        return <Zap className={iconClass} />;
      case 'animation':
        return <Zap className={iconClass} />;
      default:
        return <Sparkles className={iconClass} />;
    }
  };
  
  const handleContinue = () => {
    if (selectedDesignStyle) {
      setCurrentStep('color-theme');
    }
  };
  
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-1 text-white">Choose Your Design Style</h2>
        <p className="text-gray-300 text-sm">Select a design aesthetic and visual effects. This will influence color and font recommendations.</p>
      </div>


      {/* Design Styles */}
      <div>
        <h3 className="text-xl font-semibold mb-6 text-white/90">Design Aesthetics</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {designStyleOptions.map((style) => (
            <div
              key={style.id}
              onClick={() => handleSelectStyle(style.id)}
              onMouseEnter={() => setHoveredStyle(style.id)}
              onMouseLeave={() => setHoveredStyle(null)}
              className={`
                relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer group
                ${selectedDesignStyle?.id === style.id ? 'ring-2 ring-teal-500 scale-[1.02]' : 'hover:scale-[1.02]'}
              `}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20" />
              
              <div className="relative p-6">
                <div className="aspect-video mb-4">
                  <StyleBox type={style.id as any} />
                </div>
                
                <h3 className="text-lg font-bold mt-3 mb-1 text-white">{style.title}</h3>
                <p className="text-gray-300 text-xs leading-relaxed">{style.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Visual Effects */}
      <div>
        <h3 className="text-xl font-semibold mb-2 text-white/90">
          Visual Effects 
          <span className="text-sm font-normal text-white/60 ml-2">(Select Multiple)</span>
        </h3>
        <p className="text-gray-300 text-sm mb-6">Add depth and visual interest to your design</p>
        
        <div className="space-y-6">
          {/* Group effects by category */}
          {['border'].map(category => {
            const categoryEffects = visualEffectOptions.filter(effect => effect.category === category);
            if (categoryEffects.length === 0) return null;

            return (
              <div key={category}>
                <h4 className="text-lg font-semibold mb-4 text-white/80 capitalize flex items-center gap-2">
                  {getEffectIcon(category)}
                  {category} Effects
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {categoryEffects.map((effect) => (
                    <div
                      key={effect.id}
                      onClick={() => handleSelectVisualEffect(effect.id)}
                      className={`
                        relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer
                        ${selectedVisualEffects.some(e => e.id === effect.id) 
                          ? 'ring-2 ring-teal-500 scale-[1.02]' 
                          : 'hover:scale-[1.02]'
                        }
                      `}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20" />
                      
                      <div className="relative p-4">
                        <div className="w-full h-16 mb-3 rounded-lg overflow-hidden flex items-center justify-center relative">
                          {effect.category === 'border' ? (
                            <div className="relative flex items-center justify-center w-full h-full">
                              {effect.id === 'rounded-corners' && (
                                <div className="w-10 h-10 bg-white/30 border-2 border-white/60 rounded-lg transform hover:scale-110 transition-all duration-300" />
                              )}
                              {effect.id === 'pill-shape' && (
                                <div className="w-12 h-6 bg-white/30 border-2 border-white/60 rounded-full transform hover:scale-110 transition-all duration-300" />
                              )}
                            </div>
                          ) : (
                            <div 
                              className="w-8 h-8 bg-white/20 rounded transform hover:scale-110 transition-all duration-300"
                              style={effect.properties}
                            />
                          )}
                        </div>
                        <h4 className="text-sm font-semibold mb-1 text-white">{effect.title}</h4>
                        <p className="text-xs text-gray-300">{effect.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="flex justify-between pt-8">
        <Button
          onClick={() => setCurrentStep('layout')}
          className="border border-white/20 bg-white/5 text-white hover:bg-white/10"
        >
          Back to Layout
        </Button>
        
        <Button
          onClick={handleContinue}
          disabled={!selectedDesignStyle}
          className={`
            ${selectedDesignStyle ? 'bg-teal-600 hover:bg-teal-700 text-white' : 'bg-gray-200 text-gray-500'}
          `}
        >
          Continue to Color Theme
        </Button>
      </div>
    </div>
  );
};

export default DesignStyleSection;