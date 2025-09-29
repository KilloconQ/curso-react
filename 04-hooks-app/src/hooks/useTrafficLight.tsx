import { useState, useEffect } from 'react';

const colors = {
  red: 'bg-red-500 animate-pulse',
  yellow: 'bg-yellow-500 animate-pulse',
  green: 'bg-green-500 animate-pulse',
};

type TrafficLightColor = 'red' | 'yellow' | 'green';

export const useTrafficLight = () => {
  const [light, setLight] = useState<TrafficLightColor>('red');
  const [countdown, setCountdown] = useState(5);

  // Countdown effect
  useEffect(() => {
    if (countdown === 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [countdown]);

  useEffect(() => {
    if (countdown > 0) return;

    setCountdown(5);
    if (light === 'red') {
      setLight('green');
      return;
    }
    if (light === 'yellow') {
      setLight('red');
      return;
    }
    if (light === 'green') {
      setLight('yellow');
      return;
    }
  }, [light, countdown]);

  return {
    // Props
    countdown,

    //Computed
    percentage: (countdown / 5) * 100,
    greenLight: light === 'green' ? colors[light] : 'bg-gray-500',
    redLight: light === 'red' ? colors[light] : 'bg-gray-500',
    yellowLight: light === 'yellow' ? colors[light] : 'bg-gray-500',
    //Metdods
  };
};
