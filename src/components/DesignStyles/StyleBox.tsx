import React from 'react';

interface StyleBoxProps {
  type: 'material-design' | 'fluent-design' | 'apple-hig' | 'minimalist' | 'neumorphism' | 'tailwind-style' | 'glassmorphism' | 'digital-brutalism' | 'organic-design' | 'retro-futurism';
}

const StyleBox: React.FC<StyleBoxProps> = ({ type }) => {
  const getGridItems = () => {
    switch (type) {
      case 'material-design':
        return (
          <div className="grid grid-cols-2 gap-1 h-full">
            <div className="bg-blue-500/30 rounded-md shadow-lg transform hover:scale-105 transition-transform"></div>
            <div className="bg-purple-500/30 rounded-md shadow-lg transform hover:scale-105 transition-transform"></div>
            <div className="bg-teal-500/30 rounded-md shadow-lg transform hover:scale-105 transition-transform"></div>
            <div className="bg-pink-500/30 rounded-md shadow-lg transform hover:scale-105 transition-transform"></div>
          </div>
        );
      case 'fluent-design':
        return (
          <div className="grid grid-cols-3 gap-1 h-full">
            <div className="bg-white/10 backdrop-blur-sm rounded-md"></div>
            <div className="bg-white/20 backdrop-blur-sm rounded-md col-span-2"></div>
            <div className="bg-white/15 backdrop-blur-sm rounded-md col-span-2"></div>
            <div className="bg-white/25 backdrop-blur-sm rounded-md"></div>
          </div>
        );
      case 'apple-hig':
        return (
          <div className="grid grid-cols-4 gap-1 h-full">
            <div className="col-span-2 bg-white/20 backdrop-blur-md rounded-lg"></div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg"></div>
            <div className="bg-white/15 backdrop-blur-md rounded-lg"></div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg"></div>
            <div className="col-span-3 bg-white/20 backdrop-blur-md rounded-lg"></div>
          </div>
        );
      case 'minimalist':
        return (
          <div className="grid grid-cols-6 gap-1 h-full">
            <div className="col-span-4 bg-white/5 rounded"></div>
            <div className="col-span-2 bg-white/10 rounded"></div>
            <div className="col-span-3 bg-white/5 rounded"></div>
            <div className="col-span-3 bg-white/10 rounded"></div>
          </div>
        );
      case 'neumorphism':
        return (
          <div className="grid grid-cols-2 gap-1 h-full">
            <div className="bg-white/10 rounded-lg shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.1),_inset_2px_2px_4px_rgba(0,0,0,0.1)]"></div>
            <div className="bg-white/10 rounded-lg shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.1),_inset_2px_2px_4px_rgba(0,0,0,0.1)]"></div>
            <div className="col-span-2 bg-white/10 rounded-lg shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.1),_inset_2px_2px_4px_rgba(0,0,0,0.1)]"></div>
          </div>
        );
      case 'tailwind-style':
        return (
          <div className="grid grid-cols-4 gap-1 h-full">
            <div className="col-span-2 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-md"></div>
            <div className="col-span-2 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-md"></div>
            <div className="bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-md"></div>
            <div className="col-span-3 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-md"></div>
          </div>
        );
      case 'glassmorphism':
        return (
          <div className="grid grid-cols-3 gap-1 h-full">
            <div className="col-span-2 bg-white/10 backdrop-blur-lg rounded-lg border border-white/20"></div>
            <div className="bg-white/20 backdrop-blur-lg rounded-lg border border-white/20"></div>
            <div className="bg-white/15 backdrop-blur-lg rounded-lg border border-white/20"></div>
            <div className="col-span-2 bg-white/10 backdrop-blur-lg rounded-lg border border-white/20"></div>
          </div>
        );
      case 'digital-brutalism':
        return (
          <div className="grid grid-cols-1 gap-1 h-full border border-white/80">
            <div className="bg-yellow-500/80 border border-black"></div>
            <div className="bg-red-500/80 border border-black"></div>
            <div className="bg-blue-500/80 border border-black"></div>
          </div>
        );
      case 'organic-design':
        return (
          <div className="relative h-full">
            <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-teal-500/20 rounded-full"></div>
            <div className="absolute top-1/3 right-1/4 w-1/3 h-1/3 bg-green-500/20 rounded-full"></div>
            <div className="absolute bottom-1/4 left-1/3 w-1/3 h-1/3 bg-emerald-500/20 rounded-full"></div>
          </div>
        );
      case 'retro-futurism':
        return (
          <div className="grid grid-cols-6 gap-px h-full bg-gradient-to-br from-purple-500/20 to-pink-500/20">
            <div className="col-span-2 bg-yellow-500/20 border border-white/40"></div>
            <div className="col-span-4 bg-cyan-500/20 border border-white/40"></div>
            <div className="col-span-3 bg-orange-500/20 border border-white/40"></div>
            <div className="col-span-3 bg-blue-500/20 border border-white/40"></div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full overflow-hidden rounded-lg bg-black/20 backdrop-blur-sm p-2">
      {getGridItems()}
    </div>
  );
};

export default StyleBox;