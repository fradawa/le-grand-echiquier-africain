import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';
import {
  africaCountries,
  africaGraticulePath,
  africaPoints,
  drcCentroidAfrica,
  egyptCentroidAfrica,
  kenyaCentroidAfrica,
  nigerCentroidAfrica,
  senegalCentroidAfrica,
} from '../../utils/geoData';

interface AfricaMapBaseProps {
  variant?: 'drc' | 'niger' | 'niger-corridor' | 'africarail-corridor' | 'africarail-planned' | 'africarail-broken' | 'senegal-ter' | 'kenya-sgr' | 'east-africa-compare' | 'egypt-rail';
  startScale?: number;
  endScale?: number;
  startPanX?: number;
  endPanX?: number;
  startPanY?: number;
  endPanY?: number;
  showBlockedExports?: boolean;
  showKolweziRadar?: boolean;
  drcColor?: string;
}

export const AfricaMapBase: React.FC<AfricaMapBaseProps> = ({
  variant = 'drc',
  startScale = 0.88,
  endScale = 1.38,
  startPanX = 0,
  endPanX = 120,
  startPanY = 10,
  endPanY = -20,
  showBlockedExports = false,
  showKolweziRadar = true,
  drcColor = THEME.colors.gold,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const p = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const zoom = interpolate(p, [0, 1], [startScale, endScale]);
  const panX = interpolate(p, [0, 1], [startPanX, endPanX]);
  const panY = interpolate(p, [0, 1], [startPanY, endPanY]);

  const pulse = (frame % 42) / 42;
  const isNiger = variant === 'niger' || variant === 'niger-corridor';
  const isAfricarail =
    variant === 'africarail-corridor' ||
    variant === 'africarail-planned' ||
    variant === 'africarail-broken';
  const isSenegal = variant === 'senegal-ter';
  const isKenya = variant === 'kenya-sgr' || variant === 'east-africa-compare';
  const isEastCompare = variant === 'east-africa-compare';
  const isEgypt = variant === 'egypt-rail';
  const focusId = isEgypt ? '818' : isKenya ? '404' : isSenegal ? '686' : isNiger || isAfricarail ? '562' : '180';
  const [focusX, focusY] = isEgypt
    ? egyptCentroidAfrica
    : isKenya
    ? kenyaCentroidAfrica
    : isSenegal
    ? senegalCentroidAfrica
    : isNiger || isAfricarail
    ? nigerCentroidAfrica
    : drcCentroidAfrica;

  const [kolX, kolY] = africaPoints.kolwezi;
  const [kinX, kinY] = africaPoints.kinshasa;
  const [lobX, lobY] = africaPoints.lobito;

  const [arlX, arlY] = africaPoints.arlit;
  const [imoX, imoY] = africaPoints.imouraren;
  const [niaX, niaY] = africaPoints.niamey;
  const [ouaX, ouaY] = africaPoints.ouagadougou;
  const [lomX, lomY] = africaPoints.lome;
  const [cotX, cotY] = africaPoints.cotonou;
  const [gayX, gayY] = africaPoints.gayaBorder;
  const [dosX, dosY] = africaPoints.dosso;
  const [parX, parY] = africaPoints.parakou;
  const [abiX, abiY] = africaPoints.abidjan;
  const [dakX, dakY] = africaPoints.dakar;
  const [diaX, diaY] = africaPoints.diamniadio;
  const [aibdX, aibdY] = africaPoints.aibd;
  const [naiX, naiY] = africaPoints.nairobi;
  const [mbsX, mbsY] = africaPoints.mombasa;
  const [darX, darY] = africaPoints.darEsSalaam;
  const [dodX, dodY] = africaPoints.dodoma;
  const [caiX, caiY] = africaPoints.cairo;
  const [alxX, alxY] = africaPoints.alexandria;
  const [luxX, luxY] = africaPoints.luxor;
  const [aswX, aswY] = africaPoints.aswan;

  const blockProgress = interpolate(frame, [20, 65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dashOffset = -(frame * 2.2);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
        transformOrigin: `${focusX}px ${focusY}px`,
      }}
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: 'visible' }}>
        <defs>
          <filter id="drcMapGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor={drcColor} floodOpacity="0.7" />
          </filter>
        </defs>

        <path d={africaGraticulePath} fill="none" stroke="rgba(212, 175, 55, 0.08)" strokeWidth="0.8" />

        {africaCountries
          .filter((c) => !c.isAfrica)
          .map((c) => (
            <path key={c.id} d={c.d} fill="#071323" stroke="rgba(212, 175, 55, 0.08)" strokeWidth="0.6" />
          ))}

        {africaCountries
          .filter((c) => c.isAfrica && c.id !== focusId)
          .map((c) => {
            let fill = THEME.colors.bgCountry;
            let stroke = 'rgba(212, 175, 55, 0.35)';
            let sw = 0.9;
            if (variant === 'niger-corridor') {
              if (c.id === '204') {
                fill = 'rgba(178, 34, 34, 0.42)';
                stroke = THEME.colors.redBright;
                sw = 1.4;
              } else if (c.id === '854' || c.id === '768') {
                fill = 'rgba(96, 136, 184, 0.32)';
                stroke = THEME.colors.gold;
                sw = 1.2;
              }
            } else if (variant === 'africarail-corridor') {
              if (c.id === '204') {
                fill = 'rgba(96, 136, 184, 0.38)';
                stroke = THEME.colors.goldLight;
                sw = 1.5;
              } else if (c.id === '854' || c.id === '466' || c.id === '566') {
                fill = 'rgba(212, 175, 55, 0.16)';
                stroke = THEME.colors.gold;
                sw = 1.1;
              }
            } else if (variant === 'africarail-planned') {
              if (c.id === '204' || c.id === '854' || c.id === '768') {
                fill = 'rgba(96, 136, 184, 0.35)';
                stroke = THEME.colors.gold;
                sw = 1.3;
              } else if (c.id === '384') {
                fill = 'rgba(178, 34, 34, 0.24)';
                stroke = THEME.colors.redBright;
                sw = 1.1;
              }
            } else if (variant === 'africarail-broken') {
              if (c.id === '204') {
                fill = 'rgba(178, 34, 34, 0.28)';
                stroke = THEME.colors.redBright;
                sw = 1.4;
              }
            } else if (variant === 'senegal-ter') {
              if (c.id === '478' || c.id === '466' || c.id === '270' || c.id === '324' || c.id === '624') {
                fill = 'rgba(96, 136, 184, 0.26)';
                stroke = 'rgba(212, 175, 55, 0.45)';
                sw = 1.0;
              }
            } else if (variant === 'kenya-sgr') {
              if (c.id === '834' || c.id === '800' || c.id === '231') {
                fill = 'rgba(96, 136, 184, 0.24)';
                stroke = 'rgba(212, 175, 55, 0.45)';
                sw = 1.0;
              }
            } else if (variant === 'east-africa-compare') {
              if (c.id === '834') {
                fill = 'rgba(96, 136, 184, 0.56)';
                stroke = THEME.colors.goldLight;
                sw = 2.0;
              } else if (c.id === '800' || c.id === '231' || c.id === '646') {
                fill = 'rgba(96, 136, 184, 0.18)';
                stroke = 'rgba(212, 175, 55, 0.35)';
                sw = 0.9;
              }
            } else if (variant === 'egypt-rail') {
              if (c.id === '729' || c.id === '434') {
                fill = 'rgba(96, 136, 184, 0.22)';
                stroke = 'rgba(212, 175, 55, 0.4)';
                sw = 1.0;
              }
            }
            return (
              <path
                key={c.id}
                d={c.d}
                fill={fill}
                stroke={stroke}
                strokeWidth={sw}
                strokeLinejoin="round"
              />
            );
          })}

        {africaCountries
          .filter((c) => c.id === focusId)
          .map((focusCountry) => (
            <path
              key={focusCountry.id}
              d={focusCountry.d}
              fill={`rgba(212, 175, 55, 0.65)`}
              stroke={THEME.colors.goldLight}
              strokeWidth="2.4"
              strokeLinejoin="round"
              filter="url(#drcMapGlow)"
            />
          ))}

        {/* Variant RDC (Ep01) */}
        {!isNiger && !isAfricarail && !isSenegal && !isKenya && !isEgypt && (
          <>
            {showBlockedExports && (
              <g opacity={blockProgress}>
                <line x1={kolX} y1={kolY} x2={lobX - 30} y2={lobY + 10} stroke={THEME.colors.redBright} strokeWidth="2.5" strokeDasharray="6 5" />
                <line x1={kolX} y1={kolY} x2={kolX + 120} y2={kolY + 25} stroke={THEME.colors.redBright} strokeWidth="2.5" strokeDasharray="6 5" />
                <line x1={kolX} y1={kolY} x2={kolX + 75} y2={kolY + 115} stroke={THEME.colors.redBright} strokeWidth="2.5" strokeDasharray="6 5" />

                {[
                  [lobX - 5, lobY + 3],
                  [kolX + 65, kolY + 14],
                  [kolX + 42, kolY + 65],
                ].map(([bx, by], i) => (
                  <g key={i} transform={`translate(${bx}, ${by})`}>
                    <circle r="11" fill={THEME.colors.bgDark} stroke={THEME.colors.redBright} strokeWidth="2" />
                    <path d="M -5 -5 L 5 5 M 5 -5 L -5 5" stroke={THEME.colors.redBright} strokeWidth="2.5" strokeLinecap="round" />
                  </g>
                ))}
              </g>
            )}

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
            >
              KINSHASA
            </text>

            {showKolweziRadar && (
              <g>
                <circle
                  cx={kolX}
                  cy={kolY}
                  r={6 + pulse * 36}
                  fill="none"
                  stroke={THEME.colors.redBright}
                  strokeWidth="1.8"
                  opacity={(1 - pulse) * 0.9}
                />
                <circle cx={kolX} cy={kolY} r="5.5" fill={THEME.colors.redBright} stroke={THEME.colors.whiteOff} strokeWidth="1.5" />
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
            )}
          </>
        )}

        {/* Variant NIGER (Ep02) */}
        {isNiger && (
          <>
            {variant === 'niger-corridor' && (
              <g opacity={blockProgress}>
                {/* Corridor vers Lomé via Burkina Faso */}
                <path
                  d={`M ${niaX.toFixed(1)} ${niaY.toFixed(1)} L ${ouaX.toFixed(1)} ${ouaY.toFixed(1)} L ${lomX.toFixed(1)} ${lomY.toFixed(1)}`}
                  fill="none"
                  stroke={THEME.colors.goldLight}
                  strokeWidth="3.2"
                  strokeDasharray="8 6"
                  strokeDashoffset={dashOffset}
                />
                {/* Route bloquée vers le Bénin */}
                <line
                  x1={niaX}
                  y1={niaY}
                  x2={cotX}
                  y2={cotY}
                  stroke={THEME.colors.redBright}
                  strokeWidth="2.6"
                  strokeDasharray="6 5"
                />
                <g transform={`translate(${gayX}, ${gayY})`}>
                  <circle r="11" fill={THEME.colors.bgDark} stroke={THEME.colors.redBright} strokeWidth="2.2" />
                  <path d="M -5 -5 L 5 5 M 5 -5 L -5 5" stroke={THEME.colors.redBright} strokeWidth="2.5" strokeLinecap="round" />
                </g>
                <text
                  x={gayX + 15}
                  y={gayY + 4}
                  fill={THEME.colors.redBright}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="4"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="11"
                  fontWeight="800"
                  letterSpacing="1.2"
                >
                  BÉNIN (FERMÉ)
                </text>

                <circle cx={ouaX} cy={ouaY} r="3.2" fill={THEME.colors.whiteOff} />
                <text
                  x={ouaX - 10}
                  y={ouaY - 8}
                  textAnchor="end"
                  fill={THEME.colors.whiteOff}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                >
                  BURKINA FASO
                </text>

                <circle cx={lomX} cy={lomY} r="4.8" fill={THEME.colors.goldLight} stroke={THEME.colors.bgDark} strokeWidth="1.5" />
                <text
                  x={lomX - 12}
                  y={lomY + 14}
                  textAnchor="end"
                  fill={THEME.colors.goldLight}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="4"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="11.5"
                  fontWeight="800"
                  letterSpacing="1.3"
                >
                  PORT DE LOMÉ (~1 500 KM)
                </text>
              </g>
            )}

            {/* Niamey */}
            <circle cx={niaX} cy={niaY} r="4.5" fill={THEME.colors.whiteOff} stroke={THEME.colors.bgDark} strokeWidth="1.5" />
            <text
              x={niaX - 12}
              y={niaY - 8}
              textAnchor="end"
              fill={THEME.colors.whiteOff}
              stroke={THEME.colors.bgDark}
              strokeWidth="4"
              paintOrder="stroke"
              fontFamily={THEME.fonts.body}
              fontSize="12"
              fontWeight="800"
              letterSpacing="1.5"
            >
              NIAMEY
            </text>

            {/* Imouraren */}
            {variant === 'niger' && (
              <>
                <circle cx={imoX} cy={imoY} r="3.5" fill={THEME.colors.goldLight} stroke={THEME.colors.bgDark} strokeWidth="1.2" />
                <text
                  x={imoX + 12}
                  y={imoY + 12}
                  fill={THEME.colors.goldLight}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                >
                  IMOURAREN
                </text>
              </>
            )}

            {/* Arlit + radar */}
            {showKolweziRadar && (
              <g>
                <circle
                  cx={arlX}
                  cy={arlY}
                  r={6 + pulse * 32}
                  fill="none"
                  stroke={THEME.colors.redBright}
                  strokeWidth="1.8"
                  opacity={(1 - pulse) * 0.9}
                />
                <circle cx={arlX} cy={arlY} r="5.5" fill={THEME.colors.redBright} stroke={THEME.colors.whiteOff} strokeWidth="1.5" />
                <text
                  x={arlX + 14}
                  y={arlY - 2}
                  fill={THEME.colors.goldLight}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="4"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="12"
                  fontWeight="800"
                  letterSpacing="1.5"
                >
                  ARLIT (SOMAÏR)
                </text>
              </g>
            )}
          </>
        )}

        {/* Variant AFRICARAIL (Ep03) */}
        {isAfricarail && (
          <>
            {variant === 'africarail-corridor' && (
              <g opacity={blockProgress}>
                <path
                  d={`M ${niaX.toFixed(1)} ${niaY.toFixed(1)} L ${dosX.toFixed(1)} ${dosY.toFixed(1)} L ${parX.toFixed(1)} ${parY.toFixed(1)} L ${cotX.toFixed(1)} ${cotY.toFixed(1)}`}
                  fill="none"
                  stroke={THEME.colors.goldLight}
                  strokeWidth="3.2"
                  strokeDasharray="8 6"
                  strokeDashoffset={dashOffset}
                />
                <circle
                  cx={cotX}
                  cy={cotY}
                  r={6 + pulse * 26}
                  fill="none"
                  stroke={THEME.colors.goldLight}
                  strokeWidth="1.8"
                  opacity={(1 - pulse) * 0.9}
                />
                <circle cx={cotX} cy={cotY} r="5.2" fill={THEME.colors.goldLight} stroke={THEME.colors.bgDark} strokeWidth="1.5" />
                <text
                  x={cotX + 12}
                  y={cotY + 6}
                  fill={THEME.colors.goldLight}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="4"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="11.5"
                  fontWeight="800"
                  letterSpacing="1.3"
                >
                  PORT DE COTONOU (BÉNIN)
                </text>
              </g>
            )}

            {variant === 'africarail-planned' && (
              <g opacity={blockProgress}>
                {/* Ligne existante Abidjan - Ouagadougou (Sitarail / Bolloré) */}
                <path
                  d={`M ${abiX.toFixed(1)} ${abiY.toFixed(1)} L ${ouaX.toFixed(1)} ${ouaY.toFixed(1)}`}
                  fill="none"
                  stroke={THEME.colors.redBright}
                  strokeWidth="3.0"
                />
                <circle cx={abiX} cy={abiY} r="4.5" fill={THEME.colors.redBright} stroke={THEME.colors.whiteOff} strokeWidth="1.2" />
                <text
                  x={abiX - 10}
                  y={abiY + 14}
                  textAnchor="end"
                  fill={THEME.colors.redBright}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="4"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="10.5"
                  fontWeight="800"
                  letterSpacing="1.2"
                >
                  ABIDJAN (SITARAIL)
                </text>

                {/* Tracé prévu Africarail ~2 000 km : Cotonou - Parakou - Dosso - Niamey - Ouagadougou */}
                <path
                  d={`M ${cotX.toFixed(1)} ${cotY.toFixed(1)} L ${parX.toFixed(1)} ${parY.toFixed(1)} L ${dosX.toFixed(1)} ${dosY.toFixed(1)} L ${niaX.toFixed(1)} ${niaY.toFixed(1)} L ${ouaX.toFixed(1)} ${ouaY.toFixed(1)}`}
                  fill="none"
                  stroke={THEME.colors.goldLight}
                  strokeWidth="3.2"
                  strokeDasharray="8 5"
                  strokeDashoffset={dashOffset}
                />
                <circle cx={ouaX} cy={ouaY} r="4.2" fill={THEME.colors.whiteOff} stroke={THEME.colors.bgDark} strokeWidth="1.4" />
                <text
                  x={ouaX - 10}
                  y={ouaY - 8}
                  textAnchor="end"
                  fill={THEME.colors.whiteOff}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="3.8"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="10.5"
                  fontWeight="800"
                  letterSpacing="1.2"
                >
                  OUAGADOUGOU
                </text>
                <circle cx={cotX} cy={cotY} r="4.8" fill={THEME.colors.goldLight} stroke={THEME.colors.bgDark} strokeWidth="1.4" />
                <text
                  x={cotX + 12}
                  y={cotY + 6}
                  fill={THEME.colors.goldLight}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="4"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="10.5"
                  fontWeight="800"
                  letterSpacing="1.2"
                >
                  COTONOU
                </text>
              </g>
            )}

            {variant === 'africarail-broken' && (
              <g opacity={blockProgress}>
                {/* Ancien rail Bénin : Cotonou - Parakou */}
                <path
                  d={`M ${cotX.toFixed(1)} ${cotY.toFixed(1)} L ${parX.toFixed(1)} ${parY.toFixed(1)}`}
                  fill="none"
                  stroke="#6088B8"
                  strokeWidth="2.6"
                />
                {/* Tronçon manquant Dosso - Parakou (jamais construit) */}
                <path
                  d={`M ${dosX.toFixed(1)} ${dosY.toFixed(1)} L ${parX.toFixed(1)} ${parY.toFixed(1)}`}
                  fill="none"
                  stroke={THEME.colors.redBright}
                  strokeWidth="2.8"
                  strokeDasharray="5 5"
                />
                <g transform={`translate(${(dosX + parX) / 2}, ${(dosY + parY) / 2})`}>
                  <circle r="10" fill={THEME.colors.bgDark} stroke={THEME.colors.redBright} strokeWidth="2.2" />
                  <path d="M -4.5 -4.5 L 4.5 4.5 M 4.5 -4.5 L -4.5 4.5" stroke={THEME.colors.redBright} strokeWidth="2.4" strokeLinecap="round" />
                </g>
                <text
                  x={(dosX + parX) / 2 + 14}
                  y={(dosY + parY) / 2 + 4}
                  fill={THEME.colors.redBright}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="4"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="10.5"
                  fontWeight="800"
                  letterSpacing="1.2"
                >
                  JAMAIS CONSTRUIT
                </text>

                {/* Tronçon posé Niamey - Dosso (143 km) */}
                <path
                  d={`M ${niaX.toFixed(1)} ${niaY.toFixed(1)} L ${dosX.toFixed(1)} ${dosY.toFixed(1)}`}
                  fill="none"
                  stroke={THEME.colors.goldLight}
                  strokeWidth="4.2"
                />
                <circle
                  cx={dosX}
                  cy={dosY}
                  r={5 + pulse * 22}
                  fill="none"
                  stroke={THEME.colors.redBright}
                  strokeWidth="1.6"
                  opacity={(1 - pulse) * 0.9}
                />
                <circle cx={dosX} cy={dosY} r="4.2" fill={THEME.colors.redBright} stroke={THEME.colors.whiteOff} strokeWidth="1.4" />
                <text
                  x={dosX + 12}
                  y={dosY - 2}
                  fill={THEME.colors.goldLight}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="4"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="10.5"
                  fontWeight="800"
                  letterSpacing="1.2"
                >
                  DOSSO (143 KM)
                </text>
                <circle cx={parX} cy={parY} r="3.6" fill="#6088B8" stroke={THEME.colors.whiteOff} strokeWidth="1.2" />
                <text
                  x={parX + 10}
                  y={parY + 4}
                  fill="#BDD7F7"
                  stroke={THEME.colors.bgDark}
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="10"
                  fontWeight="700"
                  letterSpacing="1.1"
                >
                  PARAKOU
                </text>
                <circle cx={cotX} cy={cotY} r="4.2" fill="#6088B8" stroke={THEME.colors.whiteOff} strokeWidth="1.2" />
                <text
                  x={cotX + 10}
                  y={cotY + 5}
                  fill="#BDD7F7"
                  stroke={THEME.colors.bgDark}
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="10"
                  fontWeight="700"
                  letterSpacing="1.1"
                >
                  COTONOU
                </text>
              </g>
            )}

            {/* Niamey */}
            <circle cx={niaX} cy={niaY} r="4.5" fill={THEME.colors.whiteOff} stroke={THEME.colors.bgDark} strokeWidth="1.5" />
            <text
              x={niaX - 12}
              y={niaY - 8}
              textAnchor="end"
              fill={THEME.colors.whiteOff}
              stroke={THEME.colors.bgDark}
              strokeWidth="4"
              paintOrder="stroke"
              fontFamily={THEME.fonts.body}
              fontSize="12"
              fontWeight="800"
              letterSpacing="1.5"
            >
              NIAMEY
            </text>
          </>
        )}

        {/* Variant SÉNÉGAL TER (Ep04) */}
        {isSenegal && (
          <g>
            {/* Radar Cap-Vert / Dakar */}
            <circle
              cx={dakX}
              cy={dakY}
              r={5 + pulse * 24}
              fill="none"
              stroke={THEME.colors.redBright}
              strokeWidth="1.4"
              opacity={(1 - pulse) * 0.9}
            />
            <circle cx={dakX} cy={dakY} r="4" fill={THEME.colors.redBright} stroke={THEME.colors.whiteOff} strokeWidth="1.2" />
            <text
              x={dakX - 10}
              y={dakY + 4}
              textAnchor="end"
              fill={THEME.colors.whiteOff}
              stroke={THEME.colors.bgDark}
              strokeWidth="3.5"
              paintOrder="stroke"
              fontFamily={THEME.fonts.body}
              fontSize="10.5"
              fontWeight="800"
              letterSpacing="1.3"
            >
              DAKAR
            </text>

            {/* Liaison vers l'encart tactique Cap-Vert (zoom 55 km) */}
            <g opacity={blockProgress}>
              <line
                x1={dakX + 4}
                y1={dakY - 3}
                x2={focusX + 54}
                y2={focusY - 36}
                stroke={THEME.colors.goldLight}
                strokeWidth="1.3"
                strokeDasharray="3 3"
              />
              <rect
                x={focusX + 54}
                y={focusY - 82}
                width="186"
                height="92"
                rx="5"
                fill="rgba(7, 20, 38, 0.94)"
                stroke={THEME.colors.gold}
                strokeWidth="1.4"
              />
              <text
                x={focusX + 64}
                y={focusY - 66}
                fill={THEME.colors.goldLight}
                fontFamily={THEME.fonts.body}
                fontSize="6.8"
                fontWeight="800"
                letterSpacing="1.1"
              >
                CORRIDOR TER • 55 KM
              </text>

              {/* Phase 1 : Dakar -> Diamniadio (36 km, Or) */}
              <line
                x1={focusX + 70}
                y1={focusY - 36}
                x2={focusX + 148}
                y2={focusY - 36}
                stroke={THEME.colors.gold}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Phase 2 : Diamniadio -> AIBD (19 km, Rouge) */}
              <line
                x1={focusX + 148}
                y1={focusY - 36}
                x2={focusX + 220}
                y2={focusY - 36}
                stroke={THEME.colors.redBright}
                strokeWidth="3.2"
                strokeDasharray="4 2.5"
                strokeDashoffset={dashOffset * 0.4}
              />

              {/* Gares clés */}
              <circle cx={focusX + 70} cy={focusY - 36} r="3.4" fill={THEME.colors.whiteOff} stroke={THEME.colors.gold} strokeWidth="1.2" />
              <text x={focusX + 70} y={focusY - 46} textAnchor="middle" fill={THEME.colors.whiteOff} fontFamily={THEME.fonts.body} fontSize="6.2" fontWeight="800">
                DAKAR
              </text>
              <text x={focusX + 109} y={focusY - 23} textAnchor="middle" fill={THEME.colors.goldLight} fontFamily={THEME.fonts.body} fontSize="5.6" fontWeight="700">
                PHASE 1 (36 KM)
              </text>

              <circle cx={focusX + 148} cy={focusY - 36} r="3.4" fill={THEME.colors.goldLight} stroke={THEME.colors.bgDark} strokeWidth="1.2" />
              <text x={focusX + 148} y={focusY - 46} textAnchor="middle" fill={THEME.colors.goldLight} fontFamily={THEME.fonts.body} fontSize="6.2" fontWeight="800">
                DIAMNIADIO
              </text>

              <text x={focusX + 184} y={focusY - 23} textAnchor="middle" fill={THEME.colors.redBright} fontFamily={THEME.fonts.body} fontSize="5.6" fontWeight="700">
                PHASE 2 (19 KM)
              </text>

              <circle cx={focusX + 220} cy={focusY - 36} r="3.4" fill={THEME.colors.redBright} stroke={THEME.colors.whiteOff} strokeWidth="1.2" />
              <text x={focusX + 220} y={focusY - 46} textAnchor="middle" fill={THEME.colors.redBright} fontFamily={THEME.fonts.body} fontSize="6.2" fontWeight="800">
                AIBD
              </text>

              {/* Micro-points Rufisque / Sébikotane */}
              <circle cx={focusX + 109} cy={focusY - 36} r="2" fill={THEME.colors.goldLight} />
              <circle cx={focusX + 184} cy={focusY - 36} r="2" fill={THEME.colors.redBright} />

              <text x={focusX + 64} y={focusY - 4} fill={THEME.colors.grayMuted} fontFamily={THEME.fonts.body} fontSize="5.4" fontWeight="700">
                MISE EN SERVICE : DÉC. 2021 (P1) • SEPT. 2026 (P2)
              </text>
            </g>
            {/* Reference unused diaX/aibdX silently for type cleanliness */}
            <circle cx={diaX} cy={diaY} r="0" />
            <circle cx={aibdX} cy={aibdY} r="0" />
          </g>
        )}

        {/* Variant KENYA SGR & COMPARAISON TANZANIE (Ep05) */}
        {isKenya && (
          <g>
            {/* Ligne Kenya SGR : Mombasa -> Nairobi (diesel, rouge) */}
            <line
              x1={mbsX}
              y1={mbsY}
              x2={naiX}
              y2={naiY}
              stroke={THEME.colors.redBright}
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeDasharray="6 3.5"
              strokeDashoffset={dashOffset * 0.5}
            />
            <circle
              cx={mbsX}
              cy={mbsY}
              r={5 + pulse * 20}
              fill="none"
              stroke={THEME.colors.redBright}
              strokeWidth="1.4"
              opacity={(1 - pulse) * 0.85}
            />
            <circle cx={mbsX} cy={mbsY} r="4.2" fill={THEME.colors.redBright} stroke={THEME.colors.whiteOff} strokeWidth="1.3" />
            <text
              x={mbsX + 10}
              y={mbsY + 4}
              fill={THEME.colors.whiteOff}
              stroke={THEME.colors.bgDark}
              strokeWidth="3.8"
              paintOrder="stroke"
              fontFamily={THEME.fonts.body}
              fontSize="10.5"
              fontWeight="800"
              letterSpacing="1.2"
            >
              MOMBASA
            </text>
            <circle cx={naiX} cy={naiY} r="4.8" fill={THEME.colors.goldLight} stroke={THEME.colors.bgDark} strokeWidth="1.4" />
            <text
              x={naiX - 10}
              y={naiY - 8}
              textAnchor="end"
              fill={THEME.colors.whiteOff}
              stroke={THEME.colors.bgDark}
              strokeWidth="3.8"
              paintOrder="stroke"
              fontFamily={THEME.fonts.body}
              fontSize="11.5"
              fontWeight="800"
              letterSpacing="1.3"
            >
              NAIROBI
            </text>
            <text
              x={(mbsX + naiX) / 2 + 12}
              y={(mbsY + naiY) / 2 - 4}
              fill={THEME.colors.redBright}
              stroke={THEME.colors.bgDark}
              strokeWidth="3.5"
              paintOrder="stroke"
              fontFamily={THEME.fonts.body}
              fontSize="8.8"
              fontWeight="800"
              letterSpacing="0.8"
            >
              SGR DIESEL • 7,6 M$/KM
            </text>

            {/* Comparaison Tanzanie SGR électrique */}
            {isEastCompare && (
              <g opacity={blockProgress}>
                <line
                  x1={darX}
                  y1={darY}
                  x2={dodX}
                  y2={dodY}
                  stroke={THEME.colors.goldLight}
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <circle cx={darX} cy={darY} r="4" fill={THEME.colors.goldLight} stroke={THEME.colors.bgDark} strokeWidth="1.2" />
                <text
                  x={darX + 10}
                  y={darY + 5}
                  fill="#FFF2C2"
                  stroke={THEME.colors.bgDark}
                  strokeWidth="3.6"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="9.8"
                  fontWeight="800"
                  letterSpacing="1.1"
                >
                  DAR ES SALAAM
                </text>
                <circle cx={dodX} cy={dodY} r="3.8" fill={THEME.colors.goldLight} stroke={THEME.colors.bgDark} strokeWidth="1.2" />
                <text
                  x={dodX - 10}
                  y={dodY + 4}
                  textAnchor="end"
                  fill="#FFF2C2"
                  stroke={THEME.colors.bgDark}
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="9.5"
                  fontWeight="800"
                >
                  DODOMA
                </text>
                <text
                  x={(darX + dodX) / 2}
                  y={(darY + dodY) / 2 + 18}
                  textAnchor="middle"
                  fill={THEME.colors.goldLight}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="8.8"
                  fontWeight="800"
                  letterSpacing="0.8"
                >
                  SGR ÉLECTRIQUE • 5,7 M$/KM
                </text>
              </g>
            )}
          </g>
        )}

        {/* Variant ÉGYPTE RAIL (Ep05) */}
        {isEgypt && (
          <g>
            <polyline
              points={`${alxX},${alxY} ${caiX},${caiY} ${luxX},${luxY} ${aswX},${aswY}`}
              fill="none"
              stroke={THEME.colors.goldLight}
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="6 3"
              strokeDashoffset={dashOffset * 0.45}
            />
            <circle
              cx={caiX}
              cy={caiY}
              r={5 + pulse * 18}
              fill="none"
              stroke={THEME.colors.redBright}
              strokeWidth="1.3"
              opacity={(1 - pulse) * 0.85}
            />
            {[
              { x: alxX, y: alxY, label: 'ALEXANDRIE', dx: -8, dy: -6, anchor: 'end' as const },
              { x: caiX, y: caiY, label: 'LE CAIRE', dx: 10, dy: 4, anchor: 'start' as const },
              { x: luxX, y: luxY, label: 'LOUXOR', dx: 9, dy: 4, anchor: 'start' as const },
              { x: aswX, y: aswY, label: 'ASSOUAN', dx: 9, dy: 5, anchor: 'start' as const },
            ].map((pt) => (
              <g key={pt.label}>
                <circle cx={pt.x} cy={pt.y} r="3.8" fill={pt.label === 'LE CAIRE' ? THEME.colors.redBright : THEME.colors.goldLight} stroke={THEME.colors.whiteOff} strokeWidth="1.1" />
                <text
                  x={pt.x + pt.dx}
                  y={pt.y + pt.dy}
                  textAnchor={pt.anchor}
                  fill={THEME.colors.whiteOff}
                  stroke={THEME.colors.bgDark}
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  fontFamily={THEME.fonts.body}
                  fontSize="9.8"
                  fontWeight="800"
                  letterSpacing="1.1"
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
};
