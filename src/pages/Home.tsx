import { useNavigate } from 'react-router-dom';
import { Sparkles, Cuboid as Cube, Boxes, Box, Hexagon, Circle, Triangle } from 'lucide-react';
import { useState } from 'react';

const Home = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');

  const generateRandomCode = () => {
    const codeSnippets = [
      'const app = createApp();',
      'import { useState } from "react";',
      'function BoltComponent() {',
      'npm install @bolt/core',
      'export default function App()',
      '<div className="flex">',
      'const [state, setState] =',
      'useEffect(() => {',
      'tailwind.config.js',
      'git commit -m "init"'
    ];
    return codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
  };

  const handleClick = () => {
    setIsLoading(true);
    
    // Create loading animation with changing code snippets
    let count = 0;
    const interval = setInterval(() => {
      setLoadingText(generateRandomCode());
      count++;
      
      if (count >= 4) {
        clearInterval(interval);
        setTimeout(() => {
          setIsLoading(false);
          navigate('/project-setup');
        }, 500);
      }
    }, 500);
  };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent"></div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <div className="mb-2">
          <Cube className="w-20 h-20 text-blue-400 rotate-12 transform-gpu hover:rotate-45 transition-transform duration-500" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          Boltable 
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 mb-12">
          <em>building <strong className="text-white">prompts</strong> so you can build your <strong className="text-white">dream</strong></em>
        </p>
        
        <button
          onClick={handleClick}
          disabled={isLoading}
          className={`
            relative px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm 
            rounded-lg border border-white/20 transition-all duration-300 
            hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]
            disabled:opacity-50 disabled:cursor-not-allowed
            ${isLoading ? 'w-64 md:w-96' : 'w-auto'}
          `}
        >
          {!isLoading && (
            <span className="text-white text-lg font-medium">
              Let's Build
            </span>
          )}
          
          {isLoading && (
            <span className="absolute inset-0 flex items-center justify-center text-sm text-blue-300 font-mono">
              {loadingText}
            </span>
          )}
        </button>
      </div>

      {/* Large 3D Floating elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large cube top left */}
        <div 
          className="floating-element top-[15%] left-[20%] transform-gpu rotate-45"
          style={{ animationDelay: '-2.5s', animationDuration: '14s' }}
        >
          <Box className="w-32 h-32 text-blue-500/60" strokeWidth={1.5} />
        </div>
        
        {/* Boxes group right */}
        <div 
          className="floating-element bottom-[20%] right-[15%] transform-gpu -rotate-12"
          style={{ animationDelay: '-4s', animationDuration: '18s' }}
        >
          <Boxes className="w-40 h-40 text-purple-500/60" strokeWidth={1.5} />
        </div>
        
        {/* Hexagon center */}
        <div 
          className="floating-element top-[40%] right-[25%] transform-gpu rotate-12"
          style={{ animationDelay: '-1s', animationDuration: '16s' }}
        >
          <Hexagon className="w-28 h-28 text-teal-500/60" strokeWidth={1.5} />
        </div>

        {/* Triangle left */}
        <div 
          className="floating-element bottom-[30%] left-[25%] transform-gpu -rotate-45"
          style={{ animationDelay: '-3.5s', animationDuration: '15s' }}
        >
          <Triangle className="w-24 h-24 text-pink-500/60" strokeWidth={1.5} />
        </div>

        {/* Circle top right */}
        <div 
          className="floating-element top-[25%] right-[20%] transform-gpu"
          style={{ animationDelay: '-5s', animationDuration: '17s' }}
        >
          <Circle className="w-20 h-20 text-yellow-500/60" strokeWidth={1.5} />
        </div>

        {/* Enhanced glowing orbs */}
        <div 
          className="floating-element top-1/4 left-1/4 w-48 h-48 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-2xl"
          style={{ animationDelay: '-2s', animationDuration: '20s' }}
        ></div>
        <div 
          className="floating-element top-3/4 right-1/4 w-64 h-64 bg-gradient-to-br from-teal-500/30 to-blue-500/30 rounded-full blur-2xl"
          style={{ animationDelay: '-6s', animationDuration: '19s' }}
        ></div>
        <div 
          className="floating-element top-1/2 right-1/3 w-40 h-40 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-2xl"
          style={{ animationDelay: '-4.5s', animationDuration: '21s' }}
        ></div>
      </div>

      {/* Enhanced shine effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.2)_0%,transparent_70%)] pointer-events-none"></div>
    </div>
  );
};

export default Home;