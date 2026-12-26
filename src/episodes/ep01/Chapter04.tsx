import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Factory, Pickaxe, BatteryCharging, ArrowRight } from 'lucide-react';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { ChapterTitle } from '../../components/doc/ChapterTitle';
import { PhotoKenBurns } from '../../components/doc/PhotoKenBurns';
import { SourceTag } from '../../components/doc/StatVisuals';
import {
  buildArcPath,
  worldCountries,
  worldGraticulePath,
  worldPoints,
  worldSpherePath,
} from '../../utils/geoData';

// Durée totale : 3835 frames (127.83s) — 75f carton + 3744f voix4.wav + 16f respiration
const Scene4A_ValueChain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [531, 543], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const stages = [
    { Icon: Pickaxe, step: '01', title: 'EXTRACTION', tag: 'MATIÈRE BRUTE', color: THEME.colors.gold, delay: 15 },
    { Icon: Factory, step: '02', title: 'RAFFINAGE', tag: 'TRANSFORMATION', color: THEME.colors.redBright, delay: 90 },
    { Icon: BatteryCharging, step: '03', title: 'BATTERIES & TECH', tag: 'HAUTE VALEUR ($)', color: THEME.colors.goldLight, delay: 165 },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: fadeIn * fadeOut }}>
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 700, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 10 }}>
        CHAÎNE DE VALEUR MONDIALE
      </div>
      <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 50, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 70px 0' }}>
        EXTRAIRE ≠ TRANSFORMER
      </h2>

      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        {stages.map((st, idx) => {
          const p = spring({ frame: frame - st.delay, fps, config: { damping: 14 } });
          return (
            <React.Fragment key={idx}>
              <div
                style={{
                  width: 340,
                  padding: '38px 28px',
                  backgroundColor: 'rgba(7, 20, 38, 0.92)',
                  border: `2px solid ${st.color}`,
                  borderRadius: 10,
                  textAlign: 'center',
                  opacity: p,
                  transform: `translateY(${(1 - p) * 28}px)`,
                  boxShadow: `0 20px 50px rgba(0,0,0,0.75)`,
                }}
              >
                <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, color: st.color, letterSpacing: 3, marginBottom: 18 }}>
                  ÉTAPE {st.step}
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
                  <st.Icon size={56} color={st.color} strokeWidth={1.6} />
                </div>
                <div style={{ fontFamily: THEME.fonts.title, fontSize: 28, fontWeight: 900, color: THEME.colors.whiteOff, marginBottom: 8 }}>
                  {st.title}
                </div>
                <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 700, letterSpacing: 2, color: THEME.colors.grayMuted }}>
                  {st.tag}
                </div>
              </div>
              {idx < 2 && <ArrowRight size={38} color={THEME.colors.gold} style={{ opacity: p }} />}
            </React.Fragment>
          );
        })}
      </div>
      <SourceTag kind="SCHÉMA" source="Chaîne de valeur du cobalt — Cobalt Institute" />
    </div>
  );
};

