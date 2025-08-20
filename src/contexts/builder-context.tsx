'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { BuilderConfig, Preset, DEFAULT_CONFIG, SEEDED_PRESETS } from '../types/builder';

interface BuilderContextType {
  config: BuilderConfig;
  updateConfig: (newConfig: Partial<BuilderConfig>) => void;
  updateLayout: (newLayout: Partial<BuilderConfig['layout']>) => void;
  updateColors: (newColors: Partial<BuilderConfig['colors']>) => void;
  updateTypography: (newTypography: Partial<BuilderConfig['typography']>) => void;
  updateBlocks: (newBlocks: Partial<BuilderConfig['blocks']>) => void;
  updateA11y: (newA11y: Partial<BuilderConfig['a11y']>) => void;
  savePreset: (name: string) => void;
  loadPreset: (id: string) => void;
  loadSample: (sampleId: string) => void;
  getPresets: () => Preset[];
  deletePreset: (id: string) => void;
  resetToDefault: () => void;
  exportConfig: () => Promise<void>;
  isLoading: boolean;
  lastSaved: Date | null;
}

const BuilderContext = createContext<BuilderContextType | undefined>(undefined);

export const BuilderProvider = ({ children }: { children: ReactNode }) => {
  const [config, setConfig] = useState<BuilderConfig>(DEFAULT_CONFIG);
  const [presets, setPresets] = useState<Preset[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Load config and presets from localStorage on initial mount
  useEffect(() => {
    try {
      const savedConfig = localStorage.getItem('boltable-plus-config');
      if (savedConfig) {
        setConfig(JSON.parse(savedConfig));
      }
      
      const savedPresets = localStorage.getItem('boltable-plus-presets');
      if (savedPresets) {
        setPresets(JSON.parse(savedPresets));
      } else {
        // Initialize with seeded presets if none exist
        setPresets(SEEDED_PRESETS);
        localStorage.setItem('boltable-plus-presets', JSON.stringify(SEEDED_PRESETS));
      }
    } catch (error) {
      console.error('Failed to load state from localStorage:', error);
      // Fallback to seeded presets on error
      setPresets(SEEDED_PRESETS);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save config to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem('boltable-plus-config', JSON.stringify(config));
        setLastSaved(new Date());
      } catch (error) {
        console.error('Failed to save config to localStorage:', error);
      }
    }
  }, [config, isLoading]);

  // Save presets to localStorage whenever they change
  useEffect(() => {
    if (!isLoading && presets.length > 0) {
      try {
        localStorage.setItem('boltable-plus-presets', JSON.stringify(presets));
      } catch (error) {
        console.error('Failed to save presets to localStorage:', error);
      }
    }
  }, [presets, isLoading]);

  const updateConfig = (newConfig: Partial<BuilderConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  const updateLayout = (newLayout: Partial<BuilderConfig['layout']>) => {
    setConfig(prev => ({ ...prev, layout: { ...prev.layout, ...newLayout } }));
  };

  const updateColors = (newColors: Partial<BuilderConfig['colors']>) => {
    setConfig(prev => ({ ...prev, colors: { ...prev.colors, ...newColors } }));
  };

  const updateTypography = (newTypography: Partial<BuilderConfig['typography']>) => {
    setConfig(prev => ({ ...prev, typography: { ...prev.typography, ...newTypography } }));
  };

  const updateBlocks = (newBlocks: Partial<BuilderConfig['blocks']>) => {
    setConfig(prev => ({ ...prev, blocks: { ...prev.blocks, ...newBlocks } }));
  };

  const updateA11y = (newA11y: Partial<BuilderConfig['a11y']>) => {
    setConfig(prev => ({ ...prev, a11y: { ...prev.a11y, ...newA11y } }));
  };

  const savePreset = (name: string) => {
    const newPreset: Preset = {
      id: `preset-${Date.now()}`,
      name,
      createdAt: Date.now(),
      config: { ...config }, // Deep copy current config
    };
    setPresets(prev => [...prev, newPreset]);
  };

  const loadPreset = (id: string) => {
    const presetToLoad = presets.find(p => p.id === id);
    if (presetToLoad) {
      setConfig({ ...presetToLoad.config });
    }
  };

  const loadSample = (sampleId: string) => {
    const sample = SEEDED_PRESETS.find(p => p.id === sampleId);
    if (sample) {
      setConfig({ ...sample.config });
    }
  };

  const getPresets = () => presets.filter(p => !SEEDED_PRESETS.some(s => s.id === p.id));

  const deletePreset = (id: string) => {
    setPresets(prev => prev.filter(p => p.id !== id));
  };

  const resetToDefault = () => {
    setConfig({ ...DEFAULT_CONFIG });
  };

  const exportConfig = async () => {
    try {
      // This will be implemented in Phase 4 with JSZip
      const configJson = JSON.stringify(config, null, 2);
      const blob = new Blob([configJson], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'boltable-config.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to export config:', error);
    }
  };

  return (
    <BuilderContext.Provider
      value={{
        config,
        updateConfig,
        updateLayout,
        updateColors,
        updateTypography,
        updateBlocks,
        updateA11y,
        savePreset,
        loadPreset,
        loadSample,
        getPresets,
        deletePreset,
        resetToDefault,
        exportConfig,
        isLoading,
        lastSaved,
      }}
    >
      {children}
    </BuilderContext.Provider>
  );
};

export const useBuilder = () => {
  const context = useContext(BuilderContext);
  if (context === undefined) {
    throw new Error('useBuilder must be used within a BuilderProvider');
  }
  return context;
};