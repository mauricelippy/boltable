import React from 'react';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';
import { visualOptions } from '../../types/options';
import Button from '../UI/Button';
import IconPreview from '../UI/IconPreview';
import IllustrationPreview from '../UI/IllustrationPreview';
import PatternPreview from '../UI/PatternPreview';

const VisualsSection: React.FC = () => {
  const { selectedVisuals, setSelectedVisuals, setCurrentStep } = useBoltBuilder();

  const handleSelectSubOption = (categoryId: string, subOptionId: string) => {
    setSelectedVisuals(prev => {
      // Remove any existing selection for this category
      const withoutCategory = prev.filter(v => v.id !== categoryId);
      // Add the new selection
      return [...withoutCategory, { id: categoryId, subOptionId }];
    });
  };

  const isSubOptionSelected = (categoryId: string, subOptionId: string) => {
    return selectedVisuals.some(v => v.id === categoryId && v.subOptionId === subOptionId);
  };

  const handleContinue = () => {
    setCurrentStep('animations');
  };

  const renderPreview = (type: string, subOption: any) => {
    switch (type) {
      case 'icon':
        return <IconPreview style={subOption.id} />;
      case 'illustration':
        return <IllustrationPreview style={subOption.id} />;
      case 'pattern':
        return <PatternPreview style={subOption.id} />;
      case 'image':
        return (
          <img 
            src={subOption.previewUrl} 
            alt={subOption.title}
            className="w-full h-full object-cover rounded-lg"
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-1 text-white">Choose Your Visuals</h2>
        <p className="text-gray-300 text-sm">Select one style for each visual element type.</p>
      </div>

      <div className="space-y-12">
        {visualOptions.map((category) => {
          const Icon = category.icon;
          
          return (
            <div key={category.id} className="space-y-6">
              <div className="flex items-center gap-4">
                <Icon className="w-8 h-8 text-white/80" />
                <div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                  <p className="text-sm text-gray-300">{category.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {category.subOptions.map((subOption) => (
                  <div
                    key={subOption.id}
                    onClick={() => handleSelectSubOption(category.id, subOption.id)}
                    className={`
                      relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer
                      ${isSubOptionSelected(category.id, subOption.id) 
                        ? 'ring-2 ring-teal-500 scale-[1.02]' 
                        : 'hover:scale-[1.02]'
                      }
                    `}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20" />
                    
                    <div className="relative p-4">
                      <div className="aspect-video mb-3 bg-black/20 rounded-lg overflow-hidden">
                        {renderPreview(category.type, subOption)}
                      </div>
                      
                      <h4 className="text-lg font-semibold mb-1 text-white">{subOption.title}</h4>
                      <p className="text-sm text-gray-300">{subOption.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between pt-8">
        <Button
          onClick={() => setCurrentStep('functionality')}
          className="border border-white/20 bg-white/5 text-white hover:bg-white/10"
        >
          Back to Functionality
        </Button>

        <Button
          onClick={handleContinue}
          className="bg-teal-600 hover:bg-teal-700 text-white"
        >
          Continue to Animations
        </Button>
      </div>
    </div>
  );
};

export default VisualsSection;