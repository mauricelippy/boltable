import React, { useState } from 'react';
import AboutBoltBuilderModal from '../UI/AboutBoltBuilderModal';
import HelpModal from '../UI/HelpModal';

const Footer: React.FC = () => {
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  return (
    <>
      <footer className="bg-black/50 backdrop-blur-md border-t border-white/10 p-4 text-center">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <p className="mb-2 md:mb-0 text-gray-300">© 2025 Boltable</p>
          <div className="space-x-4">
            <button 
              onClick={() => setIsAboutModalOpen(true)}
              className="text-gray-300 hover:text-teal-400 transition-colors"
            >
              About Boltable
            </button>
            <button
              onClick={() => setIsHelpModalOpen(true)}
              className="text-gray-300 hover:text-teal-400 transition-colors"
            >
              Help
            </button>
            <a 
              href="mailto:info@projectsa.org" 
              className="text-gray-300 hover:text-teal-400 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>

      <AboutBoltBuilderModal 
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
      />
      <HelpModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
      />
    </>
  );
};

export default Footer;