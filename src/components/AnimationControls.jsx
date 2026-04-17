import styles from './AnimationControls.module.css';

const SPEEDS = [
  { value: 'slow', label: '느리게' },
  { value: 'normal', label: '보통' },
  { value: 'fast', label: '빠르게' },
];

export default function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  return (
    <div className={styles.controls}>
      <button
        className={`${styles.playBtn} ${isPlaying ? styles.playing : ''}`}
        onClick={onToggle}
        aria-label={isPlaying ? '정지' : '재생'}
      >
        <span className={styles.btnIcon}>{isPlaying ? '⏸' : '▶'}</span>
        <span className={styles.btnText}>{isPlaying ? '정지' : '춤 시작!'}</span>
      </button>

      <div className={styles.speedGroup} role="group" aria-label="속도 선택">
        {SPEEDS.map(s => (
          <button
            key={s.value}
            className={`${styles.speedBtn} ${speed === s.value ? styles.active : ''}`}
            onClick={() => onSpeedChange(s.value)}
            aria-pressed={speed === s.value}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
