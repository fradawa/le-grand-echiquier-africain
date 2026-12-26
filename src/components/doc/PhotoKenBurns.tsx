import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';

export type KenBurnsDirection = 'zoom-in' | 'zoom-out' | 'pan-up' | 'pan-down' | 'pan-right';

interface PhotoKenBurnsProps {
  src: string; // relatif à public/, ex: 'assets/ep01/photos/kamoto_mine.jpg'
  credit: string;
  location?: string;
  direction?: KenBurnsDirection;
  tint?: 'navy' | 'red' | 'warm' | 'none';
  darken?: number; // 0 à 0.85
  fadeOutFrames?: number;
  fadeInFrames?: number;
  children?: React.ReactNode;
}

export const PhotoKenBurns: React.FC<PhotoKenBurnsProps> = ({
  src,
  credit,
  location,
  direction = 'zoom-in',
  tint = 'navy',
  darken = 0.25,
  fadeInFrames = 12,
  fadeOutFrames = 12,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeIn = fadeInFrames > 0
    ? interpolate(frame, [0, fadeInFrames], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 1;
  const fadeOut = fadeOutFrames > 0
    ? interpolate(frame, [durationInFrames - fadeOutFrames, durationInFrames], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  let scale = 1.06;
  let tx = 0;
  let ty = 0;

  if (direction === 'zoom-in') {
    scale = interpolate(progress, [0, 1], [1.02, 1.13]);
  } else if (direction === 'zoom-out') {
    scale = interpolate(progress, [0, 1], [1.14, 1.03]);
  } else if (direction === 'pan-up') {
    scale = 1.14;
    ty = interpolate(progress, [0, 1], [35, -35]);
  } else if (direction === 'pan-down') {
    scale = 1.14;
    ty = interpolate(progress, [0, 1], [-35, 35]);
  } else if (direction === 'pan-right') {
    scale = 1.12;
    tx = interpolate(progress, [0, 1], [-35, 35]);
  }

  const tintColor =
    tint === 'red'
      ? 'rgba(130, 18, 18, 0.28)'
      : tint === 'warm'
      ? 'rgba(38, 28, 10, 0.25)'
      : tint === 'navy'
      ? 'rgba(7, 20, 38, 0.32)'
      : 'transparent';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        opacity: fadeIn * fadeOut,
        backgroundColor: THEME.colors.bgDark,
      }}
    >
      {/* Image réelle animée */}
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
          filter: 'contrast(1.06) saturate(0.88)',
        }}
      />

      {/* Étalonnage colorimétrique & assombrissement contrôlé */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: tintColor,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: `rgba(7, 20, 38, ${darken})`,
        }}
      />

      {/* Vignette cinématographique */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, transparent 42%, rgba(4, 10, 20, 0.88) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Contenu superposé optionnel (badges, titres courts) */}
      {children}

      {/* Distinction claire PHOTOGRAPHIE RÉELLE + Crédit vérifié */}
      <div
        style={{
          position: 'absolute',
          bottom: 36,
          left: 52,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '6px 14px',
          backgroundColor: 'rgba(7, 20, 38, 0.82)',
          borderLeft: `3px solid ${THEME.colors.gold}`,
          borderRadius: '0 4px 4px 0',
          fontFamily: THEME.fonts.body,
          fontSize: 12,
          letterSpacing: 1.2,
          color: THEME.colors.whiteOff,
          opacity: 0.92,
        }}
      >
        <span style={{ color: THEME.colors.gold, fontWeight: 700 }}>PHOTO</span>
        {location && (
          <>
            <span style={{ opacity: 0.45 }}>•</span>
            <span style={{ fontWeight: 600 }}>{location}</span>
          </>
        )}
        <span style={{ opacity: 0.45 }}>—</span>
        <span style={{ color: THEME.colors.grayMuted }}>{credit}</span>
      </div>
    </div>
  );
};
