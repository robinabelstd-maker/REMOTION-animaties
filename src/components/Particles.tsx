import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS, W, H } from '../constants';

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  color: string;
  phase: number;
};

export const Particles: React.FC = () => {
  const frame = useCurrentFrame();

  const particles = useMemo<Particle[]>(() => {
    const seed = (n: number, offset = 0) => {
      const x = Math.sin(n * 127.1 + offset * 311.7) * 43758.5453;
      return x - Math.floor(x);
    };
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: seed(i, 0) * W,
      y: seed(i, 1) * H,
      size: 2 + seed(i, 2) * 3,
      speed: 0.2 + seed(i, 3) * 0.4,
      opacity: 0.1 + seed(i, 4) * 0.2,
      color: i % 2 === 0 ? COLORS.blue : COLORS.green,
      phase: seed(i, 5) * Math.PI * 2,
    }));
  }, []);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {particles.map((p) => {
        const drift = Math.sin(frame * 0.01 + p.phase) * 8;
        const yOffset = (frame * p.speed) % H;
        const y = (p.y - yOffset + H) % H;
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: p.x + drift,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: p.color,
              opacity: p.opacity,
            }}
          />
        );
      })}
    </div>
  );
};
