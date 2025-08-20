'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/src/components/ui/tabs';
import { ArrowLeft, Layout, Palette, Type, Eye, Blocks, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import InteractiveTutorial from './components/InteractiveTutorial';

const learningCards = [
  {
    icon: Layout,
    title: "What is Layout?",
    content: "Layout determines how content is arranged on your webpage. It includes the width of your container, spacing between elements, and how your hero section is positioned. A good layout creates visual hierarchy and guides users through your content."
  },
  {
    icon: Palette,
    title: "Why Contrast Matters",
    content: "Color contrast is crucial for accessibility. It ensures that text is readable for everyone, including people with visual impairments. A contrast ratio of at least 4.5:1 is recommended for normal text to meet accessibility standards."
  },
  {
    icon: Type,
    title: "Typography Basics",
    content: "Typography affects readability and user experience. Choose fonts that match your brand personality, ensure appropriate sizing for different screen sizes, and maintain consistent spacing. Good typography creates hierarchy and improves comprehension."
  },
  {
    icon: Blocks,
    title: "What are Components?",
    content: "Components are reusable building blocks of your website. Common components include navigation bars, hero sections, feature cards, and footers. Each component serves a specific purpose and can be styled consistently across your site."
  },
  {
    icon: Eye,
    title: "Accessibility First",
    content: "Accessible design ensures your website works for everyone. This includes proper color contrast, keyboard navigation support, screen reader compatibility, and clear focus indicators. Good accessibility benefits all users."
  },
  {
    icon: Zap,
    title: "Performance Tips",
    content: "Fast-loading websites provide better user experience and rank higher in search results. Optimize images, minimize code, use efficient fonts, and consider your users' internet connection speeds when designing."
  }
];

export default function LearnPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100">
      {/* Header */}
      <header className="p-6">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Learn Web Design</h1>
          <p className="text-xl text-gray-600">
            Understanding the fundamentals of good web design
          </p>
        </div>
      </header>

      {/* Learning Cards */}
      <main className="px-6 pb-12">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="tutorial" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="tutorial">Interactive Tutorial</TabsTrigger>
              <TabsTrigger value="reference">Quick Reference</TabsTrigger>
            </TabsList>
            
            <TabsContent value="tutorial">
              <InteractiveTutorial />
            </TabsContent>
            
            <TabsContent value="reference">
              <div className="grid md:grid-cols-2 gap-6">
                {learningCards.map((card, index) => {
                  const Icon = card.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="h-full hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-indigo-100 rounded-lg">
                              <Icon className="h-6 w-6 text-indigo-600" />
                            </div>
                            <CardTitle className="text-xl">{card.title}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-600 leading-relaxed">{card.content}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to build your website?
          </h2>
          <div className="flex justify-center space-x-4">
            <Link href="/prompt">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                Start from Prompt
              </Button>
            </Link>
            <Link href="/builder">
              <Button size="lg" variant="outline">
                Open Builder
              </Button>
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}