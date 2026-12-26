import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BatteryCharging, Smartphone, Satellite } from 'lucide-react';
import { THEME } from '../theme';

export const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8 },
  });

  const titleOpacity = interpolate(frame, [10, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titleY = interpolate(frame, [10, 35], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Apparition rythmée sur la voix off : "batterie... smartphone... satellite..."
  const icon1Progress = spring({ frame: frame - 22, fps, config: { damping: 12 } });
  const icon2Progress = spring({ frame: frame - 52, fps, config: { damping: 12 } });
  const icon3Progress = spring({ frame: frame - 82, fps, config: { damping: 12 } });

  const lineProgress = interpolate(frame, [25, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cameraZoom = interpolate(frame, [0, 180], [1, 1.06]);
  const fadeOut = interpolate(frame, [166, 180], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pillars = [
    { Icon: BatteryCharging, label: 'ÉNERGIE', progress: icon1Progress },
    { Icon: Smartphone, label: 'TÉLÉCOMS', progress: icon2Progress },
    { Icon: Satellite, label: 'SPATIAL', progress: icon3Progress },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${cameraZoom})`,
        opacity: fadeOut,
        zIndex: 1,
      }}
    >
      {/* Plateau d'échiquier perspectif subtil en arrière-plan */}
      <div
        style={{
          position: 'absolute',
          bottom: -140,
          width: 1400,
          height: 520,
          transform: 'perspective(800px) rotateX(62deg)',
          backgroundImage: `
            linear-gradient(45deg, rgba(212, 175, 55, 0.08) 25%, transparent 25%),
            linear-gradient(-45deg, rgba(212, 175, 55, 0.08) 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, rgba(212, 175, 55, 0.08) 75%),
            linear-gradient(-45deg, transparent 75%, rgba(212, 175, 55, 0.08) 75%)
          `,
          backgroundSize: '120px 120px',
          backgroundPosition: '0 0, 0 60px, 60px -60px, -60px 0',
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 20%, transparent 72%)',
          pointerEvents: 'none',
        }}
      />

      {/* Emblème / Pièce d'échiquier */}
      <div style={{ transform: `scale(${logoScale})`, marginBottom: 22 }}>
        <svg width="110" height="110" viewBox="0 0 100 100" fill="none">
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke={THEME.colors.gold}
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.75"
          />
          <path
            d="M32 78H68M36 78L40 68H60L64 78M42 68V48L35 44V34L45 22H55L65 30V48L58 54V68"
            stroke={THEME.colors.gold}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="rgba(212, 175, 55, 0.16)"
          />
          <circle cx="50" cy="36" r="3.5" fill={THEME.colors.redBright} />
        </svg>
      </div>

      {/* Titre Principal */}
      <h1
        style={{
          fontFamily: THEME.fonts.title,
          fontSize: 66,
          fontWeight: 900,
          color: THEME.colors.whiteOff,
          margin: 0,
          textAlign: 'center',
          letterSpacing: 4,
          textTransform: 'uppercase',
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textShadow: `0 6px 28px rgba(0,0,0,0.85), 0 0 32px ${THEME.colors.goldGlow}`,
        }}
      >
        LE GRAND ÉCHIQUIER <span style={{ color: THEME.colors.gold }}>AFRICAIN</span>
      </h1>

      {/* Slogan minimal */}
      <p
        style={{
          fontFamily: THEME.fonts.body,
          fontSize: 17,
          color: THEME.colors.goldLight,
          margin: '12px 0 46px 0',
          letterSpacing: 6,
          textTransform: 'uppercase',
          opacity: titleOpacity * 0.9,
          fontWeight: 300,
        }}
      >
        Derrière les événements, les véritables enjeux
      </p>

      {/* Représentation visuelle des 3 secteurs stratégiques (sans paragraphe) */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 110,
        }}
      >
        {/* Ligne de connexion dorée animée reliant les 3 icônes */}
        <svg
          width="520"
          height="4"
          viewBox="0 0 520 4"
          style={{
            position: 'absolute',
            top: 42,
            zIndex: 0,
          }}
        >
          <line
            x1="0"
            y1="2"
            x2={520 * lineProgress}
            y2="2"
            stroke={THEME.colors.gold}
            strokeWidth="1.5"
            strokeDasharray="6 6"
            opacity="0.65"
          />
        </svg>

        {pillars.map(({ Icon, label, progress }, idx) => (
          <div
            key={idx}
            style={{
              zIndex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              opacity: Math.max(0, Math.min(1, progress)),
              transform: `scale(${0.7 + 0.3 * Math.max(0, Math.min(1, progress))})`,
            }}
          >
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: '50%',
                backgroundColor: 'rgba(7, 20, 38, 0.96)',
                border: `2px solid ${THEME.colors.gold}`,
                boxShadow: `0 0 24px ${THEME.colors.goldGlow}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon size={36} color={THEME.colors.goldLight} strokeWidth={1.75} />
            </div>
            <span
              style={{
                fontFamily: THEME.fonts.body,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 3,
                color: THEME.colors.whiteOff,
                opacity: 0.85,
              }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
