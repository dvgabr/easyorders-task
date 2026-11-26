import { useEffect, useState } from 'react';

interface UseCountdownResult {
  minutes: number;
  seconds: number;
  isFinished: boolean;
}

export function useCountdown(targetDate: Date | number): UseCountdownResult {
  const targetMs = targetDate instanceof Date ? targetDate.getTime() : targetDate;
  const [now, setNow] = useState(Date.now);
  const isFinished = now >= targetMs;

  useEffect(() => {
    if (isFinished) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [isFinished]);

  const secondsLeft = Math.max(0, Math.floor((targetMs - now) / 1000));

  return {
    minutes: Math.floor(secondsLeft / 60),
    seconds: secondsLeft % 60,
    isFinished,
  };
}
