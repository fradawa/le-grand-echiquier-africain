import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../theme';

export const SceneOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = spring({
    frame,
    fps,
    config: { damping: 13, mass: 0.9 },
  });

  const ctaOpacity = interpolate(frame, [35, 65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fadeIn,
      }}
    >
      {/* Badge Dossier Officiel */}
      <div
        style={{
          transform: `scale(${scale})`,
          border: `2px solid ${THEME.colors.gold}`,
          padding: '32px 72px',
          backgroundColor: 'rgba(7, 20, 38, 0.95)',
          boxShadow: `0 0 60px ${THEME.colors.goldGlow}`,
          textAlign: 'center',
          borderRadius: 6,
        }}
      >
        <div
          style={{
            fontFamily: THEME.fonts.body,
            fontSize: 13,
            color: THEME.colors.redBright,
            letterSpacing: 5,
            fontWeight: 800,
            marginBottom: 14,
            textTransform: 'uppercase',
          }}
        >
          ÉPISODE 01
        </div>

        <h1
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 58,
            fontWeight: 900,
            color: THEME.colors.whiteOff,
            margin: '0 0 16px 0',
            letterSpacing: 2,
          }}
        >
          LES MAÎTRES DU SOUS-SOL
        </h1>

        <div
          style={{
            height: 2,
            width: 140,
            margin: '0 auto 18px auto',
            backgroundColor: THEME.colors.gold,
          }}
        />

        <p
          style={{
            fontFamily: THEME.fonts.body,
            fontSize: 15,
            color: THEME.colors.goldLight,
            letterSpacing: 4,
            textTransform: 'uppercase',
            margin: 0,
            fontWeight: 500,
          }}
        >
          LE GRAND ÉCHIQUIER AFRICAIN
        </p>
      </div>

      {/* Call to Action épuré (zéro phrase longue) */}
      <div
        style={{
          opacity: ctaOpacity,
          marginTop: 42,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: THEME.colors.red,
          color: '#FFFFFF',
          padding: '14px 34px',
          borderRadius: 4,
          fontFamily: THEME.fonts.body,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: 3,
          boxShadow: `0 4px 24px ${THEME.colors.redGlow}`,
        }}
      >
        <span>S’ABONNER</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
          <path d="M10 17l5-5-5-5v10z" />
        </svg>
      </div>
    </div>
  );
};
