import { useEffect, useState } from 'react';

export function formatISTDateTime(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).formatToParts(date);

  const get = (type) => parts.find((part) => part.type === type)?.value || '';
  const hour = get('hour');
  const minute = get('minute');
  const period = get('dayPeriod').replace(/\./g, '').toUpperCase();
  const day = get('day');
  const month = get('month');
  const year = get('year');

  return `${hour}:${minute} ${period} • ${day} ${month}, ${year} IST`;
}

export function formatISTClock(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).formatToParts(date);

  const get = (type) => parts.find((part) => part.type === type)?.value || '';
  const hour = get('hour');
  const minute = get('minute');
  const second = get('second');
  const period = get('dayPeriod').replace(/\./g, '').toUpperCase();

  return `${hour}:${minute}:${second} ${period} IST`;
}

export function useISTClock(includeSeconds = false) {
  const formatter = includeSeconds ? formatISTClock : formatISTDateTime;
  const [clockText, setClockText] = useState(() => formatter());

  useEffect(() => {
    setClockText(formatter());
    const intervalId = window.setInterval(() => {
      setClockText(formatter());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [formatter]);

  return clockText;
}
