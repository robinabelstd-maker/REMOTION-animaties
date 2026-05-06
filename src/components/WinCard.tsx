import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS, SPRING } from '../constants';

type WinCardProps = {
  appearFrame: number;
  match: string;
  league: string;
  odds: string;
  stake: string;
  profit: string;
  confidence: string;
};

export const WinCard: React.FC<WinCardProps> = ({
  appearFrame, match, league, odds, stake, profit, confidence,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - appearFrame;

  if (f < -10) return null;

  const slideIn = spring({ frame: f, fps, config: SPRING, durationInFrames: 30 });
  const winReveal = spring({ frame: f - 30, fps, config: { ...SPRING, damping: 12 }, durationInFrames: 20 });

  return (
    <div style={{
      background: '#0a1520',
      borderLeft: `3px solid ${COLORS.blue}`,
      borderRadius: 10,
      padding: '14px 16px',
      marginBottom: 12,
      position: 'relative',
      opacity: slideIn,
      transform: `translateX(${interpolate(slideIn, [0, 1], [120, 0])}px)`,
      overflow: 'hidden',
    }}>
      {/* Row 1: badges */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{
          background: 'rgba(75,181,231,0.15)',
          color: COLORS.blue,
          fontFamily: 'Bebas Neue',
          fontSize: 11,
          letterSpacing: '0.1em',
          padding: '2px 8px',
          borderRadius: 4,
        }}>AI-ANALYSE</span>
        <span style={{
          background: 'rgba(0,230,118,0.15)',
          color: COLORS.green,
          fontFamily: 'Bebas Neue',
          fontSize: 11,
          letterSpacing: '0.1em',
          padding: '2px 8px',
          borderRadius: 4,
        }}>{confidence} CONF</span>
      </div>

      {/* Match */}
      <div style={{
        color: COLORS.white,
        fontFamily: 'Inter',
        fontSize: 13,
        fontWeight: 700,
        marginBottom: 4,
        lineHeight: 1.3,
      }}>
        {match}
      </div>

      {/* Details */}
      <div style={{
        color: COLORS.muted,
        fontFamily: 'Inter',
        fontSize: 11,
      }}>
        {league} · {odds} · Inzet {stake}
      </div>

      {/* Win overlay */}
      {winReveal > 0.05 && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,230,118,0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          opacity: winReveal,
          transform: `scale(${interpolate(winReveal, [0, 1], [0.8, 1])})`,
        }}>
          <span style={{
            color: COLORS.green,
            fontFamily: 'Bebas Neue',
            fontSize: 20,
            letterSpacing: '0.1em',
          }}>GEWONNEN</span>
          <span style={{
            color: COLORS.green,
            fontFamily: 'Bebas Neue',
            fontSize: 22,
            letterSpacing: '0.05em',
          }}>{profit}</span>
        </div>
      )}
    </div>
  );
};
