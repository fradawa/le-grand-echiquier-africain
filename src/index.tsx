import { registerRoot, Composition } from 'remotion';
import '@fontsource/playfair-display/700.css';
import '@fontsource/playfair-display/900.css';
import '@fontsource/montserrat/300.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import { MainVideo } from './Composition';
import { Chapter01 } from './episodes/ep01/Chapter01';
import { Chapter02 } from './episodes/ep01/Chapter02';
import { Chapter03 } from './episodes/ep01/Chapter03';
import { Chapter04 } from './episodes/ep01/Chapter04';
import { Chapter05 } from './episodes/ep01/Chapter05';
import { Chapter06 } from './episodes/ep01/Chapter06';
import { Chapter07 } from './episodes/ep01/Chapter07';
import { Ch01_V2 } from './episodes/ep01_v2/Ch01_V2';
import { Ch02_V2 } from './episodes/ep01_v2/Ch02_V2';
import { Ch03_V2 } from './episodes/ep01_v2/Ch03_V2';
import { Ch04_V2 } from './episodes/ep01_v2/Ch04_V2';
import { Ch05_V2 } from './episodes/ep01_v2/Ch05_V2';
import { Ch06_V2 } from './episodes/ep01_v2/Ch06_V2';
import { Ch07_V2 } from './episodes/ep01_v2/Ch07_V2';
import { DYNAMIC_EPISODES } from './engine/episodesRegistry';
import { UniversalChapter } from './engine/UniversalChapter';
import { ThumbnailEp03V1, ThumbnailEp03V2 } from './components/doc/ThumbnailEp03';
import { ThumbnailEp04V1, ThumbnailEp04V2 } from './components/doc/ThumbnailEp04';
import { ThumbnailEp06A, ThumbnailEp06B, ThumbnailEp06C } from './components/doc/ThumbnailEp06';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GrandEchiquierPilote"
        component={MainVideo}
        durationInFrames={810}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Épisode 01 V1 */}
      <Composition id="Ep01Ch1" component={Chapter01} durationInFrames={1360} fps={30} width={1920} height={1080} />
      <Composition id="Ep01Ch2" component={Chapter02} durationInFrames={2235} fps={30} width={1920} height={1080} />
      <Composition id="Ep01Ch3" component={Chapter03} durationInFrames={3205} fps={30} width={1920} height={1080} />
      <Composition id="Ep01Ch4" component={Chapter04} durationInFrames={3835} fps={30} width={1920} height={1080} />
      <Composition id="Ep01Ch5" component={Chapter05} durationInFrames={2630} fps={30} width={1920} height={1080} />
      <Composition id="Ep01Ch6" component={Chapter06} durationInFrames={2720} fps={30} width={1920} height={1080} />
      <Composition id="Ep01Ch7" component={Chapter07} durationInFrames={2630} fps={30} width={1920} height={1080} />

      {/* Épisode 01 V2 */}
      <Composition id="Ep01V2Ch1" component={Ch01_V2} durationInFrames={1280} fps={30} width={1920} height={1080} />
      <Composition id="Ep01V2Ch2" component={Ch02_V2} durationInFrames={2200} fps={30} width={1920} height={1080} />
      <Composition id="Ep01V2Ch3" component={Ch03_V2} durationInFrames={3170} fps={30} width={1920} height={1080} />
      <Composition id="Ep01V2Ch4" component={Ch04_V2} durationInFrames={3800} fps={30} width={1920} height={1080} />
      <Composition id="Ep01V2Ch5" component={Ch05_V2} durationInFrames={2595} fps={30} width={1920} height={1080} />
      <Composition id="Ep01V2Ch6" component={Ch06_V2} durationInFrames={2685} fps={30} width={1920} height={1080} />
      <Composition id="Ep01V2Ch7" component={Ch07_V2} durationInFrames={2580} fps={30} width={1920} height={1080} />

      {/* Épisodes dynamiques pilotés par JSON */}
      {DYNAMIC_EPISODES.flatMap((ep) =>
        ep.chapters.map((ch) => (
          <Composition
            key={ch.id}
            id={ch.id}
            component={UniversalChapter}
            defaultProps={{ chapter: ch, totalChapters: ep.chapters.length }}
            durationInFrames={ch.durationInFrames}
            fps={30}
            width={1920}
            height={1080}
          />
        ))
      )}
      {/* Miniatures YouTube Épisode 03 */}
      <Composition id="Ep03ThumbV1" component={ThumbnailEp03V1} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="Ep03ThumbV2" component={ThumbnailEp03V2} durationInFrames={1} fps={30} width={1280} height={720} />

      {/* Miniatures YouTube Épisode 04 */}
      <Composition id="Ep04ThumbV1" component={ThumbnailEp04V1} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="Ep04ThumbV2" component={ThumbnailEp04V2} durationInFrames={1} fps={30} width={1280} height={720} />

      {/* Miniatures YouTube Épisode 06 */}
      <Composition id="Ep06ThumbA" component={ThumbnailEp06A} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="Ep06ThumbB" component={ThumbnailEp06B} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="Ep06ThumbC" component={ThumbnailEp06C} durationInFrames={1} fps={30} width={1280} height={720} />
    </>
  );
};

registerRoot(RemotionRoot);
