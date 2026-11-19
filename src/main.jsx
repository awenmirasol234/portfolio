import './styles/main.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThemeProvider } from './context/ThemeContext';
import App from './App';

gsap.registerPlugin(ScrollTrigger);

const container = document.getElementById('app') || document.getElementById('root');
if (container) {
  createRoot(container).render(
    <React.StrictMode>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </React.StrictMode>
  );
}

// Register service worker for image & asset caching in production during idle time
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const register = () => {
      navigator.serviceWorker.register('/sw.js').catch((err) => {
        console.warn('ServiceWorker registration failed:', err);
      });
    };
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(register);
    } else {
      setTimeout(register, 1);
    }
  });
}
