import { useState, useEffect } from 'react';

export const useTimer = (initialSeconds: number = 0) => {
  const [seconds, setSeconds] = useState<number>(initialSeconds);
  const [isActive, setIsActive] = useState<boolean>(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((seconds) => seconds + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const start = () => setIsActive(true);
  const stop = () => setIsActive(false);
  const reset = () => setSeconds(initialSeconds);

  return { seconds, isActive, start, stop, reset };
};