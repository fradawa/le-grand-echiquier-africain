import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';

// Grain film PNG statique 256x256 (zéro coût CPU de filtre SVG, décalé toutes les 2 frames)
const DUST_PARTICLES = Array.from({ length: 16 }, (_, i) => {
  const seed = (i + 1) * 9301 + 49297;
  const x = (seed * 73) % 100;
  const yStart = (seed * 37) % 100;
  const size = 2 + (i % 4) * 1.4;
  const speed = 0.08 + (i % 5) * 0.03;
  const drift = (i % 2 === 0 ? 1 : -1) * (8 + (i % 3) * 6);
  const baseOpacity = 0.14 + (i % 4) * 0.08;
  const isGold = i % 3 !== 0;
  return { x, yStart, size, speed, drift, baseOpacity, isGold, phase: i * 1.7 };
});

export const FilmGrainOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.032 }) => {
  const frame = useCurrentFrame();
  // Décalage discret toutes les 2 frames pour un vrai feeling pellicule
  const step = Math.floor(frame / 2);
  const ox = (step * 47) % 256;
  const oy = (step * 83) % 256;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        backgroundImage: `url(${staticFile('assets/grain.png')})`,
        backgroundRepeat: 'repeat',
        backgroundPosition: `${ox}px ${oy}px`,
        opacity,
        zIndex: 18,
      }}
    />
  );
};

export const AmbientLightLeaks: React.FC<{ intensity?: number; warm?: boolean }> = ({
  intensity = 1,
  warm = true,
}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const lx1 = 18 + Math.sin(t * 0.22) * 14;
  const ly1 = 22 + Math.cos(t * 0.18) * 10;
  const lx2 = 82 + Math.cos(t * 0.19) * 12;
  const ly2 = 76 + Math.sin(t * 0.24) * 12;
  const pulse = 0.85 + Math.sin(t * 0.55) * 0.15;

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 14 }}>
      <div
        style={{
          position: 'absolute',
          inset: '-10%',
          background: warm
            ? `radial-gradient(ellipse 46% 38% at ${lx1}% ${ly1}%, rgba(212, 175, 55, ${0.11 * intensity * pulse}) 0%, transparent 70%)`
            : `radial-gradient(ellipse 46% 38% at ${lx1}% ${ly1}%, rgba(96, 136, 184, ${0.12 * intensity * pulse}) 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: '-10%',
          background: `radial-gradient(ellipse 44% 40% at ${lx2}% ${ly2}%, rgba(196, 46, 46, ${0.08 * intensity * pulse}) 0%, transparent 72%)`,
        }}
      />
    </div>
  );
};

export const FloatingDust: React.FC<{ opacity?: number }> = ({ opacity = 0.9 }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', opacity, zIndex: 15 }}>
      {DUST_PARTICLES.map((p, idx) => {
        const y = ((p.yStart - t * p.speed * 18) % 108 + 108) % 108 - 4;
        const x = p.x + Math.sin(t * 0.4 + p.phase) * (p.drift / 6);
        const alpha = p.baseOpacity * (0.65 + 0.35 * Math.sin(t * 1.1 + p.phase));
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: p.isGold ? THEME.colors.goldLight : '#BFD7F5',
              opacity: alpha,
              boxShadow: p.isGold
                ? `0 0 ${p.size * 3}px rgba(243, 229, 171, 0.7)`
                : `0 0 ${p.size * 2.5}px rgba(191, 215, 245, 0.5)`,
            }}
          />
        );
      })}
    </div>
  );
};

// Fond photo flouté et vivant pour éviter le « vide bleu nuit » derrière les graphiques/cartes/timelines
export const ContextualPhotoBackdrop: React.FC<{
  src?: string;
  blurPx?: number;
  overlayOpacity?: number;
  accent?: 'gold' | 'red' | 'navy';
}> = ({ src, blurPx = 14, overlayOpacity = 0.68, accent = 'navy' }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const scale = interpolate(p, [0, 1], [1.08, 1.18]);
  const tx = interpolate(p, [0, 1], [-18, 18]);

  const accentGlow =
    accent === 'red'
      ? 'rgba(178, 34, 34, 0.22)'
      : accent === 'gold'
      ? 'rgba(212, 175, 55, 0.18)'
      : 'rgba(26, 58, 102, 0.26)';

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
      {src && (
        <Img
          src={staticFile(src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `translateX(${tx}px) scale(${scale})`,
            filter: `blur(${blurPx}px) contrast(1.12) saturate(0.85)`,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(4, 11, 24, 0.34)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 42%, ${accentGlow} 0%, rgba(5, 14, 28, ${overlayOpacity}) 56%, rgba(3, 8, 16, ${Math.min(0.95, overlayOpacity + 0.2)}) 100%)`,
        }}
      />
      {/* Fines lignes topographiques / de grille subtile pour garder l'identité de la chaîne */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(212,175,55,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.035) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
          opacity: 0.7,
        }}
      />
    </div>
  );
};

export const CinematicOverlay: React.FC<{ warm?: boolean }> = ({ warm = true }) => (
  <>
    <AmbientLightLeaks intensity={0.95} warm={warm} />
    <FloatingDust opacity={0.82} />
    <FilmGrainOverlay opacity={0.032} />
  </>
);
