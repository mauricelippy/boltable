'use client';

import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useBuilder } from '@/contexts/builder-context';

export default function AccessibilityControls() {
  const { config, updateA11y } = useBuilder();

  const a11yOptions = [
    { 
      key: 'highContrast', 
      label: 'High Contrast', 
      description: 'Increase contrast for better visibility' 
    },
    { 
      key: 'dyslexiaFont', 
      label: 'Dyslexia-Friendly Font', 
      description: 'Use OpenDyslexic font for better readability' 
    },
    { 
      key: 'focusRing', 
      label: 'Focus Ring Always Visible', 
      description: 'Show focus indicators for keyboard navigation' 
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Accessibility</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {a11yOptions.map((option) => (
          <div key={option.key} className="flex items-center justify-between space-x-2">
            <div className="flex-1">
              <Label htmlFor={option.key} className="text-sm font-medium">
                {option.label}
              </Label>
              <p className="text-xs text-gray-500 mt-1">{option.description}</p>
            </div>
            <Switch
              id={option.key}
              checked={config.a11y[option.key as keyof typeof config.a11y]}
              onCheckedChange={(checked) => 
                updateA11y({ [option.key]: checked })
              }
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}