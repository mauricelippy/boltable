import React, { useState } from 'react';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';
import { colorThemeOptions } from '../../types/options';
import { Sun, Moon, Sparkles, Circle, Leaf, Code, Palette, Star } from 'lucide-react';
import Button from '../UI/Button';
import ColorDistributionChart from '../UI/ColorDistributionChart';

const ColorThemeSection: React.FC = () => {
  const { selectedColorTheme, setSelectedColorTheme, setCurrentStep, getCompatibleOptions } = useBoltBuilder();
  const [customColors, setCustomColors] = useState(['#FFFFFF', '#000000', '#808080']);
  
  const compatibleColors = getCompatibleOptions('colors');
  
  const handleSelectTheme = (themeId: string) => {
    const theme = compatibleColors.find(theme => theme.id === themeId);
    if (theme?.isCustom) {
      setSelectedColorTheme({
        ...theme,
        colors: customColors
      });
    } else {
      setSelectedColorTheme(theme || null);
    }
  };
  
  const handleColorChange = (index: number, color: string) => {
    const newColors = [...customColors];
    newColors[index] = color;
    setCustomColors(newColors);
    
    if (selectedColorTheme?.isCustom) {
      setSelectedColorTheme({
        ...selectedColorTheme,
        colors: newColors
      });
    }
  };
  
  const getThemeIcon = (themeId: string) => {
    const iconClass = "w-8 h-8 text-gray-400";
    switch (themeId) {
      case 'custom-theme':
        return <Palette className={iconClass} />;
      case 'light-modern':
        return <Sun className={iconClass} />;
      case 'dark-professional':
        return <Moon className={iconClass} />;
      case 'vibrant-creative':
        return <Sparkles className={iconClass} />;
      case 'minimalist':
        return <Circle className={iconClass} />;
      case 'organic-natural':
        return <Leaf className={iconClass} />;
      case 'tech-digital':
        return <Code className={iconClass} />;
      default:
        return null;
    }
  };

  const isCompatible = (themeId: string) => {
    return compatibleColors.slice(0, 3).some(theme => theme.id === themeId);
  };
  
  const handleContinue = () => {
    if (selectedColorTheme) {
      setCurrentStep('typography');
    }
  };
  
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-1 text-white">Choose Your Color Theme</h2>
        <p className="text-gray-300 text-sm">Select a color palette that matches your vision. <Star className="inline w-4 h-4 text-yellow-500" /> indicates recommended options.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {compatibleColors.map((theme) => (
          <div
            key={theme.id}
            onClick={() => handleSelectTheme(theme.id)}
            className={`
              relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer
              ${selectedColorTheme?.id === theme.id ? 'ring-2 ring-teal-500 scale-[1.02]' : 'hover:scale-[1.02]'}
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20" />
            
            <div className="relative p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  {getThemeIcon(theme.id)}
                  {isCompatible(theme.id) && (
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  )}
                </div>
                <div className="flex gap-2">
                  {theme.isCustom ? (
                    customColors.map((color, index) => (
                      <div key={index} className="relative group">
                        <input
                          type="color"
                          value={color}
                          onChange={(e) => handleColorChange(index, e.target.value)}
                          className="w-6 h-6 rounded-full ring-2 ring-white/20 cursor-pointer opacity-0 absolute inset-0"
                          onClick={(e) => e.stopPropagation()}
                        />
                        <div 
                          className="w-6 h-6 rounded-full ring-2 ring-white/20"
                          style={{ backgroundColor: color }}
                        />
                      </div>
                    ))
                  ) : (
                    theme.colors.map((color, index) => (
                      <div 
                        key={index}
                        className="w-6 h-6 rounded-full ring-2 ring-white/20"
                        style={{ backgroundColor: color }}
                      />
                    ))
                  )}
                </div>
              </div>
              
              <h3 className="text-lg font-bold mb-1 text-white">{theme.title}</h3>
              <p className="text-gray-300 text-sm">{theme.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Color Distribution Preview */}
      {selectedColorTheme && (
        <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6 border border-white/20">
          <h3 className="text-lg font-semibold mb-4 text-white">Color Distribution Preview</h3>
          <ColorDistributionChart 
            colors={selectedColorTheme.colors}
            distribution={selectedColorTheme.distribution}
          />
        </div>
      )}
      
      <div className="flex justify-between pt-8">
        <Button
          onClick={() => setCurrentStep('design-style')}
          className="border border-white/20 bg-white/5 text-white hover:bg-white/10"
        >
          Back to Design Style
        </Button>
        
        <Button
          onClick={handleContinue}
          disabled={!selectedColorTheme}
          className={`
            ${selectedColorTheme ? 'bg-teal-600 hover:bg-teal-700 text-white' : 'bg-gray-200 text-gray-500'}
          `}
        >
          Continue to Typography
        </Button>
      </div>
    </div>
  );
};

export default ColorThemeSection;