import React, { useState } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';
import Button from './Button';

interface ImageCustomizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  currentImageUrl: string;
  onSave: (newImageUrl: string) => void;
}

const ImageCustomizationModal: React.FC<ImageCustomizationModalProps> = ({
  isOpen,
  onClose,
  title,
  currentImageUrl,
  onSave
}) => {
  const [imageUrl, setImageUrl] = useState(currentImageUrl);
  const [isValidUrl, setIsValidUrl] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const validateImage = (url: string) => {
    setIsLoading(true);
    const img = new Image();
    img.onload = () => {
      setIsValidUrl(true);
      setIsLoading(false);
    };
    img.onerror = () => {
      setIsValidUrl(false);
      setIsLoading(false);
    };
    img.src = url;
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setImageUrl(url);
    if (url.startsWith('https://images.pexels.com/')) {
      validateImage(url);
    } else {
      setIsValidUrl(false);
    }
  };

  const handleSave = () => {
    if (isValidUrl && imageUrl) {
      onSave(imageUrl);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl p-6">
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
              Customize Image for {title}
            </h3>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Pexels Image URL
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={handleUrlChange}
                  placeholder="https://images.pexels.com/..."
                  className={`
                    w-full px-4 py-2 rounded-lg bg-white/5 border text-white placeholder-gray-400
                    focus:ring-2 focus:ring-white/25 focus:border-transparent
                    transition-all duration-200
                    ${isValidUrl ? 'border-white/20' : 'border-red-500/50'}
                  `}
                />
                {!isValidUrl && (
                  <p className="mt-2 text-sm text-red-400">
                    Please enter a valid Pexels image URL
                  </p>
                )}
              </div>

              {imageUrl && (
                <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                  {isLoading ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                    </div>
                  ) : isValidUrl ? (
                    <img 
                      src={imageUrl} 
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <ImageIcon className="w-12 h-12 text-white/40" />
                    </div>
                  )}
                </div>
              )}

              <div className="flex justify-end gap-3">
                <Button
                  onClick={onClose}
                  className="border border-white/20 bg-white/5 text-white hover:bg-white/10"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={!isValidUrl || isLoading}
                  className={`
                    ${isValidUrl && !isLoading ? 'bg-teal-600 hover:bg-teal-700' : 'bg-gray-500 cursor-not-allowed'}
                    text-white
                  `}
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ImageCustomizationModal;