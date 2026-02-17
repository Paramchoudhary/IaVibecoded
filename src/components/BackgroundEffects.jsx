import { useMemo } from 'react';

const PARTICLE_COUNT = 15;

export default function BackgroundEffects() {
  const particles = useMemo(() => {
    return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 1.5 + Math.random() * 2,
      duration: 4 + Math.random() * 6,
      delay: Math.random() * 5,
      opacity: 0.15 + Math.random() * 0.25,
    }));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.gradientPink} />
      <div style={styles.gradientPurple} />
      <div style={styles.gradientCenter} />
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: `rgba(255, 45, 85, ${p.opacity})`,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite`,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      ))}
      <svg style={styles.noise} width="100%" height="100%">
        <filter id="noiseFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
}

const styles = {
  container: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    pointerEvents: 'none',
    zIndex: 0,
  },
  gradientPink: {
    position: 'absolute',
    top: '20%',
    left: '10%',
    width: '40vw',
    height: '40vw',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,45,85,0.08) 0%, transparent 70%)',
    filter: 'blur(80px)',
  },
  gradientPurple: {
    position: 'absolute',
    top: '30%',
    right: '5%',
    width: '35vw',
    height: '35vw',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(88,86,214,0.08) 0%, transparent 70%)',
    filter: 'blur(80px)',
  },
  gradientCenter: {
    position: 'absolute',
    top: '60%',
    left: '40%',
    width: '30vw',
    height: '30vw',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,45,85,0.04) 0%, transparent 70%)',
    filter: 'blur(60px)',
  },
  noise: {
    position: 'absolute',
    top: '-50%',
    left: '-50%',
    width: '200%',
    height: '200%',
    opacity: 0.02,
    animation: 'noiseAnim 8s steps(10) infinite',
    pointerEvents: 'none',
  },
};
