import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { DeviceEmulator } from '../../src/index.js';
import './app.css';

function NoteForm() {
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState([]);

  const save = (event) => {
    event.preventDefault();
    setNotes([...notes, note]);
    setNote('');
  };

  return (
    <form onSubmit={save}>
      <input
        id="note"
        enterKeyHint="send"
        value={note}
        onChange={({ target }) => setNote(target.value)}
      />
      <output id="draft">{note}</output>
      <output id="notes">{notes.join(', ')}</output>
      <button type="submit">Save</button>
    </form>
  );
}

function CodeForm() {
  const [isSent, setIsSent] = useState(false);

  const send = (event) => {
    event.preventDefault();
    setIsSent(true);
  };

  if (isSent) return <p id="thanks">Thanks</p>;
  return (
    <form onSubmit={send}>
      <input id="code" />
    </form>
  );
}

function App() {
  return (
    <>
      <header>Header</header>
      <p id="breakpoint" />
      <NoteForm />
      <input id="email" type="email" />
      <input id="phone" type="tel" />
      <input id="amount" type="number" />
      <input id="locked" readOnly value="locked" />
      <div id="rich" contentEditable suppressContentEditableWarning />
      <a id="jump" href="#end">
        Jump
      </a>
      <a id="leave" href="/elsewhere">
        Leave
      </a>
      <form>
        <input id="plain" />
      </form>
      <CodeForm />
      <div id="tall" />
      <h2 id="end">End</h2>
      <textarea id="message" rows={3} />
      <footer>
        <input id="composer" />
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DeviceEmulator>
      <App />
    </DeviceEmulator>
  </StrictMode>,
);
