import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { AfricaMapBase } from '../../components/doc/AfricaMapBase';
import { SourceTag } from '../../components/doc/StatVisuals';
import { EpisodeProgressBar, KineticCallout, PunchPhoto, WipePanel } from '../../components/doc/DynamicKit';

// Durée V2 : 1280 frames (42.67s) — Hook immédiat à 00:00 (voix1 dès frame 12)
const HookCut1_Kamoto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 12, stiffness: 200 } });

  return (
    <PunchPhoto
      src="assets/ep01/photos/kamoto_mine.jpg"
      location="KOLWEZI, R.D. CONGO"
      credit="Martin Tuchscherer / Wikimedia (CC BY-SA 3.0)"
      mode="punch-in"
      darken={0.34}
    >
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 5, color: THEME.colors.goldLight, marginBottom: 10, opacity: s }}>
          LE GRAND ÉCHIQUIER AFRICAIN • ÉPISODE 01
        </div>
        <h1
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 74,
            fontWeight: 900,
            color: THEME.colors.whiteOff,
            margin: 0,
            letterSpacing: 3,
            transform: `scale(${0.86 + 0.14 * s})`,
            textShadow: `0 6px 32px rgba(0,0,0,0.9), 0 0 36px ${THEME.colors.goldGlow}`,
          }}
        >
          LE CONGO FERME LE <span style={{ color: THEME.colors.gold }}>ROBINET</span>
        </h1>
      </div>
    </PunchPhoto>
  );
};

const HookCut2_Detail: React.FC = () => (
  <WipePanel direction="left">
    <PunchPhoto
      src="assets/ep01/photos/open_pit_copper.jpg"
      location="EXTRACTION INDUSTRIELLE"
      credit="Jet6581 / Wikimedia (CC BY-SA 3.0)"
      mode="crop-detail"
      objectPosition="55% 40%"
      darken={0.32}
    >
      <div style={{ position: 'absolute', left: 86, top: '50%', transform: 'translateY(-50%)' }}>
        <KineticCallout eyebrow="RESSOURCE CRITIQUE" bigText="27 Co" subText="APPROVISIONNEMENT MONDIAL" accent="gold" delay={6} align="left" />
      </div>
    </PunchPhoto>
  </WipePanel>
);

const HookCut3_Stamp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampFrame = frame - 26;
  const stampSpring = stampFrame >= 0 ? spring({ frame: stampFrame, fps, config: { damping: 9, stiffness: 260 } }) : 0;

  return (
    <WipePanel direction="up">
      <PunchPhoto
        src="assets/ep01/photos/kamoto_mine.jpg"
        location="MINE DE KAMOTO, KOLWEZI (RDC)"
        credit="Martin Tuchscherer / Wikimedia (CC BY-SA 3.0)"
        mode="punch-out"
        objectPosition="65% 40%"
        tint="red"
        darken={0.42}
        shakeOnFrame={26}
      >
        {stampFrame >= 0 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                transform: `scale(${interpolate(stampSpring, [0, 1], [1.9, 1])}) rotate(-5deg)`,
                opacity: Math.min(1, stampSpring * 1.5),
                border: `5px solid ${THEME.colors.redBright}`,
                backgroundColor: 'rgba(7, 20, 38, 0.92)',
                padding: '26px 56px',
                borderRadius: 8,
                textAlign: 'center',
                boxShadow: `0 0 60px ${THEME.colors.redGlow}`,
              }}
            >
              <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 800, letterSpacing: 5, color: THEME.colors.goldLight, marginBottom: 6 }}>
                30 NOVEMBRE 2026
              </div>
              <div style={{ fontFamily: THEME.fonts.title, fontSize: 58, fontWeight: 900, color: THEME.colors.redBright, letterSpacing: 3 }}>
                EXPORTATIONS SUSPENDUES
              </div>
            </div>
          </div>
        )}
      </PunchPhoto>
    </WipePanel>
  );
};

