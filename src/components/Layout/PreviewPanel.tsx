import React, { useState } from 'react';
import { X, Eye, Code, Monitor } from 'lucide-react';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';
import MockupCanvas from '../UI/MockupCanvas';
import { Play } from 'lucide-react';
import { animationOptions } from '../../types/animationOptions';
import IconPreview from '../UI/IconPreview';
import IllustrationPreview from '../UI/IllustrationPreview';
import PatternPreview from '../UI/PatternPreview';
import StyleBox from '../DesignStyles/StyleBox';
import { visualOptions } from '../../types/options';
import AnimationPreview from '../UI/AnimationPreview';
import ColorDistributionChart from '../UI/ColorDistributionChart';

interface PreviewPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const PreviewPanel: React.FC<PreviewPanelProps> = ({ isOpen, onClose }) => {
  const { 
    projectInfo, 
    selectedLayout, 
    selectedDesignStyle, 
    selectedColorTheme,
    selectedTypography,
    selectedVisuals,
    selectedFunctionality,
    selectedAnimations,
    selectedVisualEffects
  } = useBoltBuilder();

  const [previewMode, setPreviewMode] = useState<'visual' | 'details'>('visual');
  const [showLivePreview, setShowLivePreview] = useState(false);

  const getLayoutIcon = () => {
    switch (selectedLayout?.title) {
      case 'Single Column':
        return (
          <div className="w-12 h-12 flex items-center justify-center">
            <div className="w-4 h-12 bg-blue-500/80 rounded-md"></div>
          </div>
        );
      case 'Two Column':
        return (
          <div className="w-12 h-12 flex items-center justify-center gap-2">
            <div className="w-4 h-12 bg-purple-500/80 rounded-md"></div>
            <div className="w-4 h-12 bg-purple-500/80 rounded-md"></div>
          </div>
        );
      case 'Three Column':
        return (
          <div className="w-12 h-12 flex items-center justify-center gap-1">
            <div className="w-3 h-12 bg-teal-500/80 rounded-md"></div>
            <div className="w-3 h-12 bg-teal-500/80 rounded-md"></div>
            <div className="w-3 h-12 bg-teal-500/80 rounded-md"></div>
          </div>
        );
      case 'Grid Layout':
        return (
          <div className="w-12 h-12 grid grid-cols-2 gap-1">
            <div className="bg-pink-500/80 rounded-md"></div>
            <div className="bg-pink-500/80 rounded-md"></div>
            <div className="bg-pink-500/80 rounded-md"></div>
            <div className="bg-pink-500/80 rounded-md"></div>
          </div>
        );
      default:
        return (
          <div className="w-12 h-12 flex items-center justify-center">
            <div className="w-4 h-12 bg-blue-500/80 rounded-md"></div>
          </div>
        );
    }
  };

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
            className="w-full h-full object-cover rounded-lg"
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      {/* Live Preview Popup Modal */}
      {showLivePreview && (
        <>
          <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={() => setShowLivePreview(false)}
          />
          <div className="fixed inset-4 z-50 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 pointer-events-none" />
            
            <div className="relative h-full flex flex-col">
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Monitor className="w-6 h-6 text-white" />
                  <h2 className="text-xl font-bold text-white">Live Website Preview</h2>
                </div>
                <button 
                  className="text-white/80 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
                  onClick={() => setShowLivePreview(false)}
                >
                  <X size={24} />
                </button>
              </div>
              
              {/* Modal Content */}
              <div className="flex-1 p-6 overflow-hidden">
                <div className="h-full bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 overflow-hidden">
                  <MockupCanvas />
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Preview Panel */}
      <aside className={`bg-black bg-opacity-90 backdrop-blur-lg w-80 p-4 overflow-y-auto transition-all duration-300 ease-in-out relative ${
        isOpen ? 'fixed inset-y-0 right-0 z-50 md:relative md:z-0' : 'hidden md:block'
      }`}>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.2)_0%,transparent_70%)] pointer-events-none"></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-4 md:hidden">
            <h2 className="font-bold text-xl text-white">Preview</h2>
            <button 
              className="text-white hover:text-white/80 transition-colors"
              onClick={onClose}
            >
              <X size={24} />
            </button>
          </div>

          {/* Preview Mode Toggle */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setPreviewMode('visual')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                previewMode === 'visual' 
                  ? 'bg-teal-600 text-white' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              <Eye size={16} />
              Visual
            </button>
            <button
              onClick={() => setPreviewMode('details')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                previewMode === 'details' 
                  ? 'bg-teal-600 text-white' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              <Code size={16} />
              Details
            </button>
          </div>

          {previewMode === 'visual' && (
            <div className="space-y-6">
              {/* Live Preview Button */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 border border-white/20">
                <h3 className="font-bold text-lg mb-3 text-white">Website Preview</h3>
                <button
                  onClick={() => setShowLivePreview(true)}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 hover:scale-[1.02]"
                >
                  <Monitor size={20} />
                  Open Live Preview
                </button>
                <p className="text-xs text-gray-400 mt-2 text-center">
                  Click to see your website in full screen
                </p>
              </div>

              {/* Color Distribution */}
              {selectedColorTheme && (
                <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 border border-white/20">
                  <h3 className="font-bold text-lg mb-3 text-white">Color Distribution</h3>
                  <ColorDistributionChart 
                    colors={selectedColorTheme.colors}
                    distribution={selectedColorTheme.distribution}
                  />
                </div>
              )}
            </div>
          )}

          {previewMode === 'details' && (
            <div className="space-y-6">
              {/* Project Info */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 border border-white/20">
                <h3 className="font-bold text-lg mb-2 text-white">Project Overview</h3>
                {projectInfo.name ? (
                  <>
                    <p className="font-semibold text-white">{projectInfo.name}</p>
                    <p className="text-sm text-gray-300 mt-1">{projectInfo.purpose}</p>
                  </>
                ) : (
                  <p className="text-gray-400 italic">No project info provided yet</p>
                )}
              </div>
              
              {/* Layout & Structure */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 border border-white/20">
                <h3 className="font-bold text-lg mb-3 text-white">Layout & Structure</h3>
                {selectedLayout ? (
                  <div>
                    <div className="flex items-center gap-4 mb-3">
                      {getLayoutIcon()}
                      <h4 className="text-lg font-semibold text-white">{selectedLayout.title}</h4>
                    </div>
                  </div>
                ) : (
                  <p className="text-red-400">Layout not selected</p>
                )}
              </div>
              
              {/* Design Style & Effects */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 border border-white/20">
                <h3 className="font-bold text-lg mb-3 text-white">Design & Effects</h3>
                {selectedDesignStyle ? (
                  <div>
                    <h4 className="text-lg font-semibold mb-3 text-white">{selectedDesignStyle.title}</h4>
                    <div className="h-20 mb-3">
                      <StyleBox type={selectedDesignStyle.id as any} />
                    </div>
                    {selectedVisualEffects.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm text-gray-300 mb-2">Visual Effects:</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedVisualEffects.map(effect => (
                            <span key={effect.id} className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300">
                              {effect.title}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-red-400">Design style not selected</p>
                )}
              </div>

              {/* Color Theme */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 border border-white/20">
                <h3 className="font-bold text-lg mb-3 text-white">Color Theme</h3>
                {selectedColorTheme ? (
                  <div>
                    <h4 className="text-lg font-semibold mb-2 text-white">{selectedColorTheme.title}</h4>
                    <div className="flex gap-2">
                      {selectedColorTheme.colors.map((color, index) => (
                        <div 
                          key={index}
                          className="w-8 h-8 rounded-full ring-2 ring-white/20"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-red-400">Color theme not selected</p>
                )}
              </div>
              
              {/* Typography */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 border border-white/20">
                <h3 className="font-bold text-lg mb-3 text-white">Typography</h3>
                <div className="p-3 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10" style={{
                  fontWeight: selectedTypography.headingWeight === 'Bold' ? 'bold' : 
                             selectedTypography.headingWeight === 'Light' ? '300' : 'normal',
                  textAlign: selectedTypography.textAlignment.toLowerCase() as any,
                  fontFamily: selectedTypography.fontFamily,
                  fontSize: `${selectedTypography.baseFontSize}px`,
                  lineHeight: selectedTypography.lineHeight,
                  letterSpacing: `${selectedTypography.letterSpacing}px`
                }}>
                  <p className="text-xl mb-1 text-white">Sample Text</p>
                  <p className="text-sm text-gray-300">This is how your typography will look.</p>
                </div>
              </div>

              {/* Visual Elements */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 border border-white/20">
                <h3 className="font-bold text-lg mb-3 text-white">Visual Elements</h3>
                {selectedVisuals.length > 0 ? (
                  <div className="space-y-4">
                    {selectedVisuals.map((visual, index) => {
                      const category = visualOptions.find(v => v.id === visual.id);
                      const subOption = category?.subOptions.find(s => s.id === visual.subOptionId);
                      
                      if (!category || !subOption) return null;

                      return (
                        <div key={index} className="bg-white/5 rounded-lg p-3">
                          <p className="font-semibold text-white mb-2">
                            {category.title} - {subOption.title}
                          </p>
                          <div className="aspect-video bg-black/20 rounded-lg overflow-hidden">
                            {renderVisualPreview(visual.id, visual.subOptionId)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-gray-400 italic">No visual elements selected yet</p>
                )}
              </div>

              {/* Animations */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 border border-white/20">
                <h3 className="font-bold text-lg mb-3 text-white">UI/UX Animations</h3>
                {selectedAnimations.length > 0 ? (
                  <div className="space-y-4">
                    {selectedAnimations.map((animationId) => {
                      const animation = animationOptions.find(a => a.id === animationId);
                      if (!animation) return null;

                      return (
                        <div key={animationId} className="bg-white/5 rounded-lg p-3">
                          <p className="font-semibold text-white mb-2">{animation.title}</p>
                          <div className="aspect-video bg-black/20 rounded-lg overflow-hidden">
                            <AnimationPreview type={animation.id} isActive={true} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-gray-400 italic">No animations selected yet</p>
                )}
              </div>
              
              {/* Functionality */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 border border-white/20">
                <h3 className="font-bold text-lg mb-3 text-white">Functionality</h3>
                {selectedFunctionality.length > 0 ? (
                  <ul className="space-y-1">
                    {selectedFunctionality.map(func => (
                      <li key={func.id} className="text-gray-300">• {func.title}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-400 italic">No functionality selected yet</p>
                )}
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default PreviewPanel;