import { Play, Clock, Layers, Tractor as Transform, Wand2, VenetianMask as Mask, Layout, Copy, Eye, Mountain, Box } from 'lucide-react';

export interface AnimationOption {
  id: string;
  title: string;
  description: string;
  icon: typeof Play | typeof Clock | typeof Layers | typeof Transform | typeof Wand2 | typeof Mask | typeof Layout | typeof Copy | typeof Eye | typeof Mountain | typeof Box;
  previewUrl?: string;
}

export const animationOptions: AnimationOption[] = [
  {
    id: 'easing',
    title: 'Easing',
    description: 'Smooth transitions between states using various easing functions',
    icon: Play
  },
  {
    id: 'offset-delay',
    title: 'Offset & Delay',
    description: 'Staggered animations with calculated timing offsets',
    icon: Clock
  },
  {
    id: 'parenting',
    title: 'Parenting',
    description: 'Parent-child relationships in animation hierarchies',
    icon: Layers
  },
  {
    id: 'transforming',
    title: 'Transforming',
    description: 'Scale, rotate, and translate elements smoothly',
    icon: Transform
  },
  {
    id: 'value-change',
    title: 'Value Change',
    description: 'Animate numerical values and properties',
    icon: Wand2
  },
  {
    id: 'masking',
    title: 'Masking',
    description: 'Reveal and hide content using mask animations',
    icon: Mask
  },
  {
    id: 'overlay',
    title: 'Overlay',
    description: 'Layer-based animations with depth and interaction',
    icon: Layout
  },
  {
    id: 'cloning',
    title: 'Cloning',
    description: 'Duplicate and animate multiple elements',
    icon: Copy
  },
  {
    id: 'obscuration',
    title: 'Obscuration',
    description: 'Progressive reveal and hide animations',
    icon: Eye
  },
  {
    id: 'parallax',
    title: 'Parallax',
    description: 'Multi-layer depth animations on scroll',
    icon: Mountain
  },
  {
    id: 'dimensionality',
    title: 'Dimensionality',
    description: '3D transformations and perspective animations',
    icon: Box
  }
];