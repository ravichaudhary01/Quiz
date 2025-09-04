// main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Ensure the root element takes full height
const rootElement = document.getElementById('root');
if (rootElement) {
  rootElement.style.height = '100vh';
  rootElement.style.width = '100vw';
  rootElement.style.margin = '0';
  rootElement.style.padding = '0';
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)