import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { 
  LayoutOption, 
  LayoutAlignmentOption,
  LayoutSpacingOption,
  VisualEffectOption,
  DesignStyleOption, 
  ColorThemeOption, 
  TypographyOption,
  FunctionalityOption,
  VisualOption,
  visualOptions,
  designStyleOptions,
  colorThemeOptions,
  fontOptions,
  layoutAlignmentOptions,
  layoutSpacingOptions,
  visualEffectOptions
} from '../types/options';
import { animationOptions } from '../types/animationOptions';

type StepType = 'project-setup' | 'layout' | 'design-style' | 'color-theme' | 'typography' | 'visuals' | 'functionality' | 'animations' | 'preview';

interface ProjectInfo {
  name: string;
  description: string;
  type: string;
  purpose: string;
}

interface SavedConfiguration {
  id: string;
  name: string;
  timestamp: number;
  projectInfo: ProjectInfo;
  selectedLayout: LayoutOption | null;
  selectedSpecialLayouts: LayoutOption[];
  selectedDesignStyle: DesignStyleOption | null;
  selectedColorTheme: ColorThemeOption | null;
  selectedTypography: TypographyOption;
  selectedFunctionality: FunctionalityOption[];
  selectedVisuals: VisualOption[];
  selectedAnimations: string[];
}

interface BoltBuilderContextType {
  currentStep: StepType;
  setCurrentStep: (step: StepType) => void;
  projectInfo: ProjectInfo;
  setProjectInfo: (info: ProjectInfo) => void;
  selectedLayout: LayoutOption | null;
  setSelectedLayout: (layout: LayoutOption | null) => void;
  selectedSpecialLayouts: LayoutOption[];
  setSelectedSpecialLayouts: (layouts: LayoutOption[]) => void;
  selectedLayoutAlignment: LayoutAlignmentOption[];
  setSelectedLayoutAlignment: (alignment: LayoutAlignmentOption[]) => void;
  selectedLayoutSpacing: LayoutSpacingOption[];
  setSelectedLayoutSpacing: (spacing: LayoutSpacingOption[]) => void;
  selectedDesignStyle: DesignStyleOption | null;
  setSelectedDesignStyle: (style: DesignStyleOption | null) => void;
  selectedVisualEffects: VisualEffectOption[];
  setSelectedVisualEffects: (effects: VisualEffectOption[]) => void;
  selectedColorTheme: ColorThemeOption | null;
  setSelectedColorTheme: (theme: ColorThemeOption | null) => void;
  selectedTypography: TypographyOption;
  setSelectedTypography: (typography: TypographyOption) => void;
  selectedFunctionality: FunctionalityOption[];
  setSelectedFunctionality: (functionality: FunctionalityOption[]) => void;
  selectedVisuals: VisualOption[];
  setSelectedVisuals: (visuals: VisualOption[]) => void;
  selectedAnimations: string[];
  setSelectedAnimations: (animations: string[]) => void;
  // New state for enhanced features
  progress: number;
  generatePrompt: () => string;
  generateBasicPrompt: () => string;
  promptText: string;
  setPromptText: (text: string) => void;
  promptType: 'detailed' | 'basic';
  setPromptType: (type: 'detailed' | 'basic') => void;
  // Existing features
  getCompatibleOptions: (type: 'colors' | 'fonts', currentSelection?: any) => any[];
  saveConfiguration: (name: string) => void;
  loadConfiguration: (id: string) => void;
  getSavedConfigurations: () => SavedConfiguration[];
  deleteConfiguration: (id: string) => void;
}

const defaultTypography: TypographyOption = {
  fontFamily: "'Poppins', sans-serif",
  headingWeight: 'Regular',
  bodyWeight: 'Regular',
  textAlignment: 'Left',
  baseFontSize: 16,
  lineHeight: 1.6,
  letterSpacing: 0,
  textTransform: 'None',
  textDecoration: 'None'
};

const BoltBuilderContext = createContext<BoltBuilderContextType | undefined>(undefined);

export const BoltBuilderProvider = ({ children }: { children: ReactNode }) => {
  const [currentStep, setCurrentStep] = useState<StepType>('project-setup');
  const [projectInfo, setProjectInfo] = useState<ProjectInfo>({
    name: '',
    description: '',
    type: 'Website',
    purpose: 'Portfolio'
  });
  const [selectedLayout, setSelectedLayout] = useState<LayoutOption | null>(null);
  const [selectedSpecialLayouts, setSelectedSpecialLayouts] = useState<LayoutOption[]>([]);
  const [selectedLayoutAlignment, setSelectedLayoutAlignment] = useState<LayoutAlignmentOption[]>([]);
  const [selectedLayoutSpacing, setSelectedLayoutSpacing] = useState<LayoutSpacingOption[]>([]);
  const [selectedDesignStyle, setSelectedDesignStyle] = useState<DesignStyleOption | null>(null);
  const [selectedVisualEffects, setSelectedVisualEffects] = useState<VisualEffectOption[]>([]);
  const [selectedColorTheme, setSelectedColorTheme] = useState<ColorThemeOption | null>(null);
  const [selectedTypography, setSelectedTypography] = useState<TypographyOption>(defaultTypography);
  const [selectedFunctionality, setSelectedFunctionality] = useState<FunctionalityOption[]>([]);
  const [selectedVisuals, setSelectedVisuals] = useState<VisualOption[]>([]);
  const [selectedAnimations, setSelectedAnimations] = useState<string[]>([]);
  

  const [promptText, setPromptText] = useState('');
  const [promptType, setPromptType] = useState<'detailed' | 'basic'>('detailed');

  const calculateProgress = (): number => {
    let completed = 0;
    const totalSteps = 8;

    if (projectInfo.name && projectInfo.description && projectInfo.purpose) completed++;
    if (selectedLayout) completed++;
    if (selectedDesignStyle) completed++;
    if (selectedColorTheme) completed++;
    if (selectedTypography.fontFamily) completed++;
    if (selectedVisuals.length > 0) completed++;
    if (selectedFunctionality.length > 0) completed++;
    if (selectedAnimations.length > 0) completed++;

    return Math.round((completed / totalSteps) * 100);
  };

  const progress = calculateProgress();

  // Smart compatibility suggestions
  const getCompatibleOptions = useCallback((type: 'colors' | 'fonts', currentSelection?: any) => {
    if (type === 'colors' && selectedDesignStyle) {
      const compatibleColorIds = selectedDesignStyle.compatibleColors || [];
      const compatibleColors = colorThemeOptions.filter(color => 
        compatibleColorIds.includes(color.id) || color.isCustom
      );
      const otherColors = colorThemeOptions.filter(color => 
        !compatibleColorIds.includes(color.id) && !color.isCustom
      );
      return [...compatibleColors, ...otherColors];
    }

    if (type === 'fonts' && selectedDesignStyle) {
      const compatibleFontIds = selectedDesignStyle.compatibleFonts || [];
      const compatibleFonts = fontOptions.filter(font => 
        compatibleFontIds.includes(font.id)
      );
      const otherFonts = fontOptions.filter(font => 
        !compatibleFontIds.includes(font.id)
      );
      return [...compatibleFonts, ...otherFonts];
    }

    return type === 'colors' ? colorThemeOptions : fontOptions;
  }, [selectedDesignStyle]);

  // Save/Load functionality
  const saveConfiguration = useCallback((name: string) => {
    const config: SavedConfiguration = {
      id: Date.now().toString(),
      name,
      timestamp: Date.now(),
      projectInfo,
      selectedLayout,
      selectedSpecialLayouts,
      selectedDesignStyle,
      selectedColorTheme,
      selectedTypography,
      selectedFunctionality,
      selectedVisuals,
      selectedAnimations,
    };

    const saved = getSavedConfigurations();
    saved.push(config);
    localStorage.setItem('boltable-configurations', JSON.stringify(saved));
  }, [
    projectInfo,
    selectedLayout,
    selectedSpecialLayouts,
    selectedDesignStyle,
    selectedColorTheme,
    selectedTypography,
    selectedFunctionality,
    selectedVisuals,
    selectedAnimations,
  ]);

  const loadConfiguration = useCallback((id: string) => {
    const saved = getSavedConfigurations();
    const config = saved.find(c => c.id === id);
    
    if (config) {
      setProjectInfo(config.projectInfo);
      setSelectedLayout(config.selectedLayout);
      setSelectedSpecialLayouts(config.selectedSpecialLayouts);
      setSelectedDesignStyle(config.selectedDesignStyle);
      setSelectedColorTheme(config.selectedColorTheme);
      setSelectedTypography(config.selectedTypography);
      setSelectedFunctionality(config.selectedFunctionality);
      setSelectedVisuals(config.selectedVisuals);
      setSelectedAnimations(config.selectedAnimations);
    }
  }, []);

  const getSavedConfigurations = useCallback((): SavedConfiguration[] => {
    try {
      const saved = localStorage.getItem('boltable-configurations');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }, []);

  const deleteConfiguration = useCallback((id: string) => {
    const saved = getSavedConfigurations();
    const filtered = saved.filter(c => c.id !== id);
    localStorage.setItem('boltable-configurations', JSON.stringify(filtered));
  }, [getSavedConfigurations]);

  const generatePrompt = (): string => {
    if (!projectInfo.name || !selectedLayout || !selectedDesignStyle || !selectedColorTheme) {
      return "Please complete all required sections before generating a prompt.";
    }

    const selectedTier = selectedFunctionality.find(f => f.tier);
    const technicalRequirements = selectedFunctionality.filter(f => !f.tier);

    const visualElements = selectedVisuals.map(visual => {
      const category = visualOptions.find(v => v.id === visual.id);
      const subOption = category?.subOptions.find(s => s.id === visual.subOptionId);
      return {
        type: category?.title || '',
        style: subOption?.title || ''
      };
    });

    const selectedAnimationDetails = selectedAnimations.map(animId => {
      const animation = animationOptions.find(a => a.id === animId);
      return animation ? `${animation.title}: ${animation.description}` : '';
    }).filter(Boolean);

    const layoutAlignmentDetails = selectedLayoutAlignment.map(alignment => alignment.title).join(', ');
    const layoutSpacingDetails = selectedLayoutSpacing.map(spacing => spacing.title).join(', ');
    const visualEffectsDetails = selectedVisualEffects.map(effect => effect.title).join(', ');
    const prompt = `Create a ${projectInfo.type.toLowerCase()} with the following comprehensive specifications:

Project Name: "${projectInfo.name}"

1. Project Overview
   - Type: ${projectInfo.type}
   - Purpose: ${projectInfo.purpose}
   - Description: ${projectInfo.description}

2. Layout Structure & Positioning
   - Primary Layout: ${selectedLayout.title}
   - Layout Description: ${selectedLayout.description}
   ${selectedSpecialLayouts.length > 0 ? `
   - Additional Layout Features:
     ${selectedSpecialLayouts.map(layout => `• ${layout.title}`).join('\n     ')}` : ''}
   ${layoutAlignmentDetails ? `
   - Content Alignment: ${layoutAlignmentDetails}` : ''}
   ${layoutSpacingDetails ? `
   - Spacing Configuration: ${layoutSpacingDetails}` : ''}

3. Design Style & Visual Effects
   - Primary Style: ${selectedDesignStyle.title}
   - Style Description: ${selectedDesignStyle.description}
   ${visualEffectsDetails ? `
   - Visual Effects: ${visualEffectsDetails}` : ''}

4. Color Theme & Palette
   - Color Theme: ${selectedColorTheme.title}
   - Color Palette: ${selectedColorTheme.colors.join(', ')}
   - Color Distribution: Primary (${selectedColorTheme.distribution[0]}%), Secondary (${selectedColorTheme.distribution[1]}%), Accent (${selectedColorTheme.distribution[2]}%)

5. Typography & Text Styling
   - Font Family: ${selectedTypography.fontFamily}
   - Heading Weight: ${selectedTypography.headingWeight}
   - Body Text Weight: ${selectedTypography.bodyWeight}
   - Text Alignment: ${selectedTypography.textAlignment}
   - Base Font Size: ${selectedTypography.baseFontSize}px
   - Line Height: ${selectedTypography.lineHeight}
   - Letter Spacing: ${selectedTypography.letterSpacing}px
   - Text Transform: ${selectedTypography.textTransform}
   - Text Decoration: ${selectedTypography.textDecoration}

6. Visual Elements & Media
   ${visualElements.map(ve => `- ${ve.type}: Using ${ve.style} style`).join('\n   ')}

7. UI/UX Animations
   ${selectedAnimationDetails.length > 0 ? selectedAnimationDetails.map(animation => `- ${animation}`).join('\n   ') : '- No animations selected'}

8. Functionality & Features
    ${selectedTier ? `
    Tier: ${selectedTier.title}
    Features:
    ${selectedTier.features.map(feature => `    - ${feature}`).join('\n')}` : ''}
    ${technicalRequirements.length > 0 ? `
    Technical Requirements:
    ${technicalRequirements.map(req => `    - ${req.title}`).join('\n')}` : ''}

Please build this using React with TypeScript and Tailwind CSS. Ensure the implementation is:
- Fully responsive across all device sizes
- Accessible with proper ARIA labels and keyboard navigation
- Optimized for performance and SEO
- Following modern web development best practices
- Production-ready with clean, maintainable code

The final result should be a comprehensive, professional website that meets all specified requirements and provides an excellent user experience.`;

    return prompt.trim();
  };

  const generateBasicPrompt = (): string => {
    if (!projectInfo.name || !selectedLayout || !selectedDesignStyle || !selectedColorTheme) {
      return "Please complete all required sections before generating a prompt.";
    }

    const selectedTier = selectedFunctionality.find(f => f.tier);
    const animationDescriptions = selectedAnimations.map(animId => {
      const animation = animationOptions.find(a => a.id === animId);
      return animation?.title.toLowerCase();
    }).filter(Boolean);


    return `Create a ${projectInfo.type.toLowerCase()} called "${projectInfo.name}" for ${projectInfo.purpose.toLowerCase()} purposes. ${projectInfo.description}

The website should use a ${selectedLayout.title.toLowerCase()} layout with a ${selectedDesignStyle.title.toLowerCase()} design style. The color scheme should follow the ${selectedColorTheme.title.toLowerCase()} theme, using ${selectedColorTheme.colors.join(', ')} as the main colors.

For typography, use ${selectedTypography.fontFamily} with ${selectedTypography.headingWeight.toLowerCase()} headings and ${selectedTypography.bodyWeight.toLowerCase()} body text at ${selectedTypography.baseFontSize}px base size${selectedTypography.textTransform !== 'None' ? ` with ${selectedTypography.textTransform.toLowerCase()} text transform` : ''}.

Visual elements should include ${selectedVisuals.map(v => {
      const category = visualOptions.find(cat => cat.id === v.id);
      const subOption = category?.subOptions.find(s => s.id === v.subOptionId);
      return `${category?.title.toLowerCase()} in ${subOption?.title.toLowerCase()} style`;
    }).join(', ')}.

${animationDescriptions.length > 0 ? `Include animations for ${animationDescriptions.join(', ')}. ` : ''}

Include ${selectedTier ? selectedTier.title.toLowerCase() : 'basic'} functionality features.

Build using React, TypeScript, and Tailwind CSS with full responsiveness and accessibility.`.trim();
  };

  const value = {
    currentStep,
    setCurrentStep,
    projectInfo,
    setProjectInfo,
    selectedLayout,
    setSelectedLayout,
    selectedSpecialLayouts,
    setSelectedSpecialLayouts,
    selectedLayoutAlignment,
    setSelectedLayoutAlignment,
    selectedLayoutSpacing,
    setSelectedLayoutSpacing,
    selectedDesignStyle,
    setSelectedDesignStyle,
    selectedVisualEffects,
    setSelectedVisualEffects,
    selectedColorTheme,
    setSelectedColorTheme,
    selectedTypography,
    setSelectedTypography,
    selectedFunctionality,
    setSelectedFunctionality,
    selectedVisuals,
    setSelectedVisuals,
    selectedAnimations,
    setSelectedAnimations,
    progress,
    generatePrompt,
    generateBasicPrompt,
    promptText,
    setPromptText,
    promptType,
    setPromptType,
    getCompatibleOptions,
    saveConfiguration,
    loadConfiguration,
    getSavedConfigurations,
    deleteConfiguration
  };

  return <BoltBuilderContext.Provider value={value}>{children}</BoltBuilderContext.Provider>;
};

export const useBoltBuilder = (): BoltBuilderContextType => {
  const context = useContext(BoltBuilderContext);
  if (context === undefined) {
    throw new Error('useBoltBuilder must be used within a BoltBuilderProvider');
  }
  return context;
};