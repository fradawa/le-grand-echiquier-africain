import React from 'react';
import { Sequence } from 'remotion';
import { BackgroundGrid } from './components/BackgroundGrid';
import { SceneIntro } from './components/SceneIntro';
import { SceneMap } from './components/SceneMap';
import { SceneData } from './components/SceneData';
import { SceneOutro } from './components/SceneOutro';

export const MainVideo: React.FC = () => {
  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#071426',
        position: 'relative',
        width: 1920,
        height: 1080,
        overflow: 'hidden',
      }}
    >
      {/* Arrière-plan permanent avec grille radar */}
      <BackgroundGrid />

      {/* Scène 1 : Intro (0.0s à 6.0s = 180 frames) */}
      <Sequence from={0} durationInFrames={180}>
        <SceneIntro />
      </Sequence>

      {/* Scène 2 : Carte RDC (6.0s à 13.5s = 225 frames) */}
      <Sequence from={180} durationInFrames={225}>
        <SceneMap />
      </Sequence>

      {/* Scène 3 : Données & Tensions Géopolitiques (13.5s à 20.0s = 195 frames) */}
      <Sequence from={405} durationInFrames={195}>
        <SceneData />
      </Sequence>

      {/* Scène 4 : Outro & Call to Action (20.0s à 27.0s = 210 frames) */}
      <Sequence from={600} durationInFrames={210}>
        <SceneOutro />
      </Sequence>
    </div>
  );
};
