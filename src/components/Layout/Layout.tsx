import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import MainContent from './MainContent';
import PreviewPanel from './PreviewPanel';
import Footer from './Footer';
import FullPromptModal from '../UI/FullPromptModal';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';

const Layout: React.FC = () => {
  const { 
    generatePrompt, 
    generateBasicPrompt, 
    setPromptText, 
    setPromptType,
    promptText,
    promptType
  } = useBoltBuilder();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isPreviewPanelOpen, setIsPreviewPanelOpen] = useState(false);

  const handleGeneratePrompt = (type: 'detailed' | 'basic') => {
    const generatedPrompt = type === 'basic' ? generateBasicPrompt() : generatePrompt();
    setPromptText(generatedPrompt);
    setPromptType(type);
  };

  return (
    <div className="flex flex-col h-screen relative z-10">
      <Header 
        onGeneratePrompt={() => setIsModalOpen(true)}
        onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        onTogglePreview={() => setIsPreviewPanelOpen(!isPreviewPanelOpen)}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar isOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)} />
        <MainContent />
        <PreviewPanel isOpen={isPreviewPanelOpen} onClose={() => setIsPreviewPanelOpen(false)} />
      </div>
      
      <Footer />
      
      <FullPromptModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSelectType={handleGeneratePrompt}
        promptText={promptText}
        promptType={promptType}
      />
    </div>
  );
};

export default Layout;