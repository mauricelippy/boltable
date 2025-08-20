'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Shield className="h-16 w-16 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-xl text-gray-600">
            Your privacy is important to us
          </p>
        </div>

        <Card>
          <CardContent className="p-8">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Demo Mode</h2>
              <p className="text-gray-600 mb-6">
                Boltable+ currently operates in Demo Mode. All data is stored locally in your 
                browser's localStorage and is never transmitted to our servers.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Collection</h2>
              <p className="text-gray-600 mb-6">
                We do not collect, store, or transmit any personal information. Your website 
                configurations, presets, and prompts remain entirely on your device.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">Local Storage</h2>
              <p className="text-gray-600 mb-6">
                The application uses your browser's localStorage to save your configurations 
                and presets. This data remains on your device and can be cleared at any time 
                through your browser settings.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">Third-Party Services</h2>
              <p className="text-gray-600 mb-6">
                We use Google Fonts to load typography options. This may involve requests to 
                Google's servers when fonts are loaded.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Policy</h2>
              <p className="text-gray-600 mb-6">
                As we develop Boltable+ further, this privacy policy may be updated. Any changes 
                will be clearly communicated and will continue to prioritize your privacy.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact</h2>
              <p className="text-gray-600">
                If you have any questions about this privacy policy or our practices, please 
                feel free to reach out to us.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}