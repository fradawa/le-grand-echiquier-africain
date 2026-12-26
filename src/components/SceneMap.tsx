import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../theme';
import {
  africaCountries,
  africaGraticulePath,
  africaPoints,
  drcCentroidAfrica,
} from '../utils/geoData';

export const SceneMap: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [212, 225], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Zoom caméra cinématographique vers la RDC (7.5 secondes = 225 frames)
  const zoomProgress = interpolate(frame, [10, 190], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const zoom = interpolate(zoomProgress, [0, 1], [0.86, 1.42]);
  const panX = interpolate(zoomProgress, [0, 1], [0, 125]);
  const panY = interpolate(zoomProgress, [0, 1], [15, -20]);

  // Illumination progressive de la RDC
  const drcHighlight = interpolate(frame, [18, 55], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Onde radar sur Kolwezi (Katanga)
  const pulse1 = (frame % 42) / 42;
  const pulse2 = ((frame + 21) % 42) / 42;

  // Compteur visuel 0 -> 70%
  const statNumber = Math.round(
    interpolate(frame, [30, 95], [0, 70], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    })
  );

  // Jauge visuelle à 10 segments (7.3 / 10 allumés)
  const segmentsFilled = interpolate(frame, [35, 105], [0, 7.3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const labelOpacity = interpolate(frame, [20, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const [kolX, kolY] = africaPoints.kolwezi;
  const [kinX, kinY] = africaPoints.kinshasa;
  const [drcX, drcY] = drcCentroidAfrica;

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
      {/* Carte Géographique Réelle (world-atlas 50m + d3-geo NaturalEarth1) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
          transformOrigin: `${drcX}px ${drcY}px`,
        }}
      >
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: 'visible' }}>
          <defs>
            <radialGradient id="drcGlowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={THEME.colors.gold} stopOpacity="0.85" />
              <stop offset="100%" stopColor={THEME.colors.gold} stopOpacity="0.45" />
            </radialGradient>
            <filter id="goldShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor={THEME.colors.gold} floodOpacity="0.7" />
            </filter>
          </defs>

          {/* Grille méridiens & parallèles réels */}
          <path
            d={africaGraticulePath}
            fill="none"
            stroke="rgba(212, 175, 55, 0.08)"
            strokeWidth="0.8"
          />

          {/* Pays limitrophes hors-Afrique (contexte Méditerranée / Arabie très discret) */}
          {africaCountries
            .filter((c) => !c.isAfrica)
            .map((country) => (
              <path
                key={country.id}
                d={country.d}
                fill="#071323"
                stroke="rgba(212, 175, 55, 0.08)"
                strokeWidth="0.6"
              />
            ))}

          {/* Pays d'Afrique avec frontières exactes */}
          {africaCountries
            .filter((c) => c.isAfrica && c.id !== '180')
            .map((country) => (
              <path
                key={country.id}
                d={country.d}
                fill={THEME.colors.bgCountry}
                stroke="rgba(212, 175, 55, 0.35)"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
            ))}

          {/* R.D. CONGO (ID 180) illuminée en Or */}
          {africaCountries
            .filter((c) => c.id === '180')
            .map((drc) => (
              <path
                key={drc.id}
                d={drc.d}
                fill={`rgba(212, 175, 55, ${0.15 + 0.52 * drcHighlight})`}
                stroke={THEME.colors.goldLight}
                strokeWidth={1.2 + 1.4 * drcHighlight}
                strokeLinejoin="round"
                filter={drcHighlight > 0.3 ? 'url(#goldShadow)' : undefined}
              />
            ))}

          {/* Ville : Kinshasa */}
          <g opacity={drcHighlight}>
            <circle cx={kinX} cy={kinY} r="3.5" fill={THEME.colors.whiteOff} />
            <text
              x={kinX - 10}
              y={kinY - 8}
              textAnchor="end"
              fill={THEME.colors.whiteOff}
              stroke={THEME.colors.bgDark}
              strokeWidth="4"
              paintOrder="stroke"
              fontFamily={THEME.fonts.body}
              fontSize="12"
              fontWeight="700"
              letterSpacing="1.5"
              opacity="0.92"
            >
              KINSHASA
            </text>
          </g>

          {/* Bassin minier du Katanga : Kolwezi + ondes radar rouges */}
          <g opacity={drcHighlight}>
            <circle
              cx={kolX}
              cy={kolY}
              r={6 + pulse1 * 38}
              fill="none"
              stroke={THEME.colors.redBright}
              strokeWidth="1.8"
              opacity={(1 - pulse1) * 0.9}
            />
            <circle
              cx={kolX}
              cy={kolY}
              r={6 + pulse2 * 38}
              fill="none"
              stroke={THEME.colors.redBright}
              strokeWidth="1.5"
              opacity={(1 - pulse2) * 0.7}
            />
            <circle
              cx={kolX}
              cy={kolY}
              r="5.5"
              fill={THEME.colors.redBright}
              stroke={THEME.colors.whiteOff}
              strokeWidth="1.5"
            />
            <text
              x={kolX + 14}
              y={kolY + 4}
              fill={THEME.colors.goldLight}
              stroke={THEME.colors.bgDark}
              strokeWidth="4"
              paintOrder="stroke"
              fontFamily={THEME.fonts.body}
              fontSize="12"
              fontWeight="800"
              letterSpacing="1.5"
            >
              KOLWEZI
            </text>
          </g>
        </svg>
      </div>

      {/* Fondu latéral gauche léger pour détacher la donnée clé sur l'Atlantique */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: 620,
          background:
            'linear-gradient(90deg, rgba(7,20,38,0.92) 0%, rgba(7,20,38,0.65) 60%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Indicateur minimaliste à gauche : Zéro paragraphe, uniquement chiffre + barre visuelle */}
      <div
        style={{
          position: 'absolute',
          left: 95,
          top: '50%',
          transform: 'translateY(-50%)',
          opacity: labelOpacity,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: THEME.fonts.body,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 4,
            color: THEME.colors.redBright,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              backgroundColor: THEME.colors.redBright,
              boxShadow: `0 0 12px ${THEME.colors.redBright}`,
            }}
          />
          ÉPICENTRE
        </div>

        <h2
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 54,
            fontWeight: 900,
            color: THEME.colors.whiteOff,
            margin: 0,
            letterSpacing: 2,
          }}
        >
          R.D. CONGO
        </h2>

        {/* Chiffre géant */}
        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 112,
            fontWeight: 900,
            color: THEME.colors.gold,
            lineHeight: 0.95,
            marginTop: 12,
            textShadow: `0 0 36px ${THEME.colors.goldGlow}`,
          }}
        >
          &gt;{statNumber}%
        </div>

        <div
          style={{
            fontFamily: THEME.fonts.body,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 4,
            color: THEME.colors.whiteOff,
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          COBALT MONDIAL
        </div>

        {/* Barre visuelle à 10 blocs (représentation immédiate des 73%) */}
        <div style={{ display: 'flex', gap: 7, marginTop: 4 }}>
          {Array.from({ length: 10 }).map((_, i) => {
            const fillRatio = Math.max(0, Math.min(1, segmentsFilled - i));
            return (
              <div
                key={i}
                style={{
                  width: 30,
                  height: 10,
                  borderRadius: 2,
                  backgroundColor: 'rgba(244, 241, 230, 0.14)',
                  overflow: 'hidden',
                  border: '1px solid rgba(212, 175, 55, 0.25)',
                }}
              >
                <div
                  style={{
                    width: `${fillRatio * 100}%`,
                    height: '100%',
                    backgroundColor: i < 7 ? THEME.colors.gold : THEME.colors.redBright,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
