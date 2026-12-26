import React from 'react';
import { Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { ChapterTitle } from '../../components/doc/ChapterTitle';
import { PhotoKenBurns } from '../../components/doc/PhotoKenBurns';
import { ComparisonBars, SourceTag } from '../../components/doc/StatVisuals';
import { AfricaMapBase } from '../../components/doc/AfricaMapBase';

// Durée totale : 2235 frames (74.50s) — 75f carton + 2145f voix 2.wav + 15f respiration
const Scene2A_CobaltElement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardSpring = spring({ frame: frame - 20, fps, config: { damping: 14 } });

  return (
    <PhotoKenBurns
      src="assets/ep01/photos/cobalt_ore.png"
      location="MINERAI DE COBALT (HÉTÉROGÉNITE)"
      credit="Fernando Brederodes / Wikimedia (CC0)"
      direction="zoom-in"
      darken={0.3}
    >
      <div
        style={{
          position: 'absolute',
          right: 110,
          top: '50%',
          transform: `translateY(-50%) scale(${0.85 + 0.15 * cardSpring})`,
          opacity: cardSpring,
          width: 270,
          height: 290,
          backgroundColor: 'rgba(7, 20, 38, 0.92)',
          border: `3px solid ${THEME.colors.gold}`,
          borderRadius: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 25px 60px rgba(0,0,0,0.8), 0 0 40px ${THEME.colors.goldGlow}`,
        }}
      >
        <div style={{ alignSelf: 'flex-start', marginLeft: 26, fontFamily: THEME.fonts.body, fontSize: 22, fontWeight: 800, color: THEME.colors.gold }}>
          27
        </div>
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 104, fontWeight: 900, color: THEME.colors.whiteOff, lineHeight: 0.95 }}>
          Co
        </div>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 20, fontWeight: 700, letterSpacing: 5, color: THEME.colors.goldLight, marginTop: 14 }}>
          COBALT
        </div>
      </div>
    </PhotoKenBurns>
  );
};

const Scene2B_FourUsages: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [342, 354], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const cards = [
    { src: 'assets/ep01/photos/ev_battery.jpg', label: 'BATTERIES VE', credit: 'RudolfSimon (CC BY-SA 3.0)', delay: 5 },
    { src: 'assets/ep01/photos/smartphone_tech.jpg', label: 'SMARTPHONES & PC', credit: 'Fairphone (CC BY-SA 2.0)', delay: 75 },
    { src: 'assets/ep01/photos/jet_engine.jpg', label: 'RÉACTEURS D’AVION', credit: 'Dtom (Domaine Public)', delay: 145 },
    { src: 'assets/ep01/photos/cobalt_pure.jpg', label: 'ALLIAGES INDUSTRIELS', credit: 'Alchemist-hp (FAL)', delay: 205 },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        padding: '64px 86px 92px 86px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gridTemplateRows: '1fr 1fr',
        gap: 28,
        opacity: fadeIn * fadeOut,
      }}
    >
      {cards.map((c, idx) => {
        const p = spring({ frame: frame - c.delay, fps, config: { damping: 14 } });
        return (
          <div
            key={idx}
            style={{
              position: 'relative',
              borderRadius: 8,
              overflow: 'hidden',
              border: `1px solid ${THEME.colors.border}`,
              opacity: p,
              transform: `scale(${0.92 + 0.08 * p})`,
              boxShadow: '0 20px 40px rgba(0,0,0,0.65)',
            }}
          >
            <Img
              src={staticFile(c.src)}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.82) contrast(1.06)' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 40%, rgba(7,20,38,0.92) 100%)',
              }}
            />
            <div style={{ position: 'absolute', bottom: 18, left: 24, right: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontFamily: THEME.fonts.title, fontSize: 28, fontWeight: 900, color: THEME.colors.goldLight }}>
                {c.label}
              </span>
              <span style={{ fontFamily: THEME.fonts.body, fontSize: 11, color: THEME.colors.grayMuted }}>
                PHOTO : {c.credit}
              </span>
            </div>
          </div>
        );
      })}
      <SourceTag kind="DONNÉES" source="Usages industriels — Cobalt Institute" />
    </div>
  );
};

const Scene2C_TransitionTech: React.FC = () => {
  return (
    <PhotoKenBurns
      src="assets/ep01/photos/ev_charging.jpg"
      location="TRANSITION ÉNERGÉTIQUE"
      credit="CEphoto, Uwe Aranas (CC BY-SA 3.0)"
      direction="zoom-out"
      darken={0.35}
    >
      <div
        style={{
          position: 'absolute',
          left: 86,
          top: 90,
          backgroundColor: 'rgba(7, 20, 38, 0.88)',
          borderLeft: `4px solid ${THEME.colors.gold}`,
          padding: '18px 28px',
        }}
      >
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 700, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 4 }}>
          MÉTAL STRATÉGIQUE
        </div>
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 38, fontWeight: 900, color: THEME.colors.whiteOff }}>
          INDUSTRIE • ÉLECTRONIQUE • ÉNERGIE
        </div>
      </div>
    </PhotoKenBurns>
  );
};

const Scene2D_Production2025: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [510, 522], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeIn * fadeOut }}>
      <AfricaMapBase startScale={0.85} endScale={1.18} endPanX={160} showKolweziRadar={true} />
      <div style={{ position: 'absolute', left: 84, top: '50%', transform: 'translateY(-50%)' }}>
        <ComparisonBars
          title="PRODUCTION MINIÈRE (2025)"
          subtitle="CONCENTRATION MONDIALE"
          items={[
            { label: 'R.D. CONGO', value: 73, color: THEME.colors.gold },
            { label: 'INDONÉSIE', value: 14, color: '#6088B8' },
            { label: 'RESTE DU MONDE', value: 13, color: THEME.colors.grayMuted },
          ]}
        />
      </div>
      <SourceTag kind="DONNÉES" source="Estimations 2025 — Cobalt Institute" />
    </div>
  );
};

const Scene2E_Reserves2024: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [560, 576], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const pct = interpolate(frame, [15, 90], [0, 55], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dash = (pct / 100) * 283;
  const paradoxOpacity = interpolate(frame, [260, 310], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeIn * fadeOut }}>
      <AfricaMapBase startScale={1.18} endScale={1.42} startPanX={160} endPanX={130} />

      <div
        style={{
          position: 'absolute',
          left: 84,
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(7, 20, 38, 0.92)',
            border: `1px solid ${THEME.colors.border}`,
            borderLeft: `4px solid ${THEME.colors.gold}`,
            borderRadius: '0 8px 8px 0',
            padding: '28px 36px',
            display: 'flex',
            alignItems: 'center',
            gap: 28,
          }}
        >
          <div style={{ position: 'relative', width: 150, height: 150 }}>
            <svg width="150" height="150" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="45" stroke="rgba(255,255,255,0.12)" strokeWidth="9" fill="none" />
              <circle
                cx="60"
                cy="60"
                r="45"
                stroke={THEME.colors.gold}
                strokeWidth="9"
                fill="none"
                strokeDasharray="283"
                strokeDashoffset={283 - dash}
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: THEME.fonts.title, fontSize: 34, fontWeight: 900, color: THEME.colors.whiteOff }}>
              ~{Math.round(pct)}%
            </div>
          </div>

          <div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 700, letterSpacing: 3, color: THEME.colors.goldLight, marginBottom: 6 }}>
              RÉSERVES MONDIALES (2024)
            </div>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 34, fontWeight: 900, color: THEME.colors.whiteOff }}>
              R.D. CONGO
            </div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, color: THEME.colors.grayMuted, marginTop: 6 }}>
              Source : USGS (2024)
            </div>
          </div>
        </div>

        <div
          style={{
            opacity: paradoxOpacity,
            backgroundColor: 'rgba(178, 34, 34, 0.22)',
            border: `1.5px solid ${THEME.colors.redBright}`,
            padding: '18px 28px',
            borderRadius: 6,
            fontFamily: THEME.fonts.title,
            fontSize: 28,
            fontWeight: 900,
            color: THEME.colors.whiteOff,
            letterSpacing: 1.5,
          }}
        >
          POSSÉDER <span style={{ color: THEME.colors.redBright }}>≠</span> CONTRÔLER LE MARCHÉ
        </div>
      </div>

      <SourceTag kind="CARTE" source="Réserves estimées 2024 — USGS" />
    </div>
  );
};

export const Chapter02: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />

      <Sequence from={0} durationInFrames={75}>
        <ChapterTitle number="02" title="LE TRÉSOR STRATÉGIQUE" subtitle="POURQUOI LE COBALT COMPTE" />
        <Audio src={staticFile('assets/ep01/audio/sfx_chapter.wav')} volume={0.7} />
      </Sequence>

      <Sequence from={75}>
        <Audio src={staticFile('assets/ep01/audio/ch2.wav')} />
      </Sequence>

      <Sequence from={75} durationInFrames={321}>
        <Scene2A_CobaltElement />
      </Sequence>
      <Sequence from={396} durationInFrames={354}>
        <Scene2B_FourUsages />
      </Sequence>
      <Sequence from={750} durationInFrames={312}>
        <Scene2C_TransitionTech />
      </Sequence>
      <Sequence from={1062} durationInFrames={522}>
        <Scene2D_Production2025 />
      </Sequence>
      <Sequence from={1584} durationInFrames={576}>
        <Scene2E_Reserves2024 />
      </Sequence>
    </div>
  );
};
