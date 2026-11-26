import { useEffect, useState } from 'react';

interface UseCountdownResult {
  minutes: number;
  seconds: number;
  isFinished: boolean;
}

export function useCountdown(targetDate: Date | number): UseCountdownResult {
  const targetMs =
    targetDate instanceof Date ? targetDate.getTime() : targetDate;

  const getSecondsLeft = () =>
    Math.max(0, Math.floor((targetMs -      Date.now()) / 1000));

  const [secondsLeft, setSecondsLeft] = useState(getSecondsLeft);

  useEffect(() => {
    setSecondsLeft(getSecondsLeft());

    if (getSecondsLeft() <= 0) return;

    const id = setInterval(() => {
      const remaining = getSecondsLeft();
      setSecondsLeft(remaining);
      if (remaining <= 0) clearInterval(id);
    }, 1000);

    return () => clearInterval(id);
  }, [targetMs]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const isFinished = secondsLeft <= 0;

  return { minutes, seconds, isFinished };
}