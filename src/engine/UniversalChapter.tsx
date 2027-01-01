import React from 'react';
import { Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { evolvePath, getLength, getPointAtLength } from '@remotion/paths';
import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas110 from 'world-atlas/countries-110m.json';
import { THEME } from '../theme';
import { BackgroundGrid } from '../components/BackgroundGrid';
import { AfricaMapBase } from '../components/doc/AfricaMapBase';
import { ChessBoardScene, ChessPieceSvg, type ChessPieceType } from '../components/doc/ChessKit';
import { GlobeProjection } from '../components/doc/GlobeProjection';
import { WipePanel } from '../components/doc/DynamicKit';
import { CinematicOverlay, ContextualPhotoBackdrop } from '../components/doc/CinematicOverlay';
import type { CalloutSpec, ChapterConfig, SceneSpec } from './episodeSchema';

const topologyWorld = worldAtlas110 as unknown as Topology<{
  countries: GeometryCollection<{ name: string }>;
}>;
const worldFeatures = feature(topologyWorld, topologyWorld.objects.countries).features.filter(
  (f) => String(f.id) !== '010'
);
const worldProj = geoNaturalEarth1().fitExtent([[70, 120], [1850, 1030]], { type: 'Sphere' });
const worldPathGen = geoPath(worldProj);
const worldSphere = worldPathGen({ type: 'Sphere' }) || '';
const worldGrat = worldPathGen(geoGraticule10()) || '';
const worldPaths = worldFeatures.map((f) => ({ id: String(f.id ?? ''), d: worldPathGen(f) || '' })).filter((x) => x.d);

const resolveColor = (c?: 'gold' | 'red' | 'blue' | 'muted') =>
  c === 'red' ? THEME.colors.redBright : c === 'blue' ? '#6088B8' : c === 'muted' ? THEME.colors.grayMuted : THEME.colors.gold;

// Badge source agrandi et très lisible (15px)
const LargeSourceTag: React.FC<{ kind: 'CARTE' | 'DONNÉES' | 'SCHÉMA' | 'ARCHIVE'; source: string }> = ({
  kind,
  source,
}) => (
  <div
    style={{
      position: 'absolute',
      bottom: 34,
      left: 48,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 16px',
      backgroundColor: 'rgba(6, 16, 32, 0.84)',
      borderLeft: `4px solid ${THEME.colors.gold}`,
      borderRadius: '0 4px 4px 0',
      fontFamily: THEME.fonts.body,
      fontSize: 15,
      letterSpacing: 1.2,
      color: THEME.colors.whiteOff,
      boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
      zIndex: 22,
    }}
  >
    <span style={{ color: THEME.colors.gold, fontWeight: 800 }}>{kind}</span>
    <span style={{ opacity: 0.45 }}>•</span>
    <span style={{ color: THEME.colors.whiteOff, opacity: 0.9 }}>{source}</span>
  </div>
);

// Carton d'intro de chapitre cinématique (75 frames = 2.5s préservés pour la synchro audio existante)
const LargeChapterIntro: React.FC<{
  number: string;
  title: string;
  chessPiece?: ChessPieceType;
  backdropSrc?: string;
}> = ({ number, title, chessPiece, backdropSrc }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const wipeIn = interpolate(frame, [0, 8], [100, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const wipeOut = interpolate(frame, [durationInFrames - 10, durationInFrames], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic) });
  const pop = spring({ frame: frame - 3, fps, config: { damping: 12, stiffness: 195 } });
  const lineW = interpolate(frame, [6, 30], [0, 420], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const sweepX = interpolate(frame, [10, 46], [-40, 140], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });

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
        overflow: 'hidden',
      }}
    >
      <ContextualPhotoBackdrop src={backdropSrc} blurPx={12} overlayOpacity={0.62} accent="gold" />
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${sweepX}%`,
          width: '28%',
          background: 'linear-gradient(90deg, transparent, rgba(243,229,171,0.14), transparent)',
          transform: 'skewX(-18deg)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {chessPiece && (
          <div
            style={{
              marginBottom: 14,
              opacity: pop * 0.96,
              transform: `scale(${0.75 + 0.25 * pop})`,
              filter: `drop-shadow(0 0 24px ${THEME.colors.goldGlow})`,
            }}
          >
            <ChessPieceSvg piece={chessPiece} faction="gold" size={88} />
          </div>
        )}
        <div
          style={{
            padding: '7px 20px',
            borderRadius: 4,
            backgroundColor: 'rgba(130, 18, 18, 0.78)',
            border: `1.5px solid rgba(217, 56, 56, 0.75)`,
            fontFamily: THEME.fonts.body,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: 6,
            color: THEME.colors.goldLight,
            marginBottom: 18,
            opacity: pop,
            boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
          }}
        >
          CHAPITRE {number}
        </div>
        <h2
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 86,
            fontWeight: 900,
            color: THEME.colors.whiteOff,
            margin: 0,
            letterSpacing: 3,
            textAlign: 'center',
            transform: `scale(${0.92 + 0.08 * pop})`,
            textShadow: `0 10px 40px rgba(0,0,0,0.9), 0 0 42px ${THEME.colors.goldGlow}`,
          }}
        >
          {title}
        </h2>
        <div
          style={{
            width: lineW,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${THEME.colors.goldLight}, ${THEME.colors.gold}, transparent)`,
            marginTop: 26,
            boxShadow: `0 0 20px ${THEME.colors.goldGlow}`,
          }}
        />
      </div>
    </div>
  );
};

