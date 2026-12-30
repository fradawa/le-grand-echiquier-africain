import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../theme';
import { ChessBackdrop } from './doc/ChessKit';

export const BackgroundGrid: React.FC<{ chessMode?: boolean }> = ({ chessMode = false }) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 810], [0, -40]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: THEME.colors.bgDark,
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {/* Halo atmosphérique profond */}
      <div
        style={{
          position: 'absolute',
          inset: '-60px',
          backgroundImage: `
            radial-gradient(ellipse 68% 58% at 50% 42%, rgba(28, 62, 110, 0.42) 0%, rgba(10, 26, 52, 0.22) 48%, transparent 78%),
            radial-gradient(circle at 22% 72%, rgba(212, 175, 55, 0.11) 0%, transparent 45%),
            radial-gradient(circle at 78% 28%, rgba(178, 34, 34, 0.08) 0%, transparent 42%),
            linear-gradient(to right, rgba(212, 175, 55, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(212, 175, 55, 0.045) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 100% 100%, 64px 64px, 64px 64px',
          transform: `translateY(${drift}px)`,
        }}
      />

      {/* Vignette cinématographique */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, transparent 45%, rgba(3, 8, 16, 0.85) 100%)',
          pointerEvents: 'none',
        }}
      />

      {chessMode && <ChessBackdrop />}

      {/* Repères d'angle discrets (viseur documentaire) */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.35 }}
      >
        <path d="M 36 66 L 36 36 L 66 36" stroke={THEME.colors.gold} strokeWidth="1.5" fill="none" />
        <path d="M 1854 36 L 1884 36 L 1884 66" stroke={THEME.colors.gold} strokeWidth="1.5" fill="none" />
        <path d="M 36 1014 L 36 1044 L 66 1044" stroke={THEME.colors.gold} strokeWidth="1.5" fill="none" />
        <path d="M 1854 1044 L 1884 1044 L 1884 1014" stroke={THEME.colors.gold} strokeWidth="1.5" fill="none" />
      </svg>

      {/* Filigrane sobre */}
      <div
        style={{
          position: 'absolute',
          bottom: 42,
          right: 56,
          color: THEME.colors.whiteOff,
          fontFamily: THEME.fonts.title,
          fontSize: 13,
          letterSpacing: 3,
          opacity: 0.38,
        }}
      >
        LE GRAND ÉCHIQUIER AFRICAIN
      </div>
    </div>
  );
};
