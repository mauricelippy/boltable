import React, { useState } from 'react';
import { Menu, Monitor, X, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../UI/ProgressBar';
import Button from '../UI/Button';
import SaveLoadModal from '../UI/SaveLoadModal';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';

interface HeaderProps {
  onGeneratePrompt: () => void;
  onToggleSidebar: () => void;
  onTogglePreview: () => void;
}

const Header: React.FC<HeaderProps> = ({ onGeneratePrompt, onToggleSidebar, onTogglePreview }) => {
  const { progress } = useBoltBuilder();
  const navigate = useNavigate();
  const [isSaveLoadModalOpen, setIsSaveLoadModalOpen] = useState(false);
  
  return (
    <>
      <header className="sticky top-0 z-50 bg-black/50 backdrop-blur-md px-4 py-3 shadow-sm flex items-center justify-between border-b border-white/10">
        <div className="flex items-center">
          <button 
            className="mr-3 md:hidden text-white hover:text-white/80 transition-colors"
            onClick={onToggleSidebar}
          >
            <Menu size={24} />
          </button>
          <h1 
            onClick={() => navigate('/')}
            className="text-2xl font-bold text-white cursor-pointer hover:text-white/80 transition-colors"
          >
            Boltable
          </h1>
        </div>
        
        <div className="hidden md:block w-1/3 mx-4">
          <ProgressBar progress={progress} />
          <div className="text-center text-sm mt-1 text-gray-300">
            {progress}% Complete
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            className="mr-2 md:hidden text-white hover:text-white/80 transition-colors"
            onClick={onTogglePreview}
          >
            <Monitor size={24} />
          </button>
          
          <Button 
            onClick={() => setIsSaveLoadModalOpen(true)}
            className="hidden md:flex items-center bg-white/10 hover:bg-white/20 text-white"
          >
            <Save size={18} className="mr-2" />
            Save/Load
          </Button>
          
          <Button onClick={onGeneratePrompt}>
            Generate Prompt
          </Button>
        </div>
      </header>

      <SaveLoadModal
        isOpen={isSaveLoadModalOpen}
        onClose={() => setIsSaveLoadModalOpen(false)}
      />
    </>
  );
};

export default Header;