'use client';

import { BuilderProvider } from '@/contexts/builder-context';
import BuilderInterface from './components/BuilderInterface';

export default function BuilderPage() {
  return (
    <BuilderProvider>
      <BuilderInterface />
    </BuilderProvider>
  );
}