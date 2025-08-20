'use client';

import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useBuilder } from '@/contexts/builder-context';

export default function LayoutControls() {
  const { config, updateLayout } = useBuilder();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Layout Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="width">Container Width</Label>
          <Select
            value={config.layout.width}
            onValueChange={(value: 'sm' | 'md' | 'lg') => updateLayout({ width: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sm">Small (640px)</SelectItem>
              <SelectItem value="md">Medium (768px)</SelectItem>
              <SelectItem value="lg">Large (1024px)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="spacing">Spacing</Label>
          <Select
            value={config.layout.spacing}
            onValueChange={(value: 'tight' | 'roomy') => updateLayout({ spacing: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tight">Tight</SelectItem>
              <SelectItem value="roomy">Roomy</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="hero">Hero Layout</Label>
          <Select
            value={config.layout.hero}
            onValueChange={(value: 'centered' | 'split') => updateLayout({ hero: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="centered">Centered</SelectItem>
              <SelectItem value="split">Split</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}