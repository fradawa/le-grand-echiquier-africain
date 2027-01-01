import React from 'react';
import { Img, staticFile } from 'remotion';
import { THEME } from '../../theme';

/**
 * Miniature A (1280x720) — Face-à-face politique : Diomaye Faye vs Ousmane Sonko
 */
export const ThumbnailEp06A: React.FC = () => {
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
      {/* Moitié gauche : Bassirou Diomaye Faye */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '50%', overflow: 'hidden' }}>
        <Img
          src={staticFile('assets/ep06/photos/diomaye_faye.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 0%',
            transform: 'scale(1.0)',
            filter: 'contrast(1.16) saturate(1.1) brightness(0.92)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(6,16,32,0.35) 0%, rgba(6,16,32,0.08) 40%, rgba(6,16,32,0.92) 88%)',
          }}
        />
      </div>

      {/* Moitié droite : Ousmane Sonko */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '50%', overflow: 'hidden' }}>
        <Img
          src={staticFile('assets/ep06/photos/ousmane_sonko.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '48% 18%',
            transform: 'scale(1.38)',
            filter: 'contrast(1.16) saturate(1.08) brightness(0.88)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(6,16,32,0.35) 0%, rgba(6,16,32,0.12) 40%, rgba(6,16,32,0.92) 88%)',
          }}
        />
        {/* Légère teinte rouge froide à droite pour contraster */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(130, 18, 18, 0.14)',
          }}
        />
      </div>

      {/* Séparateur central or */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '50%',
          width: 6,
          transform: 'translateX(-50%)',
          background: `linear-gradient(180deg, ${THEME.colors.goldLight}, ${THEME.colors.gold}, ${THEME.colors.redBright})`,
          boxShadow: '0 0 22px rgba(0,0,0,0.9)',
        }}
      />

      {/* Badge haut gauche */}
      <div
        style={{
          position: 'absolute',
          top: 26,
          left: 28,
          backgroundColor: 'rgba(7, 20, 38, 0.9)',
          borderLeft: `5px solid ${THEME.colors.gold}`,
          padding: '8px 18px',
          borderRadius: '0 6px 6px 0',
          color: THEME.colors.goldLight,
          fontSize: 20,
          fontWeight: 800,
          letterSpacing: 3,
        }}
      >
        DÉFEND L'ACCORD
      </div>

      {/* Badge haut droit */}
      <div
        style={{
          position: 'absolute',
          top: 26,
          right: 28,
          backgroundColor: 'rgba(130, 18, 18, 0.92)',
          borderRight: `5px solid #FF5555`,
          padding: '8px 18px',
          borderRadius: '6px 0 0 6px',
          color: '#FFFFFF',
          fontSize: 20,
          fontWeight: 800,
          letterSpacing: 3,
        }}
      >
        CRITIQUE
      </div>

      {/* Bandeau texte principal en bas */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 24,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 40px',
        }}
      >
        <div
          style={{
            backgroundColor: '#D93838',
            color: '#FFFFFF',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 4,
            padding: '6px 22px',
            borderRadius: 6,
            marginBottom: 10,
            boxShadow: '0 8px 20px rgba(0,0,0,0.65)',
          }}
        >
          SÉNÉGAL • FMI • 2026
        </div>
        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 96,
            fontWeight: 900,
            lineHeight: 0.95,
            color: THEME.colors.goldLight,
            textShadow: '0 8px 28px rgba(0,0,0,0.98), 0 2px 4px rgba(0,0,0,1)',
            letterSpacing: 1,
          }}
        >
          2 MILLIARDS $
        </div>
        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 60,
            fontWeight: 900,
            lineHeight: 1.04,
            color: '#FFFFFF',
            marginTop: 6,
            textShadow: '0 8px 28px rgba(0,0,0,0.98), 0 2px 4px rgba(0,0,0,1)',
          }}
        >
          POURQUOI LE CLASH ?
        </div>
      </div>
    </div>
  );
};

/**
 * Miniature B (1280x720) — Chiffre choc : -313 MDS / QUI PAIE ?
 */
