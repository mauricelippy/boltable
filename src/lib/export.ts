import JSZip from 'jszip';
import { BuilderConfig } from '../types/builder';

// Generate HTML content based on config
function generateHTML(config: BuilderConfig): string {
  const { colors, typography, blocks, a11y } = config;
  
  // Font imports
  const fontImports = `
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=${typography.heading}:wght@300;400;600;700&display=swap" rel="stylesheet">
  `;
  
  // Generate sections based on enabled blocks
  let sectionsHTML = '';
  
  if (blocks.navbar) {
    sectionsHTML += `
    <nav class="navbar">
      <div class="container">
        <div class="nav-brand">Your Brand</div>
        <div class="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>`;
  }
  
  if (blocks.hero) {
    sectionsHTML += `
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1>Welcome to Your Website</h1>
          <p>This is your generated website based on your configuration.</p>
          <button class="btn btn-primary">Get Started</button>
        </div>
      </div>
    </section>`;
  }
  
  if (blocks.features) {
    sectionsHTML += `
    <section class="features">
      <div class="container">
        <h2>Features</h2>
        <div class="features-grid">
          <div class="feature-card">
            <h3>Feature One</h3>
            <p>Description of your first feature.</p>
          </div>
          <div class="feature-card">
            <h3>Feature Two</h3>
            <p>Description of your second feature.</p>
          </div>
          <div class="feature-card">
            <h3>Feature Three</h3>
            <p>Description of your third feature.</p>
          </div>
        </div>
      </div>
    </section>`;
  }
  
  if (blocks.testimonials) {
    sectionsHTML += `
    <section class="testimonials">
      <div class="container">
        <h2>What People Say</h2>
        <div class="testimonial">
          <p>"This is an amazing service that has transformed our business."</p>
          <cite>- Happy Customer</cite>
        </div>
      </div>
    </section>`;
  }
  
  if (blocks.contact) {
    sectionsHTML += `
    <section class="contact">
      <div class="container">
        <h2>Get In Touch</h2>
        <form class="contact-form">
          <input type="text" placeholder="Your Name" required>
          <input type="email" placeholder="Your Email" required>
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit" class="btn btn-primary">Send Message</button>
        </form>
      </div>
    </section>`;
  }
  
  if (blocks.footer) {
    sectionsHTML += `
    <footer class="footer">
      <div class="container">
        <p>&copy; 2024 Your Website. All rights reserved.</p>
      </div>
    </footer>`;
  }
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Generated Website</title>
    ${fontImports}
    <link rel="stylesheet" href="styles.css">
</head>
<body class="${a11y.highContrast ? 'high-contrast' : ''} ${a11y.dyslexiaFont ? 'dyslexia-font' : ''}">
    ${sectionsHTML}
</body>
</html>`;
}

// Generate CSS content based on config
function generateCSS(config: BuilderConfig): string {
  const { layout, colors, typography, a11y } = config;
  
  // Color variables
  const colorVars = {
    light: {
      primary: colors.accent === 'blue' ? '#3b82f6' : 
               colors.accent === 'green' ? '#10b981' :
               colors.accent === 'pink' ? '#ec4899' : '#f97316',
      background: '#ffffff',
      surface: colors.surface === 'glass' ? 'rgba(255, 255, 255, 0.8)' : '#f8fafc',
      text: '#1f2937',
      textSecondary: '#6b7280',
    },
    dark: {
      primary: colors.accent === 'blue' ? '#60a5fa' : 
               colors.accent === 'green' ? '#34d399' :
               colors.accent === 'pink' ? '#f472b6' : '#fb923c',
      background: '#111827',
      surface: colors.surface === 'glass' ? 'rgba(17, 24, 39, 0.8)' : '#1f2937',
      text: '#f9fafb',
      textSecondary: '#d1d5db',
    }
  };
  
  const currentColors = colorVars[colors.theme];
  const maxWidth = layout.width === 'sm' ? '640px' : layout.width === 'md' ? '768px' : '1024px';
  const spacing = layout.spacing === 'tight' ? '1rem' : '2rem';
  const borderRadius = colors.radius === 'md' ? '0.375rem' : colors.radius === 'xl' ? '0.75rem' : '1rem';
  const boxShadow = colors.shadow === 'none' ? 'none' : 
                   colors.shadow === 'soft' ? '0 1px 3px rgba(0, 0, 0, 0.1)' : 
                   '0 10px 25px rgba(0, 0, 0, 0.15)';
  
  return `/* Generated styles for your website */
:root {
  --primary-color: ${currentColors.primary};
  --background-color: ${currentColors.background};
  --surface-color: ${currentColors.surface};
  --text-color: ${currentColors.text};
  --text-secondary: ${currentColors.textSecondary};
  --max-width: ${maxWidth};
  --spacing: ${spacing};
  --border-radius: ${borderRadius};
  --box-shadow: ${boxShadow};
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: '${typography.heading}', sans-serif;
  font-size: ${typography.bodySize === 'sm' ? '14px' : typography.bodySize === 'lg' ? '18px' : '16px'};
  line-height: ${typography.lineHeight === 'relaxed' ? '1.75' : '1.5'};
  color: var(--text-color);
  background-color: var(--background-color);
}

${a11y.dyslexiaFont ? `
body.dyslexia-font {
  font-family: 'OpenDyslexic', Arial, sans-serif;
}
` : ''}

${a11y.highContrast ? `
body.high-contrast {
  --text-color: ${colors.theme === 'light' ? '#000000' : '#ffffff'};
  --background-color: ${colors.theme === 'light' ? '#ffffff' : '#000000'};
  filter: contrast(150%);
}
` : ''}

${a11y.focusRing ? `
*:focus {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
}
` : ''}

.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--spacing);
}

