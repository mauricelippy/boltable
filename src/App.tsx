import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Boxes, Box, Hexagon, Circle, Triangle } from 'lucide-react';
import Home from './pages/Home';
import Layout from './components/Layout/Layout';
import { useBoltBuilder } from './contexts/BoltBuilderContext';
import { useEffect } from 'react';

function App() {
  const { setCurrentStep } = useBoltBuilder();

  useEffect(() => {
    setCurrentStep('project-setup');
  }, [setCurrentStep]);

  return (
    <div className="min-h-screen bg-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.2)_0%,transparent_70%)] pointer-events-none"></div>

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

      <div className="relative z-10">
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/*" element={<Layout />} />
          </Routes>
        </Router>
      </div>
    </div>
  );
}

export default App;