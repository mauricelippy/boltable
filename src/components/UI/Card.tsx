import React from 'react';
import { 
  Columns2, 
  Columns3,
  Grid, 
  Layout, 
  LayoutPanelTop,
  PanelTop,
  MonitorUp,
  ArrowDown,
  Maximize,
  Split,
  Palette, 
  Type, 
  UserSquare2, 
  ShoppingCart, 
  Search, 
  MessageSquare,
  Settings
} from 'lucide-react';

interface CardProps {
  title: string;
  description: string;
  imageUrl?: string;
  selected?: boolean;
  onClick?: () => void;
  onOptionsClick?: () => void;
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ 
  title, 
  description, 
  imageUrl, 
  selected = false, 
  onClick,
  onOptionsClick,
  children
}) => {
  const getIcon = () => {
    switch (title) {
      case 'Single Column':
        return (
          <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
            <div className="w-4 h-12 bg-blue-500/80 rounded-md"></div>
          </div>
        );
      case 'Two Column':
        return (
          <div className="w-12 h-12 flex items-center justify-center gap-2 flex-shrink-0">
            <div className="w-4 h-12 bg-purple-500/80 rounded-md"></div>
            <div className="w-4 h-12 bg-purple-500/80 rounded-md"></div>
          </div>
        );
      case 'Three Column':
        return (
          <div className="w-12 h-12 flex items-center justify-center gap-1 flex-shrink-0">
            <div className="w-3 h-12 bg-teal-500/80 rounded-md"></div>
            <div className="w-3 h-12 bg-teal-500/80 rounded-md"></div>
            <div className="w-3 h-12 bg-teal-500/80 rounded-md"></div>
          </div>
        );
      case 'Grid Layout':
        return (
          <div className="w-12 h-12 grid grid-cols-2 gap-1 flex-shrink-0">
            <div className="bg-pink-500/80 rounded-md"></div>
            <div className="bg-pink-500/80 rounded-md"></div>
            <div className="bg-pink-500/80 rounded-md"></div>
            <div className="bg-pink-500/80 rounded-md"></div>
          </div>
        );
      case 'Flexbox Layout':
        return (
          <div className="w-12 h-12 flex items-center justify-center gap-1 flex-shrink-0">
            <div className="w-2 h-8 bg-blue-500/80 rounded-md transform hover:scale-110 transition-transform"></div>
            <div className="w-2 h-10 bg-blue-500/80 rounded-md transform hover:scale-110 transition-transform"></div>
            <div className="w-2 h-6 bg-blue-500/80 rounded-md transform hover:scale-110 transition-transform"></div>
            <div className="w-2 h-9 bg-blue-500/80 rounded-md transform hover:scale-110 transition-transform"></div>
          </div>
        );
      case 'Masonry Layout':
        return (
          <div className="w-12 h-12 grid grid-cols-3 gap-1 flex-shrink-0">
            <div className="bg-purple-500/80 rounded-md h-8"></div>
            <div className="bg-purple-500/80 rounded-md h-6"></div>
            <div className="bg-purple-500/80 rounded-md h-10"></div>
            <div className="bg-purple-500/80 rounded-md h-7"></div>
            <div className="bg-purple-500/80 rounded-md h-9"></div>
            <div className="bg-purple-500/80 rounded-md h-5"></div>
          </div>
        );
      case 'Asymmetrical Layout':
        return (
          <div className="w-12 h-12 grid grid-cols-3 gap-1 flex-shrink-0">
            <div className="col-span-2 bg-yellow-500/80 rounded-md"></div>
            <div className="bg-yellow-500/80 rounded-md"></div>
            <div className="bg-yellow-500/80 rounded-md"></div>
            <div className="col-span-2 bg-yellow-500/80 rounded-md"></div>
          </div>
        );
      case 'Card Based':
        return (
          <div className="w-12 h-12 grid grid-cols-2 gap-1 flex-shrink-0">
            <div className="bg-indigo-500/80 rounded-md aspect-square"></div>
            <div className="bg-indigo-500/80 rounded-md aspect-square"></div>
            <div className="bg-indigo-500/80 rounded-md aspect-square"></div>
            <div className="bg-indigo-500/80 rounded-md aspect-square"></div>
          </div>
        );
      case 'Hero Section':
        return (
          <div className="w-12 h-12 flex flex-col gap-1 flex-shrink-0">
            <div className="h-8 bg-cyan-500/80 rounded-md"></div>
            <div className="h-4 bg-cyan-500/80 rounded-md"></div>
          </div>
        );
      case 'Header':
        return (
          <div className="w-12 h-12 flex flex-col gap-1 flex-shrink-0">
            <div className="h-3 bg-emerald-500/80 rounded-md"></div>
            <div className="flex-1"></div>
          </div>
        );
      case 'Footer':
        return (
          <div className="w-12 h-12 flex flex-col gap-1 flex-shrink-0">
            <div className="flex-1"></div>
            <div className="h-3 bg-orange-500/80 rounded-md"></div>
          </div>
        );
      case 'Full Screen':
        return (
          <div className="w-12 h-12 p-1 flex-shrink-0">
            <div className="w-full h-full bg-rose-500/80 rounded-md"></div>
          </div>
        );
      case 'Split Screen':
        return (
          <div className="w-12 h-12 flex gap-1 flex-shrink-0">
            <div className="w-1/2 bg-amber-500/80 rounded-md"></div>
            <div className="w-1/2 bg-amber-500/80 rounded-md"></div>
          </div>
        );
      case 'Left Sidebar':
        return (
          <div className="w-12 h-12 flex gap-1 flex-shrink-0">
            <div className="w-3 bg-green-500/80 rounded-md"></div>
            <div className="flex-1 bg-gray-500/60 rounded-md"></div>
          </div>
        );
      case 'Right Sidebar':
        return (
          <div className="w-12 h-12 flex gap-1 flex-shrink-0">
            <div className="flex-1 bg-gray-500/60 rounded-md"></div>
            <div className="w-3 bg-green-500/80 rounded-md"></div>
          </div>
        );
      case 'Full Viewport Height':
        return (
          <div className="w-12 h-12 p-1 flex-shrink-0">
            <div className="w-full h-full bg-indigo-500/80 rounded-md border-2 border-white/40 relative">
              <div className="absolute inset-1 border border-white/60 rounded-sm"></div>
            </div>
          </div>
        );
      case 'Material Design':
      case 'Fluent Design':
      case 'Neumorphism':
      case 'Minimalist':
        return <Palette className="w-12 h-12 text-violet-500/80 flex-shrink-0" />;
      case 'User Login':
        return <UserSquare2 className="w-12 h-12 text-blue-500/80 flex-shrink-0" />;
      case 'E-commerce':
        return <ShoppingCart className="w-12 h-12 text-green-500/80 flex-shrink-0" />;
      case 'Search':
        return <Search className="w-12 h-12 text-orange-500/80 flex-shrink-0" />;
      case 'Contact Form':
        return <MessageSquare className="w-12 h-12 text-purple-500/80 flex-shrink-0" />;
      default:
        return <Type className="w-12 h-12 text-gray-500/80 flex-shrink-0" />;
    }
  };

  return (
    <div 
      className={`
        group relative overflow-hidden rounded-xl cursor-pointer
        transition-all duration-200 ease-out
        ${selected ? 'ring-2 ring-teal-500 transform scale-[1.02] shadow-2xl shadow-teal-500/25' : 'hover:transform hover:scale-[1.01] hover:shadow-xl'}
      `}
      onClick={onClick}
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent" />
      <div className="absolute inset-0 backdrop-blur-[8px]" />
      <div className="absolute inset-0 border border-white/20" />
      
      {/* Animated background for selected state */}
      {selected && (
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-blue-500/10 animate-pulse" />
      )}
      
      {/* Content */}
      <div className="relative p-6 flex flex-col items-center text-center z-10 min-h-[200px]">
        <div className="transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
          {getIcon()}
        </div>
        <h3 className="text-xl font-bold mt-4 mb-2 text-white">{title}</h3>
        <p className="text-gray-300 text-sm">{description}</p>
        {children && (
          <div className="mt-4 w-full">
            {children}
          </div>
        )}
        {onOptionsClick && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOptionsClick();
            }}
            className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm text-white flex items-center gap-2 transition-all duration-200 hover:scale-105"
          >
            <Settings size={16} />
            Choose Style
          </button>
        )}
      </div>
    </div>
  );
};

export default Card;