export const ThumbnailEp06B: React.FC = () => {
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
      <Img
        src={staticFile('assets/ep06/photos/power_lines_sunset.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '68% 55%',
          transform: 'scale(1.06)',
          filter: 'contrast(1.22) saturate(1.18) brightness(0.9)',
        }}
      />

      {/* Dégradé sombre côté gauche pour lisibilité maximale */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(96deg, rgba(6,16,32,0.98) 0%, rgba(6,16,32,0.93) 44%, rgba(6,16,32,0.48) 68%, rgba(6,16,32,0.12) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 78% 46%, transparent 32%, rgba(4,10,20,0.6) 100%)',
        }}
      />

      {/* Encart comparatif haut droit */}
      <div
        style={{
          position: 'absolute',
          top: 32,
          right: 34,
          backgroundColor: 'rgba(7, 20, 38, 0.92)',
          border: `2px solid ${THEME.colors.gold}`,
          borderRadius: 10,
          padding: '16px 24px',
          boxShadow: '0 14px 36px rgba(0,0,0,0.8)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 2.5,
            color: THEME.colors.goldLight,
            marginBottom: 8,
          }}
        >
          SUBVENTIONS ÉNERGIE
        </div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'baseline', justifyContent: 'center' }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#9DB0C9', letterSpacing: 1.5 }}>2026</div>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 36, fontWeight: 900, color: '#FF4E4E' }}>
              790 MDS
            </div>
          </div>
          <div style={{ fontSize: 28, fontWeight: 900, color: THEME.colors.gold }}>→</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#9DB0C9', letterSpacing: 1.5 }}>2027</div>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 36, fontWeight: 900, color: THEME.colors.goldLight }}>
              477 MDS
            </div>
          </div>
        </div>
      </div>

      {/* Bloc Texte principal à gauche */}
      <div
        style={{
          position: 'absolute',
          left: 56,
          top: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          maxWidth: 700,
        }}
      >
        <div
          style={{
            backgroundColor: THEME.colors.gold,
            color: '#071426',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 3,
            padding: '8px 20px',
            borderRadius: 6,
            marginBottom: 22,
          }}
        >
          SÉNÉGAL • ACCORD FMI
        </div>

        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 130,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 0.92,
            textShadow: '0 8px 30px rgba(0,0,0,0.9)',
          }}
        >
          -313 MDS
        </div>
        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 82,
            fontWeight: 900,
            color: '#FF4A4A',
            lineHeight: 1.05,
            marginTop: 8,
            textShadow: '0 8px 30px rgba(0,0,0,0.9)',
          }}
        >
          QUI PAIE ?
        </div>

        <div
          style={{
            marginTop: 28,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: 'rgba(7, 20, 38, 0.88)',
            borderLeft: `5px solid #FF4A4A`,
            padding: '12px 22px',
            borderRadius: '0 6px 6px 0',
            color: THEME.colors.whiteOff,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.6,
          }}
        >
          PLUS QUE TOUT LE BUDGET SANTÉ (246,7 MDS)
        </div>
      </div>
    </div>
  );
};

/**
 * Miniature C (1280x720) — Dossier dette cachée : 71% -> 105%
 */
export const ThumbnailEp06C: React.FC = () => {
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
      <Img
        src={staticFile('assets/ep04/photos/imf_hq.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '70% 50%',
          transform: 'scale(1.06)',
          filter: 'contrast(1.16) saturate(0.82) brightness(0.75)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(96deg, rgba(6,16,32,0.98) 0%, rgba(6,16,32,0.94) 48%, rgba(6,16,32,0.52) 72%, rgba(6,16,32,0.18) 100%)',
        }}
      />

      {/* Tampon dossier en haut à droite */}
      <div
        style={{
          position: 'absolute',
          top: 52,
          right: 48,
          transform: 'rotate(-8deg)',
          border: '6px solid #E24444',
          borderRadius: 10,
          padding: '12px 26px',
          backgroundColor: 'rgba(130, 18, 18, 0.28)',
          boxShadow: '0 12px 30px rgba(0,0,0,0.6)',
        }}
      >
        <div
          style={{
            fontFamily: THEME.fonts.body,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 4,
            color: '#FF5C5C',
          }}
        >
          FMI 26/331
        </div>
      </div>

      {/* Bloc Texte principal à gauche */}
      <div
        style={{
          position: 'absolute',
          left: 56,
          top: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          maxWidth: 780,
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
            marginBottom: 24,
          }}
        >
          SÉNÉGAL • DETTE PUBLIQUE
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
          <span
            style={{
              fontFamily: THEME.fonts.title,
              fontSize: 104,
              fontWeight: 900,
              color: '#9DB8DA',
              lineHeight: 0.95,
              textShadow: '0 8px 24px rgba(0,0,0,0.9)',
            }}
          >
            71%
          </span>
          <span
            style={{
              fontFamily: THEME.fonts.body,
              fontSize: 70,
              fontWeight: 900,
              color: THEME.colors.gold,
            }}
          >
            →
          </span>
          <span
            style={{
              fontFamily: THEME.fonts.title,
              fontSize: 124,
              fontWeight: 900,
              color: '#FF4A4A',
              lineHeight: 0.95,
              textShadow: '0 8px 30px rgba(0,0,0,0.9)',
            }}
          >
            105%
          </span>
        </div>

        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 74,
            fontWeight: 900,
            color: THEME.colors.goldLight,
            lineHeight: 1.05,
            marginTop: 14,
            textShadow: '0 8px 30px rgba(0,0,0,0.9)',
          }}
        >
          LA DETTE CACHÉE
        </div>

        <div
          style={{
            marginTop: 26,
            backgroundColor: 'rgba(7, 20, 38, 0.9)',
            borderLeft: `5px solid ${THEME.colors.gold}`,
            padding: '12px 22px',
            borderRadius: '0 6px 6px 0',
            color: THEME.colors.whiteOff,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.6,
          }}
        >
          AUDIT 2019–2023 • +8 PTS DE DÉFICIT / AN
        </div>
      </div>
    </div>
  );
};
