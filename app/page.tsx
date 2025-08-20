'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sparkles, Zap, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6">
        <div className="flex items-center space-x-2">
          <Sparkles className="h-8 w-8 text-indigo-600" />
          <span className="text-2xl font-bold text-gray-900">Boltable+</span>
        </div>
        <div className="flex items-center space-x-6">
          <Link href="/builder" className="text-gray-600 hover:text-gray-900">
            Playground
          </Link>
          <Link href="/learn" className="text-gray-600 hover:text-gray-900">
            Learn
          </Link>
          <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
            Demo Mode
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Build websites with
            <span className="text-indigo-600"> AI prompts</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl">
            Type your idea, see it come to life, tweak with guided controls, and export real code.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/prompt">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 text-lg">
              <Zap className="mr-2 h-5 w-5" />
              Start from Prompt
            </Button>
          </Link>
          <Link href="/builder">
            <Button size="lg" variant="outline" className="px-8 py-4 text-lg">
              <BookOpen className="mr-2 h-5 w-5" />
              Explore Builder
            </Button>
          </Link>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-0 w-full p-6 text-center text-gray-500">
        <div className="flex justify-center space-x-6">
          <Link href="/about" className="hover:text-gray-700">About</Link>
          <Link href="/privacy" className="hover:text-gray-700">Privacy</Link>
        </div>
      </footer>
    </div>
  );
}