const Scene4B_ExtractionVsRefining: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [777, 789], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const drcVal = interpolate(frame, [20, 90], [0, 73], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const chinaVal = interpolate(frame, [80, 160], [0, 78.6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const kol = worldPoints.kolwezi;
  const sha = worldPoints.shanghai;
  const arcChina = buildArcPath(kol, sha, -95);
  const flowP = interpolate(frame, [60, 180], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeIn * fadeOut }}>
      {/* Carte mondiale réelle en arrière-plan */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ opacity: 0.72 }}>
        <path d={worldSpherePath} fill="rgba(4,12,24,0.6)" stroke="rgba(212,175,55,0.12)" />
        <path d={worldGraticulePath} fill="none" stroke="rgba(212,175,55,0.05)" />
        {worldCountries.map((c) => {
          let fill = '#0B1D36';
          if (c.id === '180') fill = THEME.colors.gold;
          if (c.id === '156') fill = THEME.colors.red;
          return <path key={c.id} d={c.d} fill={fill} stroke="rgba(212,175,55,0.18)" strokeWidth="0.6" />;
        })}
        <path
          d={arcChina}
          fill="none"
          stroke={THEME.colors.redBright}
          strokeWidth="4"
          pathLength={100}
          strokeDasharray={`${flowP * 100} 100`}
        />
      </svg>

      {/* Deux blocs géants en vis-à-vis en bas */}
      <div
        style={{
          position: 'absolute',
          bottom: 95,
          left: 120,
          right: 120,
          display: 'flex',
          justifyContent: 'space-between',
          gap: 60,
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(7, 20, 38, 0.94)',
            border: `2px solid ${THEME.colors.gold}`,
            borderRadius: 8,
            padding: '28px 38px',
          }}
        >
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 700, letterSpacing: 3, color: THEME.colors.goldLight }}>
            EXTRACTION MINIÈRE (2025)
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8 }}>
            <span style={{ fontFamily: THEME.fonts.title, fontSize: 40, fontWeight: 900, color: THEME.colors.whiteOff }}>R.D. CONGO</span>
            <span style={{ fontFamily: THEME.fonts.title, fontSize: 66, fontWeight: 900, color: THEME.colors.gold }}>~{Math.round(drcVal)}%</span>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(7, 20, 38, 0.94)',
            border: `2px solid ${THEME.colors.redBright}`,
            borderRadius: 8,
            padding: '28px 38px',
          }}
        >
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 700, letterSpacing: 3, color: THEME.colors.redBright }}>
            COBALT RAFFINÉ (2025)
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8 }}>
            <span style={{ fontFamily: THEME.fonts.title, fontSize: 40, fontWeight: 900, color: THEME.colors.whiteOff }}>CHINE</span>
            <span style={{ fontFamily: THEME.fonts.title, fontSize: 66, fontWeight: 900, color: THEME.colors.redBright }}>~{chinaVal.toFixed(1).replace('.', ',')}%</span>
          </div>
        </div>
      </div>

      <SourceTag kind="DONNÉES" source="Cobalt Institute & Benchmark Mineral Intelligence (2025)" />
    </div>
  );
};

const Scene4C_BeijingAndCMOC: React.FC = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={300}>
        <PhotoKenBurns
          src="assets/ep01/photos/beijing_skyline.jpg"
          location="PÉKIN (CHINE)"
          credit="N509FZ / Wikimedia (CC BY-SA 4.0)"
          direction="zoom-in"
          darken={0.34}
        >
          <div style={{ position: 'absolute', left: 84, top: 88, backgroundColor: 'rgba(7,20,38,0.9)', borderLeft: `4px solid ${THEME.colors.redBright}`, padding: '18px 28px' }}>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 800, letterSpacing: 3, color: THEME.colors.redBright }}>PRÉSENCE INDUSTRIELLE</div>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 38, fontWeight: 900, color: THEME.colors.whiteOff }}>ACTEURS CHINOIS EN RDC</div>
          </div>
        </PhotoKenBurns>
      </Sequence>

      <Sequence from={300} durationInFrames={306}>
        <PhotoKenBurns
          src="assets/ep01/photos/kamoto_mine.jpg"
          location="BASSIN MINIER DU KATANGA (RDC)"
          credit="Martin Tuchscherer / Wikimedia (CC BY-SA 3.0)"
          direction="pan-right"
          darken={0.34}
        >
          <div style={{ position: 'absolute', left: 84, top: 88, backgroundColor: 'rgba(7,20,38,0.92)', borderLeft: `4px solid ${THEME.colors.redBright}`, padding: '20px 30px' }}>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 800, letterSpacing: 3, color: THEME.colors.redBright }}>COBALT INSTITUTE (2025)</div>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 38, fontWeight: 900, color: THEME.colors.whiteOff }}>GROUPE CMOC</div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 15, fontWeight: 700, color: THEME.colors.goldLight, marginTop: 6 }}>1er PRODUCTEUR MONDIAL DE COBALT</div>
          </div>
        </PhotoKenBurns>
      </Sequence>
    </>
  );
};

