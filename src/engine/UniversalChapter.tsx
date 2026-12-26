import React from 'react';
import { Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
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
      backgroundColor: 'rgba(7, 20, 38, 0.9)',
      borderLeft: `4px solid ${THEME.colors.gold}`,
      borderRadius: '0 4px 4px 0',
      fontFamily: THEME.fonts.body,
      fontSize: 15,
      letterSpacing: 1.2,
      color: THEME.colors.whiteOff,
      zIndex: 10,
    }}
  >
    <span style={{ color: THEME.colors.gold, fontWeight: 800 }}>{kind}</span>
    <span style={{ opacity: 0.45 }}>•</span>
    <span style={{ color: THEME.colors.whiteOff, opacity: 0.85 }}>{source}</span>
  </div>
);

// Carton d'intro de chapitre plus long (75 frames = 2.5s) et textes agrandis
const LargeChapterIntro: React.FC<{ number: string; title: string; chessPiece?: ChessPieceType }> = ({
  number,
  title,
  chessPiece,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const wipeIn = interpolate(frame, [0, 10], [100, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const wipeOut = interpolate(frame, [durationInFrames - 10, durationInFrames], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic) });
  const pop = spring({ frame: frame - 4, fps, config: { damping: 13, stiffness: 170 } });
  const lineW = interpolate(frame, [8, 38], [0, 340], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });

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
      {chessPiece && (
        <div style={{ marginBottom: 14, opacity: pop * 0.92, transform: `scale(${0.75 + 0.25 * pop})` }}>
          <ChessPieceSvg piece={chessPiece} faction="gold" size={82} />
        </div>
      )}
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 20, fontWeight: 800, letterSpacing: 6, color: THEME.colors.redBright, marginBottom: 16, opacity: pop }}>
        CHAPITRE {number}
      </div>
      <h2
        style={{
          fontFamily: THEME.fonts.title,
          fontSize: 78,
          fontWeight: 900,
          color: THEME.colors.whiteOff,
          margin: 0,
          letterSpacing: 3,
          textAlign: 'center',
          transform: `scale(${0.9 + 0.1 * pop})`,
          textShadow: `0 0 36px ${THEME.colors.goldGlow}`,
        }}
      >
        {title}
      </h2>
      <div style={{ width: lineW, height: 3, backgroundColor: THEME.colors.gold, marginTop: 24, boxShadow: `0 0 18px ${THEME.colors.goldGlow}` }} />
    </div>
  );
};

