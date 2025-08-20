'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Badge } from '@/src/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/src/components/ui/tabs';
import { Download, Code, Globe, Smartphone, Monitor, FileText } from 'lucide-react';
import { useBuilder } from '@/src/contexts/builder-context';
import { exportToZip } from '@/src/lib/export';

export default function ExportOptions() {
  const [isExporting, setIsExporting] = useState(false);
  const [exportType, setExportType] = useState<'html' | 'react' | 'vue'>('html');
  const { config } = useBuilder();

  const handleExport = async (type: 'html' | 'react' | 'vue' = 'html') => {
    setIsExporting(true);
    try {
      await exportToZip(config);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const exportOptions = [
    {
      id: 'html',
      title: 'Static HTML/CSS',
      description: 'Pure HTML and CSS files ready to host anywhere',
      icon: Globe,
      features: ['No dependencies', 'Fast loading', 'SEO friendly', 'Works everywhere'],
      recommended: true
    },
    {
      id: 'react',
      title: 'React Components',
      description: 'Modern React components with TypeScript',
      icon: Code,
      features: ['TypeScript support', 'Component-based', 'Modern tooling', 'Reusable'],
      comingSoon: true
    },
    {
      id: 'vue',
      title: 'Vue Components',
      description: 'Vue.js components with Composition API',
      icon: Code,
      features: ['Composition API', 'TypeScript ready', 'Modern Vue', 'Reactive'],
      comingSoon: true
    }
  ];

  const devicePreviews = [
    { name: 'Desktop', icon: Monitor, width: '1024px' },
    { name: 'Tablet', icon: Monitor, width: '768px' },
    { name: 'Mobile', icon: Smartphone, width: '375px' }
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Your Website
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={exportType} onValueChange={(value) => setExportType(value as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="html">HTML/CSS</TabsTrigger>
              <TabsTrigger value="react" disabled>React</TabsTrigger>
              <TabsTrigger value="vue" disabled>Vue</TabsTrigger>
            </TabsList>

            <div className="mt-6 space-y-4">
              {exportOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <div
                    key={option.id}
                    className={`p-4 rounded-lg border transition-colors ${
                      exportType === option.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                    } ${option.comingSoon ? 'opacity-50' : ''}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <Icon className="h-6 w-6 mt-1 text-blue-600" />
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{option.title}</h3>
                            {option.recommended && (
                              <Badge variant="default" className="text-xs">Recommended</Badge>
                            )}
                            {option.comingSoon && (
                              <Badge variant="secondary" className="text-xs">Coming Soon</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{option.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {option.features.map((feature, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <TabsContent value="html" className="mt-6">
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">What's Included:</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• index.html - Your complete webpage</li>
                    <li>• styles.css - All styling and responsive design</li>
                    <li>• README.md - Setup and customization guide</li>
                    <li>• Fully responsive design for all devices</li>
                    <li>• Accessibility features built-in</li>
                  </ul>
                </div>

                <Button
                  onClick={() => handleExport('html')}
                  disabled={isExporting}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="lg"
                >
                  {isExporting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" />
                      Download HTML/CSS
                    </>
                  )}
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Device Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="h-5 w-5" />
            Responsive Preview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {devicePreviews.map((device) => {
              const Icon = device.icon;
              return (
                <div key={device.name} className="text-center">
                  <div className="p-4 border rounded-lg bg-gray-50 mb-2">
                    <Icon className="h-8 w-8 mx-auto text-gray-600" />
                  </div>
                  <div className="text-sm font-medium">{device.name}</div>
                  <div className="text-xs text-gray-500">{device.width}</div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              Your website automatically adapts to all screen sizes and devices.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}