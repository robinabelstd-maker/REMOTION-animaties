import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS, SPRING } from '../constants';

const seed = (n: number, off = 0) => {
  const x = Math.sin(n * 127.1 + off * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const WORDS = ['Duizenden', 'wedstrijden.', 'Duizenden', 'uitkomsten.', 'Duizenden', 'statistieken.'];

export const Scene2: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;

  const headProgress = spring({ frame: f, fps, config: SPRING, durationInFrames: 30 });
  const lineWidth = spring({ frame: f - 60, fps, config: { ...SPRING, damping: 20 }, durationInFrames: 50 });

  const fadeIn = interpolate(f, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = f > 162 ? interpolate(f, [162, 180], [1, 0], { extrapolateRight: 'clamp' }) : 1;
  const opacity = Math.min(fadeIn, fadeOut);

  const scrollNums = useMemo(() => Array.from({ length: 12 }, (_, i) => Math.floor(seed(i, 7) * 99 + 1)), []);

  const chartPoints1 = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      x: i * 18,
      y: 40 + Math.sin(i * 0.5 + 1) * 20 + seed(i, 10) * 15,
    }));
  }, []);

  const chartPoints2 = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      x: i * 18,
      y: 30 + Math.cos(i * 0.4 + 2) * 18 + seed(i, 11) * 12,
    }));
  }, []);

  const chartReveal = interpolate(f - 30, [0, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const toPath = (pts: { x: number; y: number }[], reveal: number) => {
    const count = Math.floor(pts.length * reveal);
    if (count < 2) return '';
    return pts.slice(0, count).map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  };

  return (
    <div style={{ position: 'absolute', inset: 0, opacity }}>
      {/* Main heading */}
      <div style={{
        position: 'absolute',
        top: interpolate(headProgress, [0, 1], [600, 340]),
        left: 0,
        right: 0,
        textAlign: 'center',
        fontFamily: 'Inter',
        fontSize: 28,
        fontWeight: 700,
        color: COLORS.white,
        opacity: headProgress,
      }}>
        Maanden lang trainden wij onze AI.
      </div>

      {/* Word-by-word reveal */}
      <div style={{
        position: 'absolute',
        top: 420,
        left: 0,
        right: 0,
        textAlign: 'center',
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '0 12px',
      }}>
        {WORDS.map((word, i) => {
          const wp = spring({ frame: f - 40 - i * Math.round(0.08 * fps), fps, config: SPRING, durationInFrames: 20 });
          return (
            <span key={i} style={{
              fontFamily: 'Inter',
              fontSize: 22,
              fontWeight: 600,
              color: COLORS.white,
              opacity: wp,
              transform: `translateY(${interpolate(wp, [0, 1], [20, 0])}px)`,
              display: 'inline-block',
            }}>
              {word}
            </span>
          );
        })}
      </div>

      {/* Scrolling numbers column - right */}
      <div style={{
        position: 'absolute',
        right: 120,
        top: 200,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        opacity: 0.6,
      }}>
        {scrollNums.map((n, i) => {
          const scrollY = (f * 0.5) % (scrollNums.length * 32);
          return (
            <div key={i} style={{
              color: COLORS.blue,
              fontFamily: 'Inter',
              fontSize: 14,
              transform: `translateY(-${scrollY}px)`,
              opacity: interpolate(i, [0, 2, 9, 11], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}>
              {n.toString().padStart(2, '0')}
            </div>
          );
        })}
      </div>

      {/* Chart lines - left */}
      <div style={{ position: 'absolute', left: 80, top: 250 }}>
        <svg width={360} height={100} style={{ opacity: 0.4 }}>
          <path d={toPath(chartPoints1, chartReveal)} stroke={COLORS.blue} strokeWidth={2} fill="none" />
          <path d={toPath(chartPoints2, chartReveal)} stroke={COLORS.green} strokeWidth={2} fill="none" />
        </svg>
      </div>

      {/* Horizontal line growing */}
      <div style={{
        position: 'absolute',
        bottom: 200,
        left: 0,
        width: `${interpolate(lineWidth, [0, 1], [0, 100])}%`,
        height: 2,
        background: COLORS.blue,
        opacity: 0.5,
      }} />
    </div>
  );
};