// Photo punchy avec crédit agrandi (15px)
const LargePunchPhoto: React.FC<{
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

  if (mode === 'punch-in') scale = interpolate(p, [0, 1], [1.02, 1.18]);
  else if (mode === 'punch-out') scale = interpolate(p, [0, 1], [1.2, 1.03]);
  else if (mode === 'pan-fast-right') { scale = 1.16; tx = interpolate(p, [0, 1], [-45, 45]); }
  else if (mode === 'pan-fast-up') { scale = 1.18; ty = interpolate(p, [0, 1], [45, -45]); }
  else if (mode === 'crop-detail') scale = interpolate(p, [0, 1], [1.32, 1.46]);

  let shakeX = 0;
  let shakeY = 0;
  if (shakeOnFrame !== undefined && frame >= shakeOnFrame && frame < shakeOnFrame + 10) {
    const decay = 1 - (frame - shakeOnFrame) / 10;
    shakeX = Math.sin(frame * 2.7) * 10 * decay;
    shakeY = Math.cos(frame * 3.1) * 8 * decay;
  }

  const flashOpacity = interpolate(frame, [0, 4], [0.22, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const tintColor =
    tint === 'red' ? 'rgba(130, 18, 18, 0.26)' : tint === 'warm' ? 'rgba(38, 28, 10, 0.22)' : 'rgba(7, 20, 38, 0.28)';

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
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 40%, rgba(4,10,20,0.88) 100%)' }} />
      {flashOpacity > 0 && <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FFFFFF', opacity: flashOpacity, pointerEvents: 'none' }} />}

      {children}

      <div
        style={{
          position: 'absolute',
          bottom: 34,
          left: 48,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '7px 16px',
          backgroundColor: 'rgba(7, 20, 38, 0.88)',
          borderLeft: `4px solid ${THEME.colors.gold}`,
          borderRadius: '0 4px 4px 0',
          fontFamily: THEME.fonts.body,
          fontSize: 15,
          letterSpacing: 1.1,
          color: THEME.colors.whiteOff,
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
        <span style={{ color: THEME.colors.whiteOff, opacity: 0.8 }}>{credit}</span>
      </div>
    </div>
  );
};

// Callout cinétique avec textes agrandis (eyebrow 17px, subText 20px)
const CalloutBox: React.FC<{ spec?: CalloutSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!spec) return null;

  const p = spring({ frame: frame - (spec.delay ?? 8), fps, config: { damping: 11, stiffness: 210, mass: 0.7 } });
  const color = spec.accent === 'red' ? THEME.colors.redBright : THEME.colors.gold;
  const align = spec.position === 'right' ? 'right' : spec.position === 'center' ? 'center' : 'left';

  const posStyle: React.CSSProperties =
    spec.position === 'right'
      ? { position: 'absolute', right: 86, top: '50%', transform: 'translateY(-50%)' }
      : spec.position === 'center'
      ? { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }
      : { position: 'absolute', left: 84, top: '50%', transform: 'translateY(-50%)' };

  return (
    <div style={posStyle}>
      <div
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
          backgroundColor: 'rgba(7, 20, 38, 0.93)',
          border: `2px solid ${color}`,
          borderRadius: 8,
          padding: '26px 44px',
          transform: `scale(${0.68 + 0.32 * p})`,
          opacity: Math.min(1, p * 1.5),
          boxShadow: `0 20px 50px rgba(0,0,0,0.85), 0 0 36px ${spec.accent === 'red' ? THEME.colors.redGlow : THEME.colors.goldGlow}`,
        }}
      >
        {spec.eyebrow && (
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 17, fontWeight: 800, letterSpacing: 3.5, color: THEME.colors.whiteOff, marginBottom: 8, opacity: 0.92 }}>
            {spec.eyebrow}
          </div>
        )}
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 78, fontWeight: 900, color, lineHeight: 0.95 }}>
          {spec.bigText}
        </div>
        {spec.subText && (
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 20, fontWeight: 700, letterSpacing: 2.5, color: THEME.colors.whiteOff, marginTop: 12 }}>
            {spec.subText}
          </div>
        )}
      </div>
    </div>
  );
};

