import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../../theme';

export const SourceTag: React.FC<{ kind: 'CARTE' | 'DONNÉES' | 'SCHÉMA' | 'ARCHIVE'; source: string }> = ({
  kind,
  source,
}) => (
  <div
    style={{
      position: 'absolute',
      bottom: 36,
      left: 52,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '6px 14px',
      backgroundColor: 'rgba(7, 20, 38, 0.88)',
      borderLeft: `3px solid ${THEME.colors.gold}`,
      borderRadius: '0 4px 4px 0',
      fontFamily: THEME.fonts.body,
      fontSize: 12,
      letterSpacing: 1.2,
      color: THEME.colors.whiteOff,
      zIndex: 10,
    }}
  >
    <span style={{ color: THEME.colors.gold, fontWeight: 700 }}>{kind}</span>
    <span style={{ opacity: 0.4 }}>•</span>
    <span style={{ color: THEME.colors.grayMuted }}>{source}</span>
  </div>
);

interface BarItem {
  label: string;
  value: number;
  color: string;
  sublabel?: string;
}

export const ComparisonBars: React.FC<{
  title: string;
  subtitle: string;
  items: BarItem[];
  startFrame?: number;
}> = ({ title, subtitle, items, startFrame = 15 }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        backgroundColor: 'rgba(7, 20, 38, 0.92)',
        border: `1px solid ${THEME.colors.border}`,
        borderLeft: `4px solid ${THEME.colors.gold}`,
        borderRadius: '0 8px 8px 0',
        padding: '32px 38px',
        width: 580,
        boxShadow: '0 20px 50px rgba(0,0,0,0.75)',
      }}
    >
      <div
        style={{
          fontFamily: THEME.fonts.body,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: 3,
          color: THEME.colors.redBright,
          marginBottom: 6,
          textTransform: 'uppercase',
        }}
      >
        {subtitle}
      </div>
      <h3
        style={{
          fontFamily: THEME.fonts.title,
          fontSize: 32,
          fontWeight: 900,
          color: THEME.colors.whiteOff,
          margin: '0 0 28px 0',
        }}
      >
        {title}
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        {items.map((item, idx) => {
          const delay = startFrame + idx * 14;
          const p = interpolate(frame, [delay, delay + 45], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          const val = Math.round(item.value * p);
          return (
            <div key={idx}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, alignItems: 'baseline' }}>
                <span
                  style={{
                    fontFamily: THEME.fonts.body,
                    fontSize: 16,
                    fontWeight: 700,
                    color: THEME.colors.whiteOff,
                    letterSpacing: 1.5,
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    fontFamily: THEME.fonts.title,
                    fontSize: 28,
                    fontWeight: 900,
                    color: item.color,
                  }}
                >
                  ~{val}%
                </span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: 16,
                  backgroundColor: 'rgba(244, 241, 230, 0.1)',
                  borderRadius: 3,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${item.value * p}%`,
                    height: '100%',
                    backgroundColor: item.color,
                    boxShadow: `0 0 14px ${item.color}`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const PriceDropChart: React.FC<{ startFrame?: number }> = ({ startFrame = 15 }) => {
  const frame = useCurrentFrame();

  const curveProgress = interpolate(frame, [startFrame, startFrame + 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const endBadge = interpolate(frame, [startFrame + 75, startFrame + 105], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Courbe stylisée fidèle : Juin 2026 (~55 900 $/t) -> baisse progressive -> Fin Nov. 2026 (~33 500 $/t)
  const pathD = 'M 110 130 C 260 135, 340 210, 480 260 C 600 305, 720 385, 860 400';

  return (
    <div
      style={{
        width: 1120,
        backgroundColor: 'rgba(7, 20, 38, 0.92)',
        border: `1px solid ${THEME.colors.border}`,
        borderRadius: 10,
        padding: '38px 48px',
        boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <div
            style={{
              fontFamily: THEME.fonts.body,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 3.5,
              color: THEME.colors.redBright,
              marginBottom: 6,
            }}
          >
            COURS DU COBALT (2026)
          </div>
          <h3
            style={{
              fontFamily: THEME.fonts.title,
              fontSize: 38,
              fontWeight: 900,
              color: THEME.colors.whiteOff,
              margin: 0,
            }}
          >
            CHUTE BRUTALE DES PRIX
          </h3>
        </div>

        <div
          style={{
            opacity: endBadge,
            backgroundColor: 'rgba(178, 34, 34, 0.22)',
            border: `2px solid ${THEME.colors.redBright}`,
            borderRadius: 6,
            padding: '10px 24px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: THEME.fonts.title, fontSize: 44, fontWeight: 900, color: THEME.colors.redBright, lineHeight: 1 }}>
            -40%
          </div>
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 11, fontWeight: 700, letterSpacing: 2, color: THEME.colors.whiteOff, marginTop: 4 }}>
            EN 5 MOIS
          </div>
        </div>
      </div>

      <svg width="1020" height="470" viewBox="0 0 1020 470">
        {/* Lignes horizontales repères */}
        <line x1="90" y1="130" x2="920" y2="130" stroke="rgba(212, 175, 55, 0.2)" strokeDasharray="5 5" />
        <line x1="90" y1="265" x2="920" y2="265" stroke="rgba(255,255,255,0.08)" strokeDasharray="5 5" />
        <line x1="90" y1="400" x2="920" y2="400" stroke="rgba(217, 56, 56, 0.28)" strokeDasharray="5 5" />

        {/* Axe vertical prix */}
        <text x="76" y="135" textAnchor="end" fill={THEME.colors.goldLight} fontFamily={THEME.fonts.body} fontSize="14" fontWeight="700">
          55 900 $
        </text>
        <text x="76" y="270" textAnchor="end" fill={THEME.colors.grayMuted} fontFamily={THEME.fonts.body} fontSize="13">
          45 000 $
        </text>
        <text x="76" y="405" textAnchor="end" fill={THEME.colors.redBright} fontFamily={THEME.fonts.body} fontSize="14" fontWeight="700">
          33 500 $
        </text>

        {/* Courbe rouge animée */}
        <path
          d={pathD}
          fill="none"
          stroke={THEME.colors.redBright}
          strokeWidth="6"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${curveProgress * 100} 100`}
          style={{ filter: `drop-shadow(0 0 14px ${THEME.colors.redGlow})` }}
        />

        {/* Point Départ : Juin 2026 */}
        <circle cx="110" cy="130" r="9" fill={THEME.colors.gold} stroke={THEME.colors.whiteOff} strokeWidth="2.5" />
        <text x="110" y="96" textAnchor="middle" fill={THEME.colors.goldLight} fontFamily={THEME.fonts.body} fontSize="15" fontWeight="800">
          ~55 900 $/t
        </text>
        <text x="110" y="445" textAnchor="middle" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="14" fontWeight="700" letterSpacing="2">
          JUIN 2026
        </text>

        {/* Point Arrivée : Fin Nov. 2026 */}
        <g opacity={endBadge}>
          <circle cx="860" cy="400" r="10" fill={THEME.colors.redBright} stroke={THEME.colors.whiteOff} strokeWidth="2.5" />
          <text x="860" y="370" textAnchor="middle" fill={THEME.colors.redBright} fontFamily={THEME.fonts.body} fontSize="16" fontWeight="800">
            ~33 500 $/t
          </text>
          <text x="860" y="445" textAnchor="middle" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="14" fontWeight="700" letterSpacing="2">
            FIN NOV. 2026
          </text>
        </g>
      </svg>
    </div>
  );
};
