import React from 'react';
import { X } from 'lucide-react';

interface DescriptionInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DescriptionInfoModal: React.FC<DescriptionInfoModalProps> = ({ isOpen, onClose }) => {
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
              Project Description Guide
            </h3>

            <div className="space-y-4 text-gray-300">
              <p>
                A simple one sentence description about your project is good enough to build the perfect prompt, however if you'd like to add more, you can include the following:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-teal-500/60 rounded-full mt-2" />
                  <span>Target Audience</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-teal-500/60 rounded-full mt-2" />
                  <span>Specific goals or objectives for creating the website</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-teal-500/60 rounded-full mt-2" />
                  <span>Any unique requirements or preferences</span>
                </li>
              </ul>
              <p className="text-sm italic">
                The more details you provide, the better Bolt Builder can tailor the prompt to your needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DescriptionInfoModal;