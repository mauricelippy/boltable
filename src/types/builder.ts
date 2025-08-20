// Core data models for Boltable+ builder
export type BuilderConfig = {
  layout: { 
    width: 'sm' | 'md' | 'lg'; 
    spacing: 'tight' | 'roomy'; 
    hero: 'centered' | 'split' 
  };
  colors: { 
    theme: 'light' | 'dark'; 
    accent: 'blue' | 'green' | 'pink' | 'orange'; 
    surface: 'flat' | 'glass'; 
    radius: 'md' | 'xl' | '2xl'; 
    shadow: 'none' | 'soft' | 'deep' 
  };
  typography: { 
    heading: 'Inter' | 'Poppins' | 'Montserrat'; 
    bodySize: 'sm' | 'base' | 'lg'; 
    lineHeight: 'normal' | 'relaxed' 
  };
  blocks: { 
    navbar: boolean; 
    hero: boolean; 
    features: boolean; 
    testimonials: boolean; 
    contact: boolean; 
    footer: boolean 
  };
  a11y: { 
    highContrast: boolean; 
    dyslexiaFont: boolean; 
    focusRing: boolean 
  };
};

export type Preset = {
  id: string;
  name: string;
  createdAt: number;
  config: BuilderConfig;
};

export type PromptResult = {
  type: 'portfolio' | 'business' | 'blog' | 'shop' | 'landing' | 'other';
  suggestedBlocks: Partial<BuilderConfig['blocks']>;
  suggestedColors: Partial<BuilderConfig['colors']>;
  suggestedLayout: Partial<BuilderConfig['layout']>;
};

// Default configurations
export const DEFAULT_CONFIG: BuilderConfig = {
  layout: { width: 'lg', spacing: 'roomy', hero: 'centered' },
  colors: { theme: 'light', accent: 'blue', surface: 'flat', radius: 'md', shadow: 'soft' },
  typography: { heading: 'Inter', bodySize: 'base', lineHeight: 'normal' },
  blocks: { navbar: true, hero: true, features: true, testimonials: false, contact: true, footer: true },
  a11y: { highContrast: false, dyslexiaFont: false, focusRing: true },
};

// Seeded presets
export const SEEDED_PRESETS: Preset[] = [
  {
    id: 'starter',
    name: 'Starter',
    createdAt: Date.now(),
    config: DEFAULT_CONFIG,
  },
  {
    id: 'playful-glass',
    name: 'Playful Glass',
    createdAt: Date.now(),
    config: {
      ...DEFAULT_CONFIG,
      colors: { theme: 'light', accent: 'pink', surface: 'glass', radius: '2xl', shadow: 'deep' },
      typography: { heading: 'Poppins', bodySize: 'lg', lineHeight: 'relaxed' },
      blocks: { navbar: true, hero: true, features: true, testimonials: true, contact: true, footer: true },
    },
  },
  {
    id: 'bold-contrast',
    name: 'Bold Contrast',
    createdAt: Date.now(),
    config: {
      ...DEFAULT_CONFIG,
      colors: { theme: 'dark', accent: 'orange', surface: 'flat', radius: 'md', shadow: 'none' },
      typography: { heading: 'Montserrat', bodySize: 'lg', lineHeight: 'normal' },
      a11y: { highContrast: true, dyslexiaFont: false, focusRing: true },
    },
  },
];