// Photo cinématique : plus lumineuse, easing naturel, cut-in subtil sur les plans longs, dégradé directionnel
const LargePunchPhoto: React.FC<{
  src: string;
  credit: string;
  location?: string;
  mode?: 'punch-in' | 'punch-out' | 'pan-fast-right' | 'pan-fast-up' | 'crop-detail';
  objectPosition?: string;
  darken?: number;
  tint?: 'navy' | 'red' | 'warm';
  calloutPosition?: 'left' | 'right' | 'center';
  shakeOnFrame?: number;
  hideBadge?: boolean;
  children?: React.ReactNode;
}> = ({
  src,
  credit,
  location,
  mode = 'punch-in',
  objectPosition = '50% 50%',
  darken = 0.24,
  tint = 'navy',
  calloutPosition,
  shakeOnFrame,
  hideBadge = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });

  let scale = 1.05;
  let tx = 0;
  let ty = 0;

  if (mode === 'punch-in') scale = interpolate(p, [0, 1], [1.03, 1.19]);
  else if (mode === 'punch-out') scale = interpolate(p, [0, 1], [1.22, 1.04]);
  else if (mode === 'pan-fast-right') { scale = 1.16; tx = interpolate(p, [0, 1], [-52, 52]); }
  else if (mode === 'pan-fast-up') { scale = 1.18; ty = interpolate(p, [0, 1], [48, -48]); }
  else if (mode === 'crop-detail') scale = interpolate(p, [0, 1], [1.3, 1.46]);

  let shakeX = 0;
  let shakeY = 0;
  if (shakeOnFrame !== undefined && frame >= shakeOnFrame && frame < shakeOnFrame + 12) {
    const decay = 1 - (frame - shakeOnFrame) / 12;
    shakeX = Math.sin(frame * 2.9) * 12 * decay;
    shakeY = Math.cos(frame * 3.3) * 9 * decay;
  }

  const flashOpacity = interpolate(frame, [0, 5], [0.24, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const effectiveDarken = Math.min(darken * 0.5, 0.22);

  // Gradient directionnel préservant la luminosité de la photo hors zone de texte
  const directionalScrim =
    calloutPosition === 'left'
      ? 'linear-gradient(95deg, rgba(4, 12, 24, 0.82) 0%, rgba(4, 12, 24, 0.42) 42%, rgba(4, 12, 24, 0.08) 72%, rgba(4, 12, 24, 0.24) 100%)'
      : calloutPosition === 'right'
      ? 'linear-gradient(265deg, rgba(4, 12, 24, 0.82) 0%, rgba(4, 12, 24, 0.42) 42%, rgba(4, 12, 24, 0.08) 72%, rgba(4, 12, 24, 0.24) 100%)'
      : calloutPosition === 'center'
      ? 'radial-gradient(ellipse at center, rgba(4, 12, 24, 0.58) 0%, rgba(4, 12, 24, 0.24) 60%, rgba(4, 12, 24, 0.65) 100%)'
      : 'linear-gradient(180deg, rgba(4, 12, 24, 0.14) 0%, transparent 45%, rgba(4, 12, 24, 0.55) 100%)';

  const tintGradient =
    tint === 'red'
      ? 'radial-gradient(ellipse at 78% 28%, rgba(196, 36, 36, 0.34) 0%, rgba(10, 14, 24, 0.12) 60%, rgba(4, 10, 20, 0.42) 100%)'
      : tint === 'warm'
      ? 'radial-gradient(ellipse at 25% 22%, rgba(212, 175, 55, 0.24) 0%, transparent 62%)'
      : 'radial-gradient(ellipse at 72% 20%, rgba(212, 175, 55, 0.14) 0%, rgba(7, 22, 44, 0.12) 65%)';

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
          filter: 'contrast(1.14) saturate(1.12) brightness(1.04)',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: tintGradient }} />
      <div style={{ position: 'absolute', inset: 0, backgroundColor: `rgba(6, 16, 32, ${effectiveDarken})` }} />
      <div style={{ position: 'absolute', inset: 0, background: directionalScrim }} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 52%, rgba(3, 8, 18, 0.62) 100%)',
        }}
      />
      {flashOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#FFF8E0',
            opacity: flashOpacity,
            pointerEvents: 'none',
          }}
        />
      )}

      {children}

      {!hideBadge && (
        <div
          style={{
            position: 'absolute',
            bottom: 34,
            left: 48,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '7px 16px',
            backgroundColor: 'rgba(6, 16, 32, 0.8)',
            borderLeft: `4px solid ${THEME.colors.gold}`,
            borderRadius: '0 4px 4px 0',
            fontFamily: THEME.fonts.body,
            fontSize: 15,
            letterSpacing: 1.1,
            color: THEME.colors.whiteOff,
            boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
            zIndex: 22,
          }}
        >
          <span style={{ color: THEME.colors.gold, fontWeight: 800 }}>PHOTO</span>
          {location && (
            <>
              <span style={{ opacity: 0.45 }}>•</span>
              <span style={{ fontWeight: 700 }}>{location}</span>
            </>
          )}
          <span style={{ opacity: 0.45 }}>—</span>
          <span style={{ color: THEME.colors.whiteOff, opacity: 0.82 }}>{credit}</span>
        </div>
      )}
    </div>
  );
};

// Callout éditorial cinétique : barre verticale lumineuse, glassmorphism, balayage lumineux, micro-flottement
const CalloutBox: React.FC<{ spec?: CalloutSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!spec) return null;

  const delay = spec.delay ?? 8;
  const p = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 220, mass: 0.72 } });
  const isRed = spec.accent === 'red';
  const color = isRed ? THEME.colors.redBright : THEME.colors.gold;
  const glow = isRed ? THEME.colors.redGlow : THEME.colors.goldGlow;
  const align = spec.position === 'right' ? 'right' : spec.position === 'center' ? 'center' : 'left';
  const slideX = align === 'left' ? (1 - p) * -42 : align === 'right' ? (1 - p) * 42 : 0;
  const floatY = Math.sin((frame - delay) * 0.06) * 3;
  const sweep = interpolate(frame, [delay + 10, delay + 38], [-35, 135], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const posStyle: React.CSSProperties =
    spec.position === 'right'
      ? { position: 'absolute', right: 86, top: '50%', transform: 'translateY(-50%)', zIndex: 20 }
      : spec.position === 'center'
      ? { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 20 }
      : { position: 'absolute', left: 82, top: '50%', transform: 'translateY(-50%)', zIndex: 20 };

  return (
    <div style={posStyle}>
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
          background: 'linear-gradient(135deg, rgba(8, 22, 44, 0.88) 0%, rgba(4, 11, 24, 0.74) 100%)',
          borderLeft: align === 'left' ? `6px solid ${color}` : align === 'center' ? `1px solid rgba(255,255,255,0.14)` : 'none',
          borderRight: align === 'right' ? `6px solid ${color}` : align === 'center' ? `1px solid rgba(255,255,255,0.14)` : 'none',
          borderTop: align === 'center' ? `5px solid ${color}` : '1px solid rgba(255,255,255,0.14)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          borderRadius: align === 'left' ? '0 10px 10px 0' : align === 'right' ? '10px 0 0 10px' : '0 0 10px 10px',
          padding: '28px 46px',
          transform: `translate(${slideX}px, ${floatY}px) scale(${0.88 + 0.12 * p})`,
          opacity: Math.min(1, p * 1.6),
          boxShadow: `0 24px 60px rgba(0,0,0,0.72), -4px 0 36px ${glow}`,
        }}
      >
        {/* Balayage lumineux */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${sweep}%`,
            width: '32%',
            background: `linear-gradient(90deg, transparent, ${isRed ? 'rgba(255,120,120,0.18)' : 'rgba(243,229,171,0.22)'}, transparent)`,
            transform: 'skewX(-18deg)',
            pointerEvents: 'none',
          }}
        />
        {spec.eyebrow && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: THEME.fonts.body,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: 3.8,
              color: THEME.colors.whiteOff,
              marginBottom: 10,
              opacity: 0.94,
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: color, boxShadow: `0 0 10px ${color}` }} />
            {spec.eyebrow}
          </div>
        )}
        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 88,
            fontWeight: 900,
            color: isRed ? '#FF4D4D' : THEME.colors.goldLight,
            lineHeight: 0.95,
            textShadow: `0 6px 26px rgba(0,0,0,0.85), 0 0 28px ${glow}`,
          }}
        >
          {spec.bigText}
        </div>
        {spec.subText && (
          <div
            style={{
              fontFamily: THEME.fonts.body,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 2.4,
              color: THEME.colors.whiteOff,
              marginTop: 14,
              opacity: 0.92,
            }}
          >
            {spec.subText}
          </div>
        )}
      </div>
    </div>
  );
};

const LargeBarsScene: React.FC<{ spec: Extract<SceneSpec, { type: 'bars' }>; backdropSrc?: string }> = ({
  spec,
  backdropSrc,
}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {spec.withAfricaMap ? (
        <AfricaMapBase variant={spec.mapVariant} startScale={0.85} endScale={1.2} endPanX={170} />
      ) : (
        <ContextualPhotoBackdrop src={backdropSrc} blurPx={14} overlayOpacity={0.72} accent="gold" />
      )}
      <div
        style={{
          position: 'absolute',
          left: spec.withAfricaMap ? 84 : '50%',
          top: '50%',
          transform: spec.withAfricaMap ? 'translateY(-50%)' : 'translate(-50%, -50%)',
          background: 'linear-gradient(145deg, rgba(8, 22, 44, 0.88) 0%, rgba(4, 12, 24, 0.82) 100%)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderLeft: `6px solid ${THEME.colors.gold}`,
          borderRadius: '0 12px 12px 0',
          padding: '44px 52px',
          width: spec.withAfricaMap ? 680 : 1060,
          boxShadow: '0 30px 70px rgba(0,0,0,0.72), 0 0 40px rgba(212,175,55,0.12)',
          zIndex: 19,
        }}
      >
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 800, letterSpacing: 3.5, color: THEME.colors.redBright, marginBottom: 10 }}>
          {spec.subtitle}
        </div>
        <h3 style={{ fontFamily: THEME.fonts.title, fontSize: 46, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 36px 0', textShadow: '0 4px 18px rgba(0,0,0,0.7)' }}>
          {spec.title}
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {spec.items.map((item, idx) => {
            const delay = 10 + idx * 14;
            const p = interpolate(frame, [delay, delay + 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
            const color = resolveColor(item.color);
            const isRed = item.color === 'red';
            const barGrad = isRed
              ? 'linear-gradient(90deg, #991B1B 0%, #EF4444 100%)'
              : item.color === 'blue'
              ? 'linear-gradient(90deg, #355780 0%, #7BA7DB 100%)'
              : item.color === 'muted'
              ? 'linear-gradient(90deg, #4B5B73 0%, #889BB5 100%)'
              : `linear-gradient(90deg, #9E7B1C 0%, ${THEME.colors.goldLight} 100%)`;
            const maxVal = spec.maxValue ?? 100;
            const unit = spec.unit ?? '%';
            const prefix = spec.prefix ?? '~';
            const decimals = spec.decimals ?? 0;
            const rawVal = item.value * p;
            const formattedVal = decimals > 0 ? rawVal.toFixed(decimals).replace('.', ',') : String(Math.round(rawVal));
            const pctWidth = Math.min(100, (rawVal / maxVal) * 100);
            return (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20, marginBottom: 10, alignItems: 'baseline' }}>
                  <span style={{ fontFamily: THEME.fonts.body, fontSize: 22, fontWeight: 800, color: THEME.colors.whiteOff, letterSpacing: 1.4 }}>{item.label}</span>
                  <span style={{ fontFamily: THEME.fonts.title, fontSize: 40, fontWeight: 900, color: isRed ? '#FF4D4D' : item.color === 'gold' ? THEME.colors.goldLight : color, whiteSpace: 'nowrap', flexShrink: 0, textShadow: `0 0 18px ${isRed ? THEME.colors.redGlow : THEME.colors.goldGlow}` }}>{prefix}{formattedVal}{unit}</span>
                </div>
                <div style={{ position: 'relative', width: '100%', height: 22, backgroundColor: 'rgba(244,241,230,0.09)', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ width: `${pctWidth}%`, height: '100%', background: barGrad, boxShadow: `0 0 22px ${isRed ? THEME.colors.redGlow : THEME.colors.goldGlow}` }} />
                  {pctWidth > 2 && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        left: `${Math.max(0, pctWidth - 1.5)}%`,
                        width: 6,
                        backgroundColor: '#FFFFFF',
                        opacity: 0.72,
                        boxShadow: '0 0 14px #FFFFFF',
                      }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <LargeSourceTag kind="DONNÉES" source={spec.source} />
    </>
  );
};

