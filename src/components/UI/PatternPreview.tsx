import React from 'react';

interface PatternPreviewProps {
  style: string;
}

const PatternPreview: React.FC<PatternPreviewProps> = ({ style }) => {
  const getPatternStyle = () => {
    switch (style) {
      case 'geometric':
        return (
          <div className="w-full h-full bg-black/20 p-4">
            <div className="grid grid-cols-4 grid-rows-4 gap-1 h-full">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="bg-white/10 rounded-sm"></div>
              ))}
            </div>
          </div>
        );
      case 'organic':
        return (
          <div className="w-full h-full bg-black/20 p-4">
            <div className="relative h-full">
              <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-white/10 rounded-full"></div>
              <div className="absolute top-1/3 right-1/4 w-1/3 h-1/3 bg-white/10 rounded-full"></div>
              <div className="absolute bottom-1/4 left-1/3 w-1/3 h-1/3 bg-white/10 rounded-full"></div>
            </div>
          </div>
        );
      case 'abstract-pattern':
        return (
          <div className="w-full h-full bg-black/20 p-4">
            <div className="grid grid-cols-3 grid-rows-3 gap-2 h-full transform rotate-45">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="bg-white/10"></div>
              ))}
            </div>
          </div>
        );
      case 'minimal-pattern':
        return (
          <div className="w-full h-full bg-black/20 p-4">
            <div className="grid grid-cols-2 grid-rows-2 gap-4 h-full">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white/10"></div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return getPatternStyle();
};

export default PatternPreview;