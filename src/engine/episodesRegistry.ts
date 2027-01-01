import type { EpisodeConfig } from './episodeSchema';
import ep02 from '../episodes/ep02.json';
import ep03 from '../episodes/ep03.json';
import ep04 from '../episodes/ep04.json';
import ep05 from '../episodes/ep05.json';
import ep06 from '../episodes/ep06.json';
import demoEchiquier from '../episodes/demo_echiquier.json';
import demoV2Scenes from '../episodes/demo_v2_scenes.json';

// Ajoute ici chaque nouvel épisode JSON (ex: import ep02 from '../episodes/ep02.json';)
export const DYNAMIC_EPISODES: EpisodeConfig[] = [
  ep02 as EpisodeConfig,
  ep03 as EpisodeConfig,
  ep04 as EpisodeConfig,
  ep05 as EpisodeConfig,
  ep06 as EpisodeConfig,
  demoEchiquier as EpisodeConfig,
  demoV2Scenes as EpisodeConfig,
];
