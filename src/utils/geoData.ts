import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas50 from 'world-atlas/countries-50m.json';
import worldAtlas110 from 'world-atlas/countries-110m.json';

export interface CountryPath {
  id: string;
  name: string;
  d: string;
  isAfrica: boolean;
}

// IDs ISO 3166-1 numériques des pays d'Afrique (54 États + Sahara Occidental)
const AFRICA_IDS = new Set([
  '012', '024', '072', '108', '120', '132', '140', '148', '174', '178',
  '180', '204', '226', '231', '232', '262', '266', '270', '288', '324',
  '384', '404', '426', '430', '434', '450', '454', '466', '478', '480',
  '504', '508', '516', '562', '566', '624', '646', '678', '686', '690',
  '694', '706', '710', '716', '728', '729', '732', '748', '768', '788',
  '800', '818', '834', '854', '894',
]);

// IDs principaux de l'UE pour coloration stratégique sur la carte mondiale
export const EU_IDS = new Set([
  '040', '056', '100', '191', '196', '203', '208', '233', '246', '250',
  '276', '300', '348', '372', '380', '428', '440', '442', '470', '528',
  '616', '620', '642', '703', '705', '724', '752',
]);

const topology = worldAtlas50 as unknown as Topology<{
  countries: GeometryCollection<{ name: string }>;
}>;

const topologyWorld = worldAtlas110 as unknown as Topology<{
  countries: GeometryCollection<{ name: string }>;
}>;

const allFeatures = feature(topology, topology.objects.countries).features;
const allWorldFeatures = feature(topologyWorld, topologyWorld.objects.countries).features;

// 1. Projection dédiée à la carte d'Afrique (1920x1080, décalée à droite pour laisser place au repère chiffré à gauche)
const africaBounds: GeoJSON.Feature = {
  type: 'Feature',
  properties: {},
  geometry: {
    type: 'Polygon',
    coordinates: [[[-20, 38], [52, 38], [52, -36], [-20, -36], [-20, 38]]],
  },
};

export const africaProjection = geoNaturalEarth1().fitExtent(
  [
    [520, 60],
    [1820, 1020],
  ],
  africaBounds
);

const africaPathGen = geoPath(africaProjection);
export const africaGraticulePath = africaPathGen(geoGraticule10()) || '';

export const africaCountries: CountryPath[] = allFeatures
  .map((f) => {
    const id = String(f.id ?? '');
    const d = africaPathGen(f) || '';
    return {
      id,
      name: f.properties?.name || '',
      d,
      isAfrica: AFRICA_IDS.has(id),
    };
  })
  .filter((c) => c.d.length > 0 && c.id !== '010'); // Exclure Antarctique

const drcFeature = allFeatures.find((f) => String(f.id) === '180');
export const drcCentroidAfrica = drcFeature
  ? africaPathGen.centroid(drcFeature)
  : [1193, 583];

const nigerFeature = allFeatures.find((f) => String(f.id) === '562');
export const nigerCentroidAfrica = nigerFeature
  ? africaPathGen.centroid(nigerFeature)
  : [1010, 310];

const senegalFeature = allFeatures.find((f) => String(f.id) === '686');
export const senegalCentroidAfrica = senegalFeature
  ? africaPathGen.centroid(senegalFeature)
  : [722, 342];

const kenyaFeature = allFeatures.find((f) => String(f.id) === '404');
export const kenyaCentroidAfrica = kenyaFeature
  ? africaPathGen.centroid(kenyaFeature)
  : [1375, 515];

const egyptFeature = allFeatures.find((f) => String(f.id) === '818');
export const egyptCentroidAfrica = egyptFeature
  ? africaPathGen.centroid(egyptFeature)
  : [1295, 225];

export const africaPoints = {
  kolwezi: africaProjection([25.47, -10.71]) || [1210, 671],
  kinshasa: africaProjection([15.26, -4.44]) || [1113, 601],
  lobito: africaProjection([13.53, -12.36]) || [1095, 688],
  arlit: africaProjection([7.38, 18.74]) || [1008, 285],
  imouraren: africaProjection([7.42, 18.08]) || [1009, 293],
  niamey: africaProjection([2.12, 13.51]) || [944, 351],
  ouagadougou: africaProjection([-1.52, 12.37]) || [899, 365],
  lome: africaProjection([1.22, 6.13]) || [932, 444],
  cotonou: africaProjection([2.42, 6.37]) || [947, 441],
  gayaBorder: africaProjection([3.45, 11.88]) || [960, 372],
  dosso: africaProjection([3.19, 13.05]) || [957, 357],
  parakou: africaProjection([2.63, 9.34]) || [950, 404],
  abidjan: africaProjection([-4.01, 5.36]) || [867, 454],
  dakar: africaProjection([-17.433, 14.677]) || [703, 338],
  diamniadio: africaProjection([-17.176, 14.725]) || [706, 337],
  aibd: africaProjection([-17.073, 14.670]) || [707, 338],
  nairobi: africaProjection([36.8219, -1.2921]) || [1375, 535],
  mombasa: africaProjection([39.6682, -4.0435]) || [1410, 568],
  darEsSalaam: africaProjection([39.2083, -6.7924]) || [1405, 602],
  morogoro: africaProjection([37.661, -6.821]) || [1386, 603],
  dodoma: africaProjection([35.7516, -6.163]) || [1362, 595],
  cairo: africaProjection([31.2357, 30.0444]) || [1305, 195],
  alexandria: africaProjection([29.9187, 31.2001]) || [1289, 181],
  luxor: africaProjection([32.6396, 25.6872]) || [1323, 248],
  aswan: africaProjection([32.8998, 24.0889]) || [1326, 268],
};

// 2. Projection mondiale pour la carte des flux géopolitiques (1920x1080)
export const worldProjection = geoNaturalEarth1().fitExtent(
  [
    [70, 120],
    [1850, 1030],
  ],
  { type: 'Sphere' }
);

const worldPathGen = geoPath(worldProjection);
export const worldGraticulePath = worldPathGen(geoGraticule10()) || '';
export const worldSpherePath = worldPathGen({ type: 'Sphere' }) || '';

export const worldCountries: CountryPath[] = allWorldFeatures
  .filter((f) => String(f.id) !== '010')
  .map((f) => {
    const id = String(f.id ?? '');
    return {
      id,
      name: f.properties?.name || '',
      d: worldPathGen(f) || '',
      isAfrica: AFRICA_IDS.has(id),
    };
  })
  .filter((c) => c.d.length > 0);

export const worldPoints = {
  kolwezi: worldProjection([25.47, -10.71]) || [1086, 637],
  lobito: worldProjection([13.53, -12.36]) || [1027, 646],
  shanghai: worldProjection([121.47, 31.23]) || [1535, 395],
  beijing: worldProjection([116.4, 39.9]) || [1510, 345],
  washington: worldProjection([-77.03, 38.9]) || [605, 351],
  brussels: worldProjection([4.35, 50.85]) || [979, 283],
  morowali: worldProjection([122.16, -2.84]) || [1530, 595],
};

// Générateur de courbe géodésique lissée (arc SVG quadratique) entre deux points projetés
export function buildArcPath(
  from: [number, number],
  to: [number, number],
  curveHeight = -90
): string {
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2 + curveHeight;
  return `M ${from[0].toFixed(1)} ${from[1].toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${to[0].toFixed(1)} ${to[1].toFixed(1)}`;
}
