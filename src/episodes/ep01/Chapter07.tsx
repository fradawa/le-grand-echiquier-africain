import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Factory, Train, Scale, CheckCircle2, XCircle } from 'lucide-react';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { ChapterTitle } from '../../components/doc/ChapterTitle';
import { PhotoKenBurns } from '../../components/doc/PhotoKenBurns';
import { SourceTag } from '../../components/doc/StatVisuals';
import { GlobeProjection } from '../../components/doc/GlobeProjection';

// Durée totale : 2630 frames (87.67s) — 75f carton + 2461f voix7.wav + 94f outro/respiration
const Scene7A_IndustrialChallenge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { Icon: Factory, label: 'TRANSFORMATION LOCALE', delay: 110 },
    { Icon: Train, label: 'INFRASTRUCTURES FIABLES', delay: 220 },
    { Icon: Scale, label: 'RÈGLES STABLES', delay: 330 },
  ];

  return (
    <PhotoKenBurns
      src="assets/ep01/photos/kolwezi_archive.jpg"
      location="ARCHIVE MINIÈRE DE KOLWEZI (1973)"
      credit="Rob Mieremet / Anefo (CC BY 4.0)"
      direction="zoom-out"
      darken={0.48}
    >
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.gold, marginBottom: 10 }}>
          LE VÉRITABLE DÉFI
        </div>
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 48px 0', textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>
          DE LA GÉOLOGIE À L’INDUSTRIE
        </h2>

        <div style={{ display: 'flex', gap: 36 }}>
          {items.map(({ Icon, label, delay }, i) => {
            const p = spring({ frame: frame - delay, fps, config: { damping: 14 } });
            return (
              <div
                key={i}
                style={{
                  width: 310,
                  padding: '28px 22px',
                  backgroundColor: 'rgba(7,20,38,0.9)',
                  border: `1.5px solid ${THEME.colors.gold}`,
                  borderRadius: 8,
                  textAlign: 'center',
                  opacity: p,
                  transform: `translateY(${(1 - p) * 20}px)`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
                  <Icon size={44} color={THEME.colors.goldLight} strokeWidth={1.7} />
                </div>
                <div style={{ fontFamily: THEME.fonts.body, fontSize: 15, fontWeight: 800, letterSpacing: 2, color: THEME.colors.whiteOff }}>
                  {label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PhotoKenBurns>
  );
};

const Scene7B_MacroMining2024: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [543, 555], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const gdp = interpolate(frame, [20, 95], [0, 40], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exp = interpolate(frame, [55, 130], [0, 95], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const gauges = [
    { val: gdp, label: 'DU PIB CONGOLAIS (2024)', color: THEME.colors.gold },
    { val: exp, label: 'DES EXPORTATIONS (2024)', color: THEME.colors.redBright },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: fadeIn * fadeOut }}>
      <div style={{ padding: '8px 22px', backgroundColor: 'rgba(178,34,34,0.22)', border: `1px solid ${THEME.colors.redBright}`, borderRadius: 4, fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 3, color: THEME.colors.whiteOff, marginBottom: 16 }}>
        ENSEMBLE DU SECTEUR MINIER (PAS LE COBALT SEUL)
      </div>
      <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 54px 0' }}>
        DÉPENDANCE MACROÉCONOMIQUE (2024)
      </h2>

      <div style={{ display: 'flex', gap: 90 }}>
        {gauges.map((g, i) => {
          const dash = (g.val / 100) * 283;
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: 'rgba(7,20,38,0.92)', border: `1px solid ${THEME.colors.border}`, borderRadius: 12, padding: '36px 54px' }}>
              <div style={{ position: 'relative', width: 220, height: 220 }}>
                <svg width="220" height="220" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="45" stroke="rgba(255,255,255,0.12)" strokeWidth="9" fill="none" />
                  <circle
                    cx="60"
                    cy="60"
                    r="45"
                    stroke={g.color}
                    strokeWidth="9"
                    fill="none"
                    strokeDasharray="283"
                    strokeDashoffset={283 - dash}
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)"
                  />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: THEME.fonts.title, fontSize: 46, fontWeight: 900, color: THEME.colors.whiteOff }}>
                  ~{Math.round(g.val)}%
                </div>
              </div>
              <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: g.color, marginTop: 22 }}>
                {g.label}
              </div>
            </div>
          );
        })}
      </div>

      <SourceTag kind="DONNÉES" source="Ensemble du secteur minier et traitement (2024) — USGS" />
    </div>
  );
};

