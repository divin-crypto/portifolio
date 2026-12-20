import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { initSmoothScroll } from './lib/smooth';
import './index.css';

// Boot smooth scrolling before React so scroll locks work from the first effect.
initSmoothScroll();

createRoot(document.getElementById('root')).render(<App />);
