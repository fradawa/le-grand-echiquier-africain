import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Factory, Train, Scale, CheckCircle2, XCircle } from 'lucide-react';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { SourceTag } from '../../components/doc/StatVisuals';
import { GlobeProjection } from '../../components/doc/GlobeProjection';
import { EpisodeProgressBar, FlashChapter, KineticCallout, PunchPhoto, WipePanel } from '../../components/doc/DynamicKit';

// Durée V2 : 2580 frames (86.00s) — 42f FlashChapter + 2461f ch7.wav + 77f outro dynamique
const Challenge_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { Icon: Factory, label: 'TRANSFORMATION LOCALE', delay: 95 },
    { Icon: Train, label: 'INFRASTRUCTURES FIABLES', delay: 195 },
    { Icon: Scale, label: 'RÈGLES STABLES', delay: 295 },
  ];

  return (
    <PunchPhoto
      src="assets/ep01/photos/kolwezi_archive.jpg"
      location="ARCHIVE MINIÈRE DE KOLWEZI (1973)"
      credit="Rob Mieremet / Anefo (CC BY 4.0)"
      mode="punch-out"
      darken={0.48}
    >
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.gold, marginBottom: 10 }}>
          LE VÉRITABLE DÉFI
        </div>
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 50, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 46px 0' }}>
          GÉOLOGIE <span style={{ color: THEME.colors.gold }}>→</span> INDUSTRIE
        </h2>

        <div style={{ display: 'flex', gap: 34 }}>
          {items.map(({ Icon, label, delay }, i) => {
            const p = spring({ frame: frame - delay, fps, config: { damping: 11, stiffness: 200 } });
            return (
              <div key={i} style={{ width: 310, padding: '28px 22px', backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${THEME.colors.gold}`, borderRadius: 8, textAlign: 'center', opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}><Icon size={44} color={THEME.colors.goldLight} /></div>
                <div style={{ fontFamily: THEME.fonts.body, fontSize: 15, fontWeight: 800, letterSpacing: 2, color: THEME.colors.whiteOff }}>{label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </PunchPhoto>
  );
};

const MacroGauges_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const gdp = interpolate(frame, [15, 85], [0, 40], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exp = interpolate(frame, [45, 115], [0, 95], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const gauges = [
    { val: gdp, label: 'DU PIB CONGOLAIS (2024)', color: THEME.colors.gold },
    { val: exp, label: 'DES EXPORTATIONS (2024)', color: THEME.colors.redBright },
  ];

  return (
    <WipePanel direction="left">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ padding: '8px 22px', backgroundColor: 'rgba(178,34,34,0.28)', border: `1.5px solid ${THEME.colors.redBright}`, borderRadius: 4, fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 3, color: THEME.colors.whiteOff, marginBottom: 14 }}>
          ENSEMBLE DU SECTEUR MINIER (PAS LE COBALT SEUL)
        </div>
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 50px 0' }}>
          DÉPENDANCE MACROÉCONOMIQUE
        </h2>

        <div style={{ display: 'flex', gap: 86 }}>
          {gauges.map((g, i) => {
            const dash = (g.val / 100) * 283;
            return (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${g.color}`, borderRadius: 12, padding: '34px 52px' }}>
                <div style={{ position: 'relative', width: 220, height: 220 }}>
                  <svg width="220" height="220" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="45" stroke="rgba(255,255,255,0.12)" strokeWidth="9" fill="none" />
                    <circle cx="60" cy="60" r="45" stroke={g.color} strokeWidth="9" fill="none" strokeDasharray="283" strokeDashoffset={283 - dash} strokeLinecap="round" transform="rotate(-90 60 60)" />
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff }}>
                    ~{Math.round(g.val)}%
                  </div>
                </div>
                <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: g.color, marginTop: 20 }}>{g.label}</div>
              </div>
            );
          })}
        </div>
      </div>
      <SourceTag kind="DONNÉES" source="Ensemble du secteur minier et traitement (2024) — USGS" />
    </WipePanel>
  );
};

