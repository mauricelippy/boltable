import React from 'react';

interface FontBoxProps {
  name: string;
  family: string;
  selected: boolean;
  onClick: () => void;
}

const FontBox: React.FC<FontBoxProps> = ({ name, family, selected, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-lg transition-all duration-300 cursor-pointer
        ${selected ? 'ring-2 ring-teal-500 scale-[1.02]' : 'hover:scale-[1.02]'}
      `}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20" />
      
      <div className="relative p-4 flex flex-col">
        <h3 
          className="text-xl mb-1 text-white"
          style={{ fontFamily: family }}
        >
          {name}
        </h3>
        <p 
          className="text-xs text-gray-300 line-clamp-2"
          style={{ fontFamily: family }}
        >
          The quick brown fox jumps over the lazy dog
        </p>
      </div>
    </div>
  );
};

export default FontBox;