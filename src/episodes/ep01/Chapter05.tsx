import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { ChapterTitle } from '../../components/doc/ChapterTitle';
import { PhotoKenBurns } from '../../components/doc/PhotoKenBurns';
import { SourceTag } from '../../components/doc/StatVisuals';

// Durée totale : 2630 frames (87.67s) — 75f carton + 2539f voix5.wav + 16f respiration
const Scene5A_ArtisanalReality: React.FC = () => {
  return (
    <PhotoKenBurns
      src="assets/ep01/photos/artisanal_drc.jpg"
      location="EXPLOITATION MINIÈRE ARTISANALE (KAILO, RDC)"
      credit="Julien Harneis / Wikimedia (CC BY-SA 2.0)"
      direction="zoom-in"
      tint="warm"
      darken={0.28}
    >
      <div style={{ position: 'absolute', left: 84, top: 88, backgroundColor: 'rgba(7,20,38,0.9)', borderLeft: `4px solid ${THEME.colors.gold}`, padding: '18px 28px' }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 700, letterSpacing: 4, color: THEME.colors.gold }}>TERRAIN</div>
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 40, fontWeight: 900, color: THEME.colors.whiteOff }}>DIZAINES DE MILLIERS DE MINEURS</div>
      </div>
    </PhotoKenBurns>
  );
};

const Scene5B_EgcDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [576, 588], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const outsideOpacity = interpolate(frame, [160, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Points de mineurs artisanaux à l'intérieur vs en dehors de la zone EGC
  const outsideDots = [
    [-290, -140], [-330, 40], [-260, 160], [280, -130], [340, 60], [250, 170], [10, -210], [-160, 172],
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: fadeIn * fadeOut }}>
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 700, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 8 }}>
        ENQUÊTE REUTERS • 2 DÉCEMBRE 2026
      </div>
      <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 46, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 40px 0' }}>
        CIRCUIT OFFICIEL vs HORS ZONE
      </h2>

      <svg width="900" height="520" viewBox="-450 -260 900 520">
        {/* Zone EGC exclusive */}
        <circle cx="0" cy="0" r="145" fill="rgba(212, 175, 55, 0.14)" stroke={THEME.colors.gold} strokeWidth="3" strokeDasharray="8 5" />
        <text x="0" y="-12" textAnchor="middle" fill={THEME.colors.goldLight} fontFamily={THEME.fonts.title} fontSize="34" fontWeight="900">
          EGC
        </text>
        <text x="0" y="18" textAnchor="middle" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="13" fontWeight="700" letterSpacing="2">
          MONOPOLE D’ACHAT
        </text>
        <text x="0" y="40" textAnchor="middle" fill={THEME.colors.grayMuted} fontFamily={THEME.fonts.body} fontSize="12" letterSpacing="1.5">
          ZONES DÉSIGNÉES UNIQUEMENT
        </text>

        {/* Travailleurs hors zones désignées */}
        <g opacity={outsideOpacity}>
          {outsideDots.map(([dx, dy], i) => (
            <g key={i} transform={`translate(${dx}, ${dy})`}>
              <line x1="0" y1="0" x2={-dx * 0.42} y2={-dy * 0.42} stroke={THEME.colors.redBright} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
              <circle r="10" fill={THEME.colors.redBright} stroke={THEME.colors.whiteOff} strokeWidth="2" />
            </g>
          ))}
          <rect x="-210" y="218" width="420" height="36" rx="4" fill="rgba(178, 34, 34, 0.28)" stroke={THEME.colors.redBright} />
          <text x="0" y="241" textAnchor="middle" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="13" fontWeight="800" letterSpacing="2">
            TRAVAILLEURS HORS CIRCUITS OFFICIELS
          </text>
        </g>
      </svg>

      <SourceTag kind="SCHÉMA" source="Enquête Reuters sur l’EGC et les mineurs artisanaux (2 déc. 2026)" />
    </div>
  );
};

