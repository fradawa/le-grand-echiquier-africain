import React from 'react';
import { Img, staticFile } from 'remotion';
import { THEME } from '../../theme';
import { africaCountries, africaPoints } from '../../utils/geoData';

/**
 * Miniature YouTube V1 (1280x720) — "143 KM VERS NULLE PART"
 * Photo réelle dosso_rail.jpg + carte corridor Niger/Bénin + marqueur rouge sur l'arrêt net des rails.
 */
export const ThumbnailEp03V1: React.FC = () => {
  const { niamey, dosso, parakou, cotonou } = africaPoints;

  return (
    <div
      style={{
        position: 'relative',
        width: 1280,
        height: 720,
        overflow: 'hidden',
        backgroundColor: THEME.colors.bgDark,
        fontFamily: THEME.fonts.body,
      }}
    >
      {/* Photo réelle décalée à droite pour dégager la zone texte à gauche */}
      <Img
        src={staticFile('assets/ep03/photos/dosso_rail.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '50% 82%',
          transform: 'scale(1.08) translateX(78px)',
          filter: 'contrast(1.22) saturate(1.18) brightness(0.95)',
        }}
      />

      {/* Dégradé sombre directionnel à gauche pour lisibilité maximale sur mobile */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(96deg, rgba(6,16,32,0.98) 0%, rgba(6,16,32,0.92) 38%, rgba(6,16,32,0.40) 56%, rgba(6,16,32,0.05) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 72% 55%, transparent 32%, rgba(4,10,20,0.62) 100%)',
        }}
      />

      {/* Marqueur visuel fort pointant directement l'extrémité coupée des rails au premier plan */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <defs>
          <filter id="redGlowThumb" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Prolongement pointillé rouge vers l'impasse */}
        <line
          x1="760"
          y1="628"
          x2="670"
          y2="712"
          stroke="#FF3B3B"
          strokeWidth="8"
          strokeDasharray="16 12"
          strokeLinecap="round"
          filter="url(#redGlowThumb)"
        />
        {/* Cercle d'alerte centré sur la fin nette des deux rails */}
        <circle
          cx="770"
          cy="606"
          r="80"
          fill="rgba(217, 56, 56, 0.14)"
          stroke="#FF3B3B"
          strokeWidth="6"
          filter="url(#redGlowThumb)"
        />
        {/* Badge croix rouge à côté du terminus */}
        <g transform="translate(888, 546)">
          <circle cx="0" cy="0" r="36" fill="#D93838" stroke="#FFFFFF" strokeWidth="4.5" />
          <path d="M-14,-14 L14,14 M14,-14 L-14,14" stroke="#FFFFFF" strokeWidth="7.5" strokeLinecap="round" />
        </g>
      </svg>

      {/* Mini-carte géopolitique réelle en haut à droite (hors zone durée YouTube en bas à droite) */}
      <div
        style={{
          position: 'absolute',
          top: 24,
          right: 26,
          width: 268,
          backgroundColor: 'rgba(7, 20, 38, 0.92)',
          border: `2px solid ${THEME.colors.gold}`,
          borderRadius: 12,
          padding: '10px 12px 10px 12px',
          boxShadow: '0 14px 36px rgba(0,0,0,0.78)',
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: 2,
            color: THEME.colors.goldLight,
            marginBottom: 4,
            textAlign: 'center',
          }}
        >
          LE CORRIDOR COUPÉ
        </div>
        <svg width="244" height="176" viewBox="872 285 186 190">
          {africaCountries
            .filter((c) => c.isAfrica)
            .map((c) => {
              let fill = '#0C213D';
              let stroke = 'rgba(212,175,55,0.22)';
              if (c.id === '562') {
                fill = 'rgba(212, 175, 55, 0.38)';
                stroke = THEME.colors.gold;
              } else if (c.id === '204') {
                fill = 'rgba(96, 136, 184, 0.38)';
                stroke = '#7AA3D4';
              }
              return <path key={c.id} d={c.d} fill={fill} stroke={stroke} strokeWidth="1.2" />;
            })}
          {/* Tronçon manquant Dosso -> Parakou */}
          <line
            x1={dosso[0]}
            y1={dosso[1]}
            x2={parakou[0]}
            y2={parakou[1]}
            stroke="#FF4444"
            strokeWidth="4.5"
            strokeDasharray="6 5"
          />
          {/* Rail construit Niamey -> Dosso */}
          <line
            x1={niamey[0]}
            y1={niamey[1]}
            x2={dosso[0]}
            y2={dosso[1]}
            stroke={THEME.colors.gold}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Rail Bénin Cotonou -> Parakou */}
          <line
            x1={cotonou[0]}
            y1={cotonou[1]}
            x2={parakou[0]}
            y2={parakou[1]}
            stroke="#7AA3D4"
            strokeWidth="4"
          />
          <circle cx={niamey[0]} cy={niamey[1]} r="5" fill={THEME.colors.gold} stroke="#FFF" strokeWidth="1.5" />
          <circle cx={dosso[0]} cy={dosso[1]} r="5" fill="#FF4444" stroke="#FFF" strokeWidth="1.5" />
          <circle cx={cotonou[0]} cy={cotonou[1]} r="5" fill="#7AA3D4" stroke="#FFF" strokeWidth="1.5" />
          <text x={niamey[0] - 48} y={niamey[1] - 8} fill="#FFF" fontSize="11" fontWeight="800">
            NIAMEY
          </text>
          <text x={dosso[0] + 9} y={dosso[1] + 4} fill={THEME.colors.goldLight} fontSize="11" fontWeight="800">
            DOSSO
          </text>
          <text x={cotonou[0] + 9} y={cotonou[1] + 4} fill="#A8C8EE" fontSize="11" fontWeight="800">
            COTONOU
          </text>
        </svg>
      </div>

      {/* Bloc Texte principal à gauche (lisible même en miniature sur mobile) */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          top: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          maxWidth: 620,
        }}
      >
        <div
          style={{
            backgroundColor: '#D93838',
            color: '#FFFFFF',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 3.5,
            padding: '8px 20px',
            borderRadius: 6,
            marginBottom: 18,
            boxShadow: '0 8px 24px rgba(217, 56, 56, 0.5)',
          }}
        >
          NIGER • AFRICARAIL
        </div>

        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 120,
            fontWeight: 900,
            lineHeight: 0.92,
            color: '#FFFFFF',
            letterSpacing: 1,
            textShadow: '0 8px 32px rgba(0,0,0,0.95)',
          }}
        >
          143 KM
        </div>

        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 84,
            fontWeight: 900,
            lineHeight: 1.02,
            color: THEME.colors.gold,
            letterSpacing: 1,
            marginTop: 6,
            textShadow: '0 8px 30px rgba(0,0,0,0.95), 0 0 28px rgba(212,175,55,0.45)',
          }}
        >
          VERS NULLE
        </div>
        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 84,
            fontWeight: 900,
            lineHeight: 0.98,
            color: THEME.colors.gold,
            letterSpacing: 1,
            textShadow: '0 8px 30px rgba(0,0,0,0.95), 0 0 28px rgba(212,175,55,0.45)',
          }}
        >
          PART
        </div>

        <div
          style={{
            marginTop: 26,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: 'rgba(7, 20, 38, 0.92)',
            border: `2.5px solid ${THEME.colors.gold}`,
            borderRadius: 8,
            padding: '12px 24px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.8)',
          }}
        >
          <span style={{ color: '#FF4D4D', fontSize: 26, fontWeight: 900, letterSpacing: 1.5 }}>
            0 TRAIN
          </span>
          <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 22 }}>•</span>
          <span style={{ color: '#FFFFFF', fontSize: 24, fontWeight: 800, letterSpacing: 1.5 }}>
            2 MDS € PROMIS
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * Miniature YouTube V2 (1280x720) — "LE TRAIN FANTÔME"
 * Split diagonal percutant : face avant de la locomotive Blueline Niger vs voie coupée nette dans le sable.
 */
