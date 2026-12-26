import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { PhotoKenBurns } from '../../components/doc/PhotoKenBurns';
import { AfricaMapBase } from '../../components/doc/AfricaMapBase';
import { SourceTag } from '../../components/doc/StatVisuals';

// Durée totale : 1360 frames (45.33s) — 90f générique + 1254f voix1.wav + 16f respiration
const IntroOpening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const fadeOut = interpolate(frame, [76, 90], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fadeOut,
        zIndex: 5,
      }}
    >
      <div style={{ transform: `scale(${s})`, marginBottom: 20 }}>
        <svg width="96" height="96" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="46" stroke={THEME.colors.gold} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.8" />
          <path
            d="M32 78H68M36 78L40 68H60L64 78M42 68V48L35 44V34L45 22H55L65 30V48L58 54V68"
            stroke={THEME.colors.gold}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="rgba(212, 175, 55, 0.16)"
          />
          <circle cx="50" cy="36" r="3.5" fill={THEME.colors.redBright} />
        </svg>
      </div>
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 5, color: THEME.colors.redBright, marginBottom: 12 }}>
        LE GRAND ÉCHIQUIER AFRICAIN • ÉPISODE 01
      </div>
      <h1
        style={{
          fontFamily: THEME.fonts.title,
          fontSize: 66,
          fontWeight: 900,
          color: THEME.colors.whiteOff,
          margin: 0,
          letterSpacing: 3,
          textShadow: `0 4px 30px rgba(0,0,0,0.85), 0 0 30px ${THEME.colors.goldGlow}`,
        }}
      >
        LE CONGO FERME LE <span style={{ color: THEME.colors.gold }}>ROBINET</span>
      </h1>
    </div>
  );
};

const Scene1A_KamotoStamp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Le tampon frappe à frame 185 (~6.1s dans voix1, au moment de "en suspendant les exportations de cobalt")
  const stampFrame = frame - 185;
  const stampVisible = stampFrame >= 0;
  const stampScale = stampVisible
    ? spring({ frame: stampFrame, fps, config: { damping: 10, mass: 0.6 } })
    : 0;

  return (
    <PhotoKenBurns
      src="assets/ep01/photos/kamoto_mine.jpg"
      location="MINE DE KAMOTO, KOLWEZI (RDC)"
      credit="Martin Tuchscherer / Wikimedia (CC BY-SA 3.0)"
      direction="zoom-in"
      tint="navy"
      darken={0.32}
    >
      {stampVisible && (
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
              transform: `scale(${interpolate(stampScale, [0, 1], [1.6, 1])}) rotate(-5deg)`,
              opacity: Math.min(1, stampScale * 1.4),
              border: `5px solid ${THEME.colors.redBright}`,
              backgroundColor: 'rgba(7, 20, 38, 0.88)',
              padding: '24px 54px',
              borderRadius: 8,
              textAlign: 'center',
              boxShadow: `0 0 50px ${THEME.colors.redGlow}`,
            }}
          >
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 800, letterSpacing: 5, color: THEME.colors.goldLight, marginBottom: 6 }}>
              30 NOVEMBRE 2026
            </div>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 54, fontWeight: 900, color: THEME.colors.redBright, letterSpacing: 3 }}>
              EXPORTATIONS SUSPENDUES
            </div>
          </div>
        </div>
      )}
    </PhotoKenBurns>
  );
};

const Scene1B_MapBlocked: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [483, 495], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeIn * fadeOut }}>
      <AfricaMapBase startScale={0.86} endScale={1.32} showBlockedExports={true} />
      <div
        style={{
          position: 'absolute',
          left: 86,
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(7, 20, 38, 0.9)',
          borderLeft: `4px solid ${THEME.colors.redBright}`,
          padding: '24px 32px',
          borderRadius: '0 8px 8px 0',
        }}
      >
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 8 }}>
          DÉCISION OFFICIELLE
        </div>
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff }}>
          R.D. CONGO
        </div>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, fontWeight: 600, letterSpacing: 2, color: THEME.colors.goldLight, marginTop: 10 }}>
          BLOCAGE DES FLUX • ARECOMS
        </div>
      </div>
      <SourceTag kind="CARTE" source="ARECOMS ; Reuters (23 nov. & 2 déc. 2026)" />
    </div>
  );
};

const Scene1C_SplitQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [404, 418], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeIn * fadeOut }}>
      {/* Gauche : mine industrielle */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '50%', overflow: 'hidden', borderRight: `2px solid ${THEME.colors.gold}` }}>
        <PhotoKenBurns
          src="assets/ep01/photos/open_pit_copper.jpg"
          location="EXPLOITATION INDUSTRIELLE"
          credit="Jet6581 / Wikimedia (CC BY-SA 3.0)"
          direction="pan-right"
          darken={0.35}
          fadeInFrames={0}
          fadeOutFrames={0}
        />
      </div>
      {/* Droite : mine artisanale */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '50%', overflow: 'hidden' }}>
        <PhotoKenBurns
          src="assets/ep01/photos/artisanal_drc.jpg"
          location="EXPLOITATION ARTISANALE (RDC)"
          credit="Julien Harneis / Wikimedia (CC BY-SA 2.0)"
          direction="zoom-in"
          darken={0.35}
          fadeInFrames={0}
          fadeOutFrames={0}
        />
      </div>

      {/* Emblème central */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(7, 20, 38, 0.94)',
            border: `2px solid ${THEME.colors.gold}`,
            padding: '22px 46px',
            borderRadius: 6,
            textAlign: 'center',
            boxShadow: `0 0 50px rgba(0,0,0,0.9)`,
          }}
        >
          <div style={{ fontFamily: THEME.fonts.title, fontSize: 38, fontWeight: 900, color: THEME.colors.goldLight, letterSpacing: 2 }}>
            RICHESSE <span style={{ color: THEME.colors.redBright }}>→</span> POUVOIR ?
          </div>
        </div>
      </div>
    </div>
  );
};

export const Chapter01: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />

      <Sequence from={0} durationInFrames={90}>
        <IntroOpening />
        <Audio src={staticFile('assets/ep01/audio/sfx_chapter.wav')} volume={0.7} />
      </Sequence>

      <Sequence from={90}>
        <Audio src={staticFile('assets/ep01/audio/ch1.wav')} />
      </Sequence>

      <Sequence from={90} durationInFrames={357}>
        <Scene1A_KamotoStamp />
      </Sequence>
      <Sequence from={275} durationInFrames={30}>
        <Audio src={staticFile('assets/ep01/audio/sfx_stamp.wav')} volume={0.65} />
      </Sequence>

      <Sequence from={447} durationInFrames={495}>
        <Scene1B_MapBlocked />
      </Sequence>

      <Sequence from={942} durationInFrames={418}>
        <Scene1C_SplitQuestion />
      </Sequence>
    </div>
  );
};
