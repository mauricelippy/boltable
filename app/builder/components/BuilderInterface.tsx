'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Save, Download, Palette, Layout, Type, Blocks, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useBuilder } from '@/contexts/builder-context';
import { exportToZip } from '@/lib/export';
import LayoutControls from './LayoutControls';
import ColorControls from './ColorControls';
import TypographyControls from './TypographyControls';
import BlockControls from './BlockControls';
import AccessibilityControls from './AccessibilityControls';
import AccessibilityPanel from './AccessibilityPanel';
import ExportOptions from './ExportOptions';
import PreviewCanvas from './PreviewCanvas';
import PresetManager from './PresetManager';

export default function BuilderInterface() {
  const [activeTab, setActiveTab] = useState('layout');
  const [isExporting, setIsExporting] = useState(false);
  const [showPresets, setShowPresets] = useState(false);
  const { config } = useBuilder();

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await exportToZip(config);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Website Builder</h1>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={() => setShowPresets(true)}
              className="flex items-center"
            >
              <Save className="mr-2 h-4 w-4" />
              Presets
            </Button>
            <Button
              onClick={handleExport}
              disabled={isExporting}
              className="bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              {isExporting ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="mr-2"
                  >
                    <Download className="h-4 w-4" />
                  </motion.div>
                  Exporting...
                </>
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Left Panel - Controls */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-7 p-1 m-4">
              <TabsTrigger value="layout" className="flex flex-col items-center p-2">
                <Layout className="h-4 w-4 mb-1" />
                <span className="text-xs">Layout</span>
              </TabsTrigger>
              <TabsTrigger value="colors" className="flex flex-col items-center p-2">
                <Palette className="h-4 w-4 mb-1" />
                <span className="text-xs">Colors</span>
              </TabsTrigger>
              <TabsTrigger value="typography" className="flex flex-col items-center p-2">
                <Type className="h-4 w-4 mb-1" />
                <span className="text-xs">Type</span>
              </TabsTrigger>
              <TabsTrigger value="blocks" className="flex flex-col items-center p-2">
                <Blocks className="h-4 w-4 mb-1" />
                <span className="text-xs">Blocks</span>
              </TabsTrigger>
              <TabsTrigger value="a11y" className="flex flex-col items-center p-2">
                <Eye className="h-4 w-4 mb-1" />
                <span className="text-xs">A11y</span>
              </TabsTrigger>
              <TabsTrigger value="report" className="flex flex-col items-center p-2">
                <Eye className="h-4 w-4 mb-1" />
                <span className="text-xs">Report</span>
              </TabsTrigger>
              <TabsTrigger value="export" className="flex flex-col items-center p-2">
                <Download className="h-4 w-4 mb-1" />
                <span className="text-xs">Export</span>
              </TabsTrigger>
            </TabsList>

            <div className="px-4 pb-4">
              <TabsContent value="layout">
                <LayoutControls />
              </TabsContent>
              <TabsContent value="colors">
                <ColorControls />
              </TabsContent>
              <TabsContent value="typography">
                <TypographyControls />
              </TabsContent>
              <TabsContent value="blocks">
                <BlockControls />
              </TabsContent>
              <TabsContent value="a11y">
                <AccessibilityControls />
              </TabsContent>
              <TabsContent value="report">
                <AccessibilityPanel />
              </TabsContent>
              <TabsContent value="export">
                <ExportOptions />
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Right Panel - Preview */}
        <div className="flex-1 p-6">
          <Card className="h-full">
            <PreviewCanvas />
          </Card>
        </div>
      </div>

      {/* Preset Manager Modal */}
      {showPresets && (
        <PresetManager onClose={() => setShowPresets(false)} />
      )}
    </div>
  );
}