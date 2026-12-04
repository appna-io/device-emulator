import { useEffect, useRef, useState } from 'react';
import {
  ENTER_LABELS,
  FUNCTION_KEYS,
  KEYBOARD_LAYOUTS,
  TEXT_LAYOUTS,
  getFieldLayout,
} from '../keyboard-layouts.js';
import { deleteText, pressEnter, typeText } from '../typing.js';
import Icon from './Icon.jsx';

const KEY_REPEAT = { delay: 400, interval: 70 };
const NEXT_SHIFT = { off: 'once', once: 'locked', locked: 'off' };
const preventDefault = (event) => event.preventDefault();

function KeyboardKey({ name, label, icon, isPressed, onPress }) {
  const timerRef = useRef(null);
  const isFunction = name in FUNCTION_KEYS;
  const { span = 1, repeats = false } = FUNCTION_KEYS[name] ?? {};

  const press = (delay) => {
    onPress(name);
    timerRef.current = setTimeout(press, delay, KEY_REPEAT.interval);
  };
  const release = () => clearTimeout(timerRef.current);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <button
      type="button"
      tabIndex={-1}
      className="de-key"
      data-key={name}
      data-function={isFunction}
      aria-label={isFunction ? name : undefined}
      aria-pressed={isPressed}
      style={{ '--de-span': span }}
      onPointerDown={() => repeats && press(KEY_REPEAT.delay)}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      onClick={({ detail }) => (detail === 0 || !repeats) && onPress(name)}
    >
      <span className="de-cap">{icon ? <Icon name={icon} /> : label}</span>
    </button>
  );
}

export default function DeviceKeyboard({ platform, height, safeArea, keyboard }) {
  const { field, isOpen, hide } = keyboard;
  const [activeField, setActiveField] = useState(null);
  const [layout, setLayout] = useState(TEXT_LAYOUTS[platform]);
  const [shift, setShift] = useState('off');
  const applyShift = (text) => (shift === 'off' ? text : text.toUpperCase());

  if (field && field !== activeField) {
    setActiveField(field);
    setLayout(getFieldLayout(field, platform));
    setShift('off');
  }

  const getLabel = (name) => {
    if (name === 'enter') return activeField?.enterKeyHint || ENTER_LABELS[platform];
    return FUNCTION_KEYS[name]?.label ?? applyShift(name);
  };

  const getIcon = (name) =>
    name === 'shift' && shift === 'locked' ? 'capsLock' : FUNCTION_KEYS[name]?.icon;

  const typeCharacter = (character) => {
    typeText(field, applyShift(character));
    if (shift === 'once') setShift('off');
  };

  const pressKey = (name) => {
    if (name === 'shift') setShift(NEXT_SHIFT[shift]);
    else if (name === 'letters') setLayout(getFieldLayout(activeField, platform));
    else if (name in KEYBOARD_LAYOUTS) setLayout(name);
    else if (!field) return;
    else if (name === 'backspace') deleteText(field);
    else if (name === 'enter') pressEnter(field);
    else typeCharacter(name === 'space' ? ' ' : name);
  };

  const renderKey = (name) => (
    <KeyboardKey
      key={name}
      name={name}
      label={getLabel(name)}
      icon={getIcon(name)}
      isPressed={name === 'shift' ? shift !== 'off' : undefined}
      onPress={pressKey}
    />
  );

  return (
    <div
      className="de-keyboard"
      role="toolbar"
      aria-label="On-screen keyboard"
      data-platform={platform}
      data-layout={layout}
      data-open={isOpen}
      style={{ height, padding: `0 ${safeArea.right}px ${safeArea.bottom}px ${safeArea.left}px` }}
      onMouseDown={preventDefault}
      onContextMenu={preventDefault}
    >
      <div className="de-accessory">
        <button type="button" tabIndex={-1} aria-label="Hide keyboard" onClick={hide}>
          Done
        </button>
      </div>
      {KEYBOARD_LAYOUTS[layout].map((row) => (
        <div key={row} className="de-keys" data-columns={row.split(' ').length}>
          {row.split(' ').map(renderKey)}
        </div>
      ))}
    </div>
  );
}
