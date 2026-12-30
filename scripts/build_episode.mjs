#!/usr/bin/env node
/**
 * Pipeline tout-en-un résumable pour rendre, mixer et exporter un épisode JSON.
 * Usage : node scripts/build_episode.mjs src/episodes/ep02.json
 */
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const configPath = process.argv[2];
if (!configPath || !fs.existsSync(configPath)) {
  console.error('Usage: node scripts/build_episode.mjs <chemin_episode.json>');
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const cacheDir = path.resolve(`.render_cache_${config.episodeId}`);
const bundleDir = path.join(cacheDir, 'bundle');
fs.mkdirSync(cacheDir, { recursive: true });
fs.mkdirSync(path.dirname(config.outputFilename), { recursive: true });

const run = (cmd) => execSync(cmd, { stdio: 'inherit' });

const isVideoValid = (filePath, expectedMinSec) => {
  if (!fs.existsSync(filePath)) return false;
  try {
    const dur = parseFloat(
      execSync(
        `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${filePath}"`,
        { encoding: 'utf8' }
      ).trim()
    );
    return Number.isFinite(dur) && dur >= expectedMinSec * 0.95;
  } catch {
    return false;
  }
};

console.log(`\n=== 1. Bundling Remotion (${config.episodeId}) ===`);
run(`npx remotion bundle src/index.tsx --out-dir "${bundleDir}"`);

console.log(`\n=== 2. Rendu résumable des ${config.chapters.length} chapitres ===`);
const chapterFiles = [];
const chapterDurations = [];

const crf = process.env.CRF || '21';
const concurrency = process.env.CONCURRENCY || '2';

for (const ch of config.chapters) {
  const outMp4 = path.join(cacheDir, `${ch.id}.mp4`);
  const expectedSec = ch.durationInFrames / 30;
  if (isVideoValid(outMp4, expectedSec)) {
    console.log(`✔ Déjà rendu et valide, ignoré : ${ch.id}`);
  } else {
    console.log(`▶ Rendu ${ch.id} (${ch.durationInFrames} frames, crf=${crf}, concurrency=${concurrency})...`);
    run(
      `npx remotion render "${bundleDir}" ${ch.id} "${outMp4}" --concurrency=${concurrency} --image-format=jpeg --crf=${crf}`
    );
  }
  const actualDur = parseFloat(
    execSync(
      `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${outMp4}"`,
      { encoding: 'utf8' }
    ).trim()
  );
  chapterFiles.push(outMp4);
  chapterDurations.push({ mood: ch.mood || 'tension', dur: actualDur });
}

console.log('\n=== 3. Assemblage des chapitres ===');
const listTxt = path.join(cacheDir, 'list.txt');
fs.writeFileSync(listTxt, chapterFiles.map((f) => `file '${f}'`).join('\n'));
const concatMkv = path.join(cacheDir, 'concat.mkv');
run(`ffmpeg -f concat -safe 0 -i "${listTxt}" -c:v copy -c:a pcm_s16le "${concatMkv}" -y`);

const totalDuration = parseFloat(
  execSync(
    `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${concatMkv}"`,
    { encoding: 'utf8' }
  ).trim()
);

console.log('\n=== 4. Génération de la bande-son par chapitres ===');
// Regrouper les chapitres consécutifs partageant le même mood
const segments = [];
for (const item of chapterDurations) {
  if (segments.length && segments[segments.length - 1].mood === item.mood) {
    segments[segments.length - 1].dur += item.dur;
  } else {
    segments.push({ mood: item.mood, dur: item.dur });
  }
}

const segWavs = [];
for (let i = 0; i < segments.length; i++) {
  const seg = segments[i];
  const srcTrack =
    seg.mood === 'human'
      ? 'public/assets/ep01/audio/bg_human.mp3'
      : 'public/assets/ep01/audio/bg_tension.mp3';
  const segOut = path.join(cacheDir, `seg_${i}.wav`);
  const segDur = seg.dur + (i < segments.length - 1 ? 2.5 : 0);
  const fadeIn = i === 0 ? 0.6 : 2.5;
  const fadeOut = i === segments.length - 1 ? 5.0 : 2.5;
  const fadeOutStart = Math.max(0, segDur - fadeOut);
  const ss = seg.mood === 'human' ? '-ss 12' : '';
  run(
    `ffmpeg -stream_loop 4 ${ss} -i "${srcTrack}" -t ${segDur.toFixed(3)} -af "aresample=48000,afade=t=in:st=0:d=${fadeIn},afade=t=out:st=${fadeOutStart.toFixed(3)}:d=${fadeOut}" "${segOut}" -y`
  );
  segWavs.push(segOut);
}

const musicWav = path.join(cacheDir, 'music.wav');
if (segWavs.length === 1) {
  fs.copyFileSync(segWavs[0], musicWav);
} else {
  const inputs = segWavs.map((f) => `-i "${f}"`).join(' ');
  let filter = '';
  let prev = '[0:a]';
  for (let i = 1; i < segWavs.length; i++) {
    const outLabel = i === segWavs.length - 1 ? '[amusic]' : `[a${i}]`;
    filter += `${prev}[${i}:a]acrossfade=d=2.5:c1=tri:c2=tri${outLabel};`;
    prev = outLabel;
  }
  filter = filter.slice(0, -1);
  run(`ffmpeg ${inputs} -filter_complex "${filter}" -map "[amusic]" -t ${totalDuration.toFixed(3)} "${musicWav}" -y`);
}

console.log('\n=== 5. Mixage Audio Ducking & Normalisation YouTube (-14 LUFS) ===');
run(
  `ffmpeg -i "${concatMkv}" -i "${musicWav}" -filter_complex "[0:a]asplit=2[voice][sc];[1:a]volume=0.20[mus];[mus][sc]sidechaincompress=threshold=0.015:ratio=6:attack=45:release=360[ducked];[voice][ducked]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11,aresample=48000[aout]" -map 0:v -map "[aout]" -c:v copy -c:a aac -b:a 192k -movflags +faststart "${config.outputFilename}" -y`
);

console.log('\n=== 6. Contrôle intégrité & Nettoyage ===');
run(`ffmpeg -v error -ss ${Math.max(0, totalDuration / 2).toFixed(1)} -t 4 -i "${config.outputFilename}" -f null -`);
fs.rmSync(cacheDir, { recursive: true, force: true });
console.log(`\n✔ Export terminé : ${config.outputFilename} (${totalDuration.toFixed(2)}s)\n`);