const Scene4D_Washington: React.FC = () => {
  return (
    <PhotoKenBurns
      src="assets/ep01/photos/capitol_dc.jpg"
      location="WASHINGTON D.C. (ÉTATS-UNIS)"
      credit="Martin Falbisoner / Wikimedia (CC BY-SA 3.0)"
      direction="zoom-out"
      darken={0.32}
    >
      <div style={{ position: 'absolute', left: 84, top: 88, backgroundColor: 'rgba(7,20,38,0.9)', borderLeft: `4px solid ${THEME.colors.gold}`, padding: '20px 30px' }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 800, letterSpacing: 3, color: THEME.colors.gold }}>OFFENSIVE DIPLOMATIQUE</div>
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 40, fontWeight: 900, color: THEME.colors.whiteOff }}>WASHINGTON SÉCURISE L’ACCÈS</div>
      </div>
    </PhotoKenBurns>
  );
};

const Scene4E_DealDec2025: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [837, 849], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const p1 = spring({ frame: frame - 25, fps, config: { damping: 14 } });
  const p2 = spring({ frame: frame - 180, fps, config: { damping: 14 } });
  const p3 = spring({ frame: frame - 420, fps, config: { damping: 12 } });

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 60, padding: '0 90px', opacity: fadeIn * fadeOut }}>
      {/* Photo Benguela / Corridor à droite */}
      <div style={{ width: 640, height: 500, borderRadius: 10, overflow: 'hidden', border: `2px solid ${THEME.colors.border}`, position: 'relative', boxShadow: '0 25px 60px rgba(0,0,0,0.8)' }}>
        <PhotoKenBurns
          src="assets/ep01/photos/benguela_rail.jpg"
          location="INFRASTRUCTURES DE TRANSPORT"
          credit="David Stanley / Wikimedia (CC BY 2.0)"
          direction="zoom-in"
          darken={0.22}
          fadeInFrames={0}
          fadeOutFrames={0}
        />
      </div>

      {/* Fiche Accord diplomatique épurée à gauche */}
      <div style={{ flex: 1, maxWidth: 740, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div>
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.gold }}>
            PARTENARIAT STRATÉGIQUE • DÉCEMBRE 2025
          </div>
          <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff, margin: '8px 0 0 0' }}>
            ACCORD RDC — ÉTATS-UNIS
          </h2>
        </div>

        <div style={{ opacity: p1, backgroundColor: 'rgba(7,20,38,0.92)', borderLeft: `4px solid ${THEME.colors.gold}`, padding: '20px 26px', borderRadius: '0 6px 6px 0' }}>
          <div style={{ fontFamily: THEME.fonts.title, fontSize: 24, fontWeight: 800, color: THEME.colors.goldLight }}>
            DROIT DE PREMIÈRE OFFRE
          </div>
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 14, color: THEME.colors.grayMuted, marginTop: 4 }}>
            Pour des investisseurs américains sur certains projets stratégiques désignés
          </div>
        </div>

        <div style={{ opacity: p2, backgroundColor: 'rgba(7,20,38,0.92)', borderLeft: `4px solid ${THEME.colors.gold}`, padding: '20px 26px', borderRadius: '0 6px 6px 0' }}>
          <div style={{ fontFamily: THEME.fonts.title, fontSize: 24, fontWeight: 800, color: THEME.colors.goldLight }}>
            INFRASTRUCTURES & MINERAIS CRITIQUES
          </div>
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 14, color: THEME.colors.grayMuted, marginTop: 4 }}>
            Facilitation du transport et accès sécurisé
          </div>
        </div>

        <div style={{ opacity: p3, backgroundColor: 'rgba(178,34,34,0.22)', border: `1.5px solid ${THEME.colors.redBright}`, padding: '16px 24px', borderRadius: 6, fontFamily: THEME.fonts.body, fontSize: 15, fontWeight: 800, letterSpacing: 1.5, color: THEME.colors.whiteOff }}>
          PRÉCISION : AUCUN TRANSFERT DE PROPRIÉTÉ DES RESSOURCES
        </div>
      </div>

      <SourceTag kind="ARCHIVE" source="Texte officiel de l’accord RDC–États-Unis (déc. 2025)" />
    </div>
  );
};

