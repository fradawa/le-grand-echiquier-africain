import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { PriceDropChart, SourceTag } from '../../components/doc/StatVisuals';
import { EpisodeProgressBar, FlashChapter, KineticCallout, PunchPhoto, WipePanel } from '../../components/doc/DynamicKit';

// Durée V2 : 3170 frames (105.67s) — 42f FlashChapter + 3116f ch3.wav + 12f respiration
const IndonesiaCut1: React.FC = () => (
  <PunchPhoto
    src="assets/ep01/photos/indonesia_mine.jpg"
    location="MINE DE SOROWAKO (INDONÉSIE)"
    credit="Kolong / Wikimedia (CC BY-SA 4.0)"
    mode="punch-in"
    darken={0.32}
  >
    <div style={{ position: 'absolute', left: 84, top: 94 }}>
      <KineticCallout eyebrow="ESSOR DE L’OFFRE (2025)" bigText="INDONÉSIE ~14%" subText="CAPACITÉS EN HAUSSE" accent="gold" delay={14} align="left" />
    </div>
  </PunchPhoto>
);

const IndonesiaCut2_Stocks: React.FC = () => (
  <WipePanel direction="left">
    <PunchPhoto
      src="assets/ep01/photos/container_port.jpg"
      location="ACCUMULATION DES STOCKS"
      credit="John Fielding / Wikimedia (CC BY 2.0)"
      mode="crop-detail"
      objectPosition="30% 60%"
      darken={0.4}
    >
      <div style={{ position: 'absolute', right: 86, top: 100 }}>
        <KineticCallout eyebrow="MARCHÉ MONDIAL" bigText="STOCKS ↑↑" subText="EXCÉDENT DE PRODUCTION" accent="red" delay={6} align="right" />
      </div>
    </PunchPhoto>
  </WipePanel>
);

