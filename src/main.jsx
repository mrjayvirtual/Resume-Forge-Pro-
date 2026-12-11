import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Install from './Install.jsx';
import './styles.css';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => {}); });
}

createRoot(document.getElementById('root')).render(
  <>
    <App />
    <Install name='Resume Forge Pro' tag='Build documents anywhere, like a real app.' />
  </>
);