const Scene5C_PaymentDelay: React.FC = () => {
  const frame = useCurrentFrame();
  const days = Math.round(interpolate(frame, [60, 180], [0, 30], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  return (
    <PhotoKenBurns
      src="assets/ep01/photos/artisanal_drc_2.jpg"
      location="FOSSE MINIÈRE ARTISANALE (KAILO, RDC)"
      credit="Julien Harneis / Wikimedia (CC BY-SA 2.0)"
      direction="pan-down"
      tint="warm"
      darken={0.42}
    >
      <div
        style={{
          position: 'absolute',
          right: 110,
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(7, 20, 38, 0.92)',
          borderLeft: `4px solid ${THEME.colors.redBright}`,
          padding: '32px 44px',
          borderRadius: '0 8px 8px 0',
          maxWidth: 460,
        }}
      >
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 800, letterSpacing: 3, color: THEME.colors.redBright }}>
          TÉMOIGNAGE RAPPORTÉ • REUTERS (2 DÉC. 2026)
        </div>
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 92, fontWeight: 900, color: THEME.colors.gold, lineHeight: 1, margin: '14px 0' }}>
          {days} JOURS
        </div>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 600, color: THEME.colors.whiteOff, letterSpacing: 1 }}>
          D’ATTENTE DE PAIEMENT SIGNALÉS SUR UNE LIVRAISON
        </div>
      </div>
    </PhotoKenBurns>
  );
};

const Scene5D_ParadoxAndMetrics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [902, 917], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const metrics = [
    { label: 'REVENUS DES MINEURS', delay: 320 },
    { label: 'TRANSPARENCE DES CIRCUITS', delay: 420 },
    { label: 'BÉNÉFICES POPULATIONS', delay: 520 },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 100px', opacity: fadeIn * fadeOut }}>
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 10 }}>
        LE PARADOXE MINIER
      </div>
      <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 54px 0', textAlign: 'center' }}>
        CONTRÔLE D’ÉTAT <span style={{ color: THEME.colors.gold }}>vs</span> RÉALITÉ SOCIALE
      </h2>

      <div style={{ display: 'flex', gap: 36 }}>
        {metrics.map((m, idx) => {
          const p = spring({ frame: frame - m.delay, fps, config: { damping: 14 } });
          return (
            <div
              key={idx}
              style={{
                width: 360,
                padding: '32px 26px',
                backgroundColor: 'rgba(7, 20, 38, 0.92)',
                border: `1.5px solid ${THEME.colors.gold}`,
                borderRadius: 8,
                textAlign: 'center',
                opacity: p,
                transform: `translateY(${(1 - p) * 24}px)`,
              }}
            >
              <div style={{ fontFamily: THEME.fonts.title, fontSize: 42, fontWeight: 900, color: THEME.colors.gold, marginBottom: 12 }}>
                0{idx + 1}
              </div>
              <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 700, letterSpacing: 2, color: THEME.colors.whiteOff }}>
                {m.label}
              </div>
            </div>
          );
        })}
      </div>

      <SourceTag kind="DONNÉES" source="Analyse sociale — Reuters (2 déc. 2026)" />
    </div>
  );
};

export const Chapter05: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />

      <Sequence from={0} durationInFrames={75}>
        <ChapterTitle number="05" title="LE COÛT HUMAIN" subtitle="LES MINEURS ARTISANAUX" />
        <Audio src={staticFile('assets/ep01/audio/sfx_chapter.wav')} volume={0.7} />
      </Sequence>

      <Sequence from={75}>
        <Audio src={staticFile('assets/ep01/audio/ch5.wav')} />
      </Sequence>

      <Sequence from={75} durationInFrames={648}>
        <Scene5A_ArtisanalReality />
      </Sequence>
      <Sequence from={723} durationInFrames={588}>
        <Scene5B_EgcDiagram />
      </Sequence>
      <Sequence from={1311} durationInFrames={402}>
        <Scene5C_PaymentDelay />
      </Sequence>
      <Sequence from={1713} durationInFrames={917}>
        <Scene5D_ParadoxAndMetrics />
      </Sequence>
    </div>
  );
};