const DemandSlowdown_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const tilt = interpolate(frame, [10, 75], [0, -15], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <WipePanel direction="up">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 10 }}>
          DÉSÉQUILIBRE OFFRE / DEMANDE
        </div>
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 52, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 58px 0' }}>
          SURPRODUCTION MONDIALE
        </h2>
        <div style={{ position: 'relative', width: 760, height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', bottom: 10, borderLeft: '28px solid transparent', borderRight: '28px solid transparent', borderBottom: `54px solid ${THEME.colors.gold}` }} />
          <div style={{ width: 680, height: 8, backgroundColor: THEME.colors.goldLight, borderRadius: 4, transform: `rotate(${tilt}deg)`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ transform: `rotate(${-tilt}deg) translateY(-60px)`, backgroundColor: 'rgba(178,34,34,0.32)', border: `2px solid ${THEME.colors.redBright}`, padding: '18px 28px', borderRadius: 8, marginLeft: -40, textAlign: 'center' }}>
              <div style={{ fontFamily: THEME.fonts.title, fontSize: 30, fontWeight: 900, color: THEME.colors.whiteOff }}>OFFRE ↑</div>
            </div>
            <div style={{ transform: `rotate(${-tilt}deg) translateY(-60px)`, backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${THEME.colors.gold}`, padding: '18px 28px', borderRadius: 8, marginRight: -40, textAlign: 'center' }}>
              <div style={{ fontFamily: THEME.fonts.title, fontSize: 30, fontWeight: 900, color: THEME.colors.whiteOff }}>DEMANDE ↓</div>
            </div>
          </div>
        </div>
      </div>
      <SourceTag kind="SCHÉMA" source="ARECOMS ; Cobalt Institute" />
    </WipePanel>
  );
};

const BatteryShiftInsert: React.FC = () => (
  <WipePanel direction="right">
    <PunchPhoto src="assets/ep01/photos/ev_battery.jpg" location="CHIMIES SANS COBALT" credit="RudolfSimon / Wikimedia (CC BY-SA 3.0)" mode="punch-in" darken={0.4}>
      <div style={{ position: 'absolute', left: 84, top: '50%', transform: 'translateY(-50%)' }}>
        <KineticCallout eyebrow="INDUSTRIE" bigText="MOINS DE COBALT" subText="NOUVELLES BATTERIES" accent="gold" delay={6} align="left" />
      </div>
    </PunchPhoto>
  </WipePanel>
);

const PriceDrop_V2: React.FC = () => (
  <WipePanel direction="left">
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <PriceDropChart startFrame={10} />
      <SourceTag kind="DONNÉES" source="Cours moyens cités — Radio Okapi (nov. 2026)" />
    </div>
  </WipePanel>
);

const PortValve_V2: React.FC = () => (
  <WipePanel direction="up">
    <PunchPhoto src="assets/ep01/photos/container_port.jpg" location="EXPORTATIONS MONDIALES" credit="John Fielding / Wikimedia (CC BY 2.0)" mode="pan-fast-right" darken={0.38}>
      <div style={{ position: 'absolute', left: 84, top: '50%', transform: 'translateY(-50%)' }}>
        <KineticCallout eyebrow="RÉACTION DE KINSHASA" bigText="VOLUMES ↓" subText="POUR SOUTENIR LES COURS" accent="gold" delay={10} align="left" />
      </div>
    </PunchPhoto>
  </WipePanel>
);

// Timeline avec travelling dynamique d'étape en étape !
const TimelineTravelling_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const steps = [
    { date: 'FÉV. 2025', title: '1re SUSPENSION', delay: 15, color: THEME.colors.gold },
    { date: 'OCT. 2025', title: 'QUOTAS D’EXPORT', delay: 120, color: THEME.colors.goldLight },
    { date: '23 NOV. 2026', title: 'ANNONCE ARECOMS', delay: 250, color: THEME.colors.redBright },
    { date: '30 NOV. 2026', title: 'BLOCAGE EFFECTIF', delay: 390, color: THEME.colors.redBright },
  ];

  const lineFill = interpolate(frame, [10, 440], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pan = interpolate(frame, [0, 585], [40, -40]);

  return (
    <WipePanel direction="left">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 90px', transform: `translateX(${pan}px)` }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.gold, marginBottom: 10 }}>
          ESCALADE RÉGLEMENTAIRE
        </div>
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 50, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 85px 0' }}>
          DU QUOTA À LA SUSPENSION
        </h2>

        <div style={{ position: 'relative', width: '100%', maxWidth: 1460, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 18, height: 4, backgroundColor: 'rgba(255,255,255,0.12)' }} />
          <div style={{ position: 'absolute', left: 0, width: `${lineFill}%`, top: 18, height: 4, backgroundColor: THEME.colors.gold }} />

          {steps.map((st, idx) => {
            const p = spring({ frame: frame - st.delay, fps, config: { damping: 11, stiffness: 200 } });
            return (
              <div key={idx} style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', width: 290, opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
                <div style={{ width: 42, height: 42, borderRadius: '50%', backgroundColor: THEME.colors.bgDark, border: `4px solid ${st.color}`, marginBottom: 24, boxShadow: `0 0 24px ${st.color}` }} />
                <div style={{ fontFamily: THEME.fonts.title, fontSize: 32, fontWeight: 900, color: st.color, marginBottom: 8 }}>{st.date}</div>
                <div style={{ fontFamily: THEME.fonts.body, fontSize: 14, fontWeight: 800, letterSpacing: 2, color: THEME.colors.whiteOff, textAlign: 'center' }}>{st.title}</div>
              </div>
            );
          })}
        </div>
      </div>
      <SourceTag kind="DONNÉES" source="ARECOMS ; Reuters (23 nov. 2026)" />
    </WipePanel>
  );
};

const ArecomsReview_V2: React.FC = () => (
  <WipePanel direction="right">
    <PunchPhoto src="assets/ep01/photos/kinshasa_skyline.jpg" location="KINSHASA (R.D. CONGO)" credit="Karin Lakeman / Wikimedia (CC BY-SA 3.0)" mode="punch-in" darken={0.42}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <KineticCallout eyebrow="RÉEXAMEN ARECOMS" bigText="4 MOIS" subText="REPRISE NON AUTOMATIQUE" accent="red" delay={15} />
      </div>
    </PunchPhoto>
  </WipePanel>
);

export const Ch03_V2: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />
      <EpisodeProgressBar chapterIndex={3} chapterName="LA CHUTE DES PRIX" globalStartPct={19} globalEndPct={36.3} />

      <Sequence from={0} durationInFrames={42}>
        <FlashChapter number="03" title="LA CHUTE DES PRIX" />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.5} />
      </Sequence>

      <Sequence from={42}>
        <Audio src={staticFile('assets/ep01/audio/ch3.wav')} />
      </Sequence>

      <Sequence from={42} durationInFrames={300}>
        <IndonesiaCut1 />
      </Sequence>
      <Sequence from={342} durationInFrames={216}>
        <IndonesiaCut2_Stocks />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={558} durationInFrames={310}>
        <DemandSlowdown_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={868} durationInFrames={230}>
        <BatteryShiftInsert />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>

      <Sequence from={1065} durationInFrames={33}>
        <Audio src={staticFile('assets/ep01/audio/sfx_riser.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={1098} durationInFrames={561}>
        <PriceDrop_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>

      <Sequence from={1659} durationInFrames={492}>
        <PortValve_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>

      <Sequence from={2151} durationInFrames={585}>
        <TimelineTravelling_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
      {/* Ticks de timeline calés sur les 4 jalons */}
      <Sequence from={2166} durationInFrames={10}><Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.45} /></Sequence>
      <Sequence from={2271} durationInFrames={10}><Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.45} /></Sequence>
      <Sequence from={2401} durationInFrames={10}><Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.45} /></Sequence>
      <Sequence from={2541} durationInFrames={10}><Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.45} /></Sequence>

      <Sequence from={2736} durationInFrames={434}>
        <ArecomsReview_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>
    </div>
  );
};
