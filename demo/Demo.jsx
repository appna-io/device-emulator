import { useState } from 'react';
import { DeviceEmulator } from '../src/index.js';

const FIRST_WEBSITE = 'https://appna.io';
const LOCAL_ADDRESS = /^(localhost|127\.0\.0\.1)(?=[:/]|$)/i;

function toUrl(address) {
  const text = address.trim();
  if (/^https?:\/\//i.test(text)) return text;
  return `${LOCAL_ADDRESS.test(text) ? 'http' : 'https'}://${text}`;
}

function readSharedWebsite() {
  return new URLSearchParams(window.location.search).get('url') ?? FIRST_WEBSITE;
}

function shareWebsite(url) {
  window.history.replaceState(null, '', `?${new URLSearchParams({ url })}`);
}

function AddressBar({ url, onShow }) {
  const [address, setAddress] = useState(url);

  const show = (event) => {
    event.preventDefault();
    if (!address.trim()) return;
    const nextUrl = toUrl(address);
    setAddress(nextUrl);
    onShow(nextUrl);
  };

  return (
    <form className="demo-address" onSubmit={show}>
      <input
        aria-label="Website"
        placeholder="Any website, like en.wikipedia.org"
        autoCapitalize="none"
        autoComplete="url"
        spellCheck={false}
        value={address}
        onChange={({ target }) => setAddress(target.value)}
        onFocus={({ target }) => target.select()}
      />
      <button type="submit">Show</button>
      <p>
        Blank? Some sites, like Google, don’t allow this.{' '}
        <a href={url} target="_blank" rel="noreferrer">
          Open it in a new tab
        </a>
      </p>
    </form>
  );
}

export default function Demo() {
  const [isWebsite, setIsWebsite] = useState(true);
  const [url, setUrl] = useState(readSharedWebsite);

  const showWebsite = (nextUrl) => {
    setUrl(nextUrl);
    shareWebsite(nextUrl);
  };

  return (
    <div className="demo">
      <header className="demo-bar">
        <h1>Device Emulator</h1>
        <div className="demo-tabs" role="group" aria-label="What to show">
          <button type="button" aria-pressed={isWebsite} onClick={() => setIsWebsite(true)}>
            Website
          </button>
          <button type="button" aria-pressed={!isWebsite} onClick={() => setIsWebsite(false)}>
            React app
          </button>
        </div>
        {isWebsite && <AddressBar url={url} onShow={showWebsite} />}
        <p className="demo-install">
          <code>npm install @appna/device-emulator</code>
          <a href="https://github.com/appna-io/device-emulator">GitHub</a>
        </p>
      </header>
      <DeviceEmulator url={isWebsite ? url : undefined} style={{ height: '100%' }} />
    </div>
  );
}
