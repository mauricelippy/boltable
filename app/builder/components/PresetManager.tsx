'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Save, Download, Trash2 } from 'lucide-react';
import { useBuilder } from '@/contexts/builder-context';
import { SEEDED_PRESETS } from '@/types/builder';
import { formatDate } from '@/lib/utils';

interface PresetManagerProps {
  onClose: () => void;
}

export default function PresetManager({ onClose }: PresetManagerProps) {
  const [presetName, setPresetName] = useState('');
  const { savePreset, loadPreset, getPresets, deletePreset, loadSample } = useBuilder();

  const userPresets = getPresets();

  const handleSavePreset = () => {
    if (presetName.trim()) {
      savePreset(presetName.trim());
      setPresetName('');
    }
  };

  const handleLoadPreset = (id: string) => {
    loadPreset(id);
    onClose();
  };

  const handleLoadSample = (sampleId: string) => {
    loadSample(sampleId);
    onClose();
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Manage Presets</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="samples" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="samples">Sample Presets</TabsTrigger>
            <TabsTrigger value="saved">Your Presets</TabsTrigger>
          </TabsList>

          <TabsContent value="samples" className="space-y-4">
            <div className="grid gap-4">
              {SEEDED_PRESETS.map((preset) => (
                <Card key={preset.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{preset.name}</CardTitle>
                        <p className="text-sm text-gray-500 mt-1">
                          {preset.config.colors.theme} theme • {preset.config.colors.accent} accent
                        </p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => handleLoadSample(preset.id)}
                        className="bg-indigo-600 hover:bg-indigo-700"
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Load
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="saved" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Save Current Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter preset name..."
                    value={presetName}
                    onChange={(e) => setPresetName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSavePreset()}
                  />
                  <Button onClick={handleSavePreset} disabled={!presetName.trim()}>
                    <Save className="mr-2 h-4 w-4" />
                    Save
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4">
              {userPresets.length === 0 ? (
                <Card>
                  <CardContent className="pt-6 text-center text-gray-500">
                    No saved presets yet. Save your current configuration to get started.
                  </CardContent>
                </Card>
              ) : (
                userPresets.map((preset) => (
                  <Card key={preset.id}>
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{preset.name}</CardTitle>
                          <p className="text-sm text-gray-500 mt-1">
                            Saved {formatDate(new Date(preset.createdAt))}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleLoadPreset(preset.id)}
                          >
                            <Download className="mr-2 h-4 w-4" />
                            Load
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => deletePreset(preset.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}