import type { ChessBoardSpec, ChessPieceType } from '../components/doc/ChessKit';

export type WipeDir = 'left' | 'right' | 'up' | 'chess';

export interface CalloutSpec {
  eyebrow?: string;
  bigText: string;
  subText?: string;
  accent?: 'gold' | 'red';
  position?: 'left' | 'right' | 'center';
  delay?: number;
}

export type SceneSpec =
  | {
      type: 'hook-title';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      riserBefore?: boolean;
      src: string;
      credit: string;
      location?: string;
      eyebrow: string;
      titleMain: string;
      titleGold?: string;
      darken?: number;
    }
  | {
      type: 'photo';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      riserBefore?: boolean;
      stampSfxFrame?: number;
      shakeOnFrame?: number;
      src: string;
      credit: string;
      location?: string;
      mode?: 'punch-in' | 'punch-out' | 'pan-fast-right' | 'pan-fast-up' | 'crop-detail';
      objectPosition?: string;
      darken?: number;
      tint?: 'navy' | 'red' | 'warm';
      callout?: CalloutSpec;
    }
  | {
      type: 'video';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      riserBefore?: boolean;
      stampSfxFrame?: number;
      shakeOnFrame?: number;
      src: string;
      credit: string;
      location?: string;
      startFrom?: number;
      playbackRate?: number;
      volume?: number;
      objectPosition?: string;
      scale?: number;
      darken?: number;
      tint?: 'navy' | 'red' | 'warm';
      callout?: CalloutSpec;
    }
  | {
      type: 'split';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      left: { src: string; location: string; credit: string };
      right: { src: string; location: string; credit: string };
      centerEyebrow?: string;
      centerTitle?: string;
    }
  | {
      type: 'africa-map';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      variant?: 'drc' | 'niger' | 'niger-corridor' | 'africarail-corridor' | 'africarail-planned' | 'africarail-broken' | 'senegal-ter' | 'kenya-sgr' | 'east-africa-compare' | 'egypt-rail';
      startScale?: number;
      endScale?: number;
      startPanX?: number;
      endPanX?: number;
      startPanY?: number;
      endPanY?: number;
      showBlockedExports?: boolean;
      source: string;
      callout?: CalloutSpec;
    }
  | {
      type: 'world-map';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      highlightGold?: string[];
      highlightRed?: string[];
      highlightBlue?: string[];
      chessGrid?: boolean;
      arcs?: Array<{ from: [number, number]; to: [number, number]; color: 'red' | 'gold' | 'blue'; curve?: number }>;
      markers?: Array<{ coords: [number, number]; label: string; color?: 'gold' | 'red' | 'blue'; piece?: ChessPieceType }>;
      callout?: CalloutSpec;
      source: string;
    }
  | ({
      type: 'chess-board';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      riserBefore?: boolean;
    } & ChessBoardSpec)
  | {
      type: 'bars';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      title: string;
      subtitle: string;
      maxValue?: number;
      unit?: string;
      prefix?: string;
      decimals?: number;
      items: Array<{ label: string; value: number; color: 'gold' | 'red' | 'blue' | 'muted' }>;
      withAfricaMap?: boolean;
      mapVariant?: 'drc' | 'niger' | 'niger-corridor' | 'africarail-corridor' | 'africarail-planned' | 'africarail-broken' | 'senegal-ter' | 'kenya-sgr' | 'east-africa-compare' | 'egypt-rail';
      source: string;
    }
  | {
      type: 'macro-gauges';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      warningBanner?: string;
      title: string;
      gauges: Array<{ value: number; label: string; accent: 'gold' | 'red' }>;
      source: string;
    }
  | {
      type: 'timeline';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      eyebrow: string;
      title: string;
      steps: Array<{ date: string; title: string; delay: number; accent: 'gold' | 'red' }>;
      source: string;
    }
  | {
      type: 'cards';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      eyebrow: string;
      title: string;
      cards: Array<{ badge?: string; title: string; subtitle?: string; accent?: 'gold' | 'red'; delay?: number }>;
      source: string;
    }
  | {
      type: 'document-highlight';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      stampSfxFrame?: number;
      backdropSrc?: string;
      docHeader: string;
      docRef?: string;
      docDate?: string;
      lines: Array<{
        text: string;
        highlight?: boolean;
        highlightColor?: 'gold' | 'red';
        highlightDelay?: number;
      }>;
      stampText?: string;
      stampDelay?: number;
      stampColor?: 'red' | 'gold';
      callout?: CalloutSpec;
      source: string;
    }
  | {
      type: 'big-number';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      riserBefore?: boolean;
      stampSfxFrame?: number;
      backdropSrc?: string;
      eyebrow: string;
      value: number;
      prefix?: string;
      suffix?: string;
      decimals?: number;
      label: string;
      subLabel?: string;
      accent?: 'gold' | 'red';
      source: string;
    }
  | {
      type: 'globe-outro';
      durationInFrames: number;
      wipe?: WipeDir;
      whoosh?: boolean;
      highlightChina?: boolean;
      highlightUSA?: boolean;
      focusCountryId?: string;
      focusPoint?: [number, number];
      highlightGoldIds?: string[];
      highlightRedIds?: string[];
      startLon?: number;
      endLon?: number;
      lat?: number;
      outroAtFrame?: number;
      channelName?: string;
      slogan?: string;
      cta?: string;
    };

export interface ChapterConfig {
  id: string;
  number: string;
  title: string;
  isHookStart?: boolean; // Si true, pas de FlashChapter (attaque directe à frame 0)
  audioFile: string;     // Chemin relatif à public/, ex: 'assets/ep02/audio/ch1.wav'
  audioDelayFrames?: number;
  durationInFrames: number;
  mood?: 'tension' | 'human';
  chessMode?: boolean;
  chessPiece?: ChessPieceType;
  progressRange: [number, number];
  scenes: SceneSpec[];
}

export interface EpisodeConfig {
  episodeId: string;
  outputFilename: string; // ex: 'rendus_finaux/02_Mon_Episode.mp4'
  chapters: ChapterConfig[];
}