/* Navigation */
.navbar {
  background-color: var(--surface-color);
  ${colors.surface === 'glass' ? 'backdrop-filter: blur(10px);' : ''}
  padding: 1rem 0;
  box-shadow: var(--box-shadow);
}

.navbar .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-brand {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-color);
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-links a {
  color: var(--text-color);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-links a:hover {
  color: var(--primary-color);
}

/* Hero Section */
.hero {
  padding: 4rem 0;
  text-align: ${layout.hero === 'centered' ? 'center' : 'left'};
  background: linear-gradient(135deg, var(--surface-color), var(--background-color));
}

.hero h1 {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--text-color);
}

.hero p {
  font-size: 1.25rem;
  color: var(--text-secondary);
  margin-bottom: 2rem;
  max-width: 600px;
  ${layout.hero === 'centered' ? 'margin-left: auto; margin-right: auto;' : ''}
}

/* Buttons */
.btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: var(--border-radius);
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: var(--box-shadow);
}

.btn-primary {
  background-color: var(--primary-color);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* Features */
.features {
  padding: 4rem 0;
}

.features h2 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: var(--text-color);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing);
}

.feature-card {
  background-color: var(--surface-color);
  ${colors.surface === 'glass' ? 'backdrop-filter: blur(10px);' : ''}
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  text-align: center;
}

.feature-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--primary-color);
}

.feature-card p {
  color: var(--text-secondary);
}

/* Testimonials */
.testimonials {
  padding: 4rem 0;
  background-color: var(--surface-color);
  ${colors.surface === 'glass' ? 'backdrop-filter: blur(10px);' : ''}
}

.testimonials h2 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: var(--text-color);
}

.testimonial {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

.testimonial p {
  font-size: 1.25rem;
  font-style: italic;
  margin-bottom: 1rem;
  color: var(--text-color);
}

.testimonial cite {
  color: var(--text-secondary);
  font-weight: 600;
}

/* Contact */
.contact {
  padding: 4rem 0;
}

.contact h2 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: var(--text-color);
}

.contact-form {
  max-width: 500px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-form input,
.contact-form textarea {
  padding: 0.75rem;
  border: 1px solid var(--text-secondary);
  border-radius: var(--border-radius);
  font-family: inherit;
  font-size: inherit;
  background-color: var(--background-color);
  color: var(--text-color);
}

.contact-form textarea {
  min-height: 120px;
  resize: vertical;
}

/* Footer */
.footer {
  background-color: var(--surface-color);
  ${colors.surface === 'glass' ? 'backdrop-filter: blur(10px);' : ''}
  padding: 2rem 0;
  text-align: center;
  color: var(--text-secondary);
  box-shadow: var(--box-shadow);
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }
  
  .hero p {
    font-size: 1rem;
  }
  
  .nav-links {
    display: none;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
}`;
}

export async function exportToZip(config: BuilderConfig): Promise<void> {
  try {
    const zip = new JSZip();
    
    // Generate HTML and CSS
    const html = generateHTML(config);
    const css = generateCSS(config);
    
    // Add files to zip
    zip.file('index.html', html);
    zip.file('styles.css', css);
    zip.file('README.md', `# Your Generated Website

This website was generated using Boltable+.

## Files:
- index.html: Main HTML file
- styles.css: Stylesheet with your custom configuration

## Configuration:
${JSON.stringify(config, null, 2)}

To use this website:
1. Extract all files to a folder
2. Open index.html in your web browser
3. Customize the content as needed

Generated on: ${new Date().toLocaleString()}
`);
    
    // Generate and download zip
    const content = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(content);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'boltable-export.zip';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Failed to export to zip:', error);
    throw error;
  }
}