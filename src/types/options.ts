import { Image, ImagePlus, FileImage, Sticker, Layout, Palette, Type, Navigation, Settings, Zap, Search, Globe } from 'lucide-react';

export interface LayoutOption {
  id: string;
  title: string;
  description: string;
  previewUrl: string;
}

export interface LayoutAlignmentOption {
  id: string;
  title: string;
  description: string;
  type: 'horizontal' | 'vertical';
}

export interface LayoutSpacingOption {
  id: string;
  title: string;
  description: string;
  value: string;
  type: 'margin' | 'padding' | 'gap';
}

export interface VisualEffectOption {
  id: string;
  title: string;
  description: string;
  category: 'shadow' | 'blur' | 'gradient' | 'border' | 'animation';
  properties: Record<string, any>;
}

export interface NavigationComponent {
  id: string;
  title: string;
  description: string;
  type: 'navbar' | 'menu' | 'breadcrumb' | 'tab';
}

export interface UIComponent {
  id: string;
  title: string;
  description: string;
  category: 'display' | 'feedback' | 'input' | 'navigation';
}

export interface FormElement {
  id: string;
  title: string;
  description: string;
  inputType: string;
}

export interface UXBehavior {
  id: string;
  title: string;
  description: string;
  category: 'responsive' | 'navigation' | 'forms' | 'accessibility';
}

export interface SEOOption {
  id: string;
  title: string;
  description: string;
  category: 'meta' | 'social' | 'structured';
  required: boolean;
}

export interface DesignStyleOption {
  id: string;
  title: string;
  description: string;
  previewUrl: string;
  compatibleColors?: string[];
  compatibleFonts?: string[];
}

export interface ColorThemeOption {
  id: string;
  title: string;
  description: string;
  colors: string[];
  distribution: number[];
  isCustom?: boolean;
  compatibleStyles?: string[];
}

export interface TypographyOption {
  fontFamily: string;
  headingWeight: string;
  bodyWeight: string;
  textAlignment: string;
  baseFontSize: number;
  lineHeight: number;
  letterSpacing: number;
  textTransform: string;
  textDecoration: string;
}

export interface FunctionalityOption {
  id: string;
  title: string;
  description: string;
  category: 'functionality' | 'technical';
  tier?: 'basic' | 'standard' | 'advanced' | 'enterprise';
  features: string[];
}

export interface VisualSubOption {
  id: string;
  title: string;
  description: string;
  previewUrl?: string;
}

export interface VisualOption {
  id: string;
  subOptionId: string;
}

// Layout Alignment Options
export const layoutAlignmentOptions: LayoutAlignmentOption[] = [
  {
    id: 'center-horizontal',
    title: 'Center Aligned',
    description: 'Content centered horizontally',
    type: 'horizontal'
  },
  {
    id: 'left-aligned',
    title: 'Left Aligned',
    description: 'Content aligned to the left',
    type: 'horizontal'
  },
  {
    id: 'right-aligned',
    title: 'Right Aligned',
    description: 'Content aligned to the right',
    type: 'horizontal'
  },
  {
    id: 'justified',
    title: 'Justified',
    description: 'Content stretched to fill width',
    type: 'horizontal'
  },
  {
    id: 'top-aligned',
    title: 'Top Aligned',
    description: 'Content aligned to the top',
    type: 'vertical'
  },
  {
    id: 'middle-aligned',
    title: 'Middle Aligned',
    description: 'Content centered vertically',
    type: 'vertical'
  },
  {
    id: 'bottom-aligned',
    title: 'Bottom Aligned',
    description: 'Content aligned to the bottom',
    type: 'vertical'
  }
];

// Layout Spacing Options
export const layoutSpacingOptions: LayoutSpacingOption[] = [
  {
    id: 'tight-spacing',
    title: 'Tight Spacing',
    description: 'Minimal spacing between elements',
    value: '0.5rem',
    type: 'gap'
  },
  {
    id: 'normal-spacing',
    title: 'Normal Spacing',
    description: 'Standard spacing between elements',
    value: '1rem',
    type: 'gap'
  },
  {
    id: 'loose-spacing',
    title: 'Loose Spacing',
    description: 'Generous spacing between elements',
    value: '2rem',
    type: 'gap'
  },
  {
    id: 'extra-loose-spacing',
    title: 'Extra Loose Spacing',
    description: 'Maximum spacing between elements',
    value: '3rem',
    type: 'gap'
  }
];

