import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';

interface ChapterTitleProps {
  number: string; // ex: '02'
  title: string;  // ex: 'LE TRÉSOR STRATÉGIQUE'
  subtitle?: string;
}

export const ChapterTitle: React.FC<ChapterTitleProps> = ({ number, title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const lineW = interpolate(frame, [8, 36], [0, 260], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const titleSpring = spring({ frame: frame - 6, fps, config: { damping: 14, mass: 0.8 } });
  const scale = interpolate(frame, [0, durationInFrames], [0.98, 1.03]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 5,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fadeIn * fadeOut,
        transform: `scale(${scale})`,
        backgroundColor: 'rgba(7, 20, 38, 0.94)',
      }}
    >
      <div
        style={{
          fontFamily: THEME.fonts.body,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: 6,
          color: THEME.colors.redBright,
          marginBottom: 16,
          textTransform: 'uppercase',
        }}
      >
        CHAPITRE {number}
      </div>

      <h2
        style={{
          fontFamily: THEME.fonts.title,
          fontSize: 64,
          fontWeight: 900,
          color: THEME.colors.whiteOff,
          margin: 0,
          letterSpacing: 3,
          textAlign: 'center',
          textTransform: 'uppercase',
          transform: `translateY(${(1 - titleSpring) * 25}px)`,
          opacity: titleSpring,
          textShadow: `0 6px 30px rgba(0,0,0,0.8), 0 0 28px ${THEME.colors.goldGlow}`,
        }}
      >
        {title}
      </h2>

      <div
        style={{
          width: lineW,
          height: 3,
          backgroundColor: THEME.colors.gold,
          marginTop: 22,
          boxShadow: `0 0 16px ${THEME.colors.goldGlow}`,
        }}
      />

      {subtitle && (
        <div
          style={{
            marginTop: 18,
            fontFamily: THEME.fonts.body,
            fontSize: 16,
            letterSpacing: 4,
            color: THEME.colors.goldLight,
            textTransform: 'uppercase',
            opacity: titleSpring * 0.85,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};
