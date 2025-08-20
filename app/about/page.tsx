'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Sparkles } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Sparkles className="h-16 w-16 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Boltable+</h1>
          <p className="text-xl text-gray-600">
            Empowering everyone to build beautiful websites
          </p>
        </div>

        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 mb-6">
                Boltable+ is designed to democratize web design by making it accessible to everyone, 
                regardless of their technical background. We believe that great ideas shouldn't be 
                limited by technical barriers.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">How It Works</h2>
              <p className="text-gray-600 mb-6">
                Our AI-powered prompt system understands your vision and creates a starting point 
                for your website. From there, our guided builder helps you refine every aspect 
                of your design with intuitive controls and real-time previews.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">Built for Everyone</h2>
              <p className="text-gray-600 mb-6">
                Whether you're a student working on a project, an educator creating course materials, 
                or a creator sharing your passion with the world, Boltable+ provides the tools you 
                need to bring your ideas to life.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">Accessibility First</h2>
              <p className="text-gray-600">
                We're committed to creating inclusive experiences. Every website built with Boltable+ 
                includes accessibility features by default, ensuring your content reaches everyone.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Link href="/builder">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
              Start Building
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}