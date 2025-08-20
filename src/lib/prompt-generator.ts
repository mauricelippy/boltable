import { BuilderConfig, PromptResult, DEFAULT_CONFIG } from '../types/builder';

// Keywords for different website types
const KEYWORDS = {
  portfolio: ['portfolio', 'showcase', 'work', 'projects', 'gallery', 'creative', 'artist', 'designer'],
  business: ['business', 'company', 'corporate', 'professional', 'services', 'agency', 'consulting'],
  blog: ['blog', 'writing', 'articles', 'news', 'journal', 'content', 'stories'],
  shop: ['shop', 'store', 'ecommerce', 'sell', 'products', 'marketplace', 'buy'],
  landing: ['landing', 'product', 'launch', 'campaign', 'marketing', 'conversion'],
};

// Color suggestions based on website type
const COLOR_SUGGESTIONS = {
  portfolio: { accent: 'blue' as const, surface: 'glass' as const, shadow: 'soft' as const },
  business: { accent: 'blue' as const, surface: 'flat' as const, shadow: 'soft' as const },
  blog: { accent: 'green' as const, surface: 'flat' as const, shadow: 'none' as const },
  shop: { accent: 'orange' as const, surface: 'flat' as const, shadow: 'deep' as const },
  landing: { accent: 'pink' as const, surface: 'glass' as const, shadow: 'deep' as const },
  other: { accent: 'blue' as const, surface: 'flat' as const, shadow: 'soft' as const },
};

// Block suggestions based on website type
const BLOCK_SUGGESTIONS = {
  portfolio: { navbar: true, hero: true, features: true, testimonials: true, contact: true, footer: true },
  business: { navbar: true, hero: true, features: true, testimonials: true, contact: true, footer: true },
  blog: { navbar: true, hero: true, features: false, testimonials: false, contact: false, footer: true },
  shop: { navbar: true, hero: true, features: true, testimonials: true, contact: true, footer: true },
  landing: { navbar: false, hero: true, features: true, testimonials: true, contact: true, footer: false },
  other: { navbar: true, hero: true, features: true, testimonials: false, contact: true, footer: true },
};

// Layout suggestions based on website type
const LAYOUT_SUGGESTIONS = {
  portfolio: { hero: 'split' as const, spacing: 'roomy' as const },
  business: { hero: 'centered' as const, spacing: 'roomy' as const },
  blog: { hero: 'centered' as const, spacing: 'tight' as const },
  shop: { hero: 'split' as const, spacing: 'tight' as const },
  landing: { hero: 'centered' as const, spacing: 'roomy' as const },
  other: { hero: 'centered' as const, spacing: 'roomy' as const },
};

export function generateFromPrompt(prompt: string): { result: PromptResult; config: BuilderConfig } {
  const normalizedPrompt = prompt.toLowerCase().trim();
  
  // Determine website type based on keywords
  let detectedType: keyof typeof KEYWORDS | 'other' = 'other';
  let maxMatches = 0;
  
  for (const [type, keywords] of Object.entries(KEYWORDS)) {
    const matches = keywords.filter(keyword => normalizedPrompt.includes(keyword)).length;
    if (matches > maxMatches) {
      maxMatches = matches;
      detectedType = type as keyof typeof KEYWORDS;
    }
  }
  
  // Generate suggestions based on detected type
  const result: PromptResult = {
    type: detectedType,
    suggestedBlocks: BLOCK_SUGGESTIONS[detectedType],
    suggestedColors: COLOR_SUGGESTIONS[detectedType],
    suggestedLayout: LAYOUT_SUGGESTIONS[detectedType],
  };
  
  // Generate complete config
  const config: BuilderConfig = {
    ...DEFAULT_CONFIG,
    layout: { ...DEFAULT_CONFIG.layout, ...result.suggestedLayout },
    colors: { ...DEFAULT_CONFIG.colors, ...result.suggestedColors },
    blocks: { ...DEFAULT_CONFIG.blocks, ...result.suggestedBlocks },
  };
  
  return { result, config };
}

export function getPromptSuggestions(): string[] {
  return [
    "A portfolio website for a graphic designer",
    "A business website for a consulting agency",
    "A blog about sustainable living",
    "An online store for handmade jewelry",
    "A landing page for a new mobile app",
    "A photography portfolio with dark theme",
    "A restaurant website with online ordering",
    "A personal blog about travel adventures",
  ];
}