const TimelineScene: React.FC<{ spec: Extract<SceneSpec, { type: 'timeline' }>; backdropSrc?: string }> = ({
  spec,
  backdropSrc,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const pan = interpolate(frame, [0, durationInFrames], [28, -28], { easing: Easing.inOut(Easing.sin) });
  const lineFill = interpolate(frame, [10, Math.max(40, durationInFrames - 70)], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <>
      <ContextualPhotoBackdrop src={backdropSrc} blurPx={16} overlayOpacity={0.74} accent="gold" />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 90px', transform: `translateX(${pan}px)`, zIndex: 19 }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 17, fontWeight: 800, letterSpacing: 4.5, color: THEME.colors.goldLight, marginBottom: 12 }}>
          {spec.eyebrow}
        </div>
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 60, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 88px 0', textShadow: '0 6px 26px rgba(0,0,0,0.85)' }}>
          {spec.title}
        </h2>
        <div style={{ position: 'relative', width: '100%', maxWidth: 1480, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 20, height: 5, backgroundColor: 'rgba(255,255,255,0.14)', borderRadius: 3 }} />
          <div
            style={{
              position: 'absolute',
              left: 0,
              width: `${lineFill}%`,
              top: 20,
              height: 5,
              borderRadius: 3,
              background: `linear-gradient(90deg, ${THEME.colors.redBright}, ${THEME.colors.gold}, ${THEME.colors.goldLight})`,
              boxShadow: `0 0 22px ${THEME.colors.goldGlow}`,
            }}
          />
          {lineFill > 1 && lineFill < 99 && (
            <div
              style={{
                position: 'absolute',
                left: `${lineFill}%`,
                top: 15,
                width: 15,
                height: 15,
                borderRadius: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: '#FFF8D6',
                boxShadow: `0 0 20px ${THEME.colors.goldLight}`,
              }}
            />
          )}
          {spec.steps.map((st, idx) => {
            const p = spring({ frame: frame - st.delay, fps, config: { damping: 11, stiffness: 210 } });
            const color = resolveColor(st.accent);
            return (
              <div key={idx} style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', width: 320, opacity: p, transform: `translateY(${(1 - p) * 20}px) scale(${0.86 + 0.14 * p})` }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', backgroundColor: THEME.colors.bgDark, border: `4px solid ${color}`, marginBottom: 24, boxShadow: `0 0 28px ${color}` }} />
                <div
                  style={{
                    width: '100%',
                    padding: '22px 24px',
                    background: 'linear-gradient(145deg, rgba(8,22,44,0.88), rgba(4,12,24,0.78))',
                    borderTop: `4px solid ${color}`,
                    borderRadius: '0 0 10px 10px',
                    textAlign: 'center',
                    boxShadow: '0 18px 40px rgba(0,0,0,0.65)',
                  }}
                >
                  <div style={{ fontFamily: THEME.fonts.title, fontSize: 40, fontWeight: 900, color, marginBottom: 10 }}>{st.date}</div>
                  <div style={{ fontFamily: THEME.fonts.body, fontSize: 18, fontWeight: 800, letterSpacing: 2, color: THEME.colors.whiteOff, lineHeight: 1.35 }}>{st.title}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <LargeSourceTag kind="DONNÉES" source={spec.source} />
    </>
  );
};

const MacroGaugesScene: React.FC<{ spec: Extract<SceneSpec, { type: 'macro-gauges' }>; backdropSrc?: string }> = ({
  spec,
  backdropSrc,
}) => {
  const frame = useCurrentFrame();
  return (
    <>
      <ContextualPhotoBackdrop src={backdropSrc} blurPx={16} overlayOpacity={0.76} accent="red" />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 19 }}>
        {spec.warningBanner && (
          <div style={{ padding: '10px 28px', backgroundColor: 'rgba(178,34,34,0.34)', border: `1.5px solid ${THEME.colors.redBright}`, borderRadius: 4, fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 800, letterSpacing: 3.5, color: THEME.colors.whiteOff, marginBottom: 18, boxShadow: `0 0 26px ${THEME.colors.redGlow}` }}>
            {spec.warningBanner}
          </div>
        )}
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 58, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 54px 0', textShadow: '0 6px 26px rgba(0,0,0,0.85)' }}>
          {spec.title}
        </h2>
        <div style={{ display: 'flex', gap: 84 }}>
          {spec.gauges.map((g, i) => {
            const v = interpolate(frame, [15 + i * 25, 85 + i * 25], [0, g.value], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
            const dash = (Math.min(100, v) / 100) * 283;
            const color = resolveColor(g.accent);
            const glow = g.accent === 'red' ? THEME.colors.redGlow : THEME.colors.goldGlow;
            return (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'linear-gradient(145deg, rgba(8,22,44,0.9), rgba(4,12,24,0.8))', borderTop: `5px solid ${color}`, borderRadius: 12, padding: '40px 60px', boxShadow: `0 24px 60px rgba(0,0,0,0.7), 0 0 40px ${glow}` }}>
                <div style={{ position: 'relative', width: 240, height: 240 }}>
                  <svg width="240" height="240" viewBox="0 0 120 120" style={{ filter: `drop-shadow(0 0 12px ${glow})` }}>
                    <circle cx="60" cy="60" r="45" stroke="rgba(255,255,255,0.12)" strokeWidth="9" fill="none" />
                    <circle cx="60" cy="60" r="45" stroke={color} strokeWidth="9" fill="none" strokeDasharray="283" strokeDashoffset={283 - dash} strokeLinecap="round" transform="rotate(-90 60 60)" />
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: THEME.fonts.title, fontSize: 54, fontWeight: 900, color: THEME.colors.whiteOff }}>
                    ~{Math.round(v)}%
                  </div>
                </div>
                <div style={{ fontFamily: THEME.fonts.body, fontSize: 20, fontWeight: 800, letterSpacing: 2, color, marginTop: 24 }}>{g.label}</div>
              </div>
            );
          })}
        </div>
      </div>
      <LargeSourceTag kind="DONNÉES" source={spec.source} />
    </>
  );
};

