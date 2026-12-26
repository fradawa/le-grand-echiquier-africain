import React from 'react';
import { geoGraticule10, geoOrthographic, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';

const topology = worldAtlas as unknown as Topology<{
  countries: GeometryCollection<{ name: string }>;
}>;
const countries = feature(topology, topology.objects.countries).features.filter(
  (f) => String(f.id) !== '010'
);
const graticule = geoGraticule10();

interface GlobeProjectionProps {
  size?: number;
  startLon?: number;
  endLon?: number;
  lat?: number;
  highlightChina?: boolean;
  highlightUSA?: boolean;
  focusCountryId?: string;
  focusPoint?: [number, number];
  highlightGoldIds?: string[];
  highlightRedIds?: string[];
}

export const GlobeProjection: React.FC<GlobeProjectionProps> = ({
  size = 780,
  startLon = -5,
  endLon = -25,
  lat = 6,
  highlightChina = false,
  highlightUSA = false,
  focusCountryId = '180',
  focusPoint = [25.47, -10.71],
  highlightGoldIds = [],
  highlightRedIds = [],
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const lon = interpolate(frame, [0, durationInFrames], [startLon, endLon]);

  const projection = geoOrthographic()
    .scale(size * 0.45)
    .translate([size / 2, size / 2])
    .rotate([lon, lat, 0]);

  const pathGen = geoPath(projection);
  const spherePath = pathGen({ type: 'Sphere' }) || '';
  const gratPath = pathGen(graticule) || '';
  const focalPt = projection(focusPoint);
  const redSet = new Set(highlightRedIds);
  const goldSet = new Set(highlightGoldIds);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: 'visible' }}>
      <defs>
        <radialGradient id="globeAtmosphere" cx="42%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#0E284B" />
          <stop offset="75%" stopColor="#061224" />
          <stop offset="100%" stopColor="#020812" />
        </radialGradient>
        <filter id="globeGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="16" floodColor={THEME.colors.gold} floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Halo atmosphérique & sphère */}
      <path
        d={spherePath}
        fill="url(#globeAtmosphere)"
        stroke="rgba(212, 175, 55, 0.45)"
        strokeWidth="2"
        filter="url(#globeGlow)"
      />
      <path d={gratPath} fill="none" stroke="rgba(212, 175, 55, 0.1)" strokeWidth="0.8" />

      {/* Pays projetés sur le globe 3D */}
      {countries.map((c) => {
        const d = pathGen(c);
        if (!d) return null;
        const id = String(c.id);
        let fill = '#0F2747';
        let stroke = 'rgba(212, 175, 55, 0.25)';
        let sw = 0.7;

        if (id === focusCountryId) {
          fill = THEME.colors.gold;
          stroke = THEME.colors.goldLight;
          sw = 1.6;
        } else if ((highlightChina && id === '156') || redSet.has(id)) {
          fill = THEME.colors.red;
          stroke = THEME.colors.redBright;
          sw = 1.2;
        } else if ((highlightUSA && id === '840') || goldSet.has(id)) {
          fill = 'rgba(212, 175, 55, 0.45)';
          stroke = THEME.colors.goldLight;
          sw = 1.0;
        }

        return <path key={id} d={d} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />;
      })}

      {/* Point lumineux sur le site clé si visible sur la face du globe */}
      {focalPt && (
        <g>
          <circle cx={focalPt[0]} cy={focalPt[1]} r="14" fill="none" stroke={THEME.colors.redBright} strokeWidth="2" opacity="0.7" />
          <circle cx={focalPt[0]} cy={focalPt[1]} r="5" fill={THEME.colors.redBright} stroke={THEME.colors.whiteOff} strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
};
