import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS, SPRING } from '../constants';

export const Scene6: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;

  const scaleProgress = spring({ frame: f, fps, config: SPRING, durationInFrames: 40 });
  const subtitleFade = interpolate(f, [40, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const finalFade = f > 78 ? interpolate(f, [78, 108], [1, 0], { extrapolateRight: 'clamp' }) : 1;

  const scale = interpolate(scaleProgress, [0, 1], [0.8, 1]);

  // Pulse glow: oscillate between 0.2 and 0.6 opacity
  const pulse = 0.2 + 0.4 * (0.5 + 0.5 * Math.sin(f * 0.12));

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: finalFade,
    }}>
      {/* Logo */}
      <div style={{
        transform: `scale(${scale})`,
        opacity: scaleProgress,
        textAlign: 'center',
        boxShadow: `0 0 80px rgba(75,181,231,${pulse}), 0 0 160px rgba(75,181,231,${pulse * 0.5})`,
        borderRadius: 20,
        padding: '10px 40px',
      }}>
        <div style={{ lineHeight: 1 }}>
          <span style={{
            fontFamily: 'Bebas Neue',
            fontSize: 160,
            color: COLORS.white,
            letterSpacing: '0.02em',
          }}>BET</span>
          <span style={{
            fontFamily: 'Bebas Neue',
            fontSize: 160,
            color: COLORS.blue,
            letterSpacing: '0.02em',
          }}>SPECIALIST.</span>
        </div>
      </div>

      {/* Subtitle */}
      <div style={{
        fontFamily: 'Inter',
        fontSize: 22,
        color: COLORS.muted,
        letterSpacing: '0.15em',
        marginTop: 24,
        opacity: subtitleFade * finalFade,
      }}>
        De #BSfamily is terug.
      </div>
    </div>
  );
};