const BalanceSheet_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pros = ['POUVOIR DE NÉGOCIATION', 'SOUTIEN AUX PRIX', 'POIDS FACE AUX ACHETEURS'];
  const cons = ['USINES DE TRANSFORMATION', 'EMPLOIS QUALIFIÉS', 'REVENUS DES MINEURS'];

  return (
    <WipePanel direction="up">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 110px' }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.gold, marginBottom: 8 }}>BILAN</div>
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 46px 0' }}>
          UN LEVIER, PAS UNE SOLUTION COMPLÈTE
        </h2>
        <div style={{ display: 'flex', gap: 50, width: '100%', maxWidth: 1240 }}>
          <div style={{ flex: 1, backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${THEME.colors.gold}`, borderRadius: 10, padding: '32px 38px' }}>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 28, fontWeight: 900, color: THEME.colors.goldLight, marginBottom: 22 }}>LEVIERS ACQUIS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {pros.map((t, i) => {
                const p = spring({ frame: frame - (30 + i * 40), fps, config: { damping: 11, stiffness: 200 } });
                return (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: p, transform: `translateX(${(1 - p) * -20}px)` }}>
                    <CheckCircle2 size={26} color={THEME.colors.gold} />
                    <span style={{ fontFamily: THEME.fonts.body, fontSize: 17, fontWeight: 700, color: THEME.colors.whiteOff }}>{t}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ flex: 1, backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${THEME.colors.redBright}`, borderRadius: 10, padding: '32px 38px' }}>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 28, fontWeight: 900, color: THEME.colors.redBright, marginBottom: 22 }}>LIMITES STRUCTURELLES</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {cons.map((t, i) => {
                const p = spring({ frame: frame - (220 + i * 40), fps, config: { damping: 11, stiffness: 200 } });
                return (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: p, transform: `translateX(${(1 - p) * 20}px)` }}>
                    <XCircle size={26} color={THEME.colors.redBright} />
                    <span style={{ fontFamily: THEME.fonts.body, fontSize: 17, fontWeight: 700, color: THEME.colors.whiteOff }}>{t}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <SourceTag kind="SCHÉMA" source="Synthèse éditoriale — Épisode 01" />
    </WipePanel>
  );
};

const GlobeAndOutro_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroOp = interpolate(frame, [450, 485], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const globeOp = interpolate(frame, [440, 485], [1, 0.28], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const s = spring({ frame: frame - 455, fps, config: { damping: 11, stiffness: 180 } });

  return (
    <WipePanel direction="right">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ opacity: globeOp }}>
          <GlobeProjection size={820} startLon={-10} endLon={-34} lat={5} highlightChina highlightUSA />
        </div>

        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: outroOp, transform: `scale(${0.88 + 0.12 * s})` }}>
          <div style={{ backgroundColor: 'rgba(7,20,38,0.95)', border: `2px solid ${THEME.colors.gold}`, borderRadius: 8, padding: '36px 72px', textAlign: 'center', boxShadow: `0 0 60px ${THEME.colors.goldGlow}` }}>
            <h1 style={{ fontFamily: THEME.fonts.title, fontSize: 64, fontWeight: 900, color: THEME.colors.whiteOff, margin: 0, letterSpacing: 3 }}>
              LE GRAND ÉCHIQUIER <span style={{ color: THEME.colors.gold }}>AFRICAIN</span>
            </h1>
            <div style={{ width: 160, height: 2, backgroundColor: THEME.colors.gold, margin: '18px auto' }} />
            <p style={{ fontFamily: THEME.fonts.body, fontSize: 18, letterSpacing: 5, color: THEME.colors.goldLight, margin: 0, textTransform: 'uppercase' }}>
              Derrière les événements, les véritables enjeux
            </p>
          </div>
          <div style={{ marginTop: 32 }}>
            <KineticCallout bigText="ABONNEZ-VOUS" subText="SOURCES COMPLÈTES EN DESCRIPTION" accent="red" delay={470} />
          </div>
        </div>
      </div>
    </WipePanel>
  );
};

export const Ch07_V2: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />
      <EpisodeProgressBar chapterIndex={7} chapterName="LE PROCHAIN MOUVEMENT" globalStartPct={85.9} globalEndPct={100} />

      <Sequence from={0} durationInFrames={42}>
        <FlashChapter number="07" title="LE PROCHAIN MOUVEMENT" />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.5} />
      </Sequence>

      <Sequence from={42}>
        <Audio src={staticFile('assets/ep01/audio/ch7.wav')} />
      </Sequence>

      <Sequence from={42} durationInFrames={597}>
        <Challenge_V2 />
      </Sequence>
      <Sequence from={639} durationInFrames={555}>
        <MacroGauges_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={1194} durationInFrames={642}>
        <BalanceSheet_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={1836} durationInFrames={744}>
        <GlobeAndOutro_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>
    </div>
  );
};