const CardsScene: React.FC<{ spec: Extract<SceneSpec, { type: 'cards' }>; backdropSrc?: string }> = ({
  spec,
  backdropSrc,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      <ContextualPhotoBackdrop src={backdropSrc} blurPx={16} overlayOpacity={0.74} accent="gold" />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 90px', zIndex: 19 }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 17, fontWeight: 800, letterSpacing: 4.5, color: THEME.colors.goldLight, marginBottom: 12 }}>{spec.eyebrow}</div>
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 56, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 54px 0', textShadow: '0 6px 26px rgba(0,0,0,0.85)' }}>{spec.title}</h2>
        <div style={{ display: 'flex', gap: 38, flexWrap: 'wrap', justifyContent: 'center' }}>
          {spec.cards.map((c, i) => {
            const p = spring({ frame: frame - (c.delay ?? i * 32), fps, config: { damping: 12, stiffness: 215 } });
            const color = resolveColor(c.accent);
            const glow = c.accent === 'red' ? THEME.colors.redGlow : THEME.colors.goldGlow;
            return (
              <div
                key={i}
                style={{
                  width: 390,
                  padding: '38px 32px',
                  background: 'linear-gradient(155deg, rgba(10, 26, 52, 0.9) 0%, rgba(4, 12, 24, 0.82) 100%)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderTop: `5px solid ${color}`,
                  borderRadius: '0 0 10px 10px',
                  textAlign: 'center',
                  opacity: p,
                  transform: `translateY(${(1 - p) * 26}px) scale(${0.9 + 0.1 * p})`,
                  boxShadow: `0 24px 55px rgba(0,0,0,0.7), 0 0 30px ${glow}`,
                }}
              >
                {c.badge && <div style={{ fontFamily: THEME.fonts.title, fontSize: 50, fontWeight: 900, color, marginBottom: 14, textShadow: `0 0 22px ${glow}` }}>{c.badge}</div>}
                <div style={{ fontFamily: THEME.fonts.body, fontSize: 22, fontWeight: 800, letterSpacing: 2, color: THEME.colors.whiteOff }}>{c.title}</div>
                {c.subtitle && <div style={{ fontFamily: THEME.fonts.body, fontSize: 17, color: THEME.colors.whiteOff, opacity: 0.84, marginTop: 12, lineHeight: 1.45 }}>{c.subtitle}</div>}
              </div>
            );
          })}
        </div>
      </div>
      <LargeSourceTag kind="SCHÉMA" source={spec.source} />
    </>
  );
};

