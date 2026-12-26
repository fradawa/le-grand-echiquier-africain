import React from 'react';
import { Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';
import { BackgroundGrid } from '../../components/BackgroundGrid';
import { SourceTag } from '../../components/doc/StatVisuals';
import { EpisodeProgressBar, FlashChapter, KineticCallout, PunchPhoto, WipePanel } from '../../components/doc/DynamicKit';
import { buildArcPath, worldCountries, worldGraticulePath, worldPoints, worldSpherePath } from '../../utils/geoData';

// Durée V2 : 2685 frames (89.50s) — 42f FlashChapter + 2630f ch6.wav + 13f respiration
const MultiPoleMap_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const indo = interpolate(frame, [240, 310], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const china = interpolate(frame, [400, 470], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dashOffset = -(frame * 2.8);

  const mor = worldPoints.morowali;
  const sha = worldPoints.shanghai;
  const kol = worldPoints.kolwezi;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <path d={worldSpherePath} fill="rgba(4,12,24,0.6)" stroke="rgba(212,175,55,0.12)" />
        <path d={worldGraticulePath} fill="none" stroke="rgba(212,175,55,0.05)" />
        {worldCountries.map((c) => {
          let fill = '#0B1D36';
          if (c.id === '180') fill = THEME.colors.gold;
          if (c.id === '360') fill = `rgba(96, 136, 184, ${0.2 + 0.72 * indo})`;
          if (c.id === '156') fill = `rgba(178, 34, 34, ${0.2 + 0.68 * china})`;
          return <path key={c.id} d={c.d} fill={fill} stroke="rgba(212,175,55,0.16)" strokeWidth="0.6" />;
        })}
        <path d={buildArcPath(mor, sha, -45)} fill="none" stroke="#7DA9DE" strokeWidth="3.8" strokeDasharray="8 6" strokeDashoffset={dashOffset} opacity={indo} />
        <circle cx={kol[0]} cy={kol[1]} r="7" fill={THEME.colors.goldLight} />
        <circle cx={mor[0]} cy={mor[1]} r="7" fill="#7DA9DE" opacity={indo} />
        <circle cx={sha[0]} cy={sha[1]} r="7" fill={THEME.colors.redBright} opacity={china} />

        <g transform={`translate(${mor[0] - 180}, ${mor[1] + 24})`} opacity={indo}>
          <rect x="0" y="0" width="220" height="54" rx="4" fill="rgba(7,20,38,0.94)" stroke="#7DA9DE" strokeWidth="1.5" />
          <text x="14" y="23" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="13" fontWeight="800" letterSpacing="2">INDONÉSIE</text>
          <text x="14" y="43" fill="#7DA9DE" fontFamily={THEME.fonts.body} fontSize="12" fontWeight="700">~14% PRODUCTION (2025)</text>
        </g>

        <g transform={`translate(${sha[0] + 18}, ${sha[1] - 24})`} opacity={china}>
          <rect x="0" y="0" width="230" height="54" rx="4" fill="rgba(7,20,38,0.94)" stroke={THEME.colors.redBright} strokeWidth="1.5" />
          <text x="14" y="23" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="13" fontWeight="800" letterSpacing="2">CHINE</text>
          <text x="14" y="43" fill={THEME.colors.redBright} fontFamily={THEME.fonts.body} fontSize="12" fontWeight="700">~78,6% RAFFINAGE (2025)</text>
        </g>
      </svg>

      <div style={{ position: 'absolute', top: 56, left: 84 }}>
        <KineticCallout eyebrow="CONTRE-POUVOIRS" bigText="POUVOIR LIMITÉ" accent="red" delay={10} align="left" />
      </div>
      <SourceTag kind="CARTE" source="Cobalt Institute (2025)" />
    </div>
  );
};

const NmcVsLfp_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lfp = spring({ frame: frame - 160, fps, config: { damping: 10, stiffness: 210 } });

  return (
    <WipePanel direction="left">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 96px' }}>
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, fontWeight: 800, letterSpacing: 4, color: THEME.colors.gold, marginBottom: 10 }}>
          TECHNOLOGIE DES BATTERIES
        </div>
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 50, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 50px 0' }}>
          NMC <span style={{ color: THEME.colors.redBright }}>vs</span> LFP
        </h2>

        <div style={{ display: 'flex', gap: 50, width: '100%', maxWidth: 1320 }}>
          <div style={{ flex: 1, backgroundColor: 'rgba(7,20,38,0.92)', border: `2px solid ${THEME.colors.gold}`, borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ height: 220, overflow: 'hidden', position: 'relative' }}>
              <Img src={staticFile('assets/ep01/photos/ev_battery.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.8)' }} />
              <div style={{ position: 'absolute', bottom: 10, right: 14, fontFamily: THEME.fonts.body, fontSize: 10, color: THEME.colors.whiteOff, backgroundColor: 'rgba(7,20,38,0.8)', padding: '3px 8px' }}>PHOTO : RudolfSimon (CC BY-SA 3.0)</div>
            </div>
            <div style={{ padding: '26px 32px' }}>
              <div style={{ fontFamily: THEME.fonts.title, fontSize: 44, fontWeight: 900, color: THEME.colors.gold }}>NMC</div>
              <div style={{ fontFamily: THEME.fonts.body, fontSize: 15, color: THEME.colors.grayMuted, marginTop: 4 }}>NICKEL • MANGANÈSE • <strong style={{ color: THEME.colors.goldLight }}>COBALT</strong></div>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: 'rgba(7,20,38,0.92)',
              border: `3px solid ${THEME.colors.redBright}`,
              borderRadius: 10,
              padding: '36px 40px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              opacity: lfp,
              transform: `scale(${0.75 + 0.25 * lfp})`,
              boxShadow: `0 0 46px ${THEME.colors.redGlow}`,
            }}
          >
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 12, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 8 }}>ESSOR EN CHINE</div>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 52, fontWeight: 900, color: THEME.colors.whiteOff }}>LFP</div>
            <div style={{ fontFamily: THEME.fonts.body, fontSize: 15, color: THEME.colors.grayMuted, marginTop: 6 }}>LITHIUM • FER • PHOSPHATE</div>
            <div style={{ marginTop: 26, padding: '16px 24px', backgroundColor: 'rgba(178,34,34,0.3)', border: `2px solid ${THEME.colors.redBright}`, borderRadius: 6, fontFamily: THEME.fonts.title, fontSize: 40, fontWeight: 900, color: THEME.colors.redBright, textAlign: 'center' }}>
              0% COBALT
            </div>
          </div>
        </div>
      </div>
      <SourceTag kind="SCHÉMA" source="Évolution des chimies de batteries — Cobalt Institute" />
    </WipePanel>
  );
};

