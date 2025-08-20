'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Badge } from '@/src/components/ui/badge';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TutorialStep {
  id: string;
  title: string;
  content: string;
  interactive?: boolean;
  demo?: React.ReactNode;
}

const tutorialSteps: TutorialStep[] = [
  {
    id: 'contrast',
    title: 'Understanding Color Contrast',
    content: 'Color contrast is the difference in brightness between text and its background. Good contrast ensures your content is readable by everyone, including people with visual impairments.',
    interactive: true,
    demo: (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-yellow-100 text-yellow-900 rounded-lg text-center">
            <p className="font-semibold">Good Contrast</p>
            <Badge variant="default" className="mt-2">4.5:1 Ratio</Badge>
          </div>
          <div className="p-4 bg-yellow-100 text-yellow-300 rounded-lg text-center">
            <p className="font-semibold">Poor Contrast</p>
            <Badge variant="destructive" className="mt-2">1.2:1 Ratio</Badge>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'layout',
    title: 'Layout Fundamentals',
    content: 'Layout determines how content is organized on your page. Good layout creates visual hierarchy and guides users through your content naturally.',
    interactive: true,
    demo: (
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-2 h-20">
          <div className="bg-blue-100 rounded flex items-center justify-center text-xs">Header</div>
          <div className="bg-blue-100 rounded flex items-center justify-center text-xs">Header</div>
          <div className="bg-blue-100 rounded flex items-center justify-center text-xs">Header</div>
        </div>
        <div className="grid grid-cols-3 gap-2 h-32">
          <div className="bg-green-100 rounded flex items-center justify-center text-xs">Sidebar</div>
          <div className="bg-gray-100 rounded flex items-center justify-center text-xs">Main Content</div>
          <div className="bg-green-100 rounded flex items-center justify-center text-xs">Sidebar</div>
        </div>
        <div className="bg-purple-100 rounded h-16 flex items-center justify-center text-xs">Footer</div>
      </div>
    )
  },
  {
    id: 'typography',
    title: 'Typography Hierarchy',
    content: 'Typography hierarchy uses different font sizes, weights, and spacing to organize information and guide the reader\'s attention.',
    interactive: true,
    demo: (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Main Heading (H1)</h1>
        <h2 className="text-xl font-semibold">Section Heading (H2)</h2>
        <h3 className="text-lg font-medium">Subsection (H3)</h3>
        <p className="text-base">Body text provides the main content and should be easily readable at this size.</p>
        <p className="text-sm text-gray-600">Caption or small text for additional information.</p>
      </div>
    )
  },
  {
    id: 'accessibility',
    title: 'Accessibility Best Practices',
    content: 'Accessible design ensures your website works for everyone. This includes proper contrast, keyboard navigation, and screen reader support.',
    interactive: true,
    demo: (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-blue-500 rounded focus:ring-2 focus:ring-blue-300" tabIndex={0}></div>
          <span>Focusable elements have visible focus indicators</span>
        </div>
        <div className="p-3 bg-blue-50 border-l-4 border-blue-500">
          <p className="text-sm">Alt text describes images for screen readers</p>
        </div>
        <div className="flex items-center gap-2">
          <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Tab</kbd>
          <span className="text-sm">Navigate with keyboard</span>
        </div>
      </div>
    )
  }
];

export default function InteractiveTutorial() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const nextStep = () => {
    setCurrentStep((prev) => (prev + 1) % tutorialSteps.length);
  };

  const prevStep = () => {
    setCurrentStep((prev) => (prev - 1 + tutorialSteps.length) % tutorialSteps.length);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const currentTutorial = tutorialSteps[currentStep];

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">Interactive Tutorial</CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline">
              {currentStep + 1} of {tutorialSteps.length}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={togglePlay}
              className="flex items-center gap-1"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isPlaying ? 'Pause' : 'Play'}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-lg font-semibold mb-3">{currentTutorial.title}</h3>
              <p className="text-gray-600 leading-relaxed">{currentTutorial.content}</p>
            </div>

            {currentTutorial.demo && (
              <div className="p-4 bg-gray-50 rounded-lg border">
                <h4 className="text-sm font-medium mb-3 text-gray-700">Interactive Demo:</h4>
                {currentTutorial.demo}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between mt-8 pt-4 border-t">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          <div className="flex gap-2">
            {tutorialSteps.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentStep ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          <Button
            onClick={nextStep}
            disabled={currentStep === tutorialSteps.length - 1}
            className="flex items-center gap-2"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}