// Visual Effects Options
export const visualEffectOptions: VisualEffectOption[] = [
  {
    id: 'box-shadow-subtle',
    title: 'Subtle Box Shadow',
    description: 'Light shadow for depth',
    category: 'shadow',
    properties: { boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }
  },
  {
    id: 'box-shadow-medium',
    title: 'Medium Box Shadow',
    description: 'Moderate shadow for emphasis',
    category: 'shadow',
    properties: { boxShadow: '0 4px 8px rgba(0,0,0,0.15)' }
  },
  {
    id: 'box-shadow-strong',
    title: 'Strong Box Shadow',
    description: 'Bold shadow for prominence',
    category: 'shadow',
    properties: { boxShadow: '0 8px 16px rgba(0,0,0,0.2)' }
  },
  {
    id: 'text-shadow',
    title: 'Text Shadow',
    description: 'Shadow effect on text',
    category: 'shadow',
    properties: { textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }
  },
  {
    id: 'background-blur',
    title: 'Background Blur',
    description: 'Frosted glass effect',
    category: 'blur',
    properties: { backdropFilter: 'blur(10px)' }
  },
  {
    id: 'glassmorphism',
    title: 'Glassmorphism',
    description: 'Modern glass effect',
    category: 'blur',
    properties: { backdropFilter: 'blur(10px)', background: 'rgba(255,255,255,0.1)' }
  },
  {
    id: 'linear-gradient',
    title: 'Linear Gradient',
    description: 'Smooth color transition',
    category: 'gradient',
    properties: { background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)' }
  },
  {
    id: 'radial-gradient',
    title: 'Radial Gradient',
    description: 'Circular color transition',
    category: 'gradient',
    properties: { background: 'radial-gradient(circle, #667eea 0%, #764ba2 100%)' }
  },
  {
    id: 'rounded-corners',
    title: 'Rounded Corners',
    description: 'Soft corner radius',
    category: 'border',
    properties: { borderRadius: '8px' }
  },
  {
    id: 'pill-shape',
    title: 'Pill Shape',
    description: 'Fully rounded ends',
    category: 'border',
    properties: { borderRadius: '9999px' }
  },
  {
    id: 'fade-in',
    title: 'Fade In Animation',
    description: 'Smooth opacity transition',
    category: 'animation',
    properties: { animation: 'fadeIn 0.5s ease-in' }
  },
  {
    id: 'slide-up',
    title: 'Slide Up Animation',
    description: 'Element slides up on load',
    category: 'animation',
    properties: { animation: 'slideUp 0.5s ease-out' }
  }
];

// Navigation Components
export const navigationComponents: NavigationComponent[] = [
  {
    id: 'horizontal-navbar',
    title: 'Horizontal Navbar',
    description: 'Traditional top navigation bar',
    type: 'navbar'
  },
  {
    id: 'sticky-navbar',
    title: 'Sticky Navbar',
    description: 'Navigation that stays fixed on scroll',
    type: 'navbar'
  },
  {
    id: 'burger-menu',
    title: 'Burger Menu',
    description: 'Collapsible mobile navigation',
    type: 'menu'
  },
  {
    id: 'sidebar-menu',
    title: 'Sidebar Menu',
    description: 'Vertical side navigation',
    type: 'menu'
  },
  {
    id: 'breadcrumbs',
    title: 'Breadcrumbs',
    description: 'Hierarchical navigation trail',
    type: 'breadcrumb'
  },
  {
    id: 'tab-navigation',
    title: 'Tab Navigation',
    description: 'Tabbed content switching',
    type: 'tab'
  },
  {
    id: 'dropdown-menu',
    title: 'Dropdown Menu',
    description: 'Expandable menu options',
    type: 'menu'
  }
];

// UI Components
export const uiComponents: UIComponent[] = [
  {
    id: 'cards',
    title: 'Cards',
    description: 'Content containers with consistent styling',
    category: 'display'
  },
  {
    id: 'modals',
    title: 'Modals/Popups',
    description: 'Overlay dialogs for focused content',
    category: 'display'
  },
  {
    id: 'tooltips',
    title: 'Tooltips',
    description: 'Contextual help on hover',
    category: 'feedback'
  },
  {
    id: 'chips',
    title: 'Chips/Tags/Pills',
    description: 'Small labeled elements',
    category: 'display'
  },
  {
    id: 'alerts',
    title: 'Alerts/Banners',
    description: 'Important notifications',
    category: 'feedback'
  },
  {
    id: 'progress-bars',
    title: 'Progress Bars/Loaders',
    description: 'Loading and progress indicators',
    category: 'feedback'
  },
  {
    id: 'sliders',
    title: 'Sliders/Carousels',
    description: 'Image and content carousels',
    category: 'display'
  },
  {
    id: 'accordions',
    title: 'Accordions',
    description: 'Collapsible content sections',
    category: 'display'
  }
];

