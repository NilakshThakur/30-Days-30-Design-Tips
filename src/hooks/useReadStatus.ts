import { useState, useEffect } from 'react';

export function useReadStatus() {
  const [readDays, setReadDays] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('readDays');
    if (stored) {
      setReadDays(JSON.parse(stored));
    }
  }, []);

  const markAsRead = (day: number) => {
    setReadDays((prev) => {
      if (prev.includes(day)) return prev;
      const newDays = [...prev, day];
      localStorage.setItem('readDays', JSON.stringify(newDays));
      return newDays;
    });
  };

  const isRead = (day: number) => readDays.includes(day);

  return { readDays, markAsRead, isRead };
}
