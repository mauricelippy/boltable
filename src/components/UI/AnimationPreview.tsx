import React from 'react';

interface AnimationPreviewProps {
  type: string;
  isActive: boolean;
}

const AnimationPreview: React.FC<AnimationPreviewProps> = ({ type, isActive }) => {
  const getAnimationStyle = () => {
    const baseStyle = "w-12 h-12 bg-teal-500/50 rounded-lg transition-all duration-1000";
    
    switch (type) {
      case 'easing':
        return `${baseStyle} ${isActive ? 'translate-x-[200%]' : ''}`;
      case 'offset-delay':
        return (
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`w-8 h-8 bg-teal-500/50 rounded-lg transition-all duration-500`}
                style={{
                  transform: isActive ? 'translateY(100%)' : '',
                  transitionDelay: `${i * 200}ms`
                }}
              />
            ))}
          </div>
        );
      case 'parenting':
        return (
          <div className={`${baseStyle} flex items-center justify-center transition-transform duration-500 ${isActive ? 'scale-150' : ''}`}>
            <div className={`w-6 h-6 bg-white/30 rounded-lg transition-transform duration-500 ${isActive ? 'scale-50' : ''}`} />
          </div>
        );
      case 'transforming':
        return `${baseStyle} ${isActive ? 'rotate-180 scale-150' : ''}`;
      case 'value-change':
        return (
          <div className={`${baseStyle} flex items-center justify-center font-mono text-white`}>
            {isActive ? '100' : '0'}
          </div>
        );
      case 'masking':
        return (
          <div className="relative w-full h-full overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-r from-teal-500/50 to-purple-500/50 transition-transform duration-1000 ${isActive ? 'translate-x-0' : '-translate-x-full'}`} />
          </div>
        );
      case 'overlay':
        return (
          <div className="relative w-32 h-32">
            <div className={`absolute inset-0 bg-teal-500/30 rounded-lg transition-all duration-500 ${isActive ? 'translate-x-8 translate-y-8' : ''}`} />
            <div className={`absolute inset-0 bg-purple-500/30 rounded-lg transition-all duration-500 ${isActive ? '-translate-x-8 -translate-y-8' : ''}`} />
          </div>
        );
      case 'cloning':
        return (
          <div className="relative w-32 h-32">
            {isActive && (
              <>
                <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-teal-500/30 rounded-lg animate-ping" />
                <div className="absolute top-1/4 right-1/4 w-8 h-8 bg-teal-500/30 rounded-lg animate-ping" style={{ animationDelay: '200ms' }} />
                <div className="absolute bottom-1/4 left-1/4 w-8 h-8 bg-teal-500/30 rounded-lg animate-ping" style={{ animationDelay: '400ms' }} />
                <div className="absolute bottom-1/4 right-1/4 w-8 h-8 bg-teal-500/30 rounded-lg animate-ping" style={{ animationDelay: '600ms' }} />
              </>
            )}
            <div className="absolute inset-0 m-auto w-8 h-8 bg-teal-500/50 rounded-lg" />
          </div>
        );
      case 'obscuration':
        return (
          <div className="relative w-32 h-32 bg-black/20">
            <div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-teal-500/50 to-transparent transition-transform duration-1000"
              style={{
                transform: isActive ? 'translateX(100%)' : 'translateX(-100%)'
              }}
            />
          </div>
        );
      case 'parallax':
        return (
          <div className="relative w-32 h-32 overflow-hidden">
            <div 
              className="absolute inset-0 bg-teal-900/30 transition-transform duration-500"
              style={{ transform: isActive ? 'translateY(-10%)' : '' }}
            />
            <div 
              className="absolute inset-0 bg-teal-700/30 transition-transform duration-500"
              style={{ transform: isActive ? 'translateY(-20%)' : '' }}
            />
            <div 
              className="absolute inset-0 bg-teal-500/30 transition-transform duration-500"
              style={{ transform: isActive ? 'translateY(-30%)' : '' }}
            />
          </div>
        );
      case 'dimensionality':
        return `${baseStyle} ${isActive ? 'rotate-[60deg] skew-y-12 scale-125' : ''}`;
      default:
        return baseStyle;
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center">
      {typeof getAnimationStyle() === 'string' ? (
        <div className={getAnimationStyle() as string} />
      ) : (
        getAnimationStyle()
      )}
    </div>
  );
};

export default AnimationPreview;