// Form Elements
export const formElements: FormElement[] = [
  {
    id: 'text-fields',
    title: 'Text Fields',
    description: 'Single-line text input',
    inputType: 'text'
  },
  {
    id: 'text-areas',
    title: 'Text Areas',
    description: 'Multi-line text input',
    inputType: 'textarea'
  },
  {
    id: 'checkboxes',
    title: 'Checkboxes',
    description: 'Multiple selection options',
    inputType: 'checkbox'
  },
  {
    id: 'radio-buttons',
    title: 'Radio Buttons',
    description: 'Single selection from options',
    inputType: 'radio'
  },
  {
    id: 'dropdowns',
    title: 'Dropdowns/Select Menus',
    description: 'Selection from dropdown list',
    inputType: 'select'
  },
  {
    id: 'date-picker',
    title: 'Date Picker',
    description: 'Calendar date selection',
    inputType: 'date'
  },
  {
    id: 'time-picker',
    title: 'Time Picker',
    description: 'Time selection input',
    inputType: 'time'
  },
  {
    id: 'toggle-switch',
    title: 'Toggle Switch',
    description: 'On/off switch control',
    inputType: 'switch'
  },
  {
    id: 'file-upload',
    title: 'File Upload',
    description: 'File selection and upload',
    inputType: 'file'
  }
];

// UX Behaviors
export const uxBehaviors: UXBehavior[] = [
  {
    id: 'responsive-design',
    title: 'Responsive Design',
    description: 'Adapts to different screen sizes',
    category: 'responsive'
  },
  {
    id: 'mobile-first',
    title: 'Mobile-First Design',
    description: 'Designed primarily for mobile devices',
    category: 'responsive'
  },
  {
    id: 'sticky-elements',
    title: 'Sticky/Fixed Elements',
    description: 'Elements that stay in position on scroll',
    category: 'navigation'
  },
  {
    id: 'smooth-scrolling',
    title: 'Smooth Scrolling',
    description: 'Animated scrolling between sections',
    category: 'navigation'
  },
  {
    id: 'back-to-top',
    title: 'Back to Top Button',
    description: 'Quick return to page top',
    category: 'navigation'
  },
  {
    id: 'scroll-spy',
    title: 'Scroll Spy',
    description: 'Highlight current section in navigation',
    category: 'navigation'
  },
  {
    id: 'infinite-scroll',
    title: 'Infinite Scroll',
    description: 'Load content as user scrolls',
    category: 'navigation'
  },
  {
    id: 'pagination',
    title: 'Pagination',
    description: 'Navigate through pages of content',
    category: 'navigation'
  },
  {
    id: 'form-validation',
    title: 'Form Validation',
    description: 'Real-time input validation',
    category: 'forms'
  },
  {
    id: 'error-messaging',
    title: 'Error Messaging',
    description: 'Clear error communication',
    category: 'forms'
  },
  {
    id: 'autocomplete',
    title: 'Autocomplete',
    description: 'Predictive text suggestions',
    category: 'forms'
  },
  {
    id: 'keyboard-navigation',
    title: 'Keyboard Navigation',
    description: 'Full keyboard accessibility',
    category: 'accessibility'
  },
  {
    id: 'screen-reader',
    title: 'Screen Reader Support',
    description: 'ARIA labels and semantic HTML',
    category: 'accessibility'
  },
  {
    id: 'high-contrast',
    title: 'High Contrast Mode',
    description: 'Enhanced visibility options',
    category: 'accessibility'
  }
];

