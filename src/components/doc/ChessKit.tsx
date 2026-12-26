import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';

export type ChessPieceType = 'king' | 'queen' | 'rook' | 'bishop' | 'knight' | 'pawn';
export type ChessFaction = 'gold' | 'red' | 'blue';

export interface ChessPiecePlacement {
  id: string;
  piece: ChessPieceType;
  faction: ChessFaction;
  square: string; // ex: 'C2'
  label?: string; // ex: 'NIAMEY'
}

export interface ChessMoveSpec {
  pieceId: string;
  to: string; // ex: 'C4'
  startFrame: number;
  durationFrames?: number;
  notation?: string; // ex: 'Ta4×'
  capturePieceId?: string;
  checkSquare?: string;
}

export interface ChessBoardSpec {
  gridSize?: 6 | 8;
  eyebrow: string;
  title: string;
  subtitle?: string;
  notationBadge?: string;
  pieces: ChessPiecePlacement[];
  moves?: ChessMoveSpec[];
  highlightedSquares?: Array<{ square: string; color: ChessFaction; label?: string }>;
  source: string;
}

const FACTION_PALETTE: Record<ChessFaction, { light: string; mid: string; dark: string; glow: string }> = {
  gold: {
    light: '#FFF3C4',
    mid: THEME.colors.gold,
    dark: '#8C6D1F',
    glow: THEME.colors.goldGlow,
  },
  red: {
    light: '#FF9E9E',
    mid: THEME.colors.redBright,
    dark: '#7A1212',
    glow: THEME.colors.redGlow,
  },
  blue: {
    light: '#BDD7F7',
    mid: '#6088B8',
    dark: '#284569',
    glow: 'rgba(96, 136, 184, 0.5)',
  },
};

