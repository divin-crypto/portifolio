import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { initSmoothScroll } from './lib/smooth';
// Fonts ship inside the bundle — no external CDN, no network dependency.
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource/instrument-serif';
import '@fontsource/instrument-serif/400-italic.css';
import './index.css';

// Boot smooth scrolling before React so scroll locks work from the first effect.
initSmoothScroll();

createRoot(document.getElementById('root')).render(<App />);
