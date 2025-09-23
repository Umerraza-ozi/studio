'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

type TimeLeft = {
  days?: number;
  hours?: number;
  minutes?: number;
  seconds?: number;
};

const calculateTimeLeft = (endDate: Date): TimeLeft => {
  const difference = +endDate - +new Date();
  let timeLeft: TimeLeft = {};

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return timeLeft;
};

export function Countdown({ endDate }: { endDate: Date }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({});
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    setTimeLeft(calculateTimeLeft(endDate)); // Initial calculation
    
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(endDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  if (!hasMounted) {
    return (
      <div className="flex space-x-2 text-sm text-muted-foreground animate-pulse">
        <div className="w-8 h-4 bg-muted-foreground/30 rounded"></div>
        <div className="w-8 h-4 bg-muted-foreground/30 rounded"></div>
        <div className="w-8 h-4 bg-muted-foreground/30 rounded"></div>
        <div className="w-8 h-4 bg-muted-foreground/30 rounded"></div>
      </div>
    );
  }

  const timerComponents: JSX.Element[] = [];

  Object.keys(timeLeft).forEach((interval) => {
    if (timeLeft[interval as keyof TimeLeft] === undefined) {
      return;
    }

    timerComponents.push(
      <div key={interval} className="flex flex-col items-center">
        <span className="text-lg md:text-xl font-bold text-accent drop-shadow-[0_0_4px_hsl(var(--accent))]">
          {String(timeLeft[interval as keyof TimeLeft]).padStart(2, '0')}
        </span>
        <span className="text-xs uppercase text-muted-foreground">{interval}</span>
      </div>
    );
  });

  return (
    <div className="flex space-x-3 sm:space-x-4">
      {timerComponents.length ? timerComponents : <span className="text-accent font-bold">Deal Expired!</span>}
    </div>
  );
}
