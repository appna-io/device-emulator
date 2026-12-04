const ICON_PATHS = {
  signal: 'M4 18v-2M9 18v-5M14 18v-8M19 18V7',
  wifi: 'M3 10a13 13 0 0 1 18 0M6.5 13.8a8 8 0 0 1 11 0M10.3 17.4a2.6 2.6 0 0 1 3.4 0',
  shift: 'M12 4 4.5 12H9v7h6v-7h4.5z',
  capsLock: 'M12 2 4.5 10H9v6h6v-6h4.5zM9 21h6',
  backspace: 'M9 5h11v14H9l-6-7zM12 9.5l5 5M17 9.5l-5 5',
};

export default function Icon({ name }) {
  return (
    <svg className="de-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