// SEO Options
export const seoOptions: SEOOption[] = [
  {
    id: 'meta-title',
    title: 'Meta Title',
    description: 'Page title for search engines',
    category: 'meta',
    required: true
  },
  {
    id: 'meta-description',
    title: 'Meta Description',
    description: 'Page description for search results',
    category: 'meta',
    required: true
  },
  {
    id: 'meta-keywords',
    title: 'Meta Keywords',
    description: 'Relevant keywords for the page',
    category: 'meta',
    required: false
  },
  {
    id: 'viewport-meta',
    title: 'Viewport Meta Tag',
    description: 'Mobile viewport configuration',
    category: 'meta',
    required: true
  },
  {
    id: 'og-title',
    title: 'Open Graph Title',
    description: 'Title for social media sharing',
    category: 'social',
    required: false
  },
  {
    id: 'og-description',
    title: 'Open Graph Description',
    description: 'Description for social media sharing',
    category: 'social',
    required: false
  },
  {
    id: 'og-image',
    title: 'Open Graph Image',
    description: 'Image for social media sharing',
    category: 'social',
    required: false
  },
  {
    id: 'twitter-card',
    title: 'Twitter Card',
    description: 'Twitter-specific sharing format',
    category: 'social',
    required: false
  },
  {
    id: 'favicon',
    title: 'Favicon',
    description: 'Website icon in browser tab',
    category: 'meta',
    required: true
  },
  {
    id: 'structured-data',
    title: 'Structured Data',
    description: 'Schema.org markup for rich snippets',
    category: 'structured',
    required: false
  },
  {
    id: 'sitemap',
    title: 'XML Sitemap',
    description: 'Site structure for search engines',
    category: 'structured',
    required: false
  },
  {
    id: 'robots-txt',
    title: 'Robots.txt',
    description: 'Search engine crawling instructions',
    category: 'structured',
    required: false
  }
];

export const visualOptions = [
  {
    id: 'icons',
    title: 'Icons',
    description: 'Choose your icon style',
    type: 'icon',
    icon: Image,
    subOptions: [
      {
        id: 'line',
        title: 'Line Icons',
        description: 'Clean and minimal line-based icons',
        previewUrl: 'https://images.pexels.com/photos/2004161/pexels-photo-2004161.jpeg'
      },
      {
        id: 'solid',
        title: 'Solid Icons',
        description: 'Bold and filled icon style',
        previewUrl: 'https://images.pexels.com/photos/2014704/pexels-photo-2014704.jpeg'
      },
      {
        id: 'gradient',
        title: 'Gradient Icons',
        description: 'Modern icons with color gradients',
        previewUrl: 'https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg'
      },
      {
        id: 'duotone',
        title: 'Duotone Icons',
        description: 'Two-toned iconic style',
        previewUrl: 'https://images.pexels.com/photos/2341290/pexels-photo-2341290.jpeg'
      }
    ]
  },
  {
    id: 'illustrations',
    title: 'Illustrations',
    description: 'Select illustration style',
    type: 'illustration',
    icon: ImagePlus,
    subOptions: [
      {
        id: 'flat',
        title: 'Flat Illustrations',
        description: '2D illustrations with solid colors',
        previewUrl: 'https://images.pexels.com/photos/3182530/pexels-photo-3182530.jpeg'
      },
      {
        id: 'isometric',
        title: 'Isometric',
        description: '3D isometric illustration style',
        previewUrl: 'https://images.pexels.com/photos/3137052/pexels-photo-3137052.jpeg'
      },
      {
        id: '3d',
        title: '3D Illustrations',
        description: 'Realistic 3D rendered illustrations',
        previewUrl: 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.jpeg'
      },
      {
        id: 'minimal',
        title: 'Minimal',
        description: 'Simple and clean illustrations',
        previewUrl: 'https://images.pexels.com/photos/3255761/pexels-photo-3255761.jpeg'
      }
    ]
  },
  {
    id: 'images',
    title: 'Images',
    description: 'Pick your image style',
    type: 'image',
    icon: FileImage,
    subOptions: [
      {
        id: 'human',
        title: 'Human-Centered',
        description: 'People and lifestyle photography',
        previewUrl: 'https://images.pexels.com/photos/1559486/pexels-photo-1559486.jpeg'
      },
      {
        id: 'abstract',
        title: 'Abstract',
        description: 'Abstract and artistic photography',
        previewUrl: 'https://images.pexels.com/photos/1762851/pexels-photo-1762851.jpeg'
      },
      {
        id: 'nature',
        title: 'Nature',
        description: 'Natural landscapes and elements',
        previewUrl: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg'
      },
      {
        id: 'architectural',
        title: 'Architectural',
        description: 'Buildings and urban scenes',
        previewUrl: 'https://images.pexels.com/photos/256150/pexels-photo-256150.jpeg'
      }
    ]
  },
  {
    id: 'patterns',
    title: 'Patterns',
    description: 'Choose background patterns',
    type: 'pattern',
    icon: Sticker,
    subOptions: [
      {
        id: 'geometric',
        title: 'Geometric',
        description: 'Regular shapes and patterns',
        previewUrl: 'https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg'
      },
      {
        id: 'organic',
        title: 'Organic',
        description: 'Natural flowing patterns',
        previewUrl: 'https://images.pexels.com/photos/3876385/pexels-photo-3876385.jpeg'
      },
      {
        id: 'abstract-pattern',
        title: 'Abstract',
        description: 'Modern abstract patterns',
        previewUrl: 'https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg'
      },
      {
        id: 'minimal-pattern',
        title: 'Minimal',
        description: 'Simple repeating patterns',
        previewUrl: 'https://images.pexels.com/photos/2832432/pexels-photo-2832432.jpeg'
      }
    ]
  }
];

