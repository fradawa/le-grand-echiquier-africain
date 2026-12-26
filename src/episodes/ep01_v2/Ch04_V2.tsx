import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Factory, Pickaxe, BatteryCharging, ArrowRight } from 'lucide-react';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { SourceTag } from '../../components/doc/StatVisuals';
import { EpisodeProgressBar, FlashChapter, KineticCallout, PunchPhoto, WipePanel } from '../../components/doc/DynamicKit';
import { buildArcPath, worldCountries, worldGraticulePath, worldPoints, worldSpherePath } from '../../utils/geoData';

// Durée V2 : 3800 frames (126.67s) — 42f FlashChapter + 3744f ch4.wav + 14f respiration
const ValueChain_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pan = interpolate(frame, [0, 543], [35, -35]);

  const stages = [
    { Icon: Pickaxe, step: '01', title: 'EXTRACTION', tag: '$', color: THEME.colors.gold, delay: 12 },
    { Icon: Factory, step: '02', title: 'RAFFINAGE', tag: '$$', color: THEME.colors.redBright, delay: 85 },
    { Icon: BatteryCharging, step: '03', title: 'BATTERIES', tag: '$$$', color: THEME.colors.goldLight, delay: 155 },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateX(${pan}px)` }}>
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 10 }}>
        CHAÎNE DE VALEUR
      </div>
      <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 52, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 68px 0' }}>
        EXTRAIRE ≠ TRANSFORMER
      </h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: 38 }}>
        {stages.map((st, i) => {
          const p = spring({ frame: frame - st.delay, fps, config: { damping: 11, stiffness: 200 } });
          return (
            <React.Fragment key={i}>
              <div style={{ width: 330, padding: '36px 26px', backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${st.color}`, borderRadius: 10, textAlign: 'center', opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
                <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, color: st.color, letterSpacing: 3, marginBottom: 14 }}>ÉTAPE {st.step}</div>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}><st.Icon size={54} color={st.color} /></div>
                <div style={{ fontFamily: THEME.fonts.title, fontSize: 28, fontWeight: 900, color: THEME.colors.whiteOff }}>{st.title}</div>
                <div style={{ fontFamily: THEME.fonts.title, fontSize: 26, fontWeight: 900, color: st.color, marginTop: 8 }}>{st.tag}</div>
              </div>
              {i < 2 && <ArrowRight size={38} color={THEME.colors.gold} style={{ opacity: p }} />}
            </React.Fragment>
          );
        })}
      </div>
      <SourceTag kind="SCHÉMA" source="Chaîne de valeur mondiale — Cobalt Institute" />
    </div>
  );
};