const MapBlocked_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 12, fps, config: { damping: 12, stiffness: 180 } });

  return (
    <WipePanel direction="right">
      <AfricaMapBase startScale={0.86} endScale={1.45} endPanX={125} showBlockedExports={true} />
      <div
        style={{
          position: 'absolute',
          left: 84,
          top: '50%',
          transform: `translateY(-50%) scale(${0.85 + 0.15 * p})`,
          opacity: p,
          backgroundColor: 'rgba(7, 20, 38, 0.92)',
          borderLeft: `5px solid ${THEME.colors.redBright}`,
          padding: '26px 34px',
          borderRadius: '0 8px 8px 0',
        }}
      >
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 6 }}>
          ARECOMS • BLOCAGE TOTAL
        </div>
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 52, fontWeight: 900, color: THEME.colors.whiteOff }}>
          R.D. CONGO
        </div>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 14, fontWeight: 700, letterSpacing: 2, color: THEME.colors.goldLight, marginTop: 10 }}>
          INDUSTRIEL &amp; ARTISANAL CONCERNÉS
        </div>
      </div>
      <SourceTag kind="CARTE" source="ARECOMS ; Reuters (23 nov. & 2 déc. 2026)" />
    </WipePanel>
  );
};

const PortBlock_V2: React.FC = () => (
  <WipePanel direction="left">
    <PunchPhoto
      src="assets/ep01/photos/container_port.jpg"
      location="FLUX D’EXPORTATION"
      credit="John Fielding / Wikimedia (CC BY 2.0)"
      mode="pan-fast-right"
      darken={0.38}
    >
      <div style={{ position: 'absolute', right: 86, top: 100 }}>
        <KineticCallout eyebrow="JUSQU'À NOUVEL ORDRE" bigText="ARRÊT NET" subText="SORTIES DE COBALT BLOQUÉES" accent="red" delay={8} align="right" />
      </div>
    </PunchPhoto>
  </WipePanel>
);

const SplitQuestion_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const qPop = spring({ frame: frame - 35, fps, config: { damping: 12, stiffness: 190 } });

  return (
    <WipePanel direction="up">
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '50%', overflow: 'hidden', borderRight: `3px solid ${THEME.colors.gold}` }}>
        <PunchPhoto
          src="assets/ep01/photos/open_pit_copper.jpg"
          location="MINES INDUSTRIELLES"
          credit="Jet6581 / Wikimedia (CC BY-SA 3.0)"
          mode="punch-in"
          darken={0.38}
        />
      </div>
      <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '50%', overflow: 'hidden' }}>
        <PunchPhoto
          src="assets/ep01/photos/artisanal_drc.jpg"
          location="MINES ARTISANALES"
          credit="Julien Harneis / Wikimedia (CC BY-SA 2.0)"
          mode="punch-in"
          darken={0.38}
        />
      </div>

      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
        <div
          style={{
            transform: `scale(${0.75 + 0.25 * qPop})`,
            opacity: qPop,
            backgroundColor: 'rgba(7, 20, 38, 0.95)',
            border: `2px solid ${THEME.colors.gold}`,
            padding: '26px 54px',
            borderRadius: 8,
            textAlign: 'center',
            boxShadow: `0 0 60px rgba(0,0,0,0.95)`,
          }}
        >
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 8 }}>
            L’ENJEU CENTRAL
          </div>
          <div style={{ fontFamily: THEME.fonts.title, fontSize: 44, fontWeight: 900, color: THEME.colors.goldLight, letterSpacing: 2 }}>
            RICHESSE <span style={{ color: THEME.colors.redBright }}>→</span> POUVOIR ?
          </div>
        </div>
      </div>
    </WipePanel>
  );
};

export const Ch01_V2: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />
      <EpisodeProgressBar chapterIndex={1} chapterName="LE COUP DE THÉÂTRE" globalStartPct={0} globalEndPct={7} />

      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('assets/ep01/audio/sfx_chapter.wav')} volume={0.65} />
      </Sequence>
      <Sequence from={12}>
        <Audio src={staticFile('assets/ep01/audio/ch1.wav')} />
      </Sequence>

      {/* Micro-coupes ultra rythmées (3–6s sur l'intro) */}
      <Sequence from={0} durationInFrames={130}>
        <HookCut1_Kamoto />
      </Sequence>
      <Sequence from={130} durationInFrames={115}>
        <HookCut2_Detail />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={215} durationInFrames={32}>
        <Audio src={staticFile('assets/ep01/audio/sfx_riser.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={245} durationInFrames={145}>
        <HookCut3_Stamp />
      </Sequence>
      <Sequence from={271} durationInFrames={20}>
        <Audio src={staticFile('assets/ep01/audio/sfx_stamp.wav')} volume={0.7} />
      </Sequence>

      <Sequence from={390} durationInFrames={290}>
        <MapBlocked_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={680} durationInFrames={200}>
        <PortBlock_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={880} durationInFrames={400}>
        <SplitQuestion_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
    </div>
  );
};
