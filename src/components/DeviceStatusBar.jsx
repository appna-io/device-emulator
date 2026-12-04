import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

function readTime() {
  const now = new Date();
  return `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function useClock() {
  const [time, setTime] = useState(readTime);

  useEffect(() => {
    const timer = setInterval(() => setTime(readTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  return time;
}

export default function DeviceStatusBar({ platform, height, padding, surface }) {
  const time = useClock();
  const colors = { '--de-bar': `${height}px`, '--de-surface': surface };

  return (
    <div
      className="de-status-bar"
      data-platform={platform}
      style={{ height, paddingInline: padding, ...colors }}
    >
      <time>{time}</time>
      <span className="de-status-icons">
        <Icon name="signal" />
        <Icon name="wifi" />
        <span className="de-battery" />
      </span>
    </div>
  );
}
