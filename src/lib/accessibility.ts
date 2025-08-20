// Accessibility utilities and helpers
import { BuilderConfig } from '../types/builder';

export interface AccessibilityReport {
  contrastIssues: ContrastIssue[];
  keyboardNavigation: boolean;
  screenReaderSupport: boolean;
  focusManagement: boolean;
  score: number;
}

export interface ContrastIssue {
  element: string;
  foreground: string;
  background: string;
  ratio: number;
  level: 'AA' | 'AAA';
  passes: boolean;
}

// Calculate color contrast ratio
export function getContrastRatio(color1: string, color2: string): number {
  const getLuminance = (color: string) => {
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16) / 255;
    const g = parseInt(hex.substr(2, 2), 16) / 255;
    const b = parseInt(hex.substr(4, 2), 16) / 255;

    const [rs, gs, bs] = [r, g, b].map(c => {
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };

  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);

  return (brightest + 0.05) / (darkest + 0.05);
}

// Check if contrast meets WCAG standards
export function meetsContrastStandards(foreground: string, background: string, level: 'AA' | 'AAA' = 'AA'): boolean {
  const ratio = getContrastRatio(foreground, background);
  return level === 'AA' ? ratio >= 4.5 : ratio >= 7;
}

// Generate accessibility report for a configuration
export function generateAccessibilityReport(config: BuilderConfig): AccessibilityReport {
  const colorMap = {
    light: { bg: '#ffffff', text: '#1f2937' },
    dark: { bg: '#111827', text: '#f9fafb' }
  };

  const accentColors = {
    blue: '#3b82f6',
    green: '#10b981',
    pink: '#ec4899',
    orange: '#f97316'
  };

  const currentColors = colorMap[config.colors.theme];
  const accentColor = accentColors[config.colors.accent];

  const contrastIssues: ContrastIssue[] = [];

  // Check text contrast
  const textRatio = getContrastRatio(currentColors.text, currentColors.bg);
  contrastIssues.push({
    element: 'Body Text',
    foreground: currentColors.text,
    background: currentColors.bg,
    ratio: textRatio,
    level: 'AA',
    passes: textRatio >= 4.5
  });

  // Check accent color contrast
  const accentRatio = getContrastRatio(accentColor, currentColors.bg);
  contrastIssues.push({
    element: 'Accent Elements',
    foreground: accentColor,
    background: currentColors.bg,
    ratio: accentRatio,
    level: 'AA',
    passes: accentRatio >= 3 // Lower requirement for large text/UI elements
  });

  const passedChecks = contrastIssues.filter(issue => issue.passes).length;
  const totalChecks = contrastIssues.length;
  const accessibilityFeatures = Object.values(config.a11y).filter(Boolean).length;

  const score = Math.round(((passedChecks / totalChecks) * 0.7 + (accessibilityFeatures / 3) * 0.3) * 100);

  return {
    contrastIssues,
    keyboardNavigation: config.a11y.focusRing,
    screenReaderSupport: true, // Always enabled in our generated code
    focusManagement: config.a11y.focusRing,
    score
  };
}

// Get accessibility recommendations
export function getAccessibilityRecommendations(config: BuilderConfig): string[] {
  const recommendations: string[] = [];
  const report = generateAccessibilityReport(config);

  if (report.score < 80) {
    recommendations.push('Consider improving your accessibility score by addressing contrast issues');
  }

  if (!config.a11y.focusRing) {
    recommendations.push('Enable focus rings for better keyboard navigation');
  }

  if (!config.a11y.highContrast && report.contrastIssues.some(issue => !issue.passes)) {
    recommendations.push('Enable high contrast mode to improve readability');
  }

  if (config.colors.theme === 'dark' && !config.a11y.highContrast) {
    recommendations.push('Dark themes benefit from high contrast settings');
  }

  return recommendations;
}