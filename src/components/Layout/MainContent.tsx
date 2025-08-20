import React, { useEffect, useRef } from 'react';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';
import ProjectSetup from '../Sections/ProjectSetup';
import LayoutSection from '../Sections/LayoutSection';
import DesignStyleSection from '../Sections/DesignStyleSection';
import ColorThemeSection from '../Sections/ColorThemeSection';
import TypographySection from '../Sections/TypographySection';
import VisualsSection from '../Sections/VisualsSection';
import FunctionalitySection from '../Sections/FunctionalitySection';
import AnimationsSection from '../Sections/AnimationsSection';
import PreviewSection from '../Sections/PreviewSection';

const MainContent: React.FC = () => {
  const { currentStep } = useBoltBuilder();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentStep]);

  return (
    <main ref={mainRef} className="flex-1 overflow-y-auto p-4 md:p-6 relative z-10 text-white">
      {currentStep === 'project-setup' && <ProjectSetup />}
      {currentStep === 'layout' && <LayoutSection />}
      {currentStep === 'design-style' && <DesignStyleSection />}
      {currentStep === 'color-theme' && <ColorThemeSection />}
      {currentStep === 'typography' && <TypographySection />}
      {currentStep === 'visuals' && <VisualsSection />}
      {currentStep === 'functionality' && <FunctionalitySection />}
      {currentStep === 'animations' && <AnimationsSection />}
      {currentStep === 'preview' && <PreviewSection />}
    </main>
  );
};

export default MainContent;