const Scene7C_BalanceSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [628, 642], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const pros = ['POUVOIR DE NÉGOCIATION', 'SOUTIEN AUX PRIX', 'POIDS FACE AUX ACHETEURS'];
  const cons = ['USINES DE TRANSFORMATION', 'EMPLOIS QUALIFIÉS', 'REVENUS DES MINEURS'];

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 120px', opacity: fadeIn * fadeOut }}>
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 700, letterSpacing: 4, color: THEME.colors.gold, marginBottom: 8 }}>
        PORTÉE DE LA SUSPENSION
      </div>
      <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 46, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 50px 0' }}>
        UN LEVIER, PAS UNE SOLUTION COMPLÈTE
      </h2>

      <div style={{ display: 'flex', gap: 50, width: '100%', maxWidth: 1240 }}>
        <div style={{ flex: 1, backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${THEME.colors.gold}`, borderRadius: 10, padding: '34px 40px' }}>
          <div style={{ fontFamily: THEME.fonts.title, fontSize: 28, fontWeight: 900, color: THEME.colors.goldLight, marginBottom: 24 }}>
            CE QUE LA MESURE PEUT FAIRE
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {pros.map((t, i) => {
              const p = spring({ frame: frame - (40 + i * 45), fps, config: { damping: 14 } });
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: p }}>
                  <CheckCircle2 size={26} color={THEME.colors.gold} />
                  <span style={{ fontFamily: THEME.fonts.body, fontSize: 17, fontWeight: 700, color: THEME.colors.whiteOff, letterSpacing: 1 }}>{t}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ flex: 1, backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${THEME.colors.redBright}`, borderRadius: 10, padding: '34px 40px' }}>
          <div style={{ fontFamily: THEME.fonts.title, fontSize: 28, fontWeight: 900, color: THEME.colors.redBright, marginBottom: 24 }}>
            CE QU’ELLE NE CRÉE PAS SEULE
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {cons.map((t, i) => {
              const p = spring({ frame: frame - (240 + i * 45), fps, config: { damping: 14 } });
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: p }}>
                  <XCircle size={26} color={THEME.colors.redBright} />
                  <span style={{ fontFamily: THEME.fonts.body, fontSize: 17, fontWeight: 700, color: THEME.colors.whiteOff, letterSpacing: 1 }}>{t}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <SourceTag kind="SCHÉMA" source="Synthèse éditoriale — Épisode 01" />
    </div>
  );
};

const Scene7D_GlobeAndOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Derniers 280 frames = Outro officielle de la chaîne (au moment de "Vous êtes sur Le Grand Échiquier Africain...")
  const outroOpacity = interpolate(frame, [470, 515], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const globeOpacity = interpolate(frame, [460, 515], [1, 0.25], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const s = spring({ frame: frame - 480, fps, config: { damping: 14 } });

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ opacity: globeOpacity }}>
        <GlobeProjection size={820} startLon={-12} endLon={-32} lat={5} highlightChina highlightUSA />
      </div>

      {/* Outro officielle */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: outroOpacity,
          transform: `scale(${0.94 + 0.06 * s})`,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(7, 20, 38, 0.94)',
            border: `2px solid ${THEME.colors.gold}`,
            borderRadius: 8,
            padding: '38px 76px',
            textAlign: 'center',
            boxShadow: `0 0 60px ${THEME.colors.goldGlow}`,
          }}
        >
          <h1 style={{ fontFamily: THEME.fonts.title, fontSize: 62, fontWeight: 900, color: THEME.colors.whiteOff, margin: 0, letterSpacing: 3 }}>
            LE GRAND ÉCHIQUIER <span style={{ color: THEME.colors.gold }}>AFRICAIN</span>
          </h1>
          <div style={{ width: 160, height: 2, backgroundColor: THEME.colors.gold, margin: '20px auto' }} />
          <p style={{ fontFamily: THEME.fonts.body, fontSize: 18, letterSpacing: 5, color: THEME.colors.goldLight, margin: 0, textTransform: 'uppercase' }}>
            Derrière les événements, les véritables enjeux
          </p>
        </div>

        <div style={{ marginTop: 34, fontFamily: THEME.fonts.body, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: THEME.colors.grayMuted }}>
          SOURCES COMPLÈTES EN DESCRIPTION • ABONNEZ-VOUS
        </div>
      </div>
    </div>
  );
};

export const Chapter07: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />

      <Sequence from={0} durationInFrames={75}>
        <ChapterTitle number="07" title="LE PROCHAIN MOUVEMENT" subtitle="GÉOPOLITIQUE & AVENIR INDUSTRIEL" />
        <Audio src={staticFile('assets/ep01/audio/sfx_chapter.wav')} volume={0.7} />
      </Sequence>

      <Sequence from={75}>
        <Audio src={staticFile('assets/ep01/audio/ch7.wav')} />
      </Sequence>

      <Sequence from={75} durationInFrames={597}>
        <Scene7A_IndustrialChallenge />
      </Sequence>
      <Sequence from={672} durationInFrames={555}>
        <Scene7B_MacroMining2024 />
      </Sequence>
      <Sequence from={1227} durationInFrames={642}>
        <Scene7C_BalanceSheet />
      </Sequence>
      <Sequence from={1869} durationInFrames={761}>
        <Scene7D_GlobeAndOutro />
      </Sequence>
    </div>
  );
};