const LargeBarsScene: React.FC<{ spec: Extract<SceneSpec, { type: 'bars' }> }> = ({ spec }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {spec.withAfricaMap && <AfricaMapBase variant={spec.mapVariant} startScale={0.85} endScale={1.2} endPanX={170} />}
      <div
        style={{
          position: 'absolute',
          left: spec.withAfricaMap ? 84 : '50%',
          top: '50%',
          transform: spec.withAfricaMap ? 'translateY(-50%)' : 'translate(-50%, -50%)',
          backgroundColor: 'rgba(7, 20, 38, 0.93)',
          border: `1px solid ${THEME.colors.border}`,
          borderLeft: `5px solid ${THEME.colors.gold}`,
          borderRadius: '0 8px 8px 0',
          padding: '38px 46px',
          width: spec.withAfricaMap ? 660 : 920,
          boxShadow: '0 20px 50px rgba(0,0,0,0.75)',
        }}
      >
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 800, letterSpacing: 3, color: THEME.colors.redBright, marginBottom: 8 }}>
          {spec.subtitle}
        </div>
        <h3 style={{ fontFamily: THEME.fonts.title, fontSize: 38, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 30px 0' }}>
          {spec.title}
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {spec.items.map((item, idx) => {
            const delay = 10 + idx * 14;
            const p = interpolate(frame, [delay, delay + 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
            const color = resolveColor(item.color);
            const maxVal = spec.maxValue ?? 100;
            const unit = spec.unit ?? '%';
            const prefix = spec.prefix ?? '~';
            const decimals = spec.decimals ?? 0;
            const rawVal = item.value * p;
            const formattedVal = decimals > 0 ? rawVal.toFixed(decimals).replace('.', ',') : String(Math.round(rawVal));
            const pctWidth = Math.min(100, (rawVal / maxVal) * 100);
            return (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20, marginBottom: 8, alignItems: 'baseline' }}>
                  <span style={{ fontFamily: THEME.fonts.body, fontSize: 20, fontWeight: 800, color: THEME.colors.whiteOff, letterSpacing: 1.5 }}>{item.label}</span>
                  <span style={{ fontFamily: THEME.fonts.title, fontSize: 34, fontWeight: 900, color, whiteSpace: 'nowrap', flexShrink: 0 }}>{prefix}{formattedVal}{unit}</span>
                </div>
                <div style={{ width: '100%', height: 18, backgroundColor: 'rgba(244,241,230,0.1)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ width: `${pctWidth}%`, height: '100%', backgroundColor: color }} />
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

const TimelineScene: React.FC<{ spec: Extract<SceneSpec, { type: 'timeline' }> }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const pan = interpolate(frame, [0, durationInFrames], [35, -35]);
  const lineFill = interpolate(frame, [10, Math.max(40, durationInFrames - 90)], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 90px', transform: `translateX(${pan}px)` }}>
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 17, fontWeight: 800, letterSpacing: 4, color: THEME.colors.gold, marginBottom: 12 }}>
        {spec.eyebrow}
      </div>
      <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 54, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 85px 0' }}>
        {spec.title}
      </h2>
      <div style={{ position: 'relative', width: '100%', maxWidth: 1460, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 18, height: 4, backgroundColor: 'rgba(255,255,255,0.12)' }} />
        <div style={{ position: 'absolute', left: 0, width: `${lineFill}%`, top: 18, height: 4, backgroundColor: THEME.colors.gold }} />
        {spec.steps.map((st, idx) => {
          const p = spring({ frame: frame - st.delay, fps, config: { damping: 11, stiffness: 200 } });
          const color = resolveColor(st.accent);
          return (
            <div key={idx} style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', width: 300, opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
              <div style={{ width: 42, height: 42, borderRadius: '50%', backgroundColor: THEME.colors.bgDark, border: `4px solid ${color}`, marginBottom: 22, boxShadow: `0 0 22px ${color}` }} />
              <div style={{ fontFamily: THEME.fonts.title, fontSize: 34, fontWeight: 900, color, marginBottom: 10 }}>{st.date}</div>
              <div style={{ fontFamily: THEME.fonts.body, fontSize: 18, fontWeight: 800, letterSpacing: 2, color: THEME.colors.whiteOff, textAlign: 'center' }}>{st.title}</div>
            </div>
          );
        })}
      </div>
      <LargeSourceTag kind="DONNÉES" source={spec.source} />
    </div>
  );
};

const MacroGaugesScene: React.FC<{ spec: Extract<SceneSpec, { type: 'macro-gauges' }> }> = ({ spec }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      {spec.warningBanner && (
        <div style={{ padding: '10px 26px', backgroundColor: 'rgba(178,34,34,0.28)', border: `1.5px solid ${THEME.colors.redBright}`, borderRadius: 4, fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 800, letterSpacing: 3, color: THEME.colors.whiteOff, marginBottom: 16 }}>
          {spec.warningBanner}
        </div>
      )}
      <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 52, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 50px 0' }}>
        {spec.title}
      </h2>
      <div style={{ display: 'flex', gap: 84 }}>
        {spec.gauges.map((g, i) => {
          const v = interpolate(frame, [15 + i * 25, 85 + i * 25], [0, g.value], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const dash = (Math.min(100, v) / 100) * 283;
          const color = resolveColor(g.accent);
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${color}`, borderRadius: 12, padding: '36px 56px' }}>
              <div style={{ position: 'relative', width: 230, height: 230 }}>
                <svg width="230" height="230" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="45" stroke="rgba(255,255,255,0.12)" strokeWidth="9" fill="none" />
                  <circle cx="60" cy="60" r="45" stroke={color} strokeWidth="9" fill="none" strokeDasharray="283" strokeDashoffset={283 - dash} strokeLinecap="round" transform="rotate(-90 60 60)" />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: THEME.fonts.title, fontSize: 50, fontWeight: 900, color: THEME.colors.whiteOff }}>
                  ~{Math.round(v)}%
                </div>
              </div>
              <div style={{ fontFamily: THEME.fonts.body, fontSize: 20, fontWeight: 800, letterSpacing: 2, color, marginTop: 22 }}>{g.label}</div>
            </div>
          );
        })}
      </div>
      <LargeSourceTag kind="DONNÉES" source={spec.source} />
    </div>
  );
};

const CardsScene: React.FC<{ spec: Extract<SceneSpec, { type: 'cards' }> }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 90px' }}>
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 17, fontWeight: 800, letterSpacing: 4, color: THEME.colors.gold, marginBottom: 12 }}>{spec.eyebrow}</div>
      <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 52, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 50px 0' }}>{spec.title}</h2>
      <div style={{ display: 'flex', gap: 36, flexWrap: 'wrap', justifyContent: 'center' }}>
        {spec.cards.map((c, i) => {
          const p = spring({ frame: frame - (c.delay ?? i * 45), fps, config: { damping: 11, stiffness: 200 } });
          const color = resolveColor(c.accent);
          return (
            <div key={i} style={{ width: 370, padding: '34px 28px', backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${color}`, borderRadius: 8, textAlign: 'center', opacity: p, transform: `scale(${0.82 + 0.18 * p})` }}>
              {c.badge && <div style={{ fontFamily: THEME.fonts.title, fontSize: 44, fontWeight: 900, color, marginBottom: 12 }}>{c.badge}</div>}
              <div style={{ fontFamily: THEME.fonts.body, fontSize: 21, fontWeight: 800, letterSpacing: 2, color: THEME.colors.whiteOff }}>{c.title}</div>
              {c.subtitle && <div style={{ fontFamily: THEME.fonts.body, fontSize: 17, color: THEME.colors.whiteOff, opacity: 0.8, marginTop: 12 }}>{c.subtitle}</div>}
            </div>
          );
        })}
      </div>
      <LargeSourceTag kind="SCHÉMA" source={spec.source} />
    </div>
  );
};

const SceneRenderer: React.FC<{ spec: SceneSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const renderInner = () => {
    switch (spec.type) {
      case 'hook-title': {
        const s = spring({ frame: frame - 4, fps, config: { damping: 12, stiffness: 200 } });
        return (
          <LargePunchPhoto src={spec.src} location={spec.location} credit={spec.credit} mode="punch-in" darken={spec.darken ?? 0.34}>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 90px' }}>
              <div style={{ fontFamily: THEME.fonts.body, fontSize: 18, fontWeight: 800, letterSpacing: 5, color: THEME.colors.goldLight, marginBottom: 12, opacity: s, textAlign: 'center' }}>
                {spec.eyebrow}
              </div>
              <h1 style={{ fontFamily: THEME.fonts.title, fontSize: 74, fontWeight: 900, color: THEME.colors.whiteOff, margin: 0, letterSpacing: 3, textAlign: 'center', lineHeight: 1.08, transform: `scale(${0.86 + 0.14 * s})`, textShadow: `0 6px 32px rgba(0,0,0,0.9)` }}>
                {spec.titleMain} {spec.titleGold && <span style={{ color: THEME.colors.gold }}>{spec.titleGold}</span>}
              </h1>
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
            shakeOnFrame={spec.shakeOnFrame}
          >
            <CalloutBox spec={spec.callout} />
          </LargePunchPhoto>
        );
      case 'split': {
        const p = spring({ frame: frame - 25, fps, config: { damping: 12, stiffness: 190 } });
        return (
          <>
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '50%', overflow: 'hidden', borderRight: `3px solid ${THEME.colors.gold}` }}>
              <LargePunchPhoto src={spec.left.src} location={spec.left.location} credit={spec.left.credit} mode="punch-in" darken={0.38} />
            </div>
            <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '50%', overflow: 'hidden' }}>
              <LargePunchPhoto src={spec.right.src} location={spec.right.location} credit={spec.right.credit} mode="punch-in" darken={0.38} />
            </div>
            {spec.centerTitle && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                <div style={{ transform: `scale(${0.78 + 0.22 * p})`, opacity: p, backgroundColor: 'rgba(7,20,38,0.94)', border: `2px solid ${THEME.colors.gold}`, padding: '26px 54px', borderRadius: 8, textAlign: 'center' }}>
                  {spec.centerEyebrow && <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 8 }}>{spec.centerEyebrow}</div>}
                  <div style={{ fontFamily: THEME.fonts.title, fontSize: 46, fontWeight: 900, color: THEME.colors.goldLight }}>{spec.centerTitle}</div>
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
      case 'world-map': {
        const dashOffset = -(frame * 2.8);
        const gSet = new Set(spec.highlightGold || []);
        const rSet = new Set(spec.highlightRed || []);
        const bSet = new Set(spec.highlightBlue || []);
        return (
          <>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
              {spec.chessGrid && (
                <defs>
                  <pattern id="worldChessPattern" width="88" height="88" patternUnits="userSpaceOnUse">
                    <rect width="44" height="44" fill="rgba(212,175,55,0.06)" />
                    <rect x="44" y="44" width="44" height="44" fill="rgba(212,175,55,0.06)" />
                  </pattern>
                  <clipPath id="worldSphereClip">
                    <path d={worldSphere} />
                  </clipPath>
                </defs>
              )}
              <path d={worldSphere} fill="rgba(4,12,24,0.6)" stroke="rgba(212,175,55,0.12)" />
              {spec.chessGrid && <rect width="1920" height="1080" fill="url(#worldChessPattern)" clipPath="url(#worldSphereClip)" />}
              <path d={worldGrat} fill="none" stroke="rgba(212,175,55,0.05)" />
              {worldPaths.map((c) => {
                let fill = '#0B1D36';
                if (gSet.has(c.id)) fill = THEME.colors.gold;
                if (rSet.has(c.id)) fill = THEME.colors.red;
                if (bSet.has(c.id)) fill = '#527AA8';
                return <path key={c.id} d={c.d} fill={fill} stroke="rgba(212,175,55,0.16)" strokeWidth="0.6" />;
              })}
              {(spec.arcs || []).map((a, idx) => {
                const p1 = worldProj(a.from);
                const p2 = worldProj(a.to);
                if (!p1 || !p2) return null;
                const mx = (p1[0] + p2[0]) / 2;
                const my = (p1[1] + p2[1]) / 2 + (a.curve ?? -85);
                const d = `M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
                return <path key={idx} d={d} fill="none" stroke={resolveColor(a.color)} strokeWidth="3.8" strokeDasharray="9 6" strokeDashoffset={dashOffset} />;
              })}
              {(spec.markers || []).map((m, idx) => {
                const pt = worldProj(m.coords);
                if (!pt) return null;
                const col = resolveColor(m.color);
                return (
                  <g key={idx}>
                    {m.piece ? (
                      <g transform={`translate(${pt[0] - 26}, ${pt[1] - 48})`}>
                        <ChessPieceSvg piece={m.piece} faction={m.color ?? 'gold'} size={52} />
                      </g>
                    ) : (
                      <circle cx={pt[0]} cy={pt[1]} r="6" fill={col} stroke={THEME.colors.whiteOff} strokeWidth="1.5" />
                    )}
                    <text
                      x={pt[0] + (m.piece ? 26 : 10)}
                      y={pt[1] + 5}
                      fill={THEME.colors.whiteOff}
                      stroke={THEME.colors.bgDark}
                      strokeWidth="4"
                      paintOrder="stroke"
                      fontFamily={THEME.fonts.body}
                      fontSize="15"
                      fontWeight="800"
                      letterSpacing="1.4"
                    >
                      {m.label}
                    </text>
                  </g>
                );
              })}
            </svg>
            <CalloutBox spec={spec.callout} />
            <LargeSourceTag kind="CARTE" source={spec.source} />
          </>
        );
      }
      case 'chess-board':
        return (
          <>
            <ChessBoardScene spec={spec} />
            <LargeSourceTag kind="SCHÉMA" source={spec.source} />
          </>
        );
      case 'bars':
        return <LargeBarsScene spec={spec} />;
      case 'macro-gauges':
        return <MacroGaugesScene spec={spec} />;
      case 'timeline':
        return <TimelineScene spec={spec} />;
      case 'cards':
        return <CardsScene spec={spec} />;
      case 'globe-outro': {
        const outroAt = spec.outroAtFrame ?? Math.max(0, spec.durationInFrames - 240);
        const outroOp = interpolate(frame, [outroAt, outroAt + 35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const globeOp = interpolate(frame, [outroAt - 10, outroAt + 35], [1, 0.28], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const s = spring({ frame: frame - outroAt, fps, config: { damping: 11, stiffness: 180 } });
        return (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ opacity: globeOp }}>
              <GlobeProjection
                size={820}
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
              <div style={{ backgroundColor: 'rgba(7,20,38,0.95)', border: `2px solid ${THEME.colors.gold}`, borderRadius: 8, padding: '38px 74px', textAlign: 'center', boxShadow: `0 0 60px ${THEME.colors.goldGlow}` }}>
                <h1 style={{ fontFamily: THEME.fonts.title, fontSize: 64, fontWeight: 900, color: THEME.colors.whiteOff, margin: 0, letterSpacing: 3 }}>
                  {spec.channelName || 'LE GRAND ÉCHIQUIER AFRICAIN'}
                </h1>
                <div style={{ width: 160, height: 2, backgroundColor: THEME.colors.gold, margin: '20px auto' }} />
                <p style={{ fontFamily: THEME.fonts.body, fontSize: 20, letterSpacing: 5, color: THEME.colors.goldLight, margin: 0, textTransform: 'uppercase' }}>
                  {spec.slogan || 'Derrière les événements, les véritables enjeux'}
                </p>
              </div>
              {spec.cta && (
                <div
                  style={{
                    marginTop: 32,
                    backgroundColor: 'rgba(7, 20, 38, 0.93)',
                    border: `2px solid ${THEME.colors.redBright}`,
                    borderRadius: 8,
                    padding: '20px 44px',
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

export const UniversalChapter: React.FC<{ chapter: ChapterConfig; totalChapters: number }> = ({ chapter }) => {
  // Carton d'intro de chapitre plus long (75 frames = 2.5s), sans barre de progression
  const flashFrames = chapter.isHookStart ? 0 : 75;
  const audioDelay = chapter.audioDelayFrames ?? (chapter.isHookStart ? 12 : 75);

  let cursor = flashFrames;
  const timedScenes = chapter.scenes.map((sc) => {
    const start = cursor;
    cursor += sc.durationInFrames;
    return { start, sc };
  });

  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid chessMode={chapter.chessMode} />

      {!chapter.isHookStart && (
        <Sequence from={0} durationInFrames={flashFrames}>
          <LargeChapterIntro number={chapter.number} title={chapter.title} chessPiece={chapter.chessPiece} />
          <Audio src={staticFile('assets/ep01/audio/sfx_chapter.wav')} volume={0.65} />
        </Sequence>
      )}

      <Sequence from={audioDelay}>
        <Audio src={staticFile(chapter.audioFile)} />
      </Sequence>

      {timedScenes.map(({ start, sc }, idx) => (
        <React.Fragment key={idx}>
          <Sequence from={start} durationInFrames={sc.durationInFrames}>
            <SceneRenderer spec={sc} />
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
          {sc.type === 'chess-board' &&
            (sc.moves || []).map((mv, mIdx) => (
              <Sequence key={mIdx} from={start + mv.startFrame + (mv.durationFrames ?? 22)} durationInFrames={20}>
                <Audio src={staticFile('assets/ep01/audio/sfx_stamp.wav')} volume={0.72} />
              </Sequence>
            ))}
        </React.Fragment>
      ))}
    </div>
  );
};