export const fontOptions = [
  {
    id: 'poppins',
    name: 'Poppins',
    family: "'Poppins', sans-serif",
    style: 'modern',
    compatibleStyles: ['material-design', 'minimalist', 'tailwind-style']
  },
  {
    id: 'playfair',
    name: 'Playfair Display',
    family: "'Playfair Display', serif",
    style: 'elegant',
    compatibleStyles: ['apple-hig', 'organic-design']
  },
  {
    id: 'roboto',
    name: 'Roboto',
    family: "'Roboto', sans-serif",
    style: 'clean',
    compatibleStyles: ['material-design', 'fluent-design', 'minimalist']
  },
  {
    id: 'montserrat',
    name: 'Montserrat',
    family: "'Montserrat', sans-serif",
    style: 'geometric',
    compatibleStyles: ['digital-brutalism', 'retro-futurism']
  },
  {
    id: 'inter',
    name: 'Inter',
    family: "'Inter', sans-serif",
    style: 'minimal',
    compatibleStyles: ['minimalist', 'apple-hig', 'tailwind-style']
  },
  {
    id: 'fira-code',
    name: 'Fira Code',
    family: "'Fira Code', monospace",
    style: 'code',
    compatibleStyles: ['digital-brutalism', 'tech-digital']
  }
];

export const weightOptions = ['Light', 'Regular', 'Bold'];
export const alignmentOptions = ['Left', 'Center', 'Right'];
export const textTransformOptions = ['None', 'Uppercase', 'Lowercase', 'Capitalize'];
export const textDecorationOptions = ['None', 'Underline', 'Line-through', 'Overline'];