// Carte du monde animée : caméra zoomée vers la zone active + tracés progressifs @remotion/paths + impulsion
const WorldMapScene: React.FC<{ spec: Extract<SceneSpec, { type: 'world-map' }> }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const gSet = new Set(spec.highlightGold || []);
  const rSet = new Set(spec.highlightRed || []);
  const bSet = new Set(spec.highlightBlue || []);

  // Calcul auto du point focal à partir des arcs & marqueurs
  const focusPts: Array<[number, number]> = [];
  for (const a of spec.arcs || []) {
    const p1 = worldProj(a.from);
    const p2 = worldProj(a.to);
    if (p1) focusPts.push(p1);
    if (p2) focusPts.push(p2);
  }
  for (const m of spec.markers || []) {
    const pt = worldProj(m.coords);
    if (pt) focusPts.push(pt);
  }

  let focusX = 960;
  let focusY = 540;
  let targetScale = 1.08;
  if (focusPts.length > 0) {
    const xs = focusPts.map((p) => p[0]);
    const ys = focusPts.map((p) => p[1]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    // Décaler légèrement la cible si un callout est présent, en gardant les labels dans le cadre
    const offsetX = spec.callout?.position === 'left' ? -60 : spec.callout?.position === 'right' ? 60 : 0;
    focusX = (minX + maxX) / 2 + offsetX;
    focusY = (minY + maxY) / 2;
    // Tenir compte d'une marge pour les labels à droite des marqueurs
    const spanX = Math.max(320, maxX + 220 - minX);
    targetScale = Math.min(1.28, Math.max(1.12, 1180 / spanX));
  }

  const camP = interpolate(frame, [0, Math.min(180, durationInFrames * 0.62)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const camScale = interpolate(camP, [0, 1], [1.0, targetScale]);
  const maxTx = ((camScale - 1) * 1920) / 2;
  const maxTy = ((camScale - 1) * 1080) / 2;
  const rawTx = (960 - focusX) * camP;
  const rawTy = (540 - focusY) * camP;
  const camTx = Math.max(-maxTx, Math.min(maxTx, rawTx));
  const camTy = Math.max(-maxTy, Math.min(maxTy, rawTy));

  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${camTx}px, ${camTy}px) scale(${camScale})`,
          transformOrigin: 'center center',
        }}
      >
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <defs>
            <radialGradient id="worldOceanGrad" cx="52%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#122B4D" />
              <stop offset="68%" stopColor="#071528" />
              <stop offset="100%" stopColor="#030A14" />
            </radialGradient>
            <filter id="goldCountryGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor={THEME.colors.gold} floodOpacity="0.7" />
            </filter>
            <filter id="redCountryGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor={THEME.colors.redBright} floodOpacity="0.75" />
            </filter>
            <filter id="arcGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#FF6B6B" floodOpacity="0.8" />
            </filter>
            {spec.chessGrid && (
              <>
                <pattern id="worldChessPattern" width="88" height="88" patternUnits="userSpaceOnUse">
                  <rect width="44" height="44" fill="rgba(212,175,55,0.065)" />
                  <rect x="44" y="44" width="44" height="44" fill="rgba(212,175,55,0.065)" />
                </pattern>
                <clipPath id="worldSphereClip">
                  <path d={worldSphere} />
                </clipPath>
              </>
            )}
          </defs>
          <path d={worldSphere} fill="url(#worldOceanGrad)" stroke="rgba(212,175,55,0.28)" strokeWidth="1.5" />
          {spec.chessGrid && <rect width="1920" height="1080" fill="url(#worldChessPattern)" clipPath="url(#worldSphereClip)" />}
          <path d={worldGrat} fill="none" stroke="rgba(212,175,55,0.08)" />
          {worldPaths.map((c) => {
            let fill = '#132B4C';
            let stroke = 'rgba(212,175,55,0.22)';
            let filter: string | undefined;
            if (gSet.has(c.id)) {
              fill = THEME.colors.gold;
              stroke = THEME.colors.goldLight;
              filter = 'url(#goldCountryGlow)';
            }
            if (rSet.has(c.id)) {
              fill = '#D92E2E';
              stroke = '#FF8A8A';
              filter = 'url(#redCountryGlow)';
            }
            if (bSet.has(c.id)) {
              fill = '#5B88BD';
              stroke = '#9EC5F2';
            }
            return <path key={c.id} d={c.d} fill={fill} stroke={stroke} strokeWidth={gSet.has(c.id) || rSet.has(c.id) ? 1.2 : 0.65} filter={filter} />;
          })}

          {/* Arcs tracés progressivement via @remotion/paths */}
          {(spec.arcs || []).map((a, idx) => {
            const p1 = worldProj(a.from);
            const p2 = worldProj(a.to);
            if (!p1 || !p2) return null;
            const mx = (p1[0] + p2[0]) / 2;
            const my = (p1[1] + p2[1]) / 2 + (a.curve ?? -90);
            const d = `M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
            const startDraw = 18 + idx * 14;
            const prog = interpolate(frame, [startDraw, startDraw + 54], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.inOut(Easing.cubic),
            });
            const evolved = evolvePath(prog, d);
            const len = getLength(d);
            const head = getPointAtLength(d, Math.min(len, prog * len));
            const pulseT = ((frame - startDraw - 48) % 45) / 45;
            const col = resolveColor(a.color);
            return (
              <g key={idx}>
                <path d={d} fill="none" stroke={col} strokeOpacity="0.2" strokeWidth="2.5" strokeDasharray="6 6" />
                {prog > 0 && (
                  <path
                    d={d}
                    fill="none"
                    stroke={col}
                    strokeWidth="4.6"
                    strokeLinecap="round"
                    strokeDasharray={evolved.strokeDasharray}
                    strokeDashoffset={evolved.strokeDashoffset}
                    filter="url(#arcGlow)"
                  />
                )}
                {head && prog > 0.01 && prog < 1 && (
                  <g>
                    <circle cx={head.x} cy={head.y} r="13" fill={col} opacity="0.35" />
                    <circle cx={head.x} cy={head.y} r="6" fill="#FFFFFF" stroke={col} strokeWidth="2.5" />
                  </g>
                )}
                {prog >= 0.96 && pulseT >= 0 && (
                  <circle
                    cx={p2[0]}
                    cy={p2[1]}
                    r={8 + pulseT * 34}
                    fill="none"
                    stroke={col}
                    strokeWidth="2.5"
                    opacity={1 - pulseT}
                  />
                )}
              </g>
            );
          })}

          {(spec.markers || []).map((m, idx) => {
            const pt = worldProj(m.coords);
            if (!pt) return null;
            const col = resolveColor(m.color);
            const pop = interpolate(frame, [10 + idx * 12, 24 + idx * 12], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.back(1.8)),
            });
            return (
              <g key={idx} transform={`translate(${pt[0]}, ${pt[1]}) scale(${pop})`}>
                {m.piece ? (
                  <g transform="translate(-28, -52)" style={{ filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.85))' }}>
                    <ChessPieceSvg piece={m.piece} faction={m.color ?? 'gold'} size={56} />
                  </g>
                ) : (
                  <circle cx={0} cy={0} r="7" fill={col} stroke={THEME.colors.whiteOff} strokeWidth="2" />
                )}
                <text
                  x={pt[0] > 1280 ? (m.piece ? -28 : -12) : m.piece ? 28 : 12}
                  y={6}
                  textAnchor={pt[0] > 1280 ? 'end' : 'start'}
                  fill={THEME.colors.whiteOff}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="5"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="16"
                  fontWeight="800"
                  letterSpacing="1.6"
                >
                  {m.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <CalloutBox spec={spec.callout} />
      <LargeSourceTag kind="CARTE" source={spec.source} />
    </>
  );
};

// Scène enquête / preuve : feuille de rapport officiel + surligneur animé + tampon d'impact
const DocumentHighlightScene: React.FC<{
  spec: Extract<SceneSpec, { type: 'document-highlight' }>;
  backdropSrc?: string;
}> = ({ spec, backdropSrc }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const enter = spring({ frame: frame - 2, fps, config: { damping: 14, stiffness: 165 } });
  const slowZoom = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.0, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const rotZ = interpolate(frame, [0, Math.max(1, durationInFrames)], [-2.4, -0.8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const stampDelay = spec.stampDelay ?? 58;
  const stampP = spring({ frame: frame - stampDelay, fps, config: { damping: 10, stiffness: 260, mass: 0.65 } });
  const stampIsRed = (spec.stampColor ?? 'red') === 'red';
  const stampColor = stampIsRed ? '#C62828' : '#9E7B1C';

  // Micro secousse quand le tampon frappe
  let shakeX = 0;
  let shakeY = 0;
  if (spec.stampText && frame >= stampDelay && frame < stampDelay + 10) {
    const decay = 1 - (frame - stampDelay) / 10;
    shakeX = Math.sin(frame * 3.1) * 9 * decay;
    shakeY = Math.cos(frame * 3.7) * 7 * decay;
  }

  return (
    <>
      <ContextualPhotoBackdrop src={spec.backdropSrc ?? backdropSrc} blurPx={16} overlayOpacity={0.78} accent="gold" />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: spec.callout?.position === 'left' ? 'flex-end' : 'center',
          paddingRight: spec.callout?.position === 'left' ? 110 : 0,
          zIndex: 19,
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: spec.callout ? 960 : 1140,
            padding: spec.stampText ? '54px 66px 108px 66px' : '54px 66px 58px 66px',
            background: 'linear-gradient(155deg, #F6F1E5 0%, #E9E0CC 100%)',
            color: '#1A1F29',
            borderRadius: 6,
            borderTop: '8px solid #0B1B33',
            boxShadow: '0 40px 90px rgba(0,0,0,0.82), 0 0 0 1px rgba(212,175,55,0.35)',
            transform: `translateY(${(1 - enter) * 48}px) rotate(${rotZ}deg) scale(${(0.9 + 0.1 * enter) * slowZoom})`,
            opacity: enter,
          }}
        >
          {/* En-tête du dossier */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              paddingBottom: 18,
              marginBottom: 28,
              borderBottom: '2px solid rgba(11, 27, 51, 0.25)',
            }}
          >
            <div>
              <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 3.5, color: '#8C6D1F', marginBottom: 6 }}>
                {spec.docRef ?? 'PIÈCE DU DOSSIER'}
              </div>
              <div style={{ fontFamily: THEME.fonts.title, fontSize: 32, fontWeight: 900, color: '#0B1B33', letterSpacing: 0.6 }}>
                {spec.docHeader}
              </div>
            </div>
            {spec.docDate && (
              <div style={{ fontFamily: THEME.fonts.body, fontSize: 14, fontWeight: 700, letterSpacing: 2, color: '#4A5568', paddingTop: 6 }}>
                {spec.docDate}
              </div>
            )}
          </div>

          {/* Lignes du document avec surligneur animé */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {spec.lines.map((line, idx) => {
              const hDelay = line.highlightDelay ?? 22 + idx * 14;
              const hProg = line.highlight
                ? interpolate(frame, [hDelay, hDelay + 24], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                    easing: Easing.out(Easing.cubic),
                  })
                : 0;
              const isRedH = line.highlightColor === 'red';
              const hlBg = isRedH ? 'rgba(220, 38, 38, 0.26)' : 'rgba(245, 197, 24, 0.56)';
              const hlBorder = isRedH ? '#B91C1C' : '#C89B12';

              return (
                <div
                  key={idx}
                  style={{
                    position: 'relative',
                    fontFamily: 'Georgia, Cambria, serif',
                    fontSize: line.highlight ? 31 : 25,
                    fontWeight: line.highlight ? 700 : 400,
                    lineHeight: 1.45,
                    color: line.highlight ? '#0B1628' : '#334155',
                    opacity: line.highlight ? 1 : 0.72,
                    padding: '6px 12px',
                    borderRadius: 3,
                    overflow: 'hidden',
                  }}
                >
                  {line.highlight && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 2,
                        bottom: 2,
                        width: `${hProg * 100}%`,
                        backgroundColor: hlBg,
                        borderLeft: hProg > 0.02 ? `4px solid ${hlBorder}` : 'none',
                        zIndex: 0,
                      }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{line.text}</span>
                </div>
              );
            })}
          </div>

          {/* Tampon d'impact */}
          {spec.stampText && frame >= stampDelay && (
            <div
              style={{
                position: 'absolute',
                right: 52,
                bottom: 24,
                padding: '10px 26px',
                border: `5px solid ${stampColor}`,
                borderRadius: 6,
                color: stampColor,
                fontFamily: THEME.fonts.body,
                fontSize: 30,
                fontWeight: 900,
                letterSpacing: 5,
                textTransform: 'uppercase',
                transform: `rotate(-11deg) scale(${interpolate(stampP, [0, 1], [1.9, 1])})`,
                opacity: Math.min(0.9, stampP * 1.4),
                boxShadow: `inset 0 0 0 2px ${stampColor}`,
                zIndex: 4,
              }}
            >
              {spec.stampText}
            </div>
          )}
        </div>
      </div>
      <CalloutBox spec={spec.callout} />
      <LargeSourceTag kind="ARCHIVE" source={spec.source} />
    </>
  );
};

