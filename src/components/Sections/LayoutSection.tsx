import React, { useState } from 'react';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';
import { layoutOptions } from '../../types/options';
import Card from '../UI/Card';
import Button from '../UI/Button';
import HeaderOptionsModal from '../UI/HeaderOptionsModal';

const LayoutSection: React.FC = () => {
  const { 
    selectedLayout, 
    setSelectedLayout, 
    selectedSpecialLayouts,
    setSelectedSpecialLayouts,
    setCurrentStep 
  } = useBoltBuilder();

  const [isHeaderOptionsOpen, setIsHeaderOptionsOpen] = useState(false);
  const [isHeaderSticky, setIsHeaderSticky] = useState(false);
  const [hoveredLayout, setHoveredLayout] = useState<string | null>(null);
  
  const handleSelectLayout = (layoutId: string, isColumnLayout: boolean) => {
    const layout = layoutOptions.find(layout => layout.id === layoutId);
    if (!layout) return;

    if (isColumnLayout) {
      setSelectedLayout(layout);
    } else {
      setSelectedSpecialLayouts(prev => {
        const isAlreadySelected = prev.some(l => l.id === layout.id);
        if (isAlreadySelected) {
          return prev.filter(l => l.id !== layout.id);
        } else {
          return [...prev, layout];
        }
      });
    }
  };

  const handleContinue = () => {
    if (selectedLayout) {
      setCurrentStep('design-style');
    }
  };

  const columnLayouts = layoutOptions.filter(layout => 
    ['single-column', 'two-column', 'three-column', 'grid-layout', 'flexbox-layout', 'masonry-layout', 'asymmetrical'].includes(layout.id)
  );

  const specialLayouts = layoutOptions.filter(layout => 
    ['card-based', 'hero-section', 'header', 'footer', 'full-screen', 'split-screen', 'sidebar-left', 'sidebar-right', 'viewport-height'].includes(layout.id)
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-1 text-white">Configure Your Layout</h2>
        <p className="text-gray-300 text-sm">Choose layout structure and features. Hover over options to see interactive 3D previews and animations.</p>
      </div>
      
      <div className="space-y-12">
        {/* Column Layouts */}
        <div>
          <h3 className="text-xl font-semibold mb-6 text-white/90">Column Layouts (Choose One)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {columnLayouts.map((layout) => (
              <div
                key={layout.id}
                onMouseEnter={() => setHoveredLayout(layout.id)}
                onMouseLeave={() => setHoveredLayout(null)}
                className={`transform transition-all duration-300 ${
                  hoveredLayout === layout.id ? 'scale-105 z-10' : ''
                }`}
              >
                <Card
                  title={layout.title}
                  description={layout.description}
                  selected={selectedLayout?.id === layout.id}
                  onClick={() => handleSelectLayout(layout.id, true)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Additional Layout Features */}
        <div>
          <h3 className="text-xl font-semibold mb-2 text-white/90">
            Additional Layout Features 
            <span className="text-sm font-normal text-white/60 ml-2">(Select Multiple)</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialLayouts.map((layout) => (
              <div
                key={layout.id}
                onMouseEnter={() => setHoveredLayout(layout.id)}
                onMouseLeave={() => setHoveredLayout(null)}
                className={`transform transition-all duration-300 ${
                  hoveredLayout === layout.id ? 'scale-105 z-10' : ''
                }`}
              >
                <Card
                  title={layout.title}
                  description={layout.description}
                  selected={selectedSpecialLayouts.some(l => l.id === layout.id)}
                  onClick={() => handleSelectLayout(layout.id, false)}
                  onOptionsClick={layout.id === 'header' ? () => setIsHeaderOptionsOpen(true) : undefined}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex justify-end pt-8">
        <Button
          onClick={handleContinue}
          disabled={!selectedLayout}
          className={`
            ${selectedLayout ? 'bg-teal-600 hover:bg-teal-700 text-white' : 'bg-gray-200 text-gray-500'}
          `}
        >
          Continue to Design Style
        </Button>
      </div>

      <HeaderOptionsModal
        isOpen={isHeaderOptionsOpen}
        onClose={() => setIsHeaderOptionsOpen(false)}
        isSticky={isHeaderSticky}
        onStickyChange={setIsHeaderSticky}
      />
    </div>
  );
};

export default LayoutSection;
