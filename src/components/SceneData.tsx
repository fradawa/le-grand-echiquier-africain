import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../theme';
import {
  buildArcPath,
  EU_IDS,
  worldCountries,
  worldGraticulePath,
  worldPoints,
  worldSpherePath,
} from '../utils/geoData';

export const SceneData: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [182, 195], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Jauge circulaire 73%
  const progress = interpolate(frame, [10, 75], [0, 73], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const strokeDash = (progress / 100) * 283;

  // Tracé progressif des routes géopolitiques
  const chinaFlow = interpolate(frame, [28, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const westFlow = interpolate(frame, [60, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const chinaHighlight = interpolate(frame, [35, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const westHighlight = interpolate(frame, [65, 105], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const dashOffset = -(frame * 2.5);

  // Coordonnées projetées exactes
  const kol = worldPoints.kolwezi;
  const lob = worldPoints.lobito;
  const sha = worldPoints.shanghai;
  const was = worldPoints.washington;
  const bru = worldPoints.brussels;

  const arcChina = buildArcPath(kol, sha, -85);
  const pathLobitoRail = `M ${kol[0].toFixed(1)} ${kol[1].toFixed(1)} L ${lob[0].toFixed(1)} ${lob[1].toFixed(1)}`;
  const arcBrussels = buildArcPath(lob, bru, -65);
  const arcWashington = buildArcPath(lob, was, -120);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        opacity: fadeIn * fadeOut,
        overflow: 'hidden',
      }}
    >
      {/* Titre ultra-concis en haut */}
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 80,
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontFamily: THEME.fonts.body,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 4,
            color: THEME.colors.redBright,
            marginBottom: 4,
          }}
        >
          FLUX STRATÉGIQUES
        </div>
        <h2
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 40,
            fontWeight: 900,
            color: THEME.colors.whiteOff,
            margin: 0,
            letterSpacing: 1.5,
          }}
        >
          LA BATAILLE DU COBALT
        </h2>
      </div>

      {/* Carte du Monde Réelle + Flux Géopolitiques */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <defs>
          <filter id="glowRed" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor={THEME.colors.redBright} floodOpacity="0.8" />
          </filter>
          <filter id="glowGold" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor={THEME.colors.gold} floodOpacity="0.75" />
          </filter>
        </defs>

        {/* Contour sphère & graticule */}
        <path d={worldSpherePath} fill="rgba(4, 12, 24, 0.55)" stroke="rgba(212, 175, 55, 0.14)" strokeWidth="1" />
        <path d={worldGraticulePath} fill="none" stroke="rgba(212, 175, 55, 0.06)" strokeWidth="0.7" />

        {/* Tous les pays du monde */}
        {worldCountries.map((c) => {
          let fill = '#0B1D36';
          let stroke = 'rgba(212, 175, 55, 0.16)';
          let strokeWidth = 0.6;

          if (c.id === '180') {
            // RDC
            fill = THEME.colors.gold;
            stroke = THEME.colors.goldLight;
            strokeWidth = 1.5;
          } else if (c.id === '156') {
            // Chine
            fill = `rgba(178, 34, 34, ${0.2 + 0.62 * chinaHighlight})`;
            stroke = chinaHighlight > 0.2 ? THEME.colors.redBright : stroke;
            strokeWidth = 1.2;
          } else if (c.id === '840' || EU_IDS.has(c.id)) {
            // États-Unis & Union Européenne
            fill = `rgba(212, 175, 55, ${0.12 + 0.36 * westHighlight})`;
            stroke = westHighlight > 0.2 ? THEME.colors.goldLight : stroke;
            strokeWidth = 1.0;
          }

          return (
            <path
              key={c.id}
              d={c.d}
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
            />
          );
        })}

        {/* Route 1 : RDC -> Chine (Rouge carmin, >75% raffinage) */}
        <path
          d={arcChina}
          fill="none"
          stroke={THEME.colors.redBright}
          strokeWidth="3.2"
          strokeDasharray="8 6"
          strokeDashoffset={dashOffset}
          opacity={chinaFlow}
          filter="url(#glowRed)"
        />
        <path
          d={arcChina}
          fill="none"
          stroke={THEME.colors.redBright}
          strokeWidth="1.5"
          pathLength={100}
          strokeDasharray={`${chinaFlow * 100} 100`}
          opacity="0.6"
        />

        {/* Route 2 : Corridor de Lobito (Kolwezi -> Port de Lobito -> Bruxelles & Washington) */}
        <path
          d={pathLobitoRail}
          fill="none"
          stroke={THEME.colors.goldLight}
          strokeWidth="3.5"
          pathLength={100}
          strokeDasharray={`${westFlow * 100} 100`}
          filter="url(#glowGold)"
        />
        <path
          d={arcBrussels}
          fill="none"
          stroke={THEME.colors.gold}
          strokeWidth="2.8"
          strokeDasharray="8 6"
          strokeDashoffset={dashOffset}
          opacity={westFlow}
          filter="url(#glowGold)"
        />
        <path
          d={arcWashington}
          fill="none"
          stroke={THEME.colors.gold}
          strokeWidth="2.8"
          strokeDasharray="8 6"
          strokeDashoffset={dashOffset}
          opacity={westFlow}
          filter="url(#glowGold)"
        />

        {/* Points d'ancrage GPS */}
        <circle cx={kol[0]} cy={kol[1]} r="6" fill={THEME.colors.goldLight} stroke={THEME.colors.bgDark} strokeWidth="2" />
        <circle cx={lob[0]} cy={lob[1]} r="4.5" fill={THEME.colors.gold} opacity={westFlow} />
        <circle cx={sha[0]} cy={sha[1]} r="6" fill={THEME.colors.redBright} stroke={THEME.colors.whiteOff} strokeWidth="1.5" opacity={chinaFlow} />
        <circle cx={was[0]} cy={was[1]} r="5.5" fill={THEME.colors.goldLight} stroke={THEME.colors.bgDark} strokeWidth="1.5" opacity={westFlow} />
        <circle cx={bru[0]} cy={bru[1]} r="5.5" fill={THEME.colors.goldLight} stroke={THEME.colors.bgDark} strokeWidth="1.5" opacity={westFlow} />

        {/* Étiquettes ultra-courtes directement sur la carte */}
        {/* Chine */}
        <g transform={`translate(${sha[0] + 18}, ${sha[1] - 24})`} opacity={chinaHighlight}>
          <rect x="0" y="0" width="235" height="58" rx="4" fill="rgba(7, 20, 38, 0.92)" stroke={THEME.colors.redBright} strokeWidth="1.5" />
          <text x="14" y="24" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="14" fontWeight="800" letterSpacing="2">
            CHINE
          </text>
          <text x="14" y="45" fill={THEME.colors.redBright} fontFamily={THEME.fonts.body} fontSize="13" fontWeight="700" letterSpacing="1">
            &gt;75% RAFFINAGE
          </text>
        </g>

        {/* Corridor de Lobito */}
        <g transform={`translate(${lob[0] - 195}, ${lob[1] + 22})`} opacity={westHighlight}>
          <rect x="0" y="0" width="205" height="34" rx="4" fill="rgba(7, 20, 38, 0.9)" stroke={THEME.colors.gold} strokeWidth="1.2" />
          <text x="102" y="22" textAnchor="middle" fill={THEME.colors.goldLight} fontFamily={THEME.fonts.body} fontSize="12" fontWeight="700" letterSpacing="1.5">
            CORRIDOR DE LOBITO
          </text>
        </g>

        {/* USA */}
        <g transform={`translate(${was[0] - 68}, ${was[1] - 46})`} opacity={westHighlight}>
          <rect x="0" y="0" width="136" height="32" rx="4" fill="rgba(7, 20, 38, 0.9)" stroke={THEME.colors.gold} strokeWidth="1.2" />
          <text x="68" y="21" textAnchor="middle" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="13" fontWeight="800" letterSpacing="2">
            ÉTATS-UNIS
          </text>
        </g>

        {/* UE */}
        <g transform={`translate(${bru[0] - 105}, ${bru[1] - 48})`} opacity={westHighlight}>
          <rect x="0" y="0" width="210" height="32" rx="4" fill="rgba(7, 20, 38, 0.9)" stroke={THEME.colors.gold} strokeWidth="1.2" />
          <text x="105" y="21" textAnchor="middle" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="13" fontWeight="800" letterSpacing="2">
            UNION EUROPÉENNE
          </text>
        </g>
      </svg>

      {/* Jauge compacte dans la zone océanique libre en bas à gauche */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          bottom: 72,
          backgroundColor: 'rgba(7, 20, 38, 0.92)',
          border: `1px solid ${THEME.colors.border}`,
          borderLeft: `4px solid ${THEME.colors.gold}`,
          borderRadius: '0 8px 8px 0',
          padding: '20px 28px',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          boxShadow: '0 16px 36px rgba(0,0,0,0.75)',
        }}
      >
        <div style={{ position: 'relative', width: 120, height: 120 }}>
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="45" stroke="rgba(255,255,255,0.12)" strokeWidth="9" fill="none" />
            <circle
              cx="60"
              cy="60"
              r="45"
              stroke={THEME.colors.gold}
              strokeWidth="9"
              fill="none"
              strokeDasharray="283"
              strokeDashoffset={283 - strokeDash}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: THEME.fonts.title,
              fontSize: 30,
              fontWeight: 900,
              color: THEME.colors.whiteOff,
            }}
          >
            {Math.round(progress)}%
          </div>
        </div>

        <div>
          <div
            style={{
              fontFamily: THEME.fonts.body,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 2,
              color: THEME.colors.goldLight,
              marginBottom: 4,
            }}
          >
            OFFRE MONDIALE
          </div>
          <div
            style={{
              fontFamily: THEME.fonts.body,
              fontSize: 12,
              color: THEME.colors.grayMuted,
              letterSpacing: 1.5,
            }}
          >
            SOURCE : USGS
          </div>
        </div>
      </div>
    </div>
  );
};
