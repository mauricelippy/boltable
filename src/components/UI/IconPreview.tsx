import React from 'react';
import { 
  Home, 
  User, 
  Settings, 
  Mail,
  Heart
} from 'lucide-react';

interface IconPreviewProps {
  style: string;
}

const IconPreview: React.FC<IconPreviewProps> = ({ style }) => {
  const getIcon = () => {
    switch (style) {
      case 'line':
        return <Home size={48} className="text-white/80 stroke-[1.5]" />;
      case 'solid':
        return <User size={48} className="text-white/80 fill-current" />;
      case 'gradient':
        return (
          <div className="relative">
            <Settings 
              size={48} 
              className="relative z-10 text-transparent fill-[url(#gradient)]" 
            />
            <svg width="0" height="0">
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#A855F7" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        );
      case 'duotone':
        return (
          <div className="relative">
            <Heart size={48} className="absolute inset-0 text-purple-500/30 fill-current" />
            <Heart size={48} className="relative z-10 text-blue-500/80" />
          </div>
        );
      default:
        return <Mail size={48} className="text-white/80" />;
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      {getIcon()}
    </div>
  );
};

export default IconPreview;