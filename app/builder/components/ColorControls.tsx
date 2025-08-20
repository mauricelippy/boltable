'use client';

import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useBuilder } from '@/contexts/builder-context';
import { meetsContrastStandards } from '@/lib/utils';

export default function ColorControls() {
  const { config, updateColors } = useBuilder();

  const accentColors = {
    blue: '#3b82f6',
    green: '#10b981',
    pink: '#ec4899',
    orange: '#f97316'
  };

  const backgroundColors = {
    light: '#ffffff',
    dark: '#111827'
  };

  const currentAccent = accentColors[config.colors.accent];
  const currentBackground = backgroundColors[config.colors.theme];
  const hasGoodContrast = meetsContrastStandards(currentAccent, currentBackground);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Color Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="theme">Theme</Label>
          <Select
            value={config.colors.theme}
            onValueChange={(value: 'light' | 'dark') => updateColors({ theme: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="accent">Accent Color</Label>
          <Select
            value={config.colors.accent}
            onValueChange={(value: 'blue' | 'green' | 'pink' | 'orange') => updateColors({ accent: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="blue">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
                  Blue
                </div>
              </SelectItem>
              <SelectItem value="green">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                  Green
                </div>
              </SelectItem>
              <SelectItem value="pink">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-pink-500 rounded mr-2"></div>
                  Pink
                </div>
              </SelectItem>
              <SelectItem value="orange">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-orange-500 rounded mr-2"></div>
                  Orange
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
          {!hasGoodContrast && (
            <Badge variant="destructive" className="text-xs">
              ⚠ Low contrast, hard to read
            </Badge>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="surface">Surface Style</Label>
          <Select
            value={config.colors.surface}
            onValueChange={(value: 'flat' | 'glass') => updateColors({ surface: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="flat">Flat</SelectItem>
              <SelectItem value="glass">Glass</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="radius">Border Radius</Label>
          <Select
            value={config.colors.radius}
            onValueChange={(value: 'md' | 'xl' | '2xl') => updateColors({ radius: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="md">Medium</SelectItem>
              <SelectItem value="xl">Large</SelectItem>
              <SelectItem value="2xl">Extra Large</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="shadow">Shadow</Label>
          <Select
            value={config.colors.shadow}
            onValueChange={(value: 'none' | 'soft' | 'deep') => updateColors({ shadow: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="soft">Soft</SelectItem>
              <SelectItem value="deep">Deep</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}