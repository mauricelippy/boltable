import React from 'react';

interface IllustrationPreviewProps {
  style: string;
}

const IllustrationPreview: React.FC<IllustrationPreviewProps> = ({ style }) => {
  const getIllustrationStyle = () => {
    switch (style) {
      case 'flat':
        return (
          <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-4">
            <div className="flex items-center justify-center gap-4 h-full">
              <div className="w-12 h-12 bg-white/20 rounded-lg transform rotate-45"></div>
              <div className="w-12 h-12 bg-white/20 rounded-full"></div>
              <div className="w-12 h-12 bg-white/20 rounded-lg transform -rotate-45"></div>
            </div>
          </div>
        );
      case 'isometric':
        return (
          <div className="w-full h-full bg-gradient-to-br from-teal-500/20 to-emerald-500/20 p-4">
            <div className="flex items-center justify-center h-full">
              <div className="w-16 h-16 bg-white/20 rounded-lg transform rotate-[30deg] skew-y-[30deg]"></div>
            </div>
          </div>
        );
      case '3d':
        return (
          <div className="w-full h-full bg-gradient-to-br from-pink-500/20 to-red-500/20 p-4">
            <div className="flex items-center justify-center gap-4 h-full">
              <div className="w-12 h-12 bg-white/20 rounded-lg transform perspective-1000 rotate-y-45"></div>
              <div className="w-12 h-12 bg-white/20 rounded-lg transform perspective-1000 rotate-x-45"></div>
            </div>
          </div>
        );
      case 'minimal':
        return (
          <div className="w-full h-full bg-gradient-to-br from-gray-500/20 to-slate-500/20 p-4">
            <div className="flex items-center justify-center gap-2 h-full">
              <div className="w-8 h-8 bg-white/20 rounded-sm"></div>
              <div className="w-8 h-8 bg-white/20 rounded-full"></div>
              <div className="w-8 h-8 bg-white/20 rounded-sm"></div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return getIllustrationStyle();
};

export default IllustrationPreview;