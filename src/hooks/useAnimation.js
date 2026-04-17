import { useState, useCallback } from 'react';

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState('normal');

  const toggle = useCallback(() => setIsPlaying(prev => !prev), []);
  const changeSpeed = useCallback((s) => setSpeed(s), []);

  return { isPlaying, speed, toggle, changeSpeed };
}
