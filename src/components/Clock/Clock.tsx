import React, { useState, useEffect } from 'react';

const Clock: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');
  const h = pad(time.getHours());
  const m = pad(time.getMinutes());
  const s = pad(time.getSeconds());

  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
                  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  const dayName = days[time.getDay()];
  const monthName = months[time.getMonth()];
  const date = `${dayName} ${pad(time.getDate())} ${monthName} ${time.getFullYear()}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
      <div className="digital-clock">
        {h}<span style={{ opacity: time.getSeconds() % 2 === 0 ? 1 : 0.3, transition: 'opacity 0.1s' }}>:</span>{m}<span style={{ opacity: time.getSeconds() % 2 === 0 ? 1 : 0.3, transition: 'opacity 0.1s' }}>:</span>{s}
      </div>
      <div className="digital-date">{date}</div>
    </div>
  );
};

export default Clock;