const ExtractionVsRefining_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drcP = spring({ frame: frame - 15, fps, config: { damping: 12, stiffness: 180 } });
  const chinaP = spring({ frame: frame - 90, fps, config: { damping: 12, stiffness: 180 } });
  const flowP = interpolate(frame, [50, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dashOffset = -(frame * 2.8);

  const kol = worldPoints.kolwezi;
  const sha = worldPoints.shanghai;

  return (
    <WipePanel direction="left">
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ opacity: 0.78 }}>
        <path d={worldSpherePath} fill="rgba(4,12,24,0.6)" stroke="rgba(212,175,55,0.12)" />
        <path d={worldGraticulePath} fill="none" stroke="rgba(212,175,55,0.05)" />
        {worldCountries.map((c) => {
          let fill = '#0B1D36';
          if (c.id === '180') fill = THEME.colors.gold;
          if (c.id === '156') fill = THEME.colors.red;
          return <path key={c.id} d={c.d} fill={fill} stroke="rgba(212,175,55,0.18)" strokeWidth="0.6" />;
        })}
        <path d={buildArcPath(kol, sha, -95)} fill="none" stroke={THEME.colors.redBright} strokeWidth="4" strokeDasharray="10 7" strokeDashoffset={dashOffset} opacity={flowP} />
      </svg>

      <div style={{ position: 'absolute', bottom: 92, left: 110, right: 110, display: 'flex', justifyContent: 'space-between', gap: 56 }}>
        <div style={{ flex: 1, transform: `scale(${0.85 + 0.15 * drcP})`, opacity: drcP, backgroundColor: 'rgba(7,20,38,0.95)', border: `2px solid ${THEME.colors.gold}`, borderRadius: 8, padding: '26px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 800, letterSpacing: 3, color: THEME.colors.goldLight }}>EXTRACTION (2025)</div>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 38, fontWeight: 900, color: THEME.colors.whiteOff }}>R.D. CONGO</div>
          </div>
          <div style={{ fontFamily: THEME.fonts.title, fontSize: 72, fontWeight: 900, color: THEME.colors.gold }}>~73%</div>
        </div>

        <div style={{ flex: 1, transform: `scale(${0.85 + 0.15 * chinaP})`, opacity: chinaP, backgroundColor: 'rgba(7,20,38,0.95)', border: `2px solid ${THEME.colors.redBright}`, borderRadius: 8, padding: '26px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 800, letterSpacing: 3, color: THEME.colors.redBright }}>RAFFINAGE (2025)</div>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 38, fontWeight: 900, color: THEME.colors.whiteOff }}>CHINE</div>
          </div>
          <div style={{ fontFamily: THEME.fonts.title, fontSize: 72, fontWeight: 900, color: THEME.colors.redBright }}>~78,6%</div>
        </div>
      </div>

      <SourceTag kind="DONNÉES" source="Cobalt Institute & Benchmark Mineral Intelligence (2025)" />
    </WipePanel>
  );
};

const DealUSA_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = spring({ frame: frame - 20, fps, config: { damping: 12, stiffness: 190 } });
  const s2 = spring({ frame: frame - 180, fps, config: { damping: 12, stiffness: 190 } });
  const s3 = spring({ frame: frame - 410, fps, config: { damping: 11, stiffness: 210 } });

  return (
    <WipePanel direction="up">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 56, padding: '0 88px' }}>
        <div style={{ width: 620, height: 480, borderRadius: 10, overflow: 'hidden', border: `2px solid ${THEME.colors.border}`, position: 'relative' }}>
          <PunchPhoto src="assets/ep01/photos/benguela_rail.jpg" location="INFRASTRUCTURES DE TRANSPORT" credit="David Stanley / Wikimedia (CC BY 2.0)" mode="pan-fast-right" darken={0.22} />
        </div>

        <div style={{ flex: 1, maxWidth: 740, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.gold }}>DÉCEMBRE 2025</div>
            <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff, margin: '6px 0 0 0' }}>ACCORD RDC — ÉTATS-UNIS</h2>
          </div>

          <div style={{ opacity: s1, transform: `translateX(${(1 - s1) * 40}px)`, backgroundColor: 'rgba(7,20,38,0.92)', borderLeft: `5px solid ${THEME.colors.gold}`, padding: '18px 26px' }}>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 25, fontWeight: 900, color: THEME.colors.goldLight }}>DROIT DE PREMIÈRE OFFRE</div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, color: THEME.colors.grayMuted, marginTop: 4 }}>Sur certains projets stratégiques désignés</div>
          </div>

          <div style={{ opacity: s2, transform: `translateX(${(1 - s2) * 40}px)`, backgroundColor: 'rgba(7,20,38,0.92)', borderLeft: `5px solid ${THEME.colors.gold}`, padding: '18px 26px' }}>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 25, fontWeight: 900, color: THEME.colors.goldLight }}>ACCÈS &amp; INFRASTRUCTURES</div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, color: THEME.colors.grayMuted, marginTop: 4 }}>Corridors miniers &amp; minerais critiques</div>
          </div>

          <div style={{ opacity: s3, transform: `scale(${0.85 + 0.15 * s3})`, backgroundColor: 'rgba(178,34,34,0.28)', border: `2px solid ${THEME.colors.redBright}`, padding: '16px 24px', borderRadius: 6, fontFamily: THEME.fonts.body, fontSize: 15, fontWeight: 800, letterSpacing: 1.5, color: THEME.colors.whiteOff }}>
            PRÉCISION : AUCUN TRANSFERT DE PROPRIÉTÉ
          </div>
        </div>
      </div>
      <SourceTag kind="ARCHIVE" source="Accord stratégique RDC–États-Unis (déc. 2025)" />
    </WipePanel>
  );
};

