'use client';

import { useBuilder } from '@/contexts/builder-context';
import { cn } from '@/lib/utils';

export default function PreviewCanvas() {
  const { config } = useBuilder();

  const getContainerClasses = () => {
    const widthClass = config.layout.width === 'sm' ? 'max-w-2xl' : 
                     config.layout.width === 'md' ? 'max-w-4xl' : 'max-w-6xl';
    const spacingClass = config.layout.spacing === 'tight' ? 'space-y-4' : 'space-y-8';
    return `mx-auto px-4 ${widthClass} ${spacingClass}`;
  };

  const getThemeClasses = () => {
    const themeClass = config.colors.theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900';
    const accentClass = `accent-${config.colors.accent}-500`;
    return `${themeClass} ${accentClass}`;
  };

  const getAccentColor = () => {
    const colors = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      pink: 'bg-pink-500',
      orange: 'bg-orange-500'
    };
    return colors[config.colors.accent];
  };

  const getSurfaceClasses = () => {
    const baseClass = config.colors.theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50';
    const glassClass = config.colors.surface === 'glass' ? 'backdrop-blur-sm bg-opacity-80' : '';
    const radiusClass = `rounded-${config.colors.radius}`;
    const shadowClass = config.colors.shadow === 'none' ? '' : 
                       config.colors.shadow === 'soft' ? 'shadow-md' : 'shadow-xl';
    return `${baseClass} ${glassClass} ${radiusClass} ${shadowClass}`;
  };

  const getFontFamily = () => {
    const fonts = {
      Inter: 'font-sans',
      Poppins: 'font-sans',
      Montserrat: 'font-sans'
    };
    return fonts[config.typography.heading];
  };

  const getBodySizeClass = () => {
    return config.typography.bodySize === 'sm' ? 'text-sm' : 
           config.typography.bodySize === 'lg' ? 'text-lg' : 'text-base';
  };

  const getLineHeightClass = () => {
    return config.typography.lineHeight === 'relaxed' ? 'leading-relaxed' : 'leading-normal';
  };

  return (
    <div className={cn(
      "h-full overflow-auto p-4",
      getThemeClasses(),
      getFontFamily(),
      config.a11y.highContrast && "high-contrast",
      config.a11y.dyslexiaFont && "dyslexia-font",
      config.a11y.focusRing && "focus-ring-visible"
    )}>
      <div className={getContainerClasses()}>
        {/* Navigation */}
        {config.blocks.navbar && (
          <nav className={cn("p-4 mb-6", getSurfaceClasses())}>
            <div className="flex justify-between items-center">
              <div className="text-xl font-bold">Your Brand</div>
              <div className="flex space-x-4">
                <a href="#" className="hover:opacity-75">Home</a>
                <a href="#" className="hover:opacity-75">About</a>
                <a href="#" className="hover:opacity-75">Services</a>
                <a href="#" className="hover:opacity-75">Contact</a>
              </div>
            </div>
          </nav>
        )}

        {/* Hero Section */}
        {config.blocks.hero && (
          <section className={cn(
            "p-8 mb-6",
            getSurfaceClasses(),
            config.layout.hero === 'centered' ? 'text-center' : 'text-left'
          )}>
            <h1 className="text-4xl font-bold mb-4">Welcome to Your Website</h1>
            <p className={cn("mb-6", getBodySizeClass(), getLineHeightClass())}>
              This is your generated website based on your configuration. 
              Customize it using the controls on the left.
            </p>
            <button className={cn(
              "px-6 py-3 text-white font-semibold rounded-lg",
              getAccentColor()
            )}>
              Get Started
            </button>
          </section>
        )}

        {/* Features Section */}
        {config.blocks.features && (
          <section className="mb-6">
            <h2 className="text-3xl font-bold text-center mb-8">Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className={cn("p-6", getSurfaceClasses())}>
                  <h3 className="text-xl font-semibold mb-3">Feature {i}</h3>
                  <p className={cn(getBodySizeClass(), getLineHeightClass())}>
                    Description of your feature goes here. This shows how your content will look.
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Testimonials */}
        {config.blocks.testimonials && (
          <section className={cn("p-8 mb-6", getSurfaceClasses())}>
            <h2 className="text-3xl font-bold text-center mb-8">What People Say</h2>
            <div className="text-center">
              <p className={cn("text-xl italic mb-4", getBodySizeClass(), getLineHeightClass())}>
                "This is an amazing service that has transformed our business."
              </p>
              <cite className="text-gray-500">- Happy Customer</cite>
            </div>
          </section>
        )}

        {/* Contact Form */}
        {config.blocks.contact && (
          <section className={cn("p-8 mb-6", getSurfaceClasses())}>
            <h2 className="text-3xl font-bold text-center mb-8">Get In Touch</h2>
            <form className="max-w-md mx-auto space-y-4">
              <input 
                type="text" 
                placeholder="Your Name" 
                className="w-full p-3 border rounded-lg"
              />
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full p-3 border rounded-lg"
              />
              <textarea 
                placeholder="Your Message" 
                rows={4}
                className="w-full p-3 border rounded-lg"
              ></textarea>
              <button 
                type="submit" 
                className={cn(
                  "w-full py-3 text-white font-semibold rounded-lg",
                  getAccentColor()
                )}
              >
                Send Message
              </button>
            </form>
          </section>
        )}

        {/* Footer */}
        {config.blocks.footer && (
          <footer className={cn("p-6 text-center", getSurfaceClasses())}>
            <p className="text-gray-500">© 2024 Your Website. All rights reserved.</p>
          </footer>
        )}
      </div>
    </div>
  );
}