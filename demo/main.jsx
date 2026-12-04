import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import DeviceEmulator from '../src/index.js';
import './demo.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DeviceEmulator />
  </StrictMode>,
);
