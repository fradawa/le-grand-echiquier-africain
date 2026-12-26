import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { ChapterTitle } from '../../components/doc/ChapterTitle';
import { PhotoKenBurns } from '../../components/doc/PhotoKenBurns';
import { PriceDropChart, SourceTag } from '../../components/doc/StatVisuals';

// Durée totale : 3205 frames (106.83s) — 75f carton + 3116f voix3.wav + 14f respiration
const Scene3A_IndonesiaOffer: React.FC = () => {
  return (
    <PhotoKenBurns
      src="assets/ep01/photos/indonesia_mine.jpg"
      location="MINE DE NICKEL-COBALT, SOROWAKO (INDONÉSIE)"
      credit="Kolong / Wikimedia (CC BY-SA 4.0)"
      direction="zoom-out"
      darken={0.32}
    >
      <div
        style={{
          position: 'absolute',
          left: 84,
          top: 90,
          backgroundColor: 'rgba(7, 20, 38, 0.9)',
          borderLeft: `4px solid ${THEME.colors.gold}`,
          padding: '20px 30px',
        }}
      >
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 700, letterSpacing: 3, color: THEME.colors.redBright, marginBottom: 6 }}>
          CAPACITÉS EN HAUSSE
        </div>
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 40, fontWeight: 900, color: THEME.colors.whiteOff }}>
          INDONÉSIE : ~14% (2025)
        </div>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 14, color: THEME.colors.goldLight, marginTop: 6, letterSpacing: 1.5 }}>
          ACCUMULATION DES STOCKS MONDIAUX
        </div>
      </div>
    </PhotoKenBurns>
  );
};

const Scene3B_SupplyDemandImbalance: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [528, 540], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const tilt = interpolate(frame, [15, 85], [0, -14], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: fadeIn * fadeOut,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 700, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 12 }}>
        DÉSÉQUILIBRE DU MARCHÉ
      </div>
      <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 50, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 60px 0' }}>
        OFFRE EXCÉDENTAIRE
      </h2>

      {/* Balance visuelle animée */}
      <div style={{ position: 'relative', width: 760, height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Pivot */}
        <div
          style={{
            position: 'absolute',
            bottom: 10,
            width: 0,
            height: 0,
            borderLeft: '28px solid transparent',
            borderRight: '28px solid transparent',
            borderBottom: `54px solid ${THEME.colors.gold}`,
          }}
        />
        {/* Fléau qui penche vers l'OFFRE */}
        <div
          style={{
            width: 680,
            height: 8,
            backgroundColor: THEME.colors.goldLight,
            borderRadius: 4,
            transform: `rotate(${tilt}deg)`,
            position: 'relative',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              transform: `rotate(${-tilt}deg) translateY(-60px)`,
              backgroundColor: 'rgba(178, 34, 34, 0.28)',
              border: `2px solid ${THEME.colors.redBright}`,
              padding: '18px 28px',
              borderRadius: 8,
              textAlign: 'center',
              marginLeft: -40,
            }}
          >
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 28, fontWeight: 900, color: THEME.colors.whiteOff }}>OFFRE</div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, color: THEME.colors.redBright, fontWeight: 700, marginTop: 4 }}>SURPRODUCTION & STOCKS</div>
          </div>

          <div
            style={{
              transform: `rotate(${-tilt}deg) translateY(-60px)`,
              backgroundColor: 'rgba(7, 20, 38, 0.92)',
              border: `2px solid ${THEME.colors.gold}`,
              padding: '18px 28px',
              borderRadius: 8,
              textAlign: 'center',
              marginRight: -40,
            }}
          >
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 28, fontWeight: 900, color: THEME.colors.whiteOff }}>DEMANDE</div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, color: THEME.colors.goldLight, fontWeight: 700, marginTop: 4 }}>RALENTISSEMENT & SUBSTITUTION</div>
          </div>
        </div>
      </div>
      <SourceTag kind="SCHÉMA" source="ARECOMS ; Cobalt Institute" />
    </div>
  );
};

const Scene3C_PriceDrop: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [548, 561], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fadeIn * fadeOut,
      }}
    >
      <PriceDropChart startFrame={15} />
      <SourceTag kind="DONNÉES" source="Cours moyens cités — Radio Okapi (nov. 2026)" />
    </div>
  );
};

const Scene3D_PortRegulation: React.FC = () => {
  return (
    <PhotoKenBurns
      src="assets/ep01/photos/container_port.jpg"
      location="EXPORTATIONS & LOGISTIQUE MONDIALE"
      credit="John Fielding / Wikimedia (CC BY 2.0)"
      direction="pan-right"
      darken={0.38}
    >
      <div
        style={{
          position: 'absolute',
          left: 84,
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(7, 20, 38, 0.9)',
          borderLeft: `4px solid ${THEME.colors.gold}`,
          padding: '24px 36px',
        }}
      >
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 700, letterSpacing: 4, color: THEME.colors.gold, marginBottom: 8 }}>
          OBJECTIF DE KINSHASA
        </div>
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 38, fontWeight: 900, color: THEME.colors.whiteOff }}>
          RÉDUIRE L’OFFRE <span style={{ color: THEME.colors.gold }}>→</span> SOUTENIR LES PRIX
        </div>
      </div>
    </PhotoKenBurns>
  );
};