export const ThumbnailEp03V2: React.FC = () => {
  return (
    <div
      style={{
        position: 'relative',
        width: 1280,
        height: 720,
        overflow: 'hidden',
        backgroundColor: THEME.colors.bgDark,
        fontFamily: THEME.fonts.body,
      }}
    >
      {/* Moitié gauche : face avant de la locomotive bleue Blueline Niger */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: 'polygon(0 0, 56% 0, 46% 100%, 0 100%)',
        }}
      >
        <Img
          src={staticFile('assets/ep03/photos/niamey_terminus.jpg')}
          style={{
            position: 'absolute',
            left: -260,
            top: -20,
            width: 980,
            height: 740,
            objectFit: 'cover',
            objectPosition: '90% 42%',
            filter: 'contrast(1.20) saturate(1.24)',
          }}
        />
      </div>

      {/* Moitié droite : vraie photo du rail qui s'arrête net dans le sable */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: 'polygon(56% 0, 100% 0, 100% 100%, 46% 100%)',
        }}
      >
        <Img
          src={staticFile('assets/ep03/photos/dosso_rail.jpg')}
          style={{
            position: 'absolute',
            left: 360,
            top: -10,
            width: 1080,
            height: 740,
            objectFit: 'cover',
            objectPosition: '50% 42%',
            filter: 'contrast(1.24) saturate(1.18)',
          }}
        />
      </div>

      {/* Dégradé sombre en bas pour détacher le titre */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(6,16,32,0.10) 0%, rgba(6,16,32,0.18) 42%, rgba(6,16,32,0.92) 76%, rgba(6,16,32,0.98) 100%)',
        }}
      />

      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <defs>
          <filter id="splitGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Trait de coupe diagonal or */}
        <line
          x1="717"
          y1="0"
          x2="589"
          y2="720"
          stroke={THEME.colors.gold}
          strokeWidth="7"
          filter="url(#splitGlow)"
        />
        {/* Cercle rouge sur l'interruption nette des rails (haut du tronçon à droite) */}
        <circle
          cx="952"
          cy="275"
          r="54"
          fill="rgba(217, 56, 56, 0.16)"
          stroke="#FF3B3B"
          strokeWidth="6"
          filter="url(#splitGlow)"
        />
        <line
          x1="952"
          y1="219"
          x2="952"
          y2="145"
          stroke="#FF3B3B"
          strokeWidth="6"
          strokeDasharray="12 10"
          strokeLinecap="round"
          filter="url(#splitGlow)"
        />
        <g transform="translate(1042, 222)">
          <circle cx="0" cy="0" r="34" fill="#D93838" stroke="#FFFFFF" strokeWidth="4.5" />
          <text
            x="0"
            y="13"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="42"
            fontWeight="900"
            fontFamily="Montserrat, sans-serif"
          >
            ?
          </text>
        </g>
      </svg>

      {/* Pastille haute gauche */}
      <div
        style={{
          position: 'absolute',
          top: 28,
          left: 44,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: '#D93838',
          padding: '10px 22px',
          borderRadius: 6,
          boxShadow: '0 8px 26px rgba(217, 56, 56, 0.55)',
        }}
      >
        <span style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 800, letterSpacing: 2.5 }}>
          AFRICARAIL • 2 MDS € PROMIS
        </span>
      </div>

      {/* Titre choc en bas à gauche (hors vignette durée bas droite) */}
      <div
        style={{
          position: 'absolute',
          left: 44,
          bottom: 38,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}
      >
        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 94,
            fontWeight: 900,
            lineHeight: 0.94,
            color: '#FFFFFF',
            letterSpacing: 1.5,
            textShadow: '0 8px 34px rgba(0,0,0,0.98)',
          }}
        >
          LE TRAIN <span style={{ color: THEME.colors.gold }}>FANTÔME</span>
        </div>

        <div
          style={{
            marginTop: 18,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: 'rgba(7, 20, 38, 0.92)',
            border: `2.5px solid ${THEME.colors.gold}`,
            borderRadius: 8,
            padding: '10px 22px',
          }}
        >
          <span style={{ color: THEME.colors.goldLight, fontSize: 24, fontWeight: 800, letterSpacing: 2 }}>
            143 KM POSÉS AU NIGER
          </span>
          <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 22 }}>•</span>
          <span style={{ color: '#FF5555', fontSize: 24, fontWeight: 900, letterSpacing: 1.5 }}>
            COUPÉS DE LA MER
          </span>
        </div>
      </div>
    </div>
  );
};
