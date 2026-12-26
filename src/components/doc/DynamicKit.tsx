import React from 'react';
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';
import { ChessWipePanel } from './ChessKit';

export const EpisodeProgressBar: React.FC<{
  chapterIndex: number; // 1..7
  chapterName: string;
  globalStartPct: number; // 0..100
  globalEndPct: number;
}> = ({ chapterIndex, chapterName, globalStartPct, globalEndPct }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = interpolate(frame, [0, durationInFrames], [globalStartPct, globalEndPct], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 30, pointerEvents: 'none' }}>
      {/* Ligne fine de progression de l'épisode */}
      <div style={{ width: '100%', height: 4, backgroundColor: 'rgba(255,255,255,0.08)' }}>
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${THEME.colors.gold}, ${THEME.colors.redBright})`,
            boxShadow: `0 0 12px ${THEME.colors.goldGlow}`,
          }}
        />
      </div>

      {/* Pilule discrète du chapitre actif */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          right: 28,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '5px 14px',
          backgroundColor: 'rgba(7, 20, 38, 0.78)',
          border: `1px solid ${THEME.colors.border}`,
          borderRadius: 20,
          fontFamily: THEME.fonts.body,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 2,
          color: THEME.colors.whiteOff,
        }}
      >
        <span style={{ color: THEME.colors.redBright }}>0{chapterIndex}/07</span>
        <span style={{ opacity: 0.4 }}>•</span>
        <span style={{ color: THEME.colors.goldLight }}>{chapterName}</span>
      </div>
    </div>
  );
};

// Transition flash rapide (42 frames = 1.4s) pour un rythme dynamique
export const FlashChapter: React.FC<{ number: string; title: string }> = ({ number, title }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const wipeIn = interpolate(frame, [0, 9], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const wipeOut = interpolate(frame, [durationInFrames - 9, durationInFrames], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  const pop = spring({ frame: frame - 3, fps, config: { damping: 12, stiffness: 180 } });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 25,
        backgroundColor: THEME.colors.bgDark,
        clipPath: `inset(0 ${wipeOut}% 0 ${wipeIn}%)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Flash ligne dorée horizontale */}
      <div
        style={{
          position: 'absolute',
          width: `${interpolate(frame, [4, 24], [0, 720], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px`,
          height: 2,
          backgroundColor: THEME.colors.gold,
          top: '50%',
          transform: 'translateY(-75px)',
          opacity: 0.7,
        }}
      />
      <div
        style={{
          fontFamily: THEME.fonts.body,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: 6,
          color: THEME.colors.redBright,
          marginBottom: 10,
          opacity: pop,
        }}
      >
        CHAPITRE {number}
      </div>
      <h2
        style={{
          fontFamily: THEME.fonts.title,
          fontSize: 72,
          fontWeight: 900,
          color: THEME.colors.whiteOff,
          margin: 0,
          letterSpacing: 3,
          transform: `scale(${0.88 + 0.12 * pop})`,
          textShadow: `0 0 36px ${THEME.colors.goldGlow}`,
        }}
      >
        {title}
      </h2>
    </div>
  );
};