export const layoutOptions: LayoutOption[] = [
  {
    id: 'single-page',
    title: 'Single Page (SPA)',
    description: 'All content on one scrollable page',
    previewUrl: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg'
  },
  {
    id: 'multi-page',
    title: 'Multi-Page',
    description: 'Traditional multi-page website structure',
    previewUrl: 'https://images.pexels.com/photos/5473337/pexels-photo-5473337.jpeg'
  },
  {
    id: 'single-column',
    title: 'Single Column',
    description: 'Content in one vertical line, ideal for mobile or minimalist designs.',
    previewUrl: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg'
  },
  {
    id: 'two-column',
    title: 'Two Column',
    description: 'Content split into two columns, perfect for blogs with sidebars.',
    previewUrl: 'https://images.pexels.com/photos/5473337/pexels-photo-5473337.jpeg'
  },
  {
    id: 'three-column',
    title: 'Three Column',
    description: 'Content divided into three columns, ideal for content-rich dashboards.',
    previewUrl: 'https://images.pexels.com/photos/5473302/pexels-photo-5473302.jpeg'
  },
  {
    id: 'grid-layout',
    title: 'Grid Layout',
    description: 'Content organized in a responsive grid system, perfect for galleries or portfolios.',
    previewUrl: 'https://images.pexels.com/photos/5473950/pexels-photo-5473950.jpeg'
  },
  {
    id: 'flexbox-layout',
    title: 'Flexbox Layout',
    description: 'Flexible box layout for dynamic content arrangement',
    previewUrl: 'https://images.pexels.com/photos/5473289/pexels-photo-5473289.jpeg'
  },
  {
    id: 'masonry-layout',
    title: 'Masonry Layout',
    description: 'Pinterest-style staggered grid layout',
    previewUrl: 'https://images.pexels.com/photos/5473947/pexels-photo-5473947.jpeg'
  },
  {
    id: 'z-pattern',
    title: 'Z-Pattern Layout',
    description: 'Content arranged in Z-shaped reading pattern',
    previewUrl: 'https://images.pexels.com/photos/5473321/pexels-photo-5473321.jpeg'
  },
  {
    id: 'f-pattern',
    title: 'F-Pattern Layout',
    description: 'Content arranged in F-shaped reading pattern',
    previewUrl: 'https://images.pexels.com/photos/5473952/pexels-photo-5473952.jpeg'
  },
  {
    id: 'asymmetrical',
    title: 'Asymmetrical Layout',
    description: 'Dynamic, uneven placement of elements for artistic and unique designs.',
    previewUrl: 'https://images.pexels.com/photos/5473289/pexels-photo-5473289.jpeg'
  },
  {
    id: 'card-based',
    title: 'Card Based',
    description: 'Content grouped into modular cards, great for blog posts or product listings.',
    previewUrl: 'https://images.pexels.com/photos/5473947/pexels-photo-5473947.jpeg'
  },
  {
    id: 'hero-section',
    title: 'Hero Section',
    description: 'Full-width, eye-catching area at the top, perfect for landing pages.',
    previewUrl: 'https://images.pexels.com/photos/5473321/pexels-photo-5473321.jpeg'
  },
  {
    id: 'header',
    title: 'Header',
    description: 'Navigation and branding area at the top of your website.',
    previewUrl: 'https://images.pexels.com/photos/5473952/pexels-photo-5473952.jpeg'
  },
  {
    id: 'footer',
    title: 'Footer',
    description: 'Bottom section for additional navigation, contact info, and site details.',
    previewUrl: 'https://images.pexels.com/photos/5473952/pexels-photo-5473952.jpeg'
  },
  {
    id: 'full-screen',
    title: 'Full Screen',
    description: 'Content fills the entire viewport, ideal for immersive experiences.',
    previewUrl: 'https://images.pexels.com/photos/5473297/pexels-photo-5473297.jpeg'
  },
  {
    id: 'split-screen',
    title: 'Split Screen',
    description: 'Screen divided into two distinct sections for contrasting content.',
    previewUrl: 'https://images.pexels.com/photos/5473308/pexels-photo-5473308.jpeg'
  },
  {
    id: 'sidebar-left',
    title: 'Left Sidebar',
    description: 'Navigation or content sidebar on the left',
    previewUrl: 'https://images.pexels.com/photos/5473302/pexels-photo-5473302.jpeg'
  },
  {
    id: 'sidebar-right',
    title: 'Right Sidebar',
    description: 'Navigation or content sidebar on the right',
    previewUrl: 'https://images.pexels.com/photos/5473302/pexels-photo-5473302.jpeg'
  },
  {
    id: 'viewport-height',
    title: 'Full Viewport Height',
    description: 'Sections that fill the full height of the screen',
    previewUrl: 'https://images.pexels.com/photos/5473297/pexels-photo-5473297.jpeg'
  }
];

