import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BoltBuilderProvider } from './contexts/BoltBuilderContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BoltBuilderProvider>
      <App />
    </BoltBuilderProvider>
  </StrictMode>
);