const WorldRivalry_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const dashOffset = -(frame * 3);
  const kol = worldPoints.kolwezi;
  const sha = worldPoints.shanghai;
  const was = worldPoints.washington;

  return (
    <WipePanel direction="right">
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <path d={worldSpherePath} fill="rgba(4,12,24,0.6)" stroke="rgba(212,175,55,0.12)" />
        <path d={worldGraticulePath} fill="none" stroke="rgba(212,175,55,0.05)" />
        {worldCountries.map((c) => {
          let fill = '#0B1D36';
          if (c.id === '180') fill = THEME.colors.gold;
          if (c.id === '156') fill = THEME.colors.red;
          if (c.id === '840') fill = 'rgba(212,175,55,0.52)';
          return <path key={c.id} d={c.d} fill={fill} stroke="rgba(212,175,55,0.16)" strokeWidth="0.6" />;
        })}
        <path d={buildArcPath(kol, sha, -90)} fill="none" stroke={THEME.colors.redBright} strokeWidth="3.8" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <path d={buildArcPath(kol, was, -110)} fill="none" stroke={THEME.colors.goldLight} strokeWidth="3.8" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <circle cx={kol[0]} cy={kol[1]} r="8" fill={THEME.colors.goldLight} />
        <circle cx={sha[0]} cy={sha[1]} r="7" fill={THEME.colors.redBright} />
        <circle cx={was[0]} cy={was[1]} r="7" fill={THEME.colors.gold} />
      </svg>
      <div style={{ position: 'absolute', top: 56, left: 84 }}>
        <KineticCallout eyebrow="RAPPORT DE FORCE" bigText="CHINE vs USA" subText="LA RDC AU CENTRE DU JEU" accent="gold" delay={10} align="left" />
      </div>
      <SourceTag kind="CARTE" source="Concurrence stratégique mondiale" />
    </WipePanel>
  );
};

export const Ch04_V2: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />
      <EpisodeProgressBar chapterIndex={4} chapterName="L’ÉCHIQUIER INDUSTRIEL" globalStartPct={36.3} globalEndPct={57} />

      <Sequence from={0} durationInFrames={42}>
        <FlashChapter number="04" title="L’ÉCHIQUIER INDUSTRIEL" />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.5} />
      </Sequence>

      <Sequence from={42}>
        <Audio src={staticFile('assets/ep01/audio/ch4.wav')} />
      </Sequence>

      <Sequence from={42} durationInFrames={543}>
        <ValueChain_V2 />
      </Sequence>
      <Sequence from={585} durationInFrames={789}>
        <ExtractionVsRefining_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={675} durationInFrames={10}><Audio src={staticFile('assets/ep01/audio/sfx_tick.wav')} volume={0.45} /></Sequence>

      {/* Pékin -> Kamoto -> Usine en coupes rapides */}
      <Sequence from={1374} durationInFrames={240}>
        <WipePanel direction="left">
          <PunchPhoto src="assets/ep01/photos/beijing_skyline.jpg" location="PÉKIN (CHINE)" credit="N509FZ / Wikimedia (CC BY-SA 4.0)" mode="punch-in" darken={0.34}>
            <div style={{ position: 'absolute', left: 84, top: 88 }}>
              <KineticCallout eyebrow="INFLUENCE INDUSTRIELLE" bigText="PÉKIN" subText="CONTRÔLE DES CHAÎNES" accent="red" delay={6} align="left" />
            </div>
          </PunchPhoto>
        </WipePanel>
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={1614} durationInFrames={366}>
        <WipePanel direction="right">
          <PunchPhoto src="assets/ep01/photos/kamoto_mine.jpg" location="KATANGA (RDC)" credit="Martin Tuchscherer / Wikimedia (CC BY-SA 3.0)" mode="pan-fast-right" darken={0.34}>
            <div style={{ position: 'absolute', left: 84, top: 88 }}>
              <KineticCallout eyebrow="COBALT INSTITUTE (2025)" bigText="CMOC" subText="1er PRODUCTEUR MONDIAL" accent="red" delay={12} align="left" />
            </div>
          </PunchPhoto>
        </WipePanel>
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>

      <Sequence from={1980} durationInFrames={420}>
        <WipePanel direction="left">
          <PunchPhoto src="assets/ep01/photos/capitol_dc.jpg" location="WASHINGTON D.C." credit="Martin Falbisoner / Wikimedia (CC BY-SA 3.0)" mode="punch-out" darken={0.32}>
            <div style={{ position: 'absolute', left: 84, top: 88 }}>
              <KineticCallout eyebrow="OFFENSIVE AMÉRICAINE" bigText="WASHINGTON" subText="SÉCURISER L’ACCÈS" accent="gold" delay={10} align="left" />
            </div>
          </PunchPhoto>
        </WipePanel>
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>

      <Sequence from={2400} durationInFrames={849}>
        <DealUSA_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>

      <Sequence from={3249} durationInFrames={551}>
        <WorldRivalry_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
    </div>
  );
};
