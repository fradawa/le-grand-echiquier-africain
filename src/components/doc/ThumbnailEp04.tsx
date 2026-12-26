import React from 'react';
import { Img, staticFile } from 'remotion';
import { THEME } from '../../theme';

/**
 * Miniature YouTube V1 (1280x720) — "17 MDS vs 37 MDS : QUI ENCAISSE ?"
 */
export const ThumbnailEp04V1: React.FC = () => {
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
        src={staticFile('assets/ep04/photos/ter_gare_dakar.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '70% 55%',
          transform: 'scale(1.06) translateX(90px)',
          filter: 'contrast(1.18) saturate(1.12) brightness(0.92)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(96deg, rgba(6,16,32,0.98) 0%, rgba(6,16,32,0.93) 42%, rgba(6,16,32,0.45) 62%, rgba(6,16,32,0.08) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 74% 52%, transparent 34%, rgba(4,10,20,0.65) 100%)',
        }}
      />

      {/* Encart Audit 2023 en haut à droite */}
      <div
        style={{
          position: 'absolute',
          top: 26,
          right: 28,
          backgroundColor: 'rgba(7, 20, 38, 0.93)',
          border: `2px solid ${THEME.colors.gold}`,
          borderRadius: 10,
          padding: '14px 22px',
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
            marginBottom: 6,
          }}
        >
          AUDIT EXPLOITATION 2023
        </div>
        <div style={{ display: 'flex', gap: 18, alignItems: 'baseline', justifyContent: 'center' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#889BB5', letterSpacing: 1.5 }}>RECETTES</div>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 32, fontWeight: 900, color: THEME.colors.gold }}>
              17,25 MD
            </div>
          </div>
          <div style={{ fontSize: 22, fontWeight: 900, color: '#FFFFFF', opacity: 0.5 }}>vs</div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#889BB5', letterSpacing: 1.5 }}>DÉPENSES</div>
            <div style={{ fontFamily: THEME.fonts.title, fontSize: 32, fontWeight: 900, color: '#FF4444' }}>
              37+ MD
            </div>
          </div>
        </div>
      </div>

      {/* Bloc Texte principal à gauche */}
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
          maxWidth: 660,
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
          SÉNÉGAL • TER DE DAKAR
        </div>

        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 96,
            fontWeight: 900,
            lineHeight: 0.94,
            color: '#FFFFFF',
            letterSpacing: 1,
            textShadow: '0 8px 32px rgba(0,0,0,0.95)',
          }}
        >
          QUI ENCAISSE
        </div>
        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 94,
            fontWeight: 900,
            lineHeight: 1.0,
            color: THEME.colors.gold,
            letterSpacing: 1,
            marginTop: 8,
            textShadow: '0 8px 30px rgba(0,0,0,0.95), 0 0 28px rgba(212,175,55,0.45)',
          }}
        >
          VRAIMENT ?
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: 2,
            color: '#F4F1E6',
            backgroundColor: 'rgba(7, 20, 38, 0.88)',
            borderLeft: `5px solid ${THEME.colors.gold}`,
            padding: '10px 18px',
            borderRadius: '0 6px 6px 0',
          }}
        >
          500 F LE BILLET • QUI PAIE LE RESTE ?
        </div>
      </div>
    </div>
  );
};

/**
 * Miniature YouTube V2 (1280x720) — "TER DE DAKAR : LE PIÈGE DES CONTRATS"
 */
export const ThumbnailEp04V2: React.FC = () => {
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
        src={staticFile('assets/ep04/photos/ter_dakar.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '60% 48%',
          transform: 'scale(1.06) translateX(110px)',
          filter: 'contrast(1.18) saturate(1.1) brightness(0.9)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(96deg, rgba(6,16,32,0.98) 0%, rgba(6,16,32,0.92) 40%, rgba(6,16,32,0.38) 60%, rgba(6,16,32,0.06) 100%)',
        }}
      />

      {/* Bloc Texte principal à gauche */}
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
          maxWidth: 640,
        }}
      >
        <div
          style={{
            backgroundColor: THEME.colors.gold,
            color: '#071426',
            fontSize: 21,
            fontWeight: 900,
            letterSpacing: 3,
            padding: '8px 20px',
            borderRadius: 6,
            marginBottom: 18,
          }}
        >
          TER DE DAKAR • LES CHIFFRES
        </div>

        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 108,
            fontWeight: 900,
            lineHeight: 0.92,
            color: '#FFFFFF',
            textShadow: '0 8px 32px rgba(0,0,0,0.95)',
          }}
        >
          1 000+ MDS
        </div>
        <div
          style={{
            fontFamily: THEME.fonts.title,
            fontSize: 82,
            fontWeight: 900,
            lineHeight: 1.04,
            color: '#FF4444',
            marginTop: 8,
            textShadow: '0 8px 30px rgba(0,0,0,0.95)',
          }}
        >
          POUR QUI ?
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.8,
            color: THEME.colors.goldLight,
            backgroundColor: 'rgba(7, 20, 38, 0.9)',
            borderLeft: '5px solid #FF4444',
            padding: '10px 18px',
            borderRadius: '0 6px 6px 0',
            whiteSpace: 'nowrap',
          }}
        >
          420 F RECETTE • ~900 F COÛT / TRAJET
        </div>
      </div>
    </div>
  );
};