const Scene4F_StrategicRivalry: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [538, 553], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dashOffset = -(frame * 2.5);

  const kol = worldPoints.kolwezi;
  const sha = worldPoints.shanghai;
  const was = worldPoints.washington;

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeIn * fadeOut }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <path d={worldSpherePath} fill="rgba(4,12,24,0.6)" stroke="rgba(212,175,55,0.12)" />
        <path d={worldGraticulePath} fill="none" stroke="rgba(212,175,55,0.05)" />
        {worldCountries.map((c) => {
          let fill = '#0B1D36';
          if (c.id === '180') fill = THEME.colors.gold;
          if (c.id === '156') fill = THEME.colors.red;
          if (c.id === '840') fill = 'rgba(212,175,55,0.5)';
          return <path key={c.id} d={c.d} fill={fill} stroke="rgba(212,175,55,0.16)" strokeWidth="0.6" />;
        })}
        <path d={buildArcPath(kol, sha, -90)} fill="none" stroke={THEME.colors.redBright} strokeWidth="3.5" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <path d={buildArcPath(kol, was, -110)} fill="none" stroke={THEME.colors.goldLight} strokeWidth="3.5" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <circle cx={kol[0]} cy={kol[1]} r="7" fill={THEME.colors.goldLight} />
        <circle cx={sha[0]} cy={sha[1]} r="7" fill={THEME.colors.redBright} />
        <circle cx={was[0]} cy={was[1]} r="7" fill={THEME.colors.gold} />
      </svg>

      <div style={{ position: 'absolute', top: 56, left: 86, backgroundColor: 'rgba(7,20,38,0.9)', borderLeft: `4px solid ${THEME.colors.gold}`, padding: '16px 26px' }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 700, letterSpacing: 3, color: THEME.colors.redBright }}>GÉOPOLITIQUE</div>
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 36, fontWeight: 900, color: THEME.colors.whiteOff }}>CONCURRENCE DES GRANDES PUISSANCES</div>
      </div>

      <SourceTag kind="CARTE" source="RDC au centre des chaînes d’approvisionnement" />
    </div>
  );
};

export const Chapter04: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />

      <Sequence from={0} durationInFrames={75}>
        <ChapterTitle number="04" title="L’ÉCHIQUIER INDUSTRIEL" subtitle="LA BATAILLE DE LA TRANSFORMATION" />
        <Audio src={staticFile('assets/ep01/audio/sfx_chapter.wav')} volume={0.7} />
      </Sequence>

      <Sequence from={75}>
        <Audio src={staticFile('assets/ep01/audio/ch4.wav')} />
      </Sequence>

      <Sequence from={75} durationInFrames={543}>
        <Scene4A_ValueChain />
      </Sequence>
      <Sequence from={618} durationInFrames={789}>
        <Scene4B_ExtractionVsRefining />
      </Sequence>
      <Sequence from={1407} durationInFrames={606}>
        <Scene4C_BeijingAndCMOC />
      </Sequence>
      <Sequence from={2013} durationInFrames={420}>
        <Scene4D_Washington />
      </Sequence>
      <Sequence from={2433} durationInFrames={849}>
        <Scene4E_DealDec2025 />
      </Sequence>
      <Sequence from={3282} durationInFrames={553}>
        <Scene4F_StrategicRivalry />
      </Sequence>
    </div>
  );
};
