'use client';

import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useBuilder } from '@/contexts/builder-context';

export default function TypographyControls() {
  const { config, updateTypography } = useBuilder();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Typography Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="heading">Heading Font</Label>
          <Select
            value={config.typography.heading}
            onValueChange={(value: 'Inter' | 'Poppins' | 'Montserrat') => updateTypography({ heading: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Inter">Inter</SelectItem>
              <SelectItem value="Poppins">Poppins</SelectItem>
              <SelectItem value="Montserrat">Montserrat</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bodySize">Body Size</Label>
          <Select
            value={config.typography.bodySize}
            onValueChange={(value: 'sm' | 'base' | 'lg') => updateTypography({ bodySize: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sm">Small (14px)</SelectItem>
              <SelectItem value="base">Base (16px)</SelectItem>
              <SelectItem value="lg">Large (18px)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="lineHeight">Line Height</Label>
          <Select
            value={config.typography.lineHeight}
            onValueChange={(value: 'normal' | 'relaxed') => updateTypography({ lineHeight: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="normal">Normal (1.5)</SelectItem>
              <SelectItem value="relaxed">Relaxed (1.75)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Typography Preview */}
        <div className="mt-6 p-4 border rounded-lg bg-gray-50">
          <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: config.typography.heading }}>
            Sample Heading
          </h3>
          <p 
            className={`
              ${config.typography.bodySize === 'sm' ? 'text-sm' : config.typography.bodySize === 'lg' ? 'text-lg' : 'text-base'}
              ${config.typography.lineHeight === 'relaxed' ? 'leading-relaxed' : 'leading-normal'}
            `}
            style={{ fontFamily: config.typography.heading }}
          >
            This is sample body text that shows how your typography choices will look in the final website.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}