export const designStyleOptions: DesignStyleOption[] = [
  {
    id: 'material-design',
    title: 'Material Design',
    description: 'Modern interface with depth and bold colors',
    previewUrl: 'https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg',
    compatibleColors: ['vibrant-creative', 'tech-digital'],
    compatibleFonts: ['roboto', 'poppins']
  },
  {
    id: 'fluent-design',
    title: 'Fluent Design',
    description: 'Clean, light interface with subtle depth',
    previewUrl: 'https://images.pexels.com/photos/2341290/pexels-photo-2341290.jpeg',
    compatibleColors: ['light-modern', 'minimalist'],
    compatibleFonts: ['roboto', 'inter']
  },
  {
    id: 'apple-hig',
    title: 'Apple Human Interface',
    description: 'Elegant design with focus on typography',
    previewUrl: 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg',
    compatibleColors: ['minimalist', 'light-modern'],
    compatibleFonts: ['inter', 'playfair']
  },
  {
    id: 'minimalist',
    title: 'Minimalist',
    description: 'Clean design with essential elements only',
    previewUrl: 'https://images.pexels.com/photos/2014704/pexels-photo-2014704.jpeg',
    compatibleColors: ['minimalist', 'light-modern'],
    compatibleFonts: ['inter', 'poppins']
  },
  {
    id: 'neumorphism',
    title: 'Neumorphism',
    description: 'Soft UI with subtle shadows and depth',
    previewUrl: 'https://images.pexels.com/photos/3182530/pexels-photo-3182530.jpeg',
    compatibleColors: ['light-modern', 'organic-natural'],
    compatibleFonts: ['poppins', 'roboto']
  },
  {
    id: 'tailwind-style',
    title: 'Tailwind Style',
    description: 'Modern utility-first approach with clean components',
    previewUrl: 'https://images.pexels.com/photos/2004161/pexels-photo-2004161.jpeg',
    compatibleColors: ['tech-digital', 'vibrant-creative'],
    compatibleFonts: ['inter', 'poppins']
  },
  {
    id: 'glassmorphism',
    title: 'Glass Morphism',
    description: 'Frosted glass effect with elegant blur',
    previewUrl: 'https://images.pexels.com/photos/3137052/pexels-photo-3137052.jpeg',
    compatibleColors: ['light-modern', 'dark-professional'],
    compatibleFonts: ['poppins', 'inter']
  },
  {
    id: 'digital-brutalism',
    title: 'Digital Brutalism',
    description: 'Bold, raw design with strong contrasts',
    previewUrl: 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.jpeg',
    compatibleColors: ['vibrant-creative', 'dark-professional'],
    compatibleFonts: ['montserrat', 'fira-code']
  },
  {
    id: 'organic-design',
    title: 'Organic Design',
    description: 'Natural flowing shapes and soft elements',
    previewUrl: 'https://images.pexels.com/photos/3255761/pexels-photo-3255761.jpeg',
    compatibleColors: ['organic-natural', 'light-modern'],
    compatibleFonts: ['playfair', 'poppins']
  },
  {
    id: 'retro-futurism',
    title: 'Retro Futurism',
    description: 'Vintage meets future with bold geometry',
    previewUrl: 'https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg',
    compatibleColors: ['vibrant-creative', 'tech-digital'],
    compatibleFonts: ['montserrat', 'fira-code']
  }
];

export const colorThemeOptions: ColorThemeOption[] = [
  {
    id: 'custom-theme',
    title: 'Custom Theme',
    description: 'Click each dot and pick your own color palette',
    colors: ['#FFFFFF', '#000000', '#808080'],
    distribution: [40, 40, 20],
    isCustom: true
  },
  {
    id: 'light-modern',
    title: 'Light Modern',
    description: 'Clean, bright design with subtle shadows.',
    colors: ['#FFFFFF', '#E0F7FA', '#0288D1'],
    distribution: [50, 30, 20],
    compatibleStyles: ['fluent-design', 'apple-hig', 'minimalist']
  },
  {
    id: 'dark-professional',
    title: 'Dark Professional',
    description: 'Sophisticated dark theme with professional colors.',
    colors: ['#212121', '#673AB7', '#9E9E9E'],
    distribution: [60, 30, 10],
    compatibleStyles: ['glassmorphism', 'digital-brutalism']
  },
  {
    id: 'vibrant-creative',
    title: 'Vibrant Creative',
    description: 'Bold, colorful design with eye-catching elements.',
    colors: ['#E91E63', '#FFEB3B', '#9C27B0'],
    distribution: [40, 30, 30],
    compatibleStyles: ['material-design', 'digital-brutalism', 'retro-futurism']
  },
  {
    id: 'minimalist',
    title: 'Minimalist',
    description: 'Simple, uncluttered design focusing on essentials.',
    colors: ['#FFFFFF', '#F5F5F5', '#212121'],
    distribution: [70, 20, 10],
    compatibleStyles: ['minimalist', 'apple-hig', 'fluent-design']
  },
  {
    id: 'organic-natural',
    title: 'Organic & Natural',
    description: 'Earth tones with a warm feel.',
    colors: ['#F5F5DC', '#8BC34A', '#795548'],
    distribution: [50, 30, 20],
    compatibleStyles: ['organic-design', 'neumorphism']
  },
  {
    id: 'tech-digital',
    title: 'Tech & Digital',
    description: 'Modern, high-tech aesthetics with digital elements.',
    colors: ['#E3F2FD', '#1565C0', '#757575'],
    distribution: [40, 40, 20],
    compatibleStyles: ['material-design', 'tailwind-style', 'retro-futurism']
  },
  {
    id: 'muted-palette',
    title: 'Muted Palette',
    description: 'Soft, understated colors for elegant designs',
    colors: ['#F8F9FA', '#6C757D', '#495057'],
    distribution: [60, 25, 15],
    compatibleStyles: ['minimalist', 'organic-design']
  },
  {
    id: 'pastel-theme',
    title: 'Pastel Theme',
    description: 'Gentle, soft colors for friendly interfaces',
    colors: ['#FFF5F5', '#FFB3BA', '#BAFFC9'],
    distribution: [50, 25, 25],
    compatibleStyles: ['organic-design', 'neumorphism']
  },
  {
    id: 'corporate-blue',
    title: 'Corporate Blue',
    description: 'Professional blue-based color scheme',
    colors: ['#F8F9FA', '#007BFF', '#343A40'],
    distribution: [55, 30, 15],
    compatibleStyles: ['fluent-design', 'material-design']
  },
  {
    id: 'playful-bright',
    title: 'Playful Bright',
    description: 'Fun, energetic colors for creative projects',
    colors: ['#FFFFFF', '#FF6B6B', '#4ECDC4', '#45B7D1'],
    distribution: [40, 20, 20, 20],
    compatibleStyles: ['material-design', 'digital-brutalism']
  }
];

