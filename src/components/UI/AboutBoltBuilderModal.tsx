import React from 'react';
import { X } from 'lucide-react';
import Button from './Button';

interface AboutBoltBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutBoltBuilderModal: React.FC<AboutBoltBuilderModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-lg p-6">
        <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 pointer-events-none" />
          
          <div className="relative p-6">
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <h3 className="text-xl font-semibold text-white mb-4">
              About Boltable
            </h3>

            <div className="space-y-4 text-gray-300">
              <p>
                Welcome to Boltable, your intelligent assistant for creating detailed website design prompts. This tool helps you define and structure your website requirements step by step, ensuring no important detail is overlooked.
              </p>
              <p>
                From layout selection to visual styling, typography choices to functionality requirements, Boltable guides you through each decision. The generated prompt can then be used with Bolt, Lovable and other AI web generators to bring your website vision to life with precision and professionalism.
              </p>
              <p>
                Whether you're building a portfolio, business website, or e-commerce platform, Boltable helps you communicate your design needs effectively, leading to better results and a smoother development process.
              </p>

              <div className="mt-8 p-4 bg-white/5 rounded-lg border border-white/10">
                <p className="text-sm text-gray-400 italic">
                  Disclaimer: Boltable is an independent platform designed to help generate comprehensive website building prompts that can be used with any development platform.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutBoltBuilderModal;