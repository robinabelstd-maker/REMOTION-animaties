import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS, SPRING } from '../constants';
import { WinCard } from './WinCard';

export const Scene3: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;

  const phoneSlide = spring({ frame: f, fps, config: SPRING, durationInFrames: 35 });
  const fadeIn = interpolate(f, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = f > 234 ? interpolate(f, [234, 252], [1, 0], { extrapolateRight: 'clamp' }) : 1;
  const opacity = Math.min(fadeIn, fadeOut);

  const phoneX = interpolate(phoneSlide, [0, 1], [500, 0]);

  // card appear frames relative to global frame (startFrame = 324)
  const c1 = 380 - startFrame;
  const c2 = 430 - startFrame;
  const c3 = 480 - startFrame;

  return (
    <div style={{ position: 'absolute', inset: 0, opacity }}>
      {/* Phone mockup */}
      <div style={{
        position: 'absolute',
        right: 200,
        top: '50%',
        transform: `translate(${phoneX}px, -50%)`,
        width: 280,
        height: 560,
        borderRadius: 36,
        border: `1px solid ${COLORS.darkBorder}`,
        background: COLORS.darkSurface,
        boxShadow: `inset 0 0 30px rgba(0,0,0,0.5), 0 0 40px rgba(75,181,231,0.15)`,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Status bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 16px 4px',
          color: COLORS.muted,
          fontFamily: 'Inter',
          fontSize: 11,
        }}>
          <span>21:47</span>
          <span style={{ fontSize: 9 }}>●●●</span>
        </div>

        {/* Channel header */}
        <div style={{ padding: '4px 16px 10px', borderBottom: `1px solid ${COLORS.darkBorder}` }}>
          <div style={{
            color: COLORS.white,
            fontFamily: 'Inter',
            fontSize: 14,
            fontWeight: 700,
          }}>BetSpecialist VIP</div>
          <div style={{
            color: COLORS.muted,
            fontFamily: 'Inter',
            fontSize: 11,
          }}>512 leden online</div>
        </div>

        {/* Cards */}
        <div style={{ padding: '10px 10px', flex: 1, overflow: 'hidden' }}>
          <WinCard
            appearFrame={c1}
            match="Ajax & PSV beide scoren + Over 2.5 goals"
            league="Eredivisie"
            odds="@4.20"
            stake="€200"
            profit="+€840"
            confidence="94%"
          />
          <WinCard
            appearFrame={c2}
            match="Real Madrid wint + Over 3.5 goals"
            league="La Liga"
            odds="@4.75"
            stake="€150"
            profit="+€712"
            confidence="91%"
          />
          <WinCard
            appearFrame={c3}
            match="Man City & Liverpool winnen — combi"
            league="Premier League"
            odds="@4.50"
            stake="€100"
            profit="+€450"
            confidence="89%"
          />
        </div>
      </div>

      {/* Left label */}
      <div style={{
        position: 'absolute',
        left: 120,
        top: '50%',
        transform: 'translateY(-50%)',
        opacity: interpolate(f, [20, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
      }}>
        <div style={{
          fontFamily: 'Bebas Neue',
          fontSize: 60,
          color: COLORS.white,
          lineHeight: 1,
          letterSpacing: '0.02em',
        }}>ONZE AI</div>
        <div style={{
          fontFamily: 'Bebas Neue',
          fontSize: 60,
          color: COLORS.blue,
          lineHeight: 1,
          letterSpacing: '0.02em',
          textShadow: `0 0 40px rgba(75,181,231,0.4)`,
        }}>PIKT WINNAARS</div>
        <div style={{
          fontFamily: 'Inter',
          fontSize: 18,
          color: COLORS.muted,
          marginTop: 12,
        }}>Live tipps. Direct in Telegram.</div>
      </div>
    </div>
  );
};
