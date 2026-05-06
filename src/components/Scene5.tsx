import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS, SPRING, W } from '../constants';

const TextLine: React.FC<{
  text: string;
  fontSize: number;
  color: string;
  delayFrame: number;
  startFrame: number;
  glow?: boolean;
}> = ({ text, fontSize, color, delayFrame, startFrame, glow }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;

  const lineProgress = spring({ frame: f - delayFrame + 5, fps, config: { ...SPRING, damping: 20 }, durationInFrames: 25 });
  const textProgress = spring({ frame: f - delayFrame, fps, config: SPRING, durationInFrames: 28 });

  return (
    <div style={{ position: 'relative', marginBottom: 16, overflow: 'hidden' }}>
      {/* Horizontal line sweeping before text */}
      <div style={{
        position: 'absolute',
        left: 0,
        top: '50%',
        width: `${interpolate(lineProgress, [0, 0.5, 1], [0, 100, 100])}%`,
        height: 2,
        background: COLORS.blue,
        opacity: interpolate(lineProgress, [0, 0.4, 0.8, 1], [0, 0.8, 0.8, 0], { extrapolateRight: 'clamp' }),
        transform: 'translateY(-50%)',
      }} />

      <div style={{
        fontFamily: 'Bebas Neue',
        fontSize,
        color,
        letterSpacing: '0.02em',
        lineHeight: 1.1,
        opacity: textProgress,
        transform: `translateX(${interpolate(textProgress, [0, 1], [-80, 0])}px)`,
        textShadow: glow ? `0 0 40px rgba(75,181,231,0.5)` : undefined,
      }}>
        {text}
      </div>
    </div>
  );
};

export const Scene5: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;

  const fadeIn = interpolate(f, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = f > 162 ? interpolate(f, [162, 180], [1, 0], { extrapolateRight: 'clamp' }) : 1;
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      opacity,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 120px',
    }}>
      <TextLine
        text="3 TOT 6 WEDDENSCHAPPEN PER DAG."
        fontSize={72}
        color={COLORS.white}
        delayFrame={0}
        startFrame={startFrame}
      />
      <TextLine
        text="DIRECT IN JOUW TELEGRAM."
        fontSize={72}
        color={COLORS.white}
        delayFrame={24}
        startFrame={startFrame}
      />
      <TextLine
        text="JOINEN. KOPIËREN. WINNEN."
        fontSize={80}
        color={COLORS.blue}
        delayFrame={48}
        startFrame={startFrame}
        glow
      />
    </div>
  );
};