export const ChessPieceSvg: React.FC<{
  piece: ChessPieceType;
  faction?: ChessFaction;
  size?: number;
}> = ({ piece, faction = 'gold', size = 64 }) => {
  const pal = FACTION_PALETTE[faction];
  const gradId = `pieceGrad-${piece}-${faction}`;

  const renderShape = () => {
    switch (piece) {
      case 'king':
        return (
          <g>
            {/* Croix royale */}
            <path d="M47 8 H53 V16 H61 V22 H53 V29 H47 V22 H39 V16 H47 Z" />
            {/* Couronne & corps */}
            <path d="M32 34 C32 27 42 25 50 28 C58 25 68 27 68 34 L63 52 L67 74 L33 74 L37 52 Z" />
            <rect x="27" y="75" width="46" height="7" rx="3" />
            <rect x="22" y="84" width="56" height="9" rx="4" />
          </g>
        );
      case 'queen':
        return (
          <g>
            <circle cx="25" cy="24" r="4.5" />
            <circle cx="37" cy="18" r="4.5" />
            <circle cx="50" cy="15" r="5" />
            <circle cx="63" cy="18" r="4.5" />
            <circle cx="75" cy="24" r="4.5" />
            <path d="M27 29 L38 45 L39 23 L50 43 L61 23 L62 45 L73 29 L66 74 L34 74 Z" />
            <rect x="27" y="75" width="46" height="7" rx="3" />
            <rect x="22" y="84" width="56" height="9" rx="4" />
          </g>
        );
      case 'rook':
        return (
          <g>
            <path d="M29 18 H38 V26 H45 V18 H55 V26 H62 V18 H71 V34 L65 40 L67 74 L33 74 L35 40 L29 34 Z" />
            <rect x="27" y="75" width="46" height="7" rx="3" />
            <rect x="22" y="84" width="56" height="9" rx="4" />
          </g>
        );
      case 'bishop':
        return (
          <g>
            <circle cx="50" cy="15" r="5" />
            <path d="M50 22 C37 31 33 45 38 56 L34 74 L66 74 L62 56 C67 45 63 31 50 22 Z" />
            <path d="M44 38 L56 49" stroke="#071426" strokeWidth="3.2" strokeLinecap="round" />
            <rect x="27" y="75" width="46" height="7" rx="3" />
            <rect x="22" y="84" width="56" height="9" rx="4" />
          </g>
        );
      case 'knight':
        return (
          <g>
            <path d="M62 20 C67 27 72 44 68 74 L32 74 C33 60 40 53 45 48 C40 48 33 49 27 45 C24 41 26 34 32 28 L39 17 L44 21 C50 18 57 18 62 20 Z" />
            <circle cx="40" cy="30" r="2.6" fill="#071426" />
            <rect x="27" y="75" width="46" height="7" rx="3" />
            <rect x="22" y="84" width="56" height="9" rx="4" />
          </g>
        );
      case 'pawn':
      default:
        return (
          <g>
            <circle cx="50" cy="27" r="11" />
            <path d="M38 41 C38 37 62 37 62 41 L58 49 C63 57 65 65 66 74 L34 74 C35 65 37 57 42 49 Z" />
            <rect x="29" y="75" width="42" height="7" rx="3" />
            <rect x="24" y="84" width="52" height="9" rx="4" />
          </g>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{ overflow: 'visible', filter: `drop-shadow(0 6px 12px rgba(0,0,0,0.75)) drop-shadow(0 0 10px ${pal.glow})` }}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={pal.light} />
          <stop offset="52%" stopColor={pal.mid} />
          <stop offset="100%" stopColor={pal.dark} />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradId})`} stroke="#071426" strokeWidth="2.2" strokeLinejoin="round">
        {renderShape()}
      </g>
    </svg>
  );
};

// Parse une coordonnée type "C2" -> { col: 2, rowFromTop: 4 }
const parseSquare = (sq: string, gridSize: number): { col: number; row: number } => {
  const clean = sq.trim().toUpperCase();
  const colChar = clean.charCodeAt(0) - 65; // A=0
  const rank = parseInt(clean.slice(1), 10) || 1; // 1 = bas du plateau
  const col = Math.max(0, Math.min(gridSize - 1, colChar));
  const row = Math.max(0, Math.min(gridSize - 1, gridSize - rank));
  return { col, row };
};

// Fond damier 2.5D discret pour ancrer l'identité "Échiquier"
export const ChessBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const drift = interpolate(frame, [0, Math.max(120, durationInFrames)], [0, -32], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const rows = ['8', '7', '6', '5', '4', '3', '2', '1'];

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
      {/* Damier 2.5D subtil au sol */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: -210,
          width: 1700,
          height: 920,
          transform: `translateX(-50%) perspective(1100px) rotateX(62deg) translateY(${drift}px)`,
          opacity: 0.24,
          backgroundImage: `
            repeating-conic-gradient(rgba(212, 175, 55, 0.14) 0% 25%, rgba(12, 33, 61, 0.25) 0% 50%)
          `,
          backgroundSize: '180px 180px',
          border: `1px solid rgba(212, 175, 55, 0.28)`,
          maskImage: 'radial-gradient(ellipse at 50% 55%, black 25%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 55%, black 25%, transparent 78%)',
        }}
      />

      {/* Coordonnées d'échiquier discrètes en bordure gauche et haute */}
      <div
        style={{
          position: 'absolute',
          top: 22,
          left: 160,
          right: 160,
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: THEME.fonts.body,
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: 3,
          color: THEME.colors.gold,
          opacity: 0.28,
        }}
      >
        {cols.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          top: 120,
          bottom: 120,
          left: 22,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: THEME.fonts.body,
          fontSize: 11,
          fontWeight: 800,
          color: THEME.colors.gold,
          opacity: 0.25,
        }}
      >
        {rows.map((r) => (
          <span key={r}>{r}</span>
        ))}
      </div>
    </div>
  );
};

// Transition par cases d'échiquier en cascade (12 frames)
export const ChessWipePanel: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const cols = 8;
  const rows = 5;
  const revealDone = frame >= 18;
  const fadeOut = interpolate(frame, [durationInFrames - 6, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: fadeOut }}>
      {children}
      {!revealDone && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gridTemplateRows: `repeat(${rows}, 1fr)`,
            pointerEvents: 'none',
            zIndex: 40,
          }}
        >
          {Array.from({ length: cols * rows }).map((_, i) => {
            const c = i % cols;
            const r = Math.floor(i / cols);
            const isDark = (c + r) % 2 === 0;
            const delay = (c * 0.9 + (isDark ? 0 : 2.2) + r * 0.45);
            const scale = interpolate(frame, [delay, delay + 7], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.in(Easing.cubic),
            });
            return (
              <div
                key={i}
                style={{
                  backgroundColor: isDark ? THEME.colors.bgDark : '#0E2442',
                  border: '0.5px solid rgba(212,175,55,0.18)',
                  transform: `scale(${scale})`,
                  opacity: scale > 0.02 ? 1 : 0,
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

// Scène dédiée : Échiquier géopolitique 2.5D animé
export const ChessBoardScene: React.FC<{ spec: ChessBoardSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const gridSize = spec.gridSize ?? 6;
  const boardPx = 660;
  const sqPx = boardPx / gridSize;
  const moves = spec.moves ?? [];

  const boardIn = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const cameraRotZ = interpolate(frame, [0, durationInFrames], [-7, 4]);
  const cameraRotX = interpolate(frame, [0, durationInFrames], [52, 46]);

  // Shake à l'impact du coup
  let shakeX = 0;
  let shakeY = 0;
  for (const mv of moves) {
    const dur = mv.durationFrames ?? 22;
    const hitFrame = mv.startFrame + dur;
    if (frame >= hitFrame && frame < hitFrame + 10) {
      const decay = 1 - (frame - hitFrame) / 10;
      shakeX += Math.sin(frame * 2.8) * 9 * decay;
      shakeY += Math.cos(frame * 3.2) * 7 * decay;
    }
  }

  // Calcul des positions et états courants de chaque pièce
  const pieceStates = spec.pieces.map((p) => {
    let curCoord = parseSquare(p.square, gridSize);
    let hopZ = 0;
    let capturedOpacity = 1;
    let activeGlow = false;

    for (const mv of moves) {
      const dur = mv.durationFrames ?? 22;
      const start = mv.startFrame;
      const end = start + dur;

      if (mv.pieceId === p.id) {
        const target = parseSquare(mv.to, gridSize);
        if (frame >= end) {
          curCoord = target;
          activeGlow = frame < end + 35;
        } else if (frame > start) {
          const t = interpolate(frame, [start, end], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.inOut(Easing.cubic),
          });
          curCoord = {
            col: curCoord.col + (target.col - curCoord.col) * t,
            row: curCoord.row + (target.row - curCoord.row) * t,
          };
          hopZ = Math.sin(t * Math.PI) * 72;
          activeGlow = true;
        }
      }

      if (mv.capturePieceId === p.id && frame >= end) {
        capturedOpacity = interpolate(frame, [end, end + 12], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
      }
    }

    return { ...p, curCoord, hopZ, capturedOpacity, activeGlow };
  });

  const colLetters = Array.from({ length: gridSize }, (_, i) => String.fromCharCode(65 + i));
  const rankNumbers = Array.from({ length: gridSize }, (_, i) => String(gridSize - i));

  const activeMove = [...moves].reverse().find((m) => frame >= m.startFrame);

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 95px' }}>
      {/* Panneau tactique à gauche */}
      <div
        style={{
          width: 560,
          backgroundColor: 'rgba(7, 20, 38, 0.92)',
          border: `1.5px solid ${THEME.colors.border}`,
          borderLeft: `5px solid ${THEME.colors.gold}`,
          borderRadius: '0 10px 10px 0',
          padding: '34px 38px',
          boxShadow: '0 24px 60px rgba(0,0,0,0.8)',
          zIndex: 10,
          transform: `translateY(${(1 - boardIn) * 28}px)`,
          opacity: boardIn,
        }}
      >
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 15, fontWeight: 800, letterSpacing: 4, color: THEME.colors.redBright, marginBottom: 10 }}>
          {spec.eyebrow}
        </div>
        <h2 style={{ fontFamily: THEME.fonts.title, fontSize: 44, fontWeight: 900, color: THEME.colors.whiteOff, margin: '0 0 16px 0', lineHeight: 1.08 }}>
          {spec.title}
        </h2>
        {spec.subtitle && (
          <p style={{ fontFamily: THEME.fonts.body, fontSize: 19, color: THEME.colors.whiteOff, opacity: 0.85, margin: '0 0 26px 0', lineHeight: 1.45 }}>
            {spec.subtitle}
          </p>
        )}

        {/* Notation algébrique dynamique du coup */}
        {(activeMove?.notation || spec.notationBadge) && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              padding: '12px 20px',
              backgroundColor: 'rgba(212, 175, 55, 0.12)',
              border: `1.5px solid ${THEME.colors.gold}`,
              borderRadius: 6,
            }}
          >
            <span style={{ fontFamily: THEME.fonts.body, fontSize: 14, fontWeight: 800, letterSpacing: 2.5, color: THEME.colors.goldLight }}>
              COUP JOUÉ
            </span>
            <span style={{ fontFamily: THEME.fonts.title, fontSize: 28, fontWeight: 900, color: THEME.colors.gold }}>
              {activeMove?.notation ?? spec.notationBadge}
            </span>
          </div>
        )}

        {/* Légende rapide Or vs Rouge */}
        <div style={{ display: 'flex', gap: 26, marginTop: 28, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: THEME.colors.gold, boxShadow: `0 0 10px ${THEME.colors.goldGlow}` }} />
            <span style={{ fontFamily: THEME.fonts.body, fontSize: 14, fontWeight: 700, letterSpacing: 1.5, color: THEME.colors.goldLight }}>
              INITIATIVE SOUVERAINE
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: THEME.colors.redBright, boxShadow: `0 0 10px ${THEME.colors.redGlow}` }} />
            <span style={{ fontFamily: THEME.fonts.body, fontSize: 14, fontWeight: 700, letterSpacing: 1.5, color: '#FFB8B8' }}>
              PRESSION / CONTRÔLE
            </span>
          </div>
        </div>
      </div>

      {/* Plateau 2.5D à droite */}
      <div
        style={{
          position: 'relative',
          width: 980,
          height: 820,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translate(${shakeX}px, ${shakeY}px) scale(${0.86 + 0.14 * boardIn})`,
          opacity: boardIn,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: boardPx,
            height: boardPx,
            transformStyle: 'preserve-3d',
            transform: `perspective(1350px) rotateX(${cameraRotX}deg) rotateZ(${cameraRotZ}deg)`,
            boxShadow: `0 45px 90px rgba(0,0,0,0.9), 0 0 60px rgba(212, 175, 55, 0.18)`,
            border: `4px solid ${THEME.colors.gold}`,
            backgroundColor: '#061120',
          }}
        >
          {/* Coordonnées colonnes & rangées autour du plateau */}
          {colLetters.map((letter, c) => (
            <div
              key={letter}
              style={{
                position: 'absolute',
                bottom: -30,
                left: c * sqPx,
                width: sqPx,
                textAlign: 'center',
                fontFamily: THEME.fonts.body,
                fontSize: 15,
                fontWeight: 800,
                color: THEME.colors.goldLight,
                opacity: 0.7,
              }}
            >
              {letter}
            </div>
          ))}
          {rankNumbers.map((num, r) => (
            <div
              key={num}
              style={{
                position: 'absolute',
                left: -30,
                top: r * sqPx + sqPx / 2 - 10,
                fontFamily: THEME.fonts.body,
                fontSize: 15,
                fontWeight: 800,
                color: THEME.colors.goldLight,
                opacity: 0.7,
              }}
            >
              {num}
            </div>
          ))}

          {/* Grille des cases */}
          {Array.from({ length: gridSize * gridSize }).map((_, idx) => {
            const c = idx % gridSize;
            const r = Math.floor(idx / gridSize);
            const isLight = (c + r) % 2 === 0;
            const sqName = `${colLetters[c]}${rankNumbers[r]}`;
            const hl = spec.highlightedSquares?.find((h) => h.square.toUpperCase() === sqName);

            // Détection de case "Échec" ou onde d'impact
            let checkPulse = 0;
            let impactRing = 0;
            for (const mv of moves) {
              const hitFrame = mv.startFrame + (mv.durationFrames ?? 22);
              if (mv.checkSquare?.toUpperCase() === sqName && frame >= hitFrame) {
                checkPulse = 0.55 + 0.35 * Math.sin((frame - hitFrame) * 0.25);
              }
              if (mv.to.toUpperCase() === sqName && frame >= hitFrame && frame < hitFrame + 28) {
                impactRing = (frame - hitFrame) / 28;
              }
            }

            return (
              <div
                key={sqName}
                style={{
                  position: 'absolute',
                  left: c * sqPx,
                  top: r * sqPx,
                  width: sqPx,
                  height: sqPx,
                  backgroundColor: isLight ? '#132C4E' : '#081528',
                  border: '0.5px solid rgba(212, 175, 55, 0.14)',
                  boxSizing: 'border-box',
                }}
              >
                {hl && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 4,
                      border: `2px solid ${FACTION_PALETTE[hl.color].mid}`,
                      backgroundColor: `${FACTION_PALETTE[hl.color].mid}22`,
                    }}
                  />
                )}
                {checkPulse > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: `rgba(217, 56, 56, ${checkPulse * 0.55})`,
                      boxShadow: `inset 0 0 24px ${THEME.colors.redBright}`,
                    }}
                  />
                )}
                {impactRing > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 6,
                      borderRadius: '50%',
                      border: `3px solid ${THEME.colors.gold}`,
                      transform: `scale(${0.4 + impactRing * 1.1})`,
                      opacity: 1 - impactRing,
                    }}
                  />
                )}
                {hl?.label && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 5,
                      left: 4,
                      right: 4,
                      textAlign: 'center',
                      fontFamily: THEME.fonts.body,
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: 1,
                      color: THEME.colors.whiteOff,
                      opacity: 0.9,
                    }}
                  >
                    {hl.label}
                  </div>
                )}
              </div>
            );
          })}

          {/* Flèches de trajectoire sur le plateau */}
          <svg
            width={boardPx}
            height={boardPx}
            viewBox={`0 0 ${boardPx} ${boardPx}`}
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
          >
            {moves.map((mv, idx) => {
              const mover = spec.pieces.find((p) => p.id === mv.pieceId);
              if (!mover) return null;
              const from = parseSquare(mover.square, gridSize);
              const to = parseSquare(mv.to, gridSize);
              const x1 = (from.col + 0.5) * sqPx;
              const y1 = (from.row + 0.5) * sqPx;
              const x2 = (to.col + 0.5) * sqPx;
              const y2 = (to.row + 0.5) * sqPx;
              const progress = interpolate(frame, [mv.startFrame, mv.startFrame + (mv.durationFrames ?? 22)], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              if (progress <= 0) return null;
              const cx = x1 + (x2 - x1) * progress;
              const cy = y1 + (y2 - y1) * progress;
              const col = FACTION_PALETTE[mover.faction].mid;
              return (
                <g key={idx}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={cx}
                    y2={cy}
                    stroke={col}
                    strokeWidth="6"
                    strokeDasharray="10 6"
                    strokeLinecap="round"
                    opacity="0.88"
                  />
                  <circle cx={x1} cy={y1} r="8" fill={col} opacity="0.65" />
                </g>
              );
            })}
          </svg>

          {/* Pièces dressées en 2.5D sur leurs cases */}
          {pieceStates.map((p) => {
            if (p.capturedOpacity <= 0.01) return null;
            const left = p.curCoord.col * sqPx + sqPx / 2;
            const top = p.curCoord.row * sqPx + sqPx / 2;
            const pieceSize = sqPx * 0.86;
            const pal = FACTION_PALETTE[p.faction];

            return (
              <div
                key={p.id}
                style={{
                  position: 'absolute',
                  left,
                  top,
                  width: 0,
                  height: 0,
                  transformStyle: 'preserve-3d',
                  opacity: p.capturedOpacity,
                  zIndex: Math.round(p.curCoord.row * 10 + (p.hopZ > 0 ? 50 : 10)),
                }}
              >
                {/* Ombre portée sur la case */}
                <div
                  style={{
                    position: 'absolute',
                    left: -pieceSize * 0.34,
                    top: -pieceSize * 0.14,
                    width: pieceSize * 0.68,
                    height: pieceSize * 0.28,
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0,0,0,0.68)',
                    transform: `scale(${Math.max(0.55, 1 - p.hopZ / 160)})`,
                    boxShadow: p.activeGlow ? `0 0 24px ${pal.glow}` : undefined,
                  }}
                />
                {/* Silhouette verticale face caméra (légèrement au-dessus de Z=0 pour éviter tout découpage 3D) */}
                <div
                  style={{
                    position: 'absolute',
                    left: -85,
                    top: -pieceSize * 0.94,
                    width: 170,
                    transformOrigin: '50% 100%',
                    transform: `translateZ(${p.hopZ + 22}px) rotateX(${-cameraRotX}deg) rotateZ(${-cameraRotZ}deg)`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <ChessPieceSvg piece={p.piece} faction={p.faction} size={pieceSize} />
                  {p.label && (
                    <div
                      style={{
                        marginTop: -4,
                        padding: '3px 10px',
                        backgroundColor: 'rgba(7, 20, 38, 0.95)',
                        border: `1.5px solid ${pal.mid}`,
                        borderRadius: 4,
                        fontFamily: THEME.fonts.body,
                        fontSize: 12,
                        fontWeight: 800,
                        letterSpacing: 1.2,
                        color: THEME.colors.whiteOff,
                        whiteSpace: 'nowrap',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.65)',
                      }}
                    >
                      {p.label}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