export const Ch06_V2: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1920, height: 1080, backgroundColor: THEME.colors.bgDark, overflow: 'hidden' }}>
      <BackgroundGrid />
      <EpisodeProgressBar chapterIndex={6} chapterName="LE RETOURNEMENT" globalStartPct={71.2} globalEndPct={85.9} />

      <Sequence from={0} durationInFrames={42}>
        <FlashChapter number="06" title="LE RETOURNEMENT" />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.5} />
      </Sequence>

      <Sequence from={42}>
        <Audio src={staticFile('assets/ep01/audio/ch6.wav')} />
      </Sequence>

      <Sequence from={42} durationInFrames={837}>
        <MultiPoleMap_V2 />
      </Sequence>

      <Sequence from={1006} durationInFrames={33}>
        <Audio src={staticFile('assets/ep01/audio/sfx_riser.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={879} durationInFrames={1008}>
        <NmcVsLfp_V2 />
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>

      {/* Coupes dynamiques fin de chapitre 6 (ev_factory -> ev_charging) */}
      <Sequence from={1887} durationInFrames={390}>
        <WipePanel direction="right">
          <PunchPhoto src="assets/ep01/photos/ev_factory.jpg" location="CONSTRUCTEURS AUTOMOBILES" credit="Mixabest / Wikimedia (CC BY-SA 3.0)" mode="punch-in" darken={0.38}>
            <div style={{ position: 'absolute', left: 84, top: 88 }}>
              <KineticCallout eyebrow="DEMANDE FUTURE" bigText="CHOIX TECH" subText="DÉPENDANCE AUX BREVETS" accent="gold" delay={12} align="left" />
            </div>
          </PunchPhoto>
        </WipePanel>
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={2277} durationInFrames={408}>
        <WipePanel direction="left">
          <PunchPhoto src="assets/ep01/photos/ev_charging.jpg" location="MARCHÉ MONDIAL VE" credit="CEphoto, Uwe Aranas (CC BY-SA 3.0)" mode="punch-out" darken={0.42}>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <KineticCallout eyebrow="ALERTE STRATÉGIQUE" bigText="DES ALTERNATIVES EXISTENT" accent="red" delay={15} />
            </div>
          </PunchPhoto>
        </WipePanel>
        <Audio src={staticFile('assets/ep01/audio/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
    </div>
  );
};
