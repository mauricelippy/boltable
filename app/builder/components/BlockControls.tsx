'use client';

import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useBuilder } from '@/contexts/builder-context';

export default function BlockControls() {
  const { config, updateBlocks } = useBuilder();

  const blocks = [
    { key: 'navbar', label: 'Navigation Bar', description: 'Top navigation menu' },
    { key: 'hero', label: 'Hero Section', description: 'Main banner area' },
    { key: 'features', label: 'Features Section', description: 'Highlight key features' },
    { key: 'testimonials', label: 'Testimonials', description: 'Customer reviews' },
    { key: 'contact', label: 'Contact Form', description: 'Contact information' },
    { key: 'footer', label: 'Footer', description: 'Bottom page information' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Page Blocks</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {blocks.map((block) => (
          <div key={block.key} className="flex items-center justify-between space-x-2">
            <div className="flex-1">
              <Label htmlFor={block.key} className="text-sm font-medium">
                {block.label}
              </Label>
              <p className="text-xs text-gray-500 mt-1">{block.description}</p>
            </div>
            <Switch
              id={block.key}
              checked={config.blocks[block.key as keyof typeof config.blocks]}
              onCheckedChange={(checked) => 
                updateBlocks({ [block.key]: checked })
              }
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}