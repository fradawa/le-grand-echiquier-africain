import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { ComparisonBars, SourceTag } from '../../components/doc/StatVisuals';
import { AfricaMapBase } from '../../components/doc/AfricaMapBase';
import { EpisodeProgressBar, FlashChapter, KineticCallout, PunchPhoto, WipePanel } from '../../components/doc/DynamicKit';

// Durée V2 : 2200 frames (73.33s) — 42f FlashChapter + 2145f ch2.wav + 13f respiration
const CobaltOre_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flip = spring({ frame: frame - 18, fps, config: { damping: 11, stiffness: 180 } });

  return (
    <PunchPhoto
      src="assets/ep01/photos/cobalt_ore.png"
      location="MINERAI DE COBALT (HÉTÉROGÉNITE)"
      credit="Fernando Brederodes / Wikimedia (CC0)"
      mode="punch-in"
      darken={0.28}
    >
      <div
        style={{
          position: 'absolute',
          right: 110,
          top: '50%',
          transform: `translateY(-50%) perspective(800px) rotateY(${(1 - flip) * 45}deg) scale(${0.8 + 0.2 * flip})`,
          opacity: flip,
          width: 260,
          height: 280,
          backgroundColor: 'rgba(7, 20, 38, 0.94)',
          border: `3px solid ${THEME.colors.gold}`,
          borderRadius: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 25px 60px rgba(0,0,0,0.85), 0 0 40px ${THEME.colors.goldGlow}`,
        }}
      >
        <div style={{ alignSelf: 'flex-start', marginLeft: 26, fontFamily: THEME.fonts.body, fontSize: 22, fontWeight: 800, color: THEME.colors.gold }}>27</div>
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 102, fontWeight: 900, color: THEME.colors.whiteOff, lineHeight: 0.95 }}>Co</div>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 20, fontWeight: 700, letterSpacing: 5, color: THEME.colors.goldLight, marginTop: 12 }}>COBALT</div>
      </div>
    </PunchPhoto>
  );
};

// Cut rapide plein écran (au lieu d'une grille statique !) : 1 photo toutes les ~2.6s sur l'énumération
const UsageCut: React.FC<{
  src: string;
  credit: string;
  eyebrow: string;
  title: string;
  mode?: 'punch-in' | 'punch-out' | 'pan-fast-right';
}> = ({ src, credit, eyebrow, title, mode = 'punch-in' }) => (
  <WipePanel direction="left">
    <PunchPhoto src={src} credit={credit} mode={mode} darken={0.34}>
      <div style={{ position: 'absolute', left: 86, bottom: 110 }}>
        <KineticCallout eyebrow={eyebrow} bigText={title} accent="gold" delay={4} align="left" />
      </div>
    </PunchPhoto>
  </WipePanel>
);

const ProductionMap_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 15, fps, config: { damping: 12, stiffness: 180 } });

  return (
    <WipePanel direction="up">
      <AfricaMapBase startScale={0.85} endScale={1.25} endPanX={170} />
      <div style={{ position: 'absolute', left: 84, top: '50%', transform: `translateY(-50%) scale(${0.92 + 0.08 * pop})`, opacity: pop }}>
        <ComparisonBars
          title="PRODUCTION MINIÈRE (2025)"
          subtitle="CONCENTRATION MONDIALE"
          items={[
            { label: 'R.D. CONGO', value: 73, color: THEME.colors.gold },
            { label: 'INDONÉSIE', value: 14, color: '#6088B8' },
            { label: 'RESTE DU MONDE', value: 13, color: THEME.colors.grayMuted },
          ]}
          startFrame={8}
        />
      </div>
      <SourceTag kind="DONNÉES" source="Estimations 2025 — Cobalt Institute" />
    </WipePanel>
  );
};

const ReservesAndTwist_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = interpolate(frame, [10, 80], [0, 55], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dash = (pct / 100) * 283;
  const twist = interpolate(frame, [260, 290], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <WipePanel direction="right">
      <AfricaMapBase startScale={1.22} endScale={1.48} startPanX={170} endPanX={130} />
      <div style={{ position: 'absolute', left: 84, top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div
          style={{
            backgroundColor: 'rgba(7,20,38,0.93)',
            border: `2px solid ${THEME.colors.gold}`,
            borderRadius: 10,
            padding: '28px 36px',
            display: 'flex',
            alignItems: 'center',
            gap: 26,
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
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 800, letterSpacing: 3, color: THEME.colors.goldLight }}>
              RÉSERVES MONDIALES (2024)
            </div>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 36, fontWeight: 900, color: THEME.colors.whiteOff, marginTop: 4 }}>R.D. CONGO</div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, color: THEME.colors.grayMuted, marginTop: 4 }}>Source : USGS (2024)</div>
          </div>
        </div>

        <div style={{ opacity: twist, transform: `translateX(${(1 - twist) * -40}px)` }}>
          <KineticCallout eyebrow="LE PIÈGE GÉOPOLITIQUE" bigText="POSSÉDER ≠ CONTRÔLER" accent="red" delay={265} align="left" />
        </div>
      </div>
      <SourceTag kind="CARTE" source="Réserves estimées 2024 — USGS" />
    </WipePanel>
  );
};

export const Ch02_V2: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />
      <EpisodeProgressBar chapterIndex={2} chapterName="LE TRÉSOR STRATÉGIQUE" globalStartPct={7} globalEndPct={19} />

      <Sequence from={0} durationInFrames={42}>
        <FlashChapter number="02" title="LE TRÉSOR STRATÉGIQUE" />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.5} />
      </Sequence>

      <Sequence from={42}>
        <Audio src={staticFile('assets/ep01/audio/ch2.wav')} />
      </Sequence>

      <Sequence from={42} durationInFrames={321}>
        <CobaltOre_V2 />
      </Sequence>

      {/* 4 cuts rapides au fil de l'énumération (363 à 717) */}
      <Sequence from={363} durationInFrames={95}>
        <UsageCut src="assets/ep01/photos/ev_battery.jpg" credit="RudolfSimon (CC BY-SA 3.0)" eyebrow="USAGE 01" title="BATTERIES VE" />
        <Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={458} durationInFrames={85}>
        <UsageCut src="assets/ep01/photos/smartphone_tech.jpg" credit="Fairphone (CC BY-SA 2.0)" eyebrow="USAGE 02" title="SMARTPHONES" mode="punch-out" />
        <Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={543} durationInFrames={90}>
        <UsageCut src="assets/ep01/photos/jet_engine.jpg" credit="Dtom (Domaine Public)" eyebrow="USAGE 03" title="RÉACTEURS" mode="pan-fast-right" />
        <Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={633} durationInFrames={84}>
        <UsageCut src="assets/ep01/photos/cobalt_pure.jpg" credit="Alchemist-hp (FAL)" eyebrow="USAGE 04" title="ALLIAGES" />
        <Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.5} />
      </Sequence>

      {/* Transition énergétique : 2 plans rythmés */}
      <Sequence from={717} durationInFrames={180}>
        <WipePanel direction="left">
          <PunchPhoto src="assets/ep01/photos/ev_charging.jpg" location="MOBILITÉ ÉLECTRIQUE" credit="CEphoto, Uwe Aranas (CC BY-SA 3.0)" mode="punch-out" darken={0.35}>
            <div style={{ position: 'absolute', left: 84, top: 96 }}>
              <KineticCallout eyebrow="MÉTAL CRITIQUE" bigText="STRATÉGIQUE" subText="ÉNERGIE & ÉLECTRONIQUE" accent="gold" delay={8} align="left" />
            </div>
          </PunchPhoto>
        </WipePanel>
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={897} durationInFrames={132}>
        <WipePanel direction="right">
          <PunchPhoto src="assets/ep01/photos/ev_factory.jpg" location="INDUSTRIE AUTOMOBILE" credit="Mixabest / Wikimedia (CC BY-SA 3.0)" mode="punch-in" darken={0.35} />
        </WipePanel>
      </Sequence>

      <Sequence from={1029} durationInFrames={522}>
        <ProductionMap_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={1551} durationInFrames={649}>
        <ReservesAndTwist_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>
    </div>
  );
};
