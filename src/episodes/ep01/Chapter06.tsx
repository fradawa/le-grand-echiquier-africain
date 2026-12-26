import React from 'react';
import { Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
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

// Durée totale : 2720 frames (90.67s) — 75f carton + 2630f voix6.wav + 15f respiration
const Scene6A_MultiPoleMap: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [825, 837], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const indoReveal = interpolate(frame, [260, 340], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const chinaReveal = interpolate(frame, [420, 500], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dashOffset = -(frame * 2.2);

  const mor = worldPoints.morowali;
  const sha = worldPoints.shanghai;
  const kol = worldPoints.kolwezi;

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeIn * fadeOut }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <path d={worldSpherePath} fill="rgba(4,12,24,0.6)" stroke="rgba(212,175,55,0.12)" />
        <path d={worldGraticulePath} fill="none" stroke="rgba(212,175,55,0.05)" />
        {worldCountries.map((c) => {
          let fill = '#0B1D36';
          if (c.id === '180') fill = THEME.colors.gold;
          if (c.id === '360') fill = `rgba(96, 136, 184, ${0.2 + 0.7 * indoReveal})`; // Indonésie ISO 360
          if (c.id === '156') fill = `rgba(178, 34, 34, ${0.2 + 0.65 * chinaReveal})`; // Chine
          return <path key={c.id} d={c.d} fill={fill} stroke="rgba(212,175,55,0.16)" strokeWidth="0.6" />;
        })}

        {/* Flux Indonésie -> Chine */}
        <path
          d={buildArcPath(mor, sha, -45)}
          fill="none"
          stroke="#7DA9DE"
          strokeWidth="3.5"
          strokeDasharray="8 6"
          strokeDashoffset={dashOffset}
          opacity={indoReveal}
        />

        <circle cx={kol[0]} cy={kol[1]} r="6" fill={THEME.colors.goldLight} />
        <circle cx={mor[0]} cy={mor[1]} r="6" fill="#7DA9DE" opacity={indoReveal} />
        <circle cx={sha[0]} cy={sha[1]} r="6" fill={THEME.colors.redBright} opacity={chinaReveal} />

        <g transform={`translate(${mor[0] - 180}, ${mor[1] + 24})`} opacity={indoReveal}>
          <rect x="0" y="0" width="215" height="52" rx="4" fill="rgba(7,20,38,0.92)" stroke="#7DA9DE" strokeWidth="1.5" />
          <text x="14" y="22" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="13" fontWeight="800" letterSpacing="2">INDONÉSIE</text>
          <text x="14" y="42" fill="#7DA9DE" fontFamily={THEME.fonts.body} fontSize="12" fontWeight="700">~14% PRODUCTION (2025)</text>
        </g>

        <g transform={`translate(${sha[0] + 18}, ${sha[1] - 24})`} opacity={chinaReveal}>
          <rect x="0" y="0" width="225" height="52" rx="4" fill="rgba(7,20,38,0.92)" stroke={THEME.colors.redBright} strokeWidth="1.5" />
          <text x="14" y="22" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="13" fontWeight="800" letterSpacing="2">CHINE</text>
          <text x="14" y="42" fill={THEME.colors.redBright} fontFamily={THEME.fonts.body} fontSize="12" fontWeight="700">~78,6% RAFFINAGE (2025)</text>
        </g>
      </svg>

      <div style={{ position: 'absolute', top: 52, left: 84, backgroundColor: 'rgba(7,20,38,0.9)', borderLeft: `4px solid ${THEME.colors.redBright}`, padding: '16px 26px' }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 700, letterSpacing: 3, color: THEME.colors.redBright }}>ÉQUILIBRE MONDIAL</div>
        <div style={{ fontFamily: THEME.fonts.title, fontSize: 38, fontWeight: 900, color: THEME.colors.whiteOff }}>UN POUVOIR NON ILLIMITÉ</div>
      </div>

      <SourceTag kind="CARTE" source="Cobalt Institute (2025)" />
    </div>
  );
};

