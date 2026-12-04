import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { DeviceFrame } from '../../src/index.js';

const params = new URLSearchParams(window.location.search);

const CONTENT = {
  iframe: <iframe title="Own" src="https://site.test/" sandbox="allow-scripts allow-same-origin" />,
  react: <input id="note" />,
};

document.documentElement.dir = params.get('dir') ?? 'ltr';
window.messages = [];
window.addEventListener('message', ({ data }) => window.messages.push(data));

function App() {
  const [device, setDevice] = useState('iphone-16-pro');

  return (
    <>
      <button type="button" onClick={() => setDevice(device ? null : 'iphone-16-pro')}>
        Switch
      </button>
      <div id="container" style={{ width: 1000, height: 700 }}>
        <DeviceFrame
          device={device}
          url={params.get('url') ?? undefined}
          onLayout={(layout) => (window.layout = layout)}
        >
          {CONTENT[params.get('content')]}
        </DeviceFrame>
      </div>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