export const functionalityOptions: FunctionalityOption[] = [
  // Basic Tier
  {
    id: 'basic',
    title: 'Basic Package',
    description: 'Essential features for a simple website',
    category: 'functionality',
    tier: 'basic',
    features: [
      'Contact Form',
      'Social Media Integration',
      'Basic SEO Setup',
      'Mobile Responsive Design',
      'Simple Navigation Menu'
    ]
  },
  // Standard Tier
  {
    id: 'standard',
    title: 'Standard Package',
    description: 'Advanced features for growing businesses',
    category: 'functionality',
    tier: 'standard',
    features: [
      'All Basic Features',
      'Blog System',
      'Newsletter Integration',
      'Custom Forms',
      'Image Gallery',
      'Search Functionality'
    ]
  },
  // Advanced Tier
  {
    id: 'advanced',
    title: 'Advanced Package',
    description: 'Comprehensive solution for established businesses',
    category: 'functionality',
    tier: 'advanced',
    features: [
      'All Standard Features',
      'User Authentication',
      'Content Management System',
      'Advanced Analytics',
      'Multi-language Support',
      'Custom API Integration'
    ]
  },
  // Enterprise Tier
  {
    id: 'enterprise',
    title: 'Enterprise Package',
    description: 'Full-featured solution for large organizations',
    category: 'functionality',
    tier: 'enterprise',
    features: [
      'All Advanced Features',
      'E-commerce Integration',
      'Custom Workflow Automation',
      'Advanced Security Features',
      'Priority Support',
      'Custom Feature Development'
    ]
  },
  // Technical Requirements
  {
    id: 'responsive-design',
    title: 'Responsive Design',
    description: 'Optimized for all screen sizes and devices',
    category: 'technical',
    features: [
      'Mobile-First Approach',
      'Fluid Layouts',
      'Responsive Images',
      'Touch-Friendly Interface'
    ]
  },
  {
    id: 'dark-mode',
    title: 'Dark Mode',
    description: 'Alternative color scheme for low-light conditions',
    category: 'technical',
    features: [
      'System Preference Detection',
      'Manual Toggle Option',
      'Persistent User Preference',
      'Optimized Color Contrast'
    ]
  },
  {
    id: 'search',
    title: 'Search Functionality',
    description: 'Advanced search capabilities',
    category: 'technical',
    features: [
      'Real-time Search',
      'Fuzzy Search',
      'Search Filters',
      'Search History'
    ]
  },
  {
    id: 'contact-form',
    title: 'Contact Form',
    description: 'Interactive contact form with validation',
    category: 'technical',
    features: [
      'Form Validation',
      'SPAM Protection',
      'File Uploads',
      'Auto-Response'
    ]
  },
  {
    id: 'analytics',
    title: 'Analytics Integration',
    description: 'Track and analyze user behavior',
    category: 'technical',
    features: [
      'User Tracking',
      'Event Tracking',
      'Custom Reports',
      'Data Visualization'
    ]
  },
  {
    id: 'api-integration',
    title: 'API Integration',
    description: 'Connect with external services and APIs',
    category: 'technical',
    features: [
      'RESTful API Support',
      'GraphQL Support',
      'OAuth Integration',
      'Rate Limiting'
    ]
  }
];