const Scene6B_NmcVsLfp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [996, 1008], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const lfpReveal = spring({ frame: frame - 180, fps, config: { damping: 14 } });

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 100px', opacity: fadeIn * fadeOut }}>
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 700, letterSpacing: 4, color: THEME.colors.gold, marginBottom: 10 }}>
        MUTATION TECHNOLOGIQUE DES BATTERIES
      </div>
      <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 54px 0' }}>
        CHIMIES CONCURRENTES
      </h2>

      <div style={{ display: 'flex', gap: 56, width: '100%', maxWidth: 1320 }}>
        {/* NMC */}
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(7,20,38,0.92)',
            border: `2px solid ${THEME.colors.gold}`,
            borderRadius: 10,
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
          }}
        >
          <div style={{ height: 220, overflow: 'hidden', position: 'relative' }}>
            <Img src={staticFile('assets/ep01/photos/ev_battery.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.8)' }} />
            <div style={{ position: 'absolute', bottom: 10, right: 14, fontFamily: THEME.fonts.body, fontSize: 10, color: THEME.colors.whiteOff, backgroundColor: 'rgba(7,20,38,0.8)', padding: '3px 8px', borderRadius: 3 }}>
              PHOTO : RudolfSimon (CC BY-SA 3.0)
            </div>
          </div>
          <div style={{ padding: '28px 34px' }}>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 42, fontWeight: 900, color: THEME.colors.gold }}>BATTERIES NMC</div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 15, color: THEME.colors.grayMuted, marginTop: 6, letterSpacing: 1.5 }}>
              NICKEL • MANGANÈSE • <strong style={{ color: THEME.colors.goldLight }}>COBALT</strong>
            </div>
            <div style={{ marginTop: 20, display: 'inline-block', padding: '8px 16px', backgroundColor: 'rgba(212,175,55,0.18)', border: `1px solid ${THEME.colors.gold}`, borderRadius: 4, fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, color: THEME.colors.goldLight }}>
              DÉPENDANT DU COBALT
            </div>
          </div>
        </div>

        {/* LFP */}
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(7,20,38,0.92)',
            border: `2px solid ${THEME.colors.redBright}`,
            borderRadius: 10,
            padding: '38px 40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            opacity: lfpReveal,
            transform: `scale(${0.92 + 0.08 * lfpReveal})`,
            boxShadow: `0 20px 50px rgba(0,0,0,0.7), 0 0 36px ${THEME.colors.redGlow}`,
          }}
        >
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 10 }}>
            ESSORT SUR LE MARCHÉ VE (NOTAMMENT EN CHINE)
          </div>
          <div style={{ fontFamily: THEME.fonts.title, fontSize: 48, fontWeight: 900, color: THEME.colors.whiteOff }}>BATTERIES LFP</div>
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 16, color: THEME.colors.grayMuted, marginTop: 8, letterSpacing: 1.5 }}>
            LITHIUM • FER • PHOSPHATE
          </div>
          <div style={{ marginTop: 28, padding: '16px 24px', backgroundColor: 'rgba(178,34,34,0.28)', border: `2px solid ${THEME.colors.redBright}`, borderRadius: 6, fontFamily: THEME.fonts.title, fontSize: 32, fontWeight: 900, color: THEME.colors.redBright, textAlign: 'center' }}>
            0% COBALT
          </div>
        </div>
      </div>

      <SourceTag kind="SCHÉMA" source="Évolution des chimies de batteries — Cobalt Institute" />
    </div>
  );
};

const Scene6C_Alternatives: React.FC = () => {
  return (
    <PhotoKenBurns
      src="assets/ep01/photos/ev_charging.jpg"
      location="MARCHÉ DES VÉHICULES ÉLECTRIQUES"
      credit="CEphoto, Uwe Aranas (CC BY-SA 3.0)"
      direction="zoom-in"
      darken={0.42}
    >
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${THEME.colors.gold}`, padding: '30px 56px', borderRadius: 8, textAlign: 'center' }}>
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 8 }}>
            PRUDENCE STRATÉGIQUE
          </div>
          <div style={{ fontFamily: THEME.fonts.title, fontSize: 42, fontWeight: 900, color: THEME.colors.whiteOff }}>
            LE MONOPOLE A DES ALTERNATIVES
          </div>
        </div>
      </div>
    </PhotoKenBurns>
  );
};

export const Chapter06: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />

      <Sequence from={0} durationInFrames={75}>
        <ChapterTitle number="06" title="LE RETOURNEMENT" subtitle="LE POUVOIR N’EST PAS ABSOLU" />
        <Audio src={staticFile('assets/ep01/audio/sfx_chapter.wav')} volume={0.7} />
      </Sequence>

      <Sequence from={75}>
        <Audio src={staticFile('assets/ep01/audio/ch6.wav')} />
      </Sequence>

      <Sequence from={75} durationInFrames={837}>
        <Scene6A_MultiPoleMap />
      </Sequence>
      <Sequence from={912} durationInFrames={1008}>
        <Scene6B_NmcVsLfp />
      </Sequence>
      <Sequence from={1920} durationInFrames={800}>
        <Scene6C_Alternatives />
      </Sequence>
    </div>
  );
};
