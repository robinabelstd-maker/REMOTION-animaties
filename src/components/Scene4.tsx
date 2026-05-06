import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS, SPRING } from '../constants';

const CountUp: React.FC<{ from: number; to: number; progress: number; suffix?: string }> = ({
  from, to, progress, suffix = '',
}) => {
  const value = Math.round(interpolate(progress, [0, 1], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return <>{value}{suffix}</>;
};

const StatBlock: React.FC<{
  delayFrame: number;
  startFrame: number;
  from: number;
  to: number;
  suffix: string;
  label: string;
}> = ({ delayFrame, startFrame, from, to, suffix, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;

  const slideUp = spring({ frame: f - delayFrame, fps, config: SPRING, durationInFrames: 35 });
  const countProgress = interpolate(f - delayFrame - 10, [0, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      opacity: slideUp,
      transform: `translateY(${interpolate(slideUp, [0, 1], [80, 0])}px)`,
    }}>
      <div style={{
        fontFamily: 'Bebas Neue',
        fontSize: 160,
        color: COLORS.blue,
        lineHeight: 1,
        textShadow: `0 0 60px rgba(75,181,231,0.5), 0 0 120px rgba(75,181,231,0.2)`,
        letterSpacing: '-0.02em',
      }}>
        <CountUp from={from} to={to} progress={countProgress} suffix={suffix} />
      </div>
      <div style={{
        fontFamily: 'Bebas Neue',
        fontSize: 24,
        color: COLORS.muted,
        letterSpacing: '0.15em',
        marginTop: -10,
      }}>
        {label}
      </div>
    </div>
  );
};

export const Scene4: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;

  const fadeIn = interpolate(f, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = f > 198 ? interpolate(f, [198, 216], [1, 0], { extrapolateRight: 'clamp' }) : 1;
  const opacity = Math.min(fadeIn, fadeOut);

  // Grid lines
  const gridLines = Array.from({ length: 8 }, (_, i) => i);

  return (
    <div style={{ position: 'absolute', inset: 0, opacity }}>
      {/* Background grid */}
      {gridLines.map((i) => (
        <div key={i} style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: `${(i + 1) * 11}%`,
          height: 1,
          background: COLORS.darkBorder,
          opacity: 0.05,
        }} />
      ))}

      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 80px',
        gap: 0,
      }}>
        <StatBlock delayFrame={0} startFrame={startFrame} from={0} to={88} suffix="%" label="WINRATIO" />

        <div style={{ width: 1, height: 200, background: COLORS.darkBorder, alignSelf: 'center' }} />

        <StatBlock delayFrame={12} startFrame={startFrame} from={0} to={500} suffix="+" label="LEDEN" />

        <div style={{ width: 1, height: 200, background: COLORS.darkBorder, alignSelf: 'center' }} />

        <StatBlock delayFrame={24} startFrame={startFrame} from={2020} to={2022} suffix="" label="OPGERICHT" />
      </div>
    </div>
  );
};
