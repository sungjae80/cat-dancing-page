import { useState, useEffect } from 'react';
import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';
import styles from './DancingCat.module.css';

const NOTES = ['♪', '♫', '♬', '🎵', '🎶'];
const SPEEDS = { slow: '1.4s', normal: '0.8s', fast: '0.4s' };

export default function DancingCat({ isPlaying, speed }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!isPlaying) {
      setParticles([]);
      return;
    }
    const interval = setInterval(() => {
      const id = Date.now() + Math.random();
      const note = NOTES[Math.floor(Math.random() * NOTES.length)];
      const x = 30 + Math.random() * 140;
      setParticles(prev => [...prev.slice(-8), { id, note, x }]);
      setTimeout(() => setParticles(prev => prev.filter(p => p.id !== id)), 1200);
    }, 300);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const duration = SPEEDS[speed] || SPEEDS.normal;
  const catClass = isPlaying ? 'dancing' : 'idle';

  return (
    <div className={styles.stage}>
      <div className={styles.backdrop} />
      <div className={styles.particleContainer}>
        {particles.map(p => (
          <span
            key={p.id}
            className={styles.particle}
            style={{ left: p.x, animationDuration: '1.2s' }}
          >
            {p.note}
          </span>
        ))}
      </div>
      <img
        src={catSvg}
        alt="춤추는 고양이"
        className={`${styles.cat} ${catClass}`}
        style={isPlaying ? { animationDuration: duration } : undefined}
        draggable={false}
      />
      <div className={styles.shadow} />
    </div>
  );
}