// Enveloppe avec wipe rapide d'entrée pour dynamiser les coupes
export const WipePanel: React.FC<{
  direction?: 'left' | 'right' | 'up' | 'chess';
  children: React.ReactNode;
}> = ({ direction = 'left', children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  if (direction === 'chess') {
    return <ChessWipePanel>{children}</ChessWipePanel>;
  }

  const pIn = interpolate(frame, [0, 8], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(frame, [durationInFrames - 6, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const clipPath =
    direction === 'left'
      ? `inset(0 ${pIn}% 0 0)`
      : direction === 'right'
      ? `inset(0 0 0 ${pIn}%)`
      : `inset(${pIn}% 0 0 0)`;

  return (
    <div style={{ position: 'absolute', inset: 0, clipPath, opacity: fadeOut }}>
      {children}
    </div>
  );
};

// Photo réelle avec zoom punchy multi-angle + flash d'entrée + crédit
export const PunchPhoto: React.FC<{
  src: string;
  credit: string;
  location?: string;
  mode?: 'punch-in' | 'punch-out' | 'pan-fast-right' | 'pan-fast-up' | 'crop-detail';
  objectPosition?: string;
  darken?: number;
  tint?: 'navy' | 'red' | 'warm';
  shakeOnFrame?: number;
  children?: React.ReactNode;
}> = ({
  src,
  credit,
  location,
  mode = 'punch-in',
  objectPosition = '50% 50%',
  darken = 0.28,
  tint = 'navy',
  shakeOnFrame,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  let scale = 1.05;
  let tx = 0;
  let ty = 0;

  if (mode === 'punch-in') {
    scale = interpolate(p, [0, 1], [1.02, 1.18]);
  } else if (mode === 'punch-out') {
    scale = interpolate(p, [0, 1], [1.2, 1.03]);
  } else if (mode === 'pan-fast-right') {
    scale = 1.16;
    tx = interpolate(p, [0, 1], [-45, 45]);
  } else if (mode === 'pan-fast-up') {
    scale = 1.18;
    ty = interpolate(p, [0, 1], [45, -45]);
  } else if (mode === 'crop-detail') {
    scale = interpolate(p, [0, 1], [1.32, 1.46]);
  }

  // Micro tremblement d'impact cinématique (ex: coup de tampon)
  let shakeX = 0;
  let shakeY = 0;
  if (shakeOnFrame !== undefined && frame >= shakeOnFrame && frame < shakeOnFrame + 10) {
    const decay = 1 - (frame - shakeOnFrame) / 10;
    shakeX = Math.sin(frame * 2.7) * 10 * decay;
    shakeY = Math.cos(frame * 3.1) * 8 * decay;
  }

  // Flash blanc discret sur la 1ère frame de coupe (2 frames)
  const flashOpacity = interpolate(frame, [0, 4], [0.22, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const tintColor =
    tint === 'red'
      ? 'rgba(130, 18, 18, 0.26)'
      : tint === 'warm'
      ? 'rgba(38, 28, 10, 0.22)'
      : 'rgba(7, 20, 38, 0.28)';

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: THEME.colors.bgDark }}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          transform: `translate(${tx + shakeX}px, ${ty + shakeY}px) scale(${scale})`,
          filter: 'contrast(1.1) saturate(0.92)',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, backgroundColor: tintColor }} />
      <div style={{ position: 'absolute', inset: 0, backgroundColor: `rgba(7, 20, 38, ${darken})` }} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(4,10,20,0.88) 100%)',
        }}
      />
      {flashOpacity > 0 && (
        <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FFFFFF', opacity: flashOpacity, pointerEvents: 'none' }} />
      )}

      {children}

      {/* Badge Photo discret */}
      <div
        style={{
          position: 'absolute',
          bottom: 30,
          left: 44,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '5px 12px',
          backgroundColor: 'rgba(7, 20, 38, 0.84)',
          borderLeft: `3px solid ${THEME.colors.gold}`,
          borderRadius: '0 4px 4px 0',
          fontFamily: THEME.fonts.body,
          fontSize: 11,
          letterSpacing: 1.1,
          color: THEME.colors.whiteOff,
        }}
      >
        <span style={{ color: THEME.colors.gold, fontWeight: 800 }}>PHOTO</span>
        {location && (
          <>
            <span style={{ opacity: 0.4 }}>•</span>
            <span style={{ fontWeight: 700 }}>{location}</span>
          </>
        )}
        <span style={{ opacity: 0.4 }}>—</span>
        <span style={{ color: THEME.colors.grayMuted }}>{credit}</span>
      </div>
    </div>
  );
};

// Callout cinétique (chiffre ou mot choc qui jaillit avec spring rapide)
export const KineticCallout: React.FC<{
  eyebrow?: string;
  bigText: string;
  subText?: string;
  accent?: 'gold' | 'red';
  delay?: number;
  align?: 'left' | 'center' | 'right';
}> = ({ eyebrow, bigText, subText, accent = 'gold', delay = 0, align = 'center' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 11, stiffness: 210, mass: 0.7 } });
  const color = accent === 'red' ? THEME.colors.redBright : THEME.colors.gold;

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
        backgroundColor: 'rgba(7, 20, 38, 0.92)',
        border: `2px solid ${color}`,
        borderRadius: 8,
        padding: '22px 40px',
        transform: `scale(${0.65 + 0.35 * p})`,
        opacity: Math.min(1, p * 1.5),
        boxShadow: `0 20px 50px rgba(0,0,0,0.8), 0 0 35px ${accent === 'red' ? THEME.colors.redGlow : THEME.colors.goldGlow}`,
      }}
    >
      {eyebrow && (
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 800, letterSpacing: 4, color: THEME.colors.whiteOff, marginBottom: 6, opacity: 0.85 }}>
          {eyebrow}
        </div>
      )}
      <div style={{ fontFamily: THEME.fonts.title, fontSize: 72, fontWeight: 900, color, lineHeight: 0.95 }}>
        {bigText}
      </div>
      {subText && (
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: THEME.colors.whiteOff, marginTop: 10 }}>
          {subText}
        </div>
      )}
    </div>
  );
};
