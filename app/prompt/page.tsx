'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, ArrowRight, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import { generateFromPrompt, getPromptSuggestions } from '@/lib/prompt-generator';
import { useBuilder } from '@/contexts/builder-context';

export default function PromptPage() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const router = useRouter();
  const { updateConfig } = useBuilder();

  const suggestions = getPromptSuggestions();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    
    // Simulate generation delay for better UX
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const { config } = generateFromPrompt(prompt);
    updateConfig(config);
    
    setIsGenerating(false);
    router.push('/builder');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setPrompt(suggestion);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card className="shadow-2xl border-0">
          <CardHeader className="text-center pb-8">
            <div className="flex justify-center mb-4">
              <Sparkles className="h-12 w-12 text-purple-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900 mb-2">
              Describe Your Website
            </CardTitle>
            <p className="text-gray-600">
              Tell us what you want to build, and we'll create a starter configuration for you.
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div>
              <Textarea
                placeholder="e.g., A portfolio website for a graphic designer with a dark theme and modern layout..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[120px] text-lg resize-none"
              />
            </div>

            <Button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 text-lg"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="mr-2"
                  >
                    <Sparkles className="h-5 w-5" />
                  </motion.div>
                  Generating...
                </>
              ) : (
                <>
                  Build This Site
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>

            <div className="pt-6 border-t">
              <div className="flex items-center mb-4">
                <Lightbulb className="h-5 w-5 text-yellow-600 mr-2" />
                <span className="text-sm font-medium text-gray-700">Need inspiration?</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {suggestions.slice(0, 4).map((suggestion, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="text-left p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors text-sm text-gray-700"
                  >
                    {suggestion}
                  </motion.button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}