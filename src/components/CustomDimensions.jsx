import { useState } from 'react';
import { CUSTOM_SIZE } from '../devices.js';

function DimensionInput({ label, value, onCommit }) {
  const [draft, setDraft] = useState(null);

  const handleChange = ({ target }) => {
    const size = Math.round(target.valueAsNumber);
    setDraft(target.value);
    if (size >= CUSTOM_SIZE.min && size <= CUSTOM_SIZE.max) onCommit(size);
  };

  const handleBlur = () => {
    const size = Math.round(Number(draft));
    if (draft) onCommit(Math.min(Math.max(size, CUSTOM_SIZE.min), CUSTOM_SIZE.max));
    setDraft(null);
  };

  return (
    <label>
      {label}
      <input
        type="number"
        {...CUSTOM_SIZE}
        value={draft ?? value}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyDown={({ key, currentTarget }) => key === 'Enter' && currentTarget.blur()}
      />
    </label>
  );
}

export default function CustomDimensions({ width, height, onChange }) {
  return (
    <div className="de-dimensions" role="group" aria-label="Screen size">
      <DimensionInput
        label="Width"
        value={width}
        onCommit={(size) => onChange({ width: size, height })}
      />
      <DimensionInput
        label="Height"
        value={height}
        onCommit={(size) => onChange({ width, height: size })}
      />
    </div>
  );
}