const Scene3E_Timeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [572, 585], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const steps = [
    { date: 'FÉV. 2025', title: '1re SUSPENSION', delay: 20, color: THEME.colors.gold },
    { date: 'OCT. 2025', title: 'QUOTAS D’EXPORT', delay: 140, color: THEME.colors.goldLight },
    { date: '23 NOV. 2026', title: 'ANNONCE ARECOMS', delay: 270, color: THEME.colors.redBright },
    { date: '30 NOV. 2026', title: 'BLOCAGE EFFECTIF', delay: 400, color: THEME.colors.redBright },
  ];

  const lineFill = interpolate(frame, [15, 450], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 100px',
        opacity: fadeIn * fadeOut,
      }}
    >
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 700, letterSpacing: 4, color: THEME.colors.gold, marginBottom: 10 }}>
        CHRONOLOGIE RÉGLEMENTAIRE
      </div>
      <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 90px 0' }}>
        DU QUOTA À LA SUSPENSION
      </h2>

      <div style={{ position: 'relative', width: '100%', maxWidth: 1460, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 18, height: 4, backgroundColor: 'rgba(255,255,255,0.12)' }} />
        <div style={{ position: 'absolute', left: 0, width: `${lineFill}%`, top: 18, height: 4, backgroundColor: THEME.colors.gold }} />

        {steps.map((st, idx) => {
          const p = spring({ frame: frame - st.delay, fps, config: { damping: 14 } });
          return (
            <div key={idx} style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', width: 280, opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', backgroundColor: THEME.colors.bgDark, border: `4px solid ${st.color}`, marginBottom: 24, boxShadow: `0 0 20px ${st.color}` }} />
              <div style={{ fontFamily: THEME.fonts.title, fontSize: 28, fontWeight: 900, color: st.color, marginBottom: 8 }}>{st.date}</div>
              <div style={{ fontFamily: THEME.fonts.body, fontSize: 14, fontWeight: 700, letterSpacing: 2, color: THEME.colors.whiteOff, textAlign: 'center' }}>{st.title}</div>
            </div>
          );
        })}
      </div>

      <SourceTag kind="DONNÉES" source="ARECOMS ; Reuters (23 nov. 2026)" />
    </div>
  );
};

const Scene3F_Arecoms4Months: React.FC = () => {
  return (
    <PhotoKenBurns
      src="assets/ep01/photos/kinshasa_skyline.jpg"
      location="KINSHASA (R.D. CONGO)"
      credit="Karin Lakeman / Wikimedia (CC BY-SA 3.0)"
      direction="zoom-in"
      darken={0.42}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(7, 20, 38, 0.92)',
            border: `2px solid ${THEME.colors.gold}`,
            borderRadius: 8,
            padding: '32px 60px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 8 }}>
            CLAUSES ARECOMS
          </div>
          <div style={{ fontFamily: THEME.fonts.title, fontSize: 54, fontWeight: 900, color: THEME.colors.gold }}>
            RÉEXAMEN À 4 MOIS
          </div>
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 700, letterSpacing: 3, color: THEME.colors.whiteOff, marginTop: 12 }}>
            REPRISE NON AUTOMATIQUE • CONTRÔLE DES VOLUMES
          </div>
        </div>
      </div>
    </PhotoKenBurns>
  );
};

export const Chapter03: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />

      <Sequence from={0} durationInFrames={75}>
        <ChapterTitle number="03" title="LA CHUTE DES PRIX" subtitle="POURQUOI KINSHASA BLOQUE LES EXPORTATIONS" />
        <Audio src={staticFile('assets/ep01/audio/sfx_chapter.wav')} volume={0.7} />
      </Sequence>

      <Sequence from={75}>
        <Audio src={staticFile('assets/ep01/audio/ch3.wav')} />
      </Sequence>

      <Sequence from={75} durationInFrames={516}>
        <Scene3A_IndonesiaOffer />
      </Sequence>
      <Sequence from={591} durationInFrames={540}>
        <Scene3B_SupplyDemandImbalance />
      </Sequence>
      <Sequence from={1131} durationInFrames={561}>
        <Scene3C_PriceDrop />
      </Sequence>
      <Sequence from={1692} durationInFrames={492}>
        <Scene3D_PortRegulation />
      </Sequence>
      <Sequence from={2184} durationInFrames={585}>
        <Scene3E_Timeline />
      </Sequence>
      <Sequence from={2769} durationInFrames={436}>
        <Scene3F_Arecoms4Months />
      </Sequence>
    </div>
  );
};