// Scène chiffre choc plein écran : typographie géante sans boîte, compteur dynamique + halos
const BigNumberScene: React.FC<{
  spec: Extract<SceneSpec, { type: 'big-number' }>;
  backdropSrc?: string;
}> = ({ spec, backdropSrc }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const isRed = (spec.accent ?? 'gold') === 'red';
  const color = isRed ? '#FF4D4D' : THEME.colors.goldLight;
  const glow = isRed ? THEME.colors.redGlow : THEME.colors.goldGlow;

  const countP = interpolate(frame, [6, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });
  const enter = spring({ frame: frame - 3, fps, config: { damping: 12, stiffness: 185 } });
  const slowDrift = interpolate(frame, [0, Math.max(1, durationInFrames)], [0.97, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const ruleW = interpolate(frame, [10, 42], [0, 520], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const val = spec.value * countP;
  const decimals = spec.decimals ?? 0;
  const formatted = decimals > 0 ? val.toFixed(decimals).replace('.', ',') : String(Math.round(val));

  return (
    <>
      <ContextualPhotoBackdrop src={spec.backdropSrc ?? backdropSrc} blurPx={14} overlayOpacity={0.78} accent={isRed ? 'red' : 'gold'} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 100px',
          zIndex: 19,
          transform: `scale(${slowDrift})`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 24px',
            borderRadius: 4,
            backgroundColor: isRed ? 'rgba(130, 18, 18, 0.72)' : 'rgba(140, 109, 31, 0.45)',
            border: `1.5px solid ${isRed ? THEME.colors.redBright : THEME.colors.gold}`,
            fontFamily: THEME.fonts.body,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: 5,
            color: THEME.colors.whiteOff,
            marginBottom: 38,
            opacity: enter,
          }}
        >
          {spec.eyebrow}
        </div>
        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 210,
            fontWeight: 900,
            color,
            lineHeight: 0.94,
            letterSpacing: -2,
            transform: `scale(${0.86 + 0.14 * enter})`,
            textShadow: `0 18px 60px rgba(0,0,0,0.9), 0 0 65px ${glow}`,
          }}
        >
          {spec.prefix ?? ''}
          {formatted}
          {spec.suffix ?? ''}
        </div>
        <div
          style={{
            width: ruleW,
            height: 4,
            margin: '28px 0 26px 0',
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            boxShadow: `0 0 22px ${glow}`,
          }}
        />
        <div
          style={{
            fontFamily: THEME.fonts.body,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: 4,
            color: THEME.colors.whiteOff,
            textAlign: 'center',
            textShadow: '0 6px 24px rgba(0,0,0,0.9)',
            opacity: enter,
          }}
        >
          {spec.label}
        </div>
        {spec.subLabel && (
          <div
            style={{
              fontFamily: THEME.fonts.body,
              fontSize: 21,
              fontWeight: 600,
              letterSpacing: 1.5,
              color: THEME.colors.goldLight,
              marginTop: 14,
              opacity: enter * 0.92,
              textAlign: 'center',
            }}
          >
            {spec.subLabel}
          </div>
        )}
      </div>
      <LargeSourceTag kind="DONNÉES" source={spec.source} />
    </>
  );
};

// Scène B-roll vidéo (OffthreadVideo synchronisé image par image, muet par défaut)
const BrollVideoScene: React.FC<{ spec: Extract<SceneSpec, { type: 'video' }> }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const calloutPosition = spec.callout?.position ?? (spec.callout ? 'left' : undefined);
  const darken = spec.darken ?? 0.22;
  const effectiveDarken = Math.min(darken * 0.5, 0.22);
  const tint = spec.tint ?? 'navy';
  const baseScale = spec.scale ?? 1.0;

  let shakeX = 0;
  let shakeY = 0;
  if (spec.shakeOnFrame !== undefined && frame >= spec.shakeOnFrame && frame < spec.shakeOnFrame + 12) {
    const decay = 1 - (frame - spec.shakeOnFrame) / 12;
    shakeX = Math.sin(frame * 2.9) * 12 * decay;
    shakeY = Math.cos(frame * 3.3) * 9 * decay;
  }

  const flashOpacity = interpolate(frame, [0, 5], [0.22, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const directionalScrim =
    calloutPosition === 'left'
      ? 'linear-gradient(95deg, rgba(4, 12, 24, 0.82) 0%, rgba(4, 12, 24, 0.42) 42%, rgba(4, 12, 24, 0.08) 72%, rgba(4, 12, 24, 0.24) 100%)'
      : calloutPosition === 'right'
      ? 'linear-gradient(265deg, rgba(4, 12, 24, 0.82) 0%, rgba(4, 12, 24, 0.42) 42%, rgba(4, 12, 24, 0.08) 72%, rgba(4, 12, 24, 0.24) 100%)'
      : calloutPosition === 'center'
      ? 'radial-gradient(ellipse at center, rgba(4, 12, 24, 0.58) 0%, rgba(4, 12, 24, 0.24) 60%, rgba(4, 12, 24, 0.65) 100%)'
      : 'linear-gradient(180deg, rgba(4, 12, 24, 0.14) 0%, transparent 45%, rgba(4, 12, 24, 0.55) 100%)';

  const tintGradient =
    tint === 'red'
      ? 'radial-gradient(ellipse at 78% 28%, rgba(196, 36, 36, 0.34) 0%, rgba(10, 14, 24, 0.12) 60%, rgba(4, 10, 20, 0.42) 100%)'
      : tint === 'warm'
      ? 'radial-gradient(ellipse at 25% 22%, rgba(212, 175, 55, 0.24) 0%, transparent 62%)'
      : 'radial-gradient(ellipse at 72% 20%, rgba(212, 175, 55, 0.14) 0%, rgba(7, 22, 44, 0.12) 65%)';

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: THEME.colors.bgDark }}>
      <OffthreadVideo
        src={staticFile(spec.src)}
        startFrom={spec.startFrom ?? 0}
        playbackRate={spec.playbackRate ?? 1}
        volume={spec.volume ?? 0}
        muted={(spec.volume ?? 0) === 0}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: spec.objectPosition ?? '50% 50%',
          transform: `translate(${shakeX}px, ${shakeY}px) scale(${baseScale})`,
          filter: 'contrast(1.1) saturate(1.08) brightness(1.02)',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: tintGradient }} />
      <div style={{ position: 'absolute', inset: 0, backgroundColor: `rgba(6, 16, 32, ${effectiveDarken})` }} />
      <div style={{ position: 'absolute', inset: 0, background: directionalScrim }} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 52%, rgba(3, 8, 18, 0.62) 100%)',
        }}
      />
      {flashOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#FFF8E0',
            opacity: flashOpacity,
            pointerEvents: 'none',
          }}
        />
      )}

      <CalloutBox spec={spec.callout} />

      <div
        style={{
          position: 'absolute',
          bottom: 34,
          left: 48,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '7px 16px',
          backgroundColor: 'rgba(6, 16, 32, 0.8)',
          borderLeft: `4px solid ${THEME.colors.gold}`,
          borderRadius: '0 4px 4px 0',
          fontFamily: THEME.fonts.body,
          fontSize: 15,
          letterSpacing: 1.1,
          color: THEME.colors.whiteOff,
          boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
          zIndex: 22,
        }}
      >
        <span style={{ color: THEME.colors.gold, fontWeight: 800 }}>VIDÉO</span>
        {spec.location && (
          <>
            <span style={{ opacity: 0.45 }}>•</span>
            <span style={{ fontWeight: 700 }}>{spec.location}</span>
          </>
        )}
        <span style={{ opacity: 0.45 }}>—</span>
        <span style={{ color: THEME.colors.whiteOff, opacity: 0.82 }}>{spec.credit}</span>
      </div>
    </div>
  );
};

