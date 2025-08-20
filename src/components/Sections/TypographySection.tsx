import React from 'react';
import { useBoltBuilder } from '../../contexts/BoltBuilderContext';
import { fontOptions, weightOptions, alignmentOptions, textTransformOptions, textDecorationOptions } from '../../types/options';
import { Star } from 'lucide-react';
import Button from '../UI/Button';
import FontBox from '../UI/FontBox';

const TypographySection: React.FC = () => {
  const { selectedTypography, setSelectedTypography, setCurrentStep, getCompatibleOptions } = useBoltBuilder();
  
  const compatibleFonts = getCompatibleOptions('fonts');
  
  const isCompatible = (fontId: string) => {
    return compatibleFonts.slice(0, 3).some(font => font.id === fontId);
  };

  const handleContinue = () => {
    setCurrentStep('functionality');
  };
  
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-1 text-white">Choose Your Typography</h2>
        <p className="text-gray-300 text-sm">Select fonts and styles for your website. <Star className="inline w-4 h-4 text-yellow-500" /> indicates recommended options.</p>
      </div>
      
      <div>
        <h3 className="text-xl font-semibold mb-4 text-white/90">Font Family</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {compatibleFonts.map((font) => (
            <div key={font.id} className="relative">
              <FontBox
                name={font.name}
                family={font.family}
                selected={selectedTypography.fontFamily === font.family}
                onClick={() => setSelectedTypography({
                  ...selectedTypography,
                  fontFamily: font.family
                })}
              />
              {isCompatible(font.id) && (
                <Star className="absolute top-2 right-2 w-5 h-5 text-yellow-500 fill-current" />
              )}
            </div>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Heading Weight
          </label>
          <select
            value={selectedTypography.headingWeight}
            onChange={(e) => setSelectedTypography({
              ...selectedTypography,
              headingWeight: e.target.value
            })}
            className="
              w-full px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white
              focus:ring-2 focus:ring-white/25 focus:border-transparent
              transition-all duration-200
            "
          >
            {weightOptions.map((weight) => (
              <option key={weight} value={weight}>
                {weight}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Body Weight
          </label>
          <select
            value={selectedTypography.bodyWeight}
            onChange={(e) => setSelectedTypography({
              ...selectedTypography,
              bodyWeight: e.target.value
            })}
            className="
              w-full px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white
              focus:ring-2 focus:ring-white/25 focus:border-transparent
              transition-all duration-200
            "
          >
            {weightOptions.map((weight) => (
              <option key={weight} value={weight}>
                {weight}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Text Alignment
          </label>
          <select
            value={selectedTypography.textAlignment}
            onChange={(e) => setSelectedTypography({
              ...selectedTypography,
              textAlignment: e.target.value
            })}
            className="
              w-full px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white
              focus:ring-2 focus:ring-white/25 focus:border-transparent
              transition-all duration-200
            "
          >
            {alignmentOptions.map((alignment) => (
              <option key={alignment} value={alignment}>
                {alignment}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Text Transform
          </label>
          <select
            value={selectedTypography.textTransform}
            onChange={(e) => setSelectedTypography({
              ...selectedTypography,
              textTransform: e.target.value
            })}
            className="
              w-full px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white
              focus:ring-2 focus:ring-white/25 focus:border-transparent
              transition-all duration-200
            "
          >
            {textTransformOptions.map((transform) => (
              <option key={transform} value={transform}>
                {transform}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Text Decoration
          </label>
          <select
            value={selectedTypography.textDecoration}
            onChange={(e) => setSelectedTypography({
              ...selectedTypography,
              textDecoration: e.target.value
            })}
            className="
              w-full px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white
              focus:ring-2 focus:ring-white/25 focus:border-transparent
              transition-all duration-200
            "
          >
            {textDecorationOptions.map((decoration) => (
              <option key={decoration} value={decoration}>
                {decoration}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Base Font Size
          </label>
          <input
            type="range"
            min="12"
            max="24"
            value={selectedTypography.baseFontSize}
            onChange={(e) => setSelectedTypography({
              ...selectedTypography,
              baseFontSize: parseInt(e.target.value)
            })}
            className="w-full"
          />
          <div className="text-center text-sm text-gray-400 mt-1">
            {selectedTypography.baseFontSize}px
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Line Height
          </label>
          <input
            type="range"
            min="1.2"
            max="2.0"
            step="0.1"
            value={selectedTypography.lineHeight}
            onChange={(e) => setSelectedTypography({
              ...selectedTypography,
              lineHeight: parseFloat(e.target.value)
            })}
            className="w-full"
          />
          <div className="text-center text-sm text-gray-400 mt-1">
            {selectedTypography.lineHeight}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Letter Spacing
          </label>
          <input
            type="range"
            min="-2"
            max="4"
            step="0.5"
            value={selectedTypography.letterSpacing}
            onChange={(e) => setSelectedTypography({
              ...selectedTypography,
              letterSpacing: parseFloat(e.target.value)
            })}
            className="w-full"
          />
          <div className="text-center text-sm text-gray-400 mt-1">
            {selectedTypography.letterSpacing}px
          </div>
        </div>
      </div>
      
      <div className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-6">
        <h3 className="text-lg font-semibold mb-4 text-white">Typography Preview</h3>
        
        <div style={{
          fontFamily: selectedTypography.fontFamily,
          textAlign: selectedTypography.textAlignment.toLowerCase() as any
        }}>
          <h1 style={{
            fontWeight: selectedTypography.headingWeight === 'Bold' ? '700' : 
                       selectedTypography.headingWeight === 'Light' ? '300' : '400',
            fontSize: `${selectedTypography.baseFontSize * 2}px`,
            lineHeight: selectedTypography.lineHeight,
            letterSpacing: `${selectedTypography.letterSpacing}px`,
            textTransform: selectedTypography.textTransform === 'None' ? 'none' : 
                          selectedTypography.textTransform.toLowerCase() as any,
            textDecoration: selectedTypography.textDecoration === 'None' ? 'none' : 
                           selectedTypography.textDecoration === 'Line-through' ? 'line-through' :
                           selectedTypography.textDecoration.toLowerCase()
          }} className="mb-4 text-white">
            Welcome to Your Website
          </h1>
          
          <p style={{
            fontWeight: selectedTypography.bodyWeight === 'Bold' ? '700' : 
                       selectedTypography.bodyWeight === 'Light' ? '300' : '400',
            fontSize: `${selectedTypography.baseFontSize}px`,
            lineHeight: selectedTypography.lineHeight,
            letterSpacing: `${selectedTypography.letterSpacing}px`,
            textTransform: selectedTypography.textTransform === 'None' ? 'none' : 
                          selectedTypography.textTransform.toLowerCase() as any,
            textDecoration: selectedTypography.textDecoration === 'None' ? 'none' : 
                           selectedTypography.textDecoration === 'Line-through' ? 'line-through' :
                           selectedTypography.textDecoration.toLowerCase()
          }} className="text-gray-300">
            This is how your typography will look across your website. The quick brown fox jumps over the lazy dog. 
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </div>
      
      <div className="flex justify-between pt-8">
        <Button
          onClick={() => setCurrentStep('color-theme')}
          className="border border-white/20 bg-white/5 text-white hover:bg-white/10"
        >
          Back to Color Theme
        </Button>
        
        <Button
          onClick={handleContinue}
          className="bg-teal-600 hover:bg-teal-700 text-white"
        >
          Continue to Functionality
        </Button>
      </div>
    </div>
  );
};

export default TypographySection;