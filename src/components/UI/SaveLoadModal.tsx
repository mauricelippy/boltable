import React, { useState } from 'react';
import { X, Save, Download, Upload, Trash2 } from 'lucide-react';
import Button from './Button';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';

interface SaveLoadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SaveLoadModal: React.FC<SaveLoadModalProps> = ({ isOpen, onClose }) => {
  const { 
    saveConfiguration, 
    loadConfiguration, 
    getSavedConfigurations, 
    deleteConfiguration 
  } = useBoltBuilder();
  
  const [saveName, setSaveName] = useState('');
  const [activeTab, setActiveTab] = useState<'save' | 'load'>('save');
  const [savedConfigs, setSavedConfigs] = useState(getSavedConfigurations());

  const handleSave = () => {
    if (saveName.trim()) {
      saveConfiguration(saveName.trim());
      setSaveName('');
      setSavedConfigs(getSavedConfigurations());
      setActiveTab('load');
    }
  };

  const handleLoad = (id: string) => {
    loadConfiguration(id);
    onClose();
  };

  const handleDelete = (id: string) => {
    deleteConfiguration(id);
    setSavedConfigs(getSavedConfigurations());
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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
          
          <div className="relative">
            <div className="px-6 py-4 border-b border-white/10">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-white">Manage Configurations</h2>
                <button 
                  className="text-white/80 hover:text-white transition-colors"
                  onClick={onClose}
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => setActiveTab('save')}
                  className={`text-sm ${activeTab === 'save' ? 'bg-teal-600 hover:bg-teal-700' : ''}`}
                >
                  <Save size={16} className="mr-2" />
                  Save
                </Button>
                <Button
                  onClick={() => setActiveTab('load')}
                  className={`text-sm ${activeTab === 'load' ? 'bg-teal-600 hover:bg-teal-700' : ''}`}
                >
                  <Upload size={16} className="mr-2" />
                  Load
                </Button>
              </div>
            </div>
            
            <div className="p-6">
              {activeTab === 'save' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Configuration Name
                    </label>
                    <input
                      type="text"
                      value={saveName}
                      onChange={(e) => setSaveName(e.target.value)}
                      placeholder="My Website Configuration"
                      className="w-full px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white placeholder-gray-400 focus:ring-2 focus:ring-white/25 focus:border-transparent transition-all duration-200"
                      onKeyPress={(e) => e.key === 'Enter' && handleSave()}
                    />
                  </div>
                  
                  <div className="flex justify-end">
                    <Button
                      onClick={handleSave}
                      disabled={!saveName.trim()}
                      className={`flex items-center ${saveName.trim() ? 'bg-teal-600 hover:bg-teal-700' : 'bg-gray-500 cursor-not-allowed'} text-white`}
                    >
                      <Save size={16} className="mr-2" />
                      Save Configuration
                    </Button>
                  </div>
                </div>
              )}

              {activeTab === 'load' && (
                <div className="space-y-4">
                  {savedConfigs.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-gray-400">No saved configurations found.</p>
                      <p className="text-sm text-gray-500 mt-2">Save your current configuration to get started.</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {savedConfigs.map((config) => (
                        <div
                          key={config.id}
                          className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h3 className="font-semibold text-white mb-1">{config.name}</h3>
                              <p className="text-sm text-gray-300 mb-2">
                                {config.projectInfo.name || 'Untitled Project'}
                              </p>
                              <p className="text-xs text-gray-400">
                                Saved on {formatDate(config.timestamp)}
                              </p>
                            </div>
                            <div className="flex gap-2 ml-4">
                              <Button
                                onClick={() => handleLoad(config.id)}
                                className="text-sm bg-teal-600 hover:bg-teal-700 text-white"
                              >
                                <Upload size={14} className="mr-1" />
                                Load
                              </Button>
                              <Button
                                onClick={() => handleDelete(config.id)}
                                className="text-sm bg-red-600 hover:bg-red-700 text-white"
                              >
                                <Trash2 size={14} />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SaveLoadModal;