const SceneRenderer: React.FC<{ spec: SceneSpec; backdropSrc?: string }> = ({ spec, backdropSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const renderInner = () => {
    switch (spec.type) {
      case 'hook-title': {
        const s = spring({ frame: frame - 3, fps, config: { damping: 12, stiffness: 205 } });
        const lineW = interpolate(frame, [8, 34], [0, 480], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
        return (
          <LargePunchPhoto src={spec.src} location={spec.location} credit={spec.credit} mode="punch-in" darken={spec.darken ?? 0.34} calloutPosition="center">
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 90px', zIndex: 20 }}>
              <div
                style={{
                  padding: '8px 24px',
                  backgroundColor: 'rgba(6, 16, 32, 0.72)',
                  border: `1px solid rgba(212, 175, 55, 0.55)`,
                  borderRadius: 4,
                  fontFamily: THEME.fonts.body,
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: 5,
                  color: THEME.colors.goldLight,
                  marginBottom: 22,
                  opacity: s,
                  textAlign: 'center',
                }}
              >
                {spec.eyebrow}
              </div>
              <h1
                style={{
                  fontFamily: THEME.fonts.title,
                  fontSize: 82,
                  fontWeight: 900,
                  color: THEME.colors.whiteOff,
                  margin: 0,
                  letterSpacing: 2.5,
                  textAlign: 'center',
                  lineHeight: 1.06,
                  transform: `scale(${0.88 + 0.12 * s})`,
                  textShadow: `0 10px 38px rgba(0,0,0,0.98), 0 0 28px rgba(0,0,0,0.9)`,
                }}
              >
                {spec.titleMain}{' '}
                {spec.titleGold && (
                  <span style={{ color: THEME.colors.goldLight, textShadow: `0 10px 38px rgba(0,0,0,0.98), 0 0 36px ${THEME.colors.goldGlow}` }}>
                    {spec.titleGold}
                  </span>
                )}
              </h1>
              <div
                style={{
                  width: lineW,
                  height: 4,
                  marginTop: 28,
                  background: `linear-gradient(90deg, transparent, ${THEME.colors.goldLight}, ${THEME.colors.redBright}, transparent)`,
                  boxShadow: `0 0 20px ${THEME.colors.goldGlow}`,
                }}
              />
            </div>
          </LargePunchPhoto>
        );
      }
      case 'photo':
        return (
          <LargePunchPhoto
            src={spec.src}
            credit={spec.credit}
            location={spec.location}
            mode={spec.mode}
            objectPosition={spec.objectPosition}
            darken={spec.darken}
            tint={spec.tint}
            calloutPosition={spec.callout?.position ?? (spec.callout ? 'left' : undefined)}
            shakeOnFrame={spec.shakeOnFrame}
          >
            <CalloutBox spec={spec.callout} />
          </LargePunchPhoto>
        );
      case 'video':
        return <BrollVideoScene spec={spec} />;
      case 'split': {
        const p = spring({ frame: frame - 18, fps, config: { damping: 12, stiffness: 205 } });
        return (
          <>
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '50%', overflow: 'hidden' }}>
              <LargePunchPhoto src={spec.left.src} location={spec.left.location} credit={spec.left.credit} mode="punch-in" darken={0.26} />
            </div>
            <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '50%', overflow: 'hidden' }}>
              <LargePunchPhoto src={spec.right.src} location={spec.right.location} credit={spec.right.credit} mode="punch-out" darken={0.26} hideBadge />
              <div
                style={{
                  position: 'absolute',
                  bottom: 34,
                  right: 48,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '7px 16px',
                  backgroundColor: 'rgba(6, 16, 32, 0.8)',
                  borderRight: `4px solid ${THEME.colors.gold}`,
                  borderRadius: '4px 0 0 4px',
                  fontFamily: THEME.fonts.body,
                  fontSize: 15,
                  letterSpacing: 1.1,
                  color: THEME.colors.whiteOff,
                  zIndex: 22,
                }}
              >
                <span style={{ fontWeight: 700 }}>{spec.right.location}</span>
                <span style={{ opacity: 0.45 }}>•</span>
                <span style={{ color: THEME.colors.gold, fontWeight: 800 }}>PHOTO</span>
              </div>
            </div>
            {/* Séparateur central lumineux */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: '50%',
                width: 4,
                transform: 'translateX(-50%)',
                background: `linear-gradient(180deg, transparent, ${THEME.colors.goldLight}, ${THEME.colors.gold}, transparent)`,
                boxShadow: `0 0 24px ${THEME.colors.goldGlow}`,
                zIndex: 18,
              }}
            />
            {spec.centerTitle && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 20 }}>
                <div style={{ transform: `scale(${0.82 + 0.18 * p})`, opacity: p, background: 'linear-gradient(145deg, rgba(8,22,44,0.9), rgba(4,12,24,0.82))', border: `2px solid ${THEME.colors.gold}`, padding: '26px 56px', borderRadius: 10, textAlign: 'center', boxShadow: `0 24px 60px rgba(0,0,0,0.82), 0 0 36px ${THEME.colors.goldGlow}` }}>
                  {spec.centerEyebrow && <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 8 }}>{spec.centerEyebrow}</div>}
                  <div style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.goldLight }}>{spec.centerTitle}</div>
                </div>
              </div>
            )}
          </>
        );
      }
      case 'africa-map':
        return (
          <>
            <AfricaMapBase
              variant={spec.variant}
              startScale={spec.startScale ?? 0.86}
              endScale={spec.endScale ?? 1.4}
              startPanX={spec.startPanX}
              endPanX={spec.endPanX}
              startPanY={spec.startPanY}
              endPanY={spec.endPanY}
              showBlockedExports={spec.showBlockedExports}
            />
            <CalloutBox spec={spec.callout} />
            <LargeSourceTag kind="CARTE" source={spec.source} />
          </>
        );
      case 'world-map':
        return <WorldMapScene spec={spec} />;
      case 'chess-board':
        return (
          <>
            <ContextualPhotoBackdrop src={backdropSrc} blurPx={18} overlayOpacity={0.78} accent="gold" />
            <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
              <ChessBoardScene spec={spec} />
            </div>
            <LargeSourceTag kind="SCHÉMA" source={spec.source} />
          </>
        );
      case 'bars':
        return <LargeBarsScene spec={spec} backdropSrc={backdropSrc} />;
      case 'macro-gauges':
        return <MacroGaugesScene spec={spec} backdropSrc={backdropSrc} />;
      case 'timeline':
        return <TimelineScene spec={spec} backdropSrc={backdropSrc} />;
      case 'cards':
        return <CardsScene spec={spec} backdropSrc={backdropSrc} />;
      case 'document-highlight':
        return <DocumentHighlightScene spec={spec} backdropSrc={backdropSrc} />;
      case 'big-number':
        return <BigNumberScene spec={spec} backdropSrc={backdropSrc} />;
      case 'globe-outro': {
        const outroAt = spec.outroAtFrame ?? Math.max(0, spec.durationInFrames - 240);
        const outroOp = interpolate(frame, [outroAt, outroAt + 35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const globeOp = interpolate(frame, [outroAt - 10, outroAt + 35], [1, 0.34], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const s = spring({ frame: frame - outroAt, fps, config: { damping: 11, stiffness: 180 } });
        return (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ opacity: globeOp }}>
              <GlobeProjection
                size={840}
                startLon={spec.startLon ?? -10}
                endLon={spec.endLon ?? -34}
                lat={spec.lat ?? 5}
                highlightChina={spec.highlightChina}
                highlightUSA={spec.highlightUSA}
                focusCountryId={spec.focusCountryId}
                focusPoint={spec.focusPoint}
                highlightGoldIds={spec.highlightGoldIds}
                highlightRedIds={spec.highlightRedIds}
              />
            </div>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: outroOp, transform: `scale(${0.88 + 0.12 * s})` }}>
              <div style={{ background: 'linear-gradient(145deg, rgba(8,22,44,0.92), rgba(4,12,24,0.88))', border: `2px solid ${THEME.colors.gold}`, borderRadius: 10, padding: '40px 76px', textAlign: 'center', boxShadow: `0 0 65px ${THEME.colors.goldGlow}` }}>
                <h1 style={{ fontFamily: THEME.fonts.title, fontSize: 64, fontWeight: 900, color: THEME.colors.whiteOff, margin: 0, letterSpacing: 3 }}>
                  {spec.channelName || 'LE GRAND ÉCHIQUIER AFRICAIN'}
                </h1>
                <div style={{ width: 180, height: 3, backgroundColor: THEME.colors.gold, margin: '22px auto' }} />
                <p style={{ fontFamily: THEME.fonts.body, fontSize: 20, letterSpacing: 5, color: THEME.colors.goldLight, margin: 0, textTransform: 'uppercase' }}>
                  {spec.slogan || 'Derrière les événements, les véritables enjeux'}
                </p>
              </div>
              {spec.cta && (
                <div
                  style={{
                    marginTop: 32,
                    background: 'linear-gradient(145deg, rgba(8,22,44,0.92), rgba(4,12,24,0.88))',
                    border: `2px solid ${THEME.colors.redBright}`,
                    borderRadius: 10,
                    padding: '22px 46px',
                    textAlign: 'center',
                    boxShadow: `0 20px 50px rgba(0,0,0,0.85), 0 0 36px ${THEME.colors.redGlow}`,
                  }}
                >
                  <div style={{ fontFamily: THEME.fonts.title, fontSize: 56, fontWeight: 900, color: THEME.colors.redBright, lineHeight: 0.95 }}>
                    {spec.cta}
                  </div>
                  <div style={{ fontFamily: THEME.fonts.body, fontSize: 18, fontWeight: 700, letterSpacing: 2.5, color: THEME.colors.whiteOff, marginTop: 10 }}>
                    SOURCES COMPLÈTES EN DESCRIPTION
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      }
    }
  };

  const inner = renderInner();
  return 'wipe' in spec && spec.wipe ? <WipePanel direction={spec.wipe}>{inner}</WipePanel> : <>{inner}</>;
};

// Extrait une photo contextuelle du chapitre pour éviter les fonds vides derrière graphiques/timelines/échiquiers
const getScenePhotoSrc = (sc: SceneSpec): string | undefined => {
  if (sc.type === 'photo' || sc.type === 'hook-title') return sc.src;
  if (sc.type === 'split') return sc.left.src;
  return undefined;
};

export const UniversalChapter: React.FC<{ chapter: ChapterConfig; totalChapters: number }> = ({ chapter }) => {
  // Carton d'intro de chapitre maintenu à 75 frames pour conserver la synchro exacte des JSON existants
  const flashFrames = chapter.isHookStart ? 0 : 75;
  const audioDelay = chapter.audioDelayFrames ?? (chapter.isHookStart ? 12 : 75);

  const chapterPhotos = chapter.scenes.map(getScenePhotoSrc);
  const firstPhotoSrc = chapterPhotos.find(Boolean);

  let cursor = flashFrames;
  const timedScenes = chapter.scenes.map((sc, idx) => {
    const start = cursor;
    cursor += sc.durationInFrames;
    // Cherche la photo la plus proche (précédente d'abord, puis suivante)
    let backdropSrc = chapterPhotos[idx];
    if (!backdropSrc) {
      for (let d = 1; d < chapterPhotos.length; d++) {
        if (idx - d >= 0 && chapterPhotos[idx - d]) {
          backdropSrc = chapterPhotos[idx - d];
          break;
        }
        if (idx + d < chapterPhotos.length && chapterPhotos[idx + d]) {
          backdropSrc = chapterPhotos[idx + d];
          break;
        }
      }
    }
    return { start, sc, backdropSrc };
  });

  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid chessMode={chapter.chessMode} />

      {!chapter.isHookStart && (
        <Sequence from={0} durationInFrames={flashFrames}>
          <LargeChapterIntro
            number={chapter.number}
            title={chapter.title}
            chessPiece={chapter.chessPiece}
            backdropSrc={firstPhotoSrc}
          />
          <Audio src={staticFile('assets/ep01/audio/sfx_chapter.wav')} volume={0.65} />
        </Sequence>
      )}

      <Sequence from={audioDelay}>
        <Audio src={staticFile(chapter.audioFile)} />
      </Sequence>

      {timedScenes.map(({ start, sc, backdropSrc }, idx) => (
        <React.Fragment key={idx}>
          <Sequence from={start} durationInFrames={sc.durationInFrames}>
            <SceneRenderer spec={sc} backdropSrc={backdropSrc} />
          </Sequence>
          {'whoosh' in sc && sc.whoosh && (
            <Sequence from={start} durationInFrames={20}>
              <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.42} />
            </Sequence>
          )}
          {'riserBefore' in sc && sc.riserBefore && start >= 32 && (
            <Sequence from={start - 32} durationInFrames={35}>
              <Audio src={staticFile('assets/ep01/audio/sfx_riser.wav')} volume={0.35} />
            </Sequence>
          )}
          {'stampSfxFrame' in sc && sc.stampSfxFrame !== undefined && (
            <Sequence from={start + sc.stampSfxFrame} durationInFrames={20}>
              <Audio src={staticFile('assets/ep01/audio/sfx_stamp.wav')} volume={0.68} />
            </Sequence>
          )}
          {sc.type === 'bars' &&
            sc.items.map((_, bIdx) => (
              <React.Fragment key={`tick-${bIdx}`}>
                <Sequence from={start + 12 + bIdx * 14} durationInFrames={6}>
                  <Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.28} />
                </Sequence>
                <Sequence from={start + 26 + bIdx * 14} durationInFrames={6}>
                  <Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.24} />
                </Sequence>
              </React.Fragment>
            ))}
          {sc.type === 'macro-gauges' &&
            sc.gauges.map((_, gIdx) => (
              <Sequence key={`gtick-${gIdx}`} from={start + 18 + gIdx * 25} durationInFrames={6}>
                <Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.3} />
              </Sequence>
            ))}
          {sc.type === 'timeline' &&
            sc.steps.map((st, sIdx) => (
              <Sequence key={`sttick-${sIdx}`} from={start + Math.max(0, st.delay)} durationInFrames={6}>
                <Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.32} />
              </Sequence>
            ))}
          {sc.type === 'document-highlight' && (
            <>
              {sc.lines.map((line, lIdx) =>
                line.highlight ? (
                  <Sequence key={`dhl-${lIdx}`} from={start + (line.highlightDelay ?? 22 + lIdx * 14)} durationInFrames={6}>
                    <Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.32} />
                  </Sequence>
                ) : null
              )}
              {sc.stampText && (
                <Sequence from={start + (sc.stampDelay ?? 58)} durationInFrames={20}>
                  <Audio src={staticFile('assets/ep01/audio/sfx_stamp.wav')} volume={0.74} />
                </Sequence>
              )}
            </>
          )}
          {sc.type === 'big-number' && (
            <>
              {[8, 16, 24, 34].map((offset) => (
                <Sequence key={`bntick-${offset}`} from={start + offset} durationInFrames={6}>
                  <Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.26} />
                </Sequence>
              ))}
              <Sequence from={start + 46} durationInFrames={20}>
                <Audio src={staticFile('assets/ep01/audio/sfx_stamp.wav')} volume={0.62} />
              </Sequence>
            </>
          )}
          {sc.type === 'chess-board' &&
            (sc.moves || []).map((mv, mIdx) => (
              <Sequence key={mIdx} from={start + mv.startFrame + (mv.durationFrames ?? 22)} durationInFrames={20}>
                <Audio src={staticFile('assets/ep01/audio/sfx_stamp.wav')} volume={0.72} />
              </Sequence>
            ))}
        </React.Fragment>
      ))}

      {/* Texture cinéma unifiée : fuites lumineuses, poussière dorée, grain pellicule */}
      <CinematicOverlay warm={chapter.mood !== 'tension'} />
    </div>
  );
};
