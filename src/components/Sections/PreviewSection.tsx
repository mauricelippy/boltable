import React, { useState } from 'react';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';
import Button from '../UI/Button';
import FullPromptModal from '../UI/FullPromptModal';
import StyleBox from '../DesignStyles/StyleBox';
import { 
  LayoutGrid, 
  Columns2, 
  Columns3,
  Grid, 
  Layout, 
  LayoutPanelTop,
  PanelTop,
  MonitorUp,
  ArrowDown,
  Maximize,
  Split,
  Play
} from 'lucide-react';
import { animationOptions } from '../../types/animationOptions';
import AnimationPreview from '../UI/AnimationPreview';

const PreviewSection: React.FC = () => {
  const {
    projectInfo,
    selectedLayout,
    selectedDesignStyle,
    selectedColorTheme,
    selectedTypography,
    selectedFunctionality,
    selectedAnimations,
    generatePrompt,
    generateBasicPrompt,
    setCurrentStep,
    setPromptText,
    setPromptType,
    promptText,
    promptType
  } = useBoltBuilder();
  
  const [isPromptModalOpen, setIsPromptModalOpen] = useState(false);

  const handleGeneratePrompt = (type: 'detailed' | 'basic') => {
    const generatedPrompt = type === 'basic' ? generateBasicPrompt() : generatePrompt();
    setPromptText(generatedPrompt);
    setPromptType(type);
  };

  const getLayoutIcon = () => {
    const iconClass = "w-8 h-8 text-blue-500/80";
    switch (selectedLayout?.title) {
      case 'Single Column':
        return <LayoutGrid className={iconClass} />;
      case 'Two Column':
        return <Columns2 className={iconClass} />;
      case 'Three Column':
        return <Columns3 className={iconClass} />;
      case 'Grid Layout':
        return <Grid className={iconClass} />;
      case 'Asymmetrical Layout':
        return <Layout className={iconClass} />;
      case 'Card Based':
        return <LayoutPanelTop className={iconClass} />;
      case 'Hero Section':
        return <PanelTop className={iconClass} />;
      case 'Header':
        return <MonitorUp className={iconClass} />;
      case 'Footer':
        return <ArrowDown className={iconClass} />;
      case 'Full Screen':
        return <Maximize className={iconClass} />;
      case 'Split Screen':
        return <Split className={iconClass} />;
      default:
        return <LayoutGrid className={iconClass} />;
    }
  };
  
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-white">Preview Your Selections</h2>
      
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Project Info */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-5 border border-white/20">
          <h3 className="font-bold text-lg mb-3 text-white">Project Info</h3>
          {projectInfo.name ? (
            <>
              <p className="text-white"><span className="font-semibold">Name:</span> {projectInfo.name}</p>
              <p className="text-white"><span className="font-semibold">Purpose:</span> {projectInfo.purpose}</p>
              <p className="text-white"><span className="font-semibold">Description:</span> {projectInfo.description}</p>
            </>
          ) : (
            <p className="text-red-400">Project information missing</p>
          )}
          
          <Button
            onClick={() => setCurrentStep('project-setup')}
            className="mt-3 text-sm"
          >
            Edit Project Info
          </Button>
        </div>
        
        {/* Layout */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-5 border border-white/20">
          <h3 className="font-bold text-lg mb-3 text-white">Layout</h3>
          {selectedLayout ? (
            <div className="flex items-center gap-3">
              {getLayoutIcon()}
              <h4 className="text-md font-semibold text-white">{selectedLayout.title}</h4>
            </div>
          ) : (
            <p className="text-red-400">Layout not selected</p>
          )}
          
          <Button
            onClick={() => setCurrentStep('layout')}
            className="mt-3 text-sm"
          >
            Edit Layout
          </Button>
        </div>
        
        {/* Design Style */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-5 border border-white/20">
          <h3 className="font-bold text-lg mb-3 text-white">Design Style</h3>
          {selectedDesignStyle ? (
            <div>
              <h4 className="text-md font-semibold mb-2 text-white">{selectedDesignStyle.title}</h4>
              <div className="h-20">
                <StyleBox type={selectedDesignStyle.id as any} />
              </div>
            </div>
          ) : (
            <p className="text-red-400">Design style not selected</p>
          )}
          
          <Button
            onClick={() => setCurrentStep('design-style')}
            className="mt-3 text-sm"
          >
            Edit Design Style
          </Button>
        </div>
        
        {/* Color Theme */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-5 border border-white/20">
          <h3 className="font-bold text-lg mb-3 text-white">Color Theme</h3>
          {selectedColorTheme ? (
            <div>
              <h4 className="text-md font-semibold mb-2 text-white">{selectedColorTheme.title}</h4>
              <div className="flex gap-2">
                {selectedColorTheme.colors.map((color, index) => (
                  <div 
                    key={index}
                    className="w-6 h-6 rounded-full ring-1 ring-white/20"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          ) : (
            <p className="text-red-400">Color theme not selected</p>
          )}
          
          <Button
            onClick={() => setCurrentStep('color-theme')}
            className="mt-3 text-sm"
          >
            Edit Color Theme
          </Button>
        </div>
        
        {/* Typography */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-5 border border-white/20">
          <h3 className="font-bold text-lg mb-3 text-white">Typography</h3>
          <div className="p-3 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10" style={{
            fontWeight: selectedTypography.headingWeight === 'Bold' ? 'bold' : 
                       selectedTypography.headingWeight === 'Light' ? '300' : 'normal',
            textAlign: selectedTypography.textAlignment.toLowerCase() as any,
            fontFamily: selectedTypography.fontFamily
          }}>
            <p className="text-xl mb-1 text-white">Sample Text</p>
            <p className="text-sm text-gray-300">This is how your typography will look.</p>
          </div>
          
          <Button
            onClick={() => setCurrentStep('typography')}
            className="mt-3 text-sm"
          >
            Edit Typography
          </Button>
        </div>

        {/* Animations */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-5 border border-white/20">
          <h3 className="font-bold text-lg mb-3 text-white">UI/UX Animations</h3>
          {selectedAnimations.length > 0 ? (
            <div className="space-y-2">
              {selectedAnimations.map((animationId) => {
                const animation = animationOptions.find(a => a.id === animationId);
                if (!animation) return null;
                
                return (
                  <div key={animationId} className="flex items-center gap-2">
                    <Play className="w-4 h-4 text-teal-500" />
                    <span className="text-gray-300">{animation.title}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-400 italic">No animations selected</p>
          )}
          
          <Button
            onClick={() => setCurrentStep('animations')}
            className="mt-3 text-sm"
          >
            Edit Animations
          </Button>
        </div>
        
        {/* Functionality */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-5 border border-white/20">
          <h3 className="font-bold text-lg mb-3 text-white">Functionality</h3>
          {selectedFunctionality.length > 0 ? (
            <ul className="space-y-1">
              {selectedFunctionality.map(func => (
                <li key={func.id} className="text-gray-300">• {func.title}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-400 italic">No functionality selected</p>
          )}
          
          <Button
            onClick={() => setCurrentStep('functionality')}
            className="mt-3 text-sm"
          >
            Edit Functionality
          </Button>
        </div>
      </div>
      
      <div className="flex justify-center mt-8">
        <Button
          onClick={() => {
            handleGeneratePrompt('detailed');
            setIsPromptModalOpen(true);
          }}
          className="bg-teal-600 hover:bg-teal-700 text-white"
        >
          Generate Prompt
        </Button>
      </div>

      <FullPromptModal
        isOpen={isPromptModalOpen}
        onClose={() => setIsPromptModalOpen(false)}
        onSelectType={handleGeneratePrompt}
        promptText={promptText}
        promptType={promptType}
      />
    </div>
  );
};

export default PreviewSection;