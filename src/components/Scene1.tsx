import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS, SPRING } from '../constants';

const seed = (n: number, offset = 0) => {
  const x = Math.sin(n * 127.1 + offset * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const OldWinCard: React.FC<{ index: number; frame: number }> = ({ index, frame }) => {
  const x = 100 + seed(index, 0) * 1600;
  const y = 100 + seed(index, 1) * 800;
  const drift = Math.sin(frame * 0.005 + seed(index, 2) * 6) * 10;

  return (
    <div
      style={{
        position: 'absolute',
        left: x + drift,
        top: y,
        width: 260,
        background: COLORS.darkSurface,
        border: `1px solid ${COLORS.darkBorder}`,
        borderLeft: `3px solid ${COLORS.blue}`,
        borderRadius: 10,
        padding: '12px 16px',
        opacity: 0.15,
      }}
    >
      <div style={{ color: COLORS.blue, fontSize: 11, fontFamily: 'Bebas Neue', letterSpacing: '0.15em', marginBottom: 4 }}>AI-ANALYSE</div>
      <div style={{ color: COLORS.white, fontSize: 13, fontFamily: 'Inter', fontWeight: 700, marginBottom: 4 }}>
        {['Ajax wint + Over 2.5', 'PSV combi @3.50', 'Real Madrid + Over 3'][index]}
      </div>
      <div style={{ color: COLORS.green, fontSize: 13, fontFamily: 'Inter', fontWeight: 700 }}>GEWONNEN +€{[420, 280, 350][index]}</div>
    </div>
  );
};

export const Scene1: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;

  const badgeProgress = spring({ frame: f - 0, fps, config: SPRING, durationInFrames: 30 });
  const line1Progress = spring({ frame: f - 20, fps, config: SPRING, durationInFrames: 40 });
  const line2Progress = spring({ frame: f - 50, fps, config: SPRING, durationInFrames: 40 });

  const fadeOut = f > 125 ? interpolate(f, [125, 144], [1, 0], { extrapolateRight: 'clamp' }) : 1;

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeOut }}>
      {[0, 1, 2].map((i) => (
        <OldWinCard key={i} index={i} frame={frame} />
      ))}

      {/* Badge */}
      <div style={{
        position: 'absolute',
        top: 120,
        left: interpolate(badgeProgress, [0, 1], [-300, 80]),
        background: COLORS.darkSurface,
        border: `1px solid ${COLORS.darkBorder}`,
        borderLeft: `3px solid ${COLORS.blue}`,
        borderRadius: 6,
        padding: '8px 20px',
        color: COLORS.blue,
        fontFamily: 'Bebas Neue',
        fontSize: 18,
        letterSpacing: '0.15em',
        opacity: badgeProgress,
      }}>
        OPGERICHT IN 2021
      </div>

      {/* NA 3 JAAR. */}
      <div style={{
        position: 'absolute',
        top: 400,
        left: interpolate(line1Progress, [0, 1], [-800, 80]),
        fontFamily: 'Bebas Neue',
        fontSize: 130,
        color: COLORS.white,
        letterSpacing: '0.02em',
        opacity: line1Progress,
        lineHeight: 1,
        textShadow: `0 0 40px rgba(75,181,231,0.2)`,
      }}>
        NA 3 JAAR.
      </div>

      {/* WIJ ZIJN TERUG. */}
      <div style={{
        position: 'absolute',
        top: 540,
        left: interpolate(line2Progress, [0, 1], [-800, 80]),
        fontFamily: 'Bebas Neue',
        fontSize: 130,
        color: COLORS.blue,
        letterSpacing: '0.02em',
        opacity: line2Progress,
        lineHeight: 1,
        textShadow: `0 0 40px rgba(75,181,231,0.4)`,
      }}>
        WIJ ZIJN TERUG.
      </div>
    </div>
  );
};
