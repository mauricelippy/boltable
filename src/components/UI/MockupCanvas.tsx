import React from 'react';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';
import { visualOptions } from '../../types/options';
import IconPreview from './IconPreview';
import IllustrationPreview from './IllustrationPreview';
import PatternPreview from './PatternPreview';
import AnimationPreview from './AnimationPreview';
import { animationOptions } from '../../types/animationOptions';

const MockupCanvas: React.FC = () => {
  const {
    projectInfo,
    selectedLayout,
    selectedDesignStyle,
    selectedColorTheme,
    selectedTypography,
    selectedVisuals,
    selectedAnimations
  } = useBoltBuilder();

  if (!selectedLayout || !selectedDesignStyle || !selectedColorTheme) {
    return (
      <div className="w-full h-96 bg-black/20 rounded-lg flex items-center justify-center">
        <p className="text-gray-400 text-center">
          Complete the required sections to see your website preview
        </p>
      </div>
    );
  }

  const getLayoutStructure = () => {
    const baseClasses = "transition-all duration-300 bg-white rounded-lg shadow-sm";
    const colorStyle = {
      backgroundColor: selectedColorTheme.colors[0],
      color: selectedColorTheme.colors[2] || '#000000'
    };

    switch (selectedLayout.id) {
      case 'single-column':
        return (
          <div className="w-full max-w-4xl mx-auto space-y-4 p-4" style={colorStyle}>
            <MockupHeader />
            <MockupContent />
            <MockupFooter />
          </div>
        );
      case 'two-column':
        return (
          <div className="w-full max-w-6xl mx-auto space-y-4 p-4" style={colorStyle}>
            <MockupHeader />
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2">
                <MockupContent />
              </div>
              <div className="col-span-1">
                <MockupSidebar />
              </div>
            </div>
            <MockupFooter />
          </div>
        );
      case 'three-column':
        return (
          <div className="w-full max-w-7xl mx-auto space-y-4 p-4" style={colorStyle}>
            <MockupHeader />
            <div className="grid grid-cols-4 gap-4">
              <div className="col-span-1">
                <MockupSidebar />
              </div>
              <div className="col-span-2">
                <MockupContent />
              </div>
              <div className="col-span-1">
                <MockupSidebar />
              </div>
            </div>
            <MockupFooter />
          </div>
        );
      case 'grid-layout':
        return (
          <div className="w-full max-w-6xl mx-auto space-y-4 p-4" style={colorStyle}>
            <MockupHeader />
            <div className="grid grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <MockupCard key={i} />
              ))}
            </div>
            <MockupFooter />
          </div>
        );
      default:
        return (
          <div className="w-full max-w-4xl mx-auto space-y-4 p-4" style={colorStyle}>
            <MockupHeader />
            <MockupContent />
            <MockupFooter />
          </div>
        );
    }
  };

  const MockupHeader = () => (
    <div 
      className="h-16 rounded-lg flex items-center justify-between px-6 shadow-sm"
      style={{ 
        backgroundColor: selectedColorTheme.colors[1] || selectedColorTheme.colors[0],
        fontFamily: selectedTypography.fontFamily
      }}
    >
      <div className="font-bold text-lg" style={{ color: selectedColorTheme.colors[2] || '#000000' }}>
        {projectInfo.name || 'Your Website'}
      </div>
      <div className="flex gap-6">
        <div className="w-16 h-6 bg-white/20 rounded flex items-center justify-center text-xs">Home</div>
        <div className="w-16 h-6 bg-white/20 rounded flex items-center justify-center text-xs">About</div>
        <div className="w-16 h-6 bg-white/20 rounded flex items-center justify-center text-xs">Contact</div>
      </div>
    </div>
  );

  const MockupContent = () => (
    <div 
      className="space-y-6 p-6 rounded-lg shadow-sm"
      style={{ 
        backgroundColor: selectedColorTheme.colors[0],
        fontFamily: selectedTypography.fontFamily,
        textAlign: selectedTypography.textAlignment.toLowerCase() as any
      }}
    >
      <div className="space-y-4">
        <h1 
          className="text-2xl font-bold"
          style={{ 
            fontWeight: selectedTypography.headingWeight === 'Bold' ? '700' : 
                       selectedTypography.headingWeight === 'Light' ? '300' : '400',
            fontSize: `${selectedTypography.baseFontSize * 1.5}px`,
            lineHeight: selectedTypography.lineHeight,
            letterSpacing: `${selectedTypography.letterSpacing}px`,
            color: selectedColorTheme.colors[2] || '#000000'
          }}
        >
          Welcome to {projectInfo.name || 'Your Website'}
        </h1>
        
        <p 
          className="text-gray-600"
          style={{ 
            fontWeight: selectedTypography.bodyWeight === 'Bold' ? '700' : 
                       selectedTypography.bodyWeight === 'Light' ? '300' : '400',
            fontSize: `${selectedTypography.baseFontSize}px`,
            lineHeight: selectedTypography.lineHeight,
            letterSpacing: `${selectedTypography.letterSpacing}px`
          }}
        >
          {projectInfo.description || 'Your website description will appear here with beautiful typography and layout.'}
        </p>
      </div>
      
      {/* Visual Elements Preview */}
      {selectedVisuals.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold" style={{ color: selectedColorTheme.colors[2] || '#000000' }}>
            Visual Elements
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {selectedVisuals.slice(0, 3).map((visual, index) => (
              <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden shadow-sm">
                {renderVisualPreview(visual.id, visual.subOptionId)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Animation Preview */}
      {selectedAnimations.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold" style={{ color: selectedColorTheme.colors[2] || '#000000' }}>
            UI Animations
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {selectedAnimations.slice(0, 2).map((animId, index) => (
              <div key={index} className="aspect-video bg-gray-100 rounded-lg overflow-hidden shadow-sm">
                <AnimationPreview type={animId} isActive={true} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Call to Action */}
      <div className="pt-4">
        <button 
          className="px-6 py-3 rounded-lg font-semibold text-white shadow-sm hover:shadow-md transition-all duration-200"
          style={{ backgroundColor: selectedColorTheme.colors[1] || '#3B82F6' }}
        >
          Get Started
        </button>
      </div>
    </div>
  );

  const MockupSidebar = () => (
    <div 
      className="h-40 rounded-lg p-4 space-y-3 shadow-sm"
      style={{ backgroundColor: selectedColorTheme.colors[1] || selectedColorTheme.colors[0] }}
    >
      <div className="h-4 bg-white/20 rounded w-full"></div>
      <div className="h-4 bg-white/20 rounded w-3/4"></div>
      <div className="h-4 bg-white/20 rounded w-1/2"></div>
      <div className="space-y-2 pt-2">
        <div className="h-3 bg-white/15 rounded w-full"></div>
        <div className="h-3 bg-white/15 rounded w-2/3"></div>
      </div>
    </div>
  );

  const MockupCard = () => (
    <div 
      className="h-32 rounded-lg p-4 space-y-3 shadow-sm"
      style={{ backgroundColor: selectedColorTheme.colors[1] || selectedColorTheme.colors[0] }}
    >
      <div className="h-4 bg-white/20 rounded w-full"></div>
      <div className="h-3 bg-white/15 rounded w-2/3"></div>
      <div className="h-3 bg-white/15 rounded w-1/2"></div>
    </div>
  );

  const MockupFooter = () => (
    <div 
      className="h-16 rounded-lg flex items-center justify-center shadow-sm"
      style={{ backgroundColor: selectedColorTheme.colors[2] || selectedColorTheme.colors[1] }}
    >
      <div className="text-sm opacity-70" style={{ color: selectedColorTheme.colors[0] }}>
        © 2025 {projectInfo.name || 'Your Website'}. All rights reserved.
      </div>
    </div>
  );

  const renderVisualPreview = (categoryId: string, subOptionId: string) => {
    const category = visualOptions.find(v => v.id === categoryId);
    const subOption = category?.subOptions.find(s => s.id === subOptionId);

    if (!category || !subOption) return null;

    switch (category.type) {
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
            className="w-full h-full object-cover"
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 overflow-auto">
      <div className="min-h-full flex items-start justify-center">
        <div className="w-full transform scale-75 origin-top">
          {getLayoutStructure()}
        </div>
      </div>
    </div>
  );
};

export default MockupCanvas;