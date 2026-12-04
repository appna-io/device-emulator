export default function DeviceSelector({ devices, selectedId, onSelect }) {
  return (
    <div className="de-devices" role="group" aria-label="Device">
      {devices.map(({ id, name, screen }) => (
        <button
          key={id}
          type="button"
          className="de-option"
          aria-pressed={id === selectedId}
          onClick={() => onSelect(id)}
        >
          <span className="de-shape" style={{ aspectRatio: screen.aspectRatio }} />
          {name}
          <span className="de-note">
            {screen.width} × {screen.height}
          </span>
        </button>
      ))}
    </div>
  );
}
