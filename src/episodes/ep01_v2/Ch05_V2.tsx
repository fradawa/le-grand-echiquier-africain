import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { SourceTag } from '../../components/doc/StatVisuals';
import { EpisodeProgressBar, FlashChapter, KineticCallout, PunchPhoto, WipePanel } from '../../components/doc/DynamicKit';

// Durée V2 : 2595 frames (86.50s) — 42f FlashChapter + 2539f ch5.wav + 14f respiration
const EgcDiagram_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 588], [0.96, 1.1]);
  const outsideOpacity = interpolate(frame, [140, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const outsideDots = [
    [-290, -140], [-330, 40], [-260, 160], [280, -130], [340, 60], [250, 170], [10, -210], [-160, 172],
  ];

  return (
    <WipePanel direction="left">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${zoom})` }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 8 }}>
          ENQUÊTE REUTERS • 2 DÉCEMBRE 2026
        </div>
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 36px 0' }}>
          CIRCUIT OFFICIEL vs HORS ZONE
        </h2>

        <svg width="900" height="520" viewBox="-450 -260 900 520">
          <circle cx="0" cy="0" r="145" fill="rgba(212,175,55,0.16)" stroke={THEME.colors.gold} strokeWidth="3" strokeDasharray="8 5" />
          <text x="0" y="-12" textAnchor="middle" fill={THEME.colors.goldLight} fontFamily={THEME.fonts.title} fontSize="36" fontWeight="900">EGC</text>
          <text x="0" y="18" textAnchor="middle" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="13" fontWeight="800" letterSpacing="2">MONOPOLE D’ACHAT</text>
          <text x="0" y="40" textAnchor="middle" fill={THEME.colors.grayMuted} fontFamily={THEME.fonts.body} fontSize="12" letterSpacing="1.5">ZONES DÉSIGNÉES UNIQUEMENT</text>

          <g opacity={outsideOpacity}>
            {outsideDots.map(([dx, dy], i) => (
              <g key={i} transform={`translate(${dx}, ${dy})`}>
                <line x1="0" y1="0" x2={-dx * 0.42} y2={-dy * 0.42} stroke={THEME.colors.redBright} strokeWidth="1.8" strokeDasharray="4 4" opacity="0.7" />
                <circle r="11" fill={THEME.colors.redBright} stroke={THEME.colors.whiteOff} strokeWidth="2" />
              </g>
            ))}
            <rect x="-210" y="218" width="420" height="36" rx="4" fill="rgba(178,34,34,0.32)" stroke={THEME.colors.redBright} />
            <text x="0" y="241" textAnchor="middle" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="13" fontWeight="800" letterSpacing="2">
              TRAVAILLEURS HORS CIRCUITS OFFICIELS
            </text>
          </g>
        </svg>
      </div>
      <SourceTag kind="SCHÉMA" source="Enquête Reuters sur l’EGC et les mineurs artisanaux (2 déc. 2026)" />
    </WipePanel>
  );
};

const PaymentDelay_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const days = Math.round(interpolate(frame, [45, 160], [0, 30], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  return (
    <WipePanel direction="up">
      <PunchPhoto
        src="assets/ep01/photos/artisanal_drc_2.jpg"
        location="FOSSE ARTISANALE (KAILO, RDC)"
        credit="Julien Harneis / Wikimedia (CC BY-SA 2.0)"
        mode="pan-fast-up"
        tint="warm"
        darken={0.42}
      >
        <div style={{ position: 'absolute', right: 95, top: '50%', transform: 'translateY(-50%)' }}>
          <KineticCallout eyebrow="TÉMOIGNAGE RAPPORTÉ • REUTERS" bigText={`${days} JOURS`} subText="D’ATTENTE DE PAIEMENT" accent="red" delay={40} align="left" />
        </div>
      </PunchPhoto>
    </WipePanel>
  );
};

const ParadoxMetrics_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const metrics = [
    { num: '01', label: 'REVENUS DES MINEURS', delay: 280 },
    { num: '02', label: 'TRANSPARENCE DES CIRCUITS', delay: 370 },
    { num: '03', label: 'BÉNÉFICES POPULATIONS', delay: 460 },
  ];

  return (
    <WipePanel direction="right">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 90px' }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 10 }}>
          LE PARADOXE
        </div>
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 50, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 54px 0' }}>
          CONTRÔLE D’ÉTAT <span style={{ color: THEME.colors.gold }}>vs</span> RÉALITÉ SOCIALE
        </h2>

        <div style={{ display: 'flex', gap: 36 }}>
          {metrics.map((m, idx) => {
            const p = spring({ frame: frame - m.delay, fps, config: { damping: 11, stiffness: 200 } });
            return (
              <div key={idx} style={{ width: 360, padding: '32px 26px', backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${THEME.colors.gold}`, borderRadius: 8, textAlign: 'center', opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
                <div style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.gold, marginBottom: 12 }}>{m.num}</div>
                <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: THEME.colors.whiteOff }}>{m.label}</div>
              </div>
            );
          })}
        </div>
      </div>
      <SourceTag kind="DONNÉES" source="Analyse sociale — Reuters (2 déc. 2026)" />
    </WipePanel>
  );
};

export const Ch05_V2: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />
      <EpisodeProgressBar chapterIndex={5} chapterName="LE COÛT HUMAIN" globalStartPct={57} globalEndPct={71.2} />

      <Sequence from={0} durationInFrames={42}>
        <FlashChapter number="05" title="LE COÛT HUMAIN" />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>

      <Sequence from={42}>
        <Audio src={staticFile('assets/ep01/audio/ch5.wav')} />
      </Sequence>

      {/* 3 angles photo rapides sur les mineurs (42 -> 690) */}
      <Sequence from={42} durationInFrames={220}>
        <PunchPhoto src="assets/ep01/photos/artisanal_drc.jpg" location="KAILO, RDC" credit="Julien Harneis / Wikimedia (CC BY-SA 2.0)" mode="punch-in" tint="warm" darken={0.3}>
          <div style={{ position: 'absolute', left: 84, top: 88 }}>
            <KineticCallout eyebrow="TERRAIN" bigText="MINEURS ARTISANAUX" accent="gold" delay={14} align="left" />
          </div>
        </PunchPhoto>
      </Sequence>
      <Sequence from={262} durationInFrames={210}>
        <WipePanel direction="left">
          <PunchPhoto src="assets/ep01/photos/artisanal_drc.jpg" location="EXTRACTION MANUELLE" credit="Julien Harneis / Wikimedia (CC BY-SA 2.0)" mode="crop-detail" objectPosition="35% 75%" tint="warm" darken={0.3} />
        </WipePanel>
      </Sequence>
      <Sequence from={472} durationInFrames={218}>
        <WipePanel direction="right">
          <PunchPhoto src="assets/ep01/photos/artisanal_drc_2.jpg" location="FOSSE MINIÈRE (RDC)" credit="Julien Harneis / Wikimedia (CC BY-SA 2.0)" mode="pan-fast-up" tint="warm" darken={0.32} />
        </WipePanel>
      </Sequence>

      <Sequence from={690} durationInFrames={588}>
        <EgcDiagram_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={1278} durationInFrames={402}>
        <PaymentDelay_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={1680} durationInFrames={915}>
        <ParadoxMetrics_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
    </div>
  );
};
