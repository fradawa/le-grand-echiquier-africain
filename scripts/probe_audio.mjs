#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const targetDir = process.argv[2] || 'voix off';
if (!fs.existsSync(targetDir)) {
  console.error(`Dossier introuvable : ${targetDir}`);
  process.exit(1);
}

const files = fs
  .readdirSync(targetDir)
  .filter((f) => /\.(wav|mp3|m4a|ogg)$/i.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

if (files.length === 0) {
  console.log(`Aucun fichier audio dans ${targetDir}`);
  process.exit(0);
}

let totalSec = 0;
console.log(`\nAnalyse audio (${targetDir}) — Base 30 FPS :\n`);
for (const f of files) {
  const full = path.join(targetDir, f);
  const durStr = execSync(
    `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${full}"`,
    { encoding: 'utf8' }
  ).trim();
  const dur = parseFloat(durStr);
  totalSec += dur;
  const frames = Math.ceil(dur * 30);

  const silencesRaw = execSync(
    `ffmpeg -i "${full}" -af "silencedetect=noise=-32dB:d=0.45" -f null - 2>&1 | grep "silence_end" || true`,
    { encoding: 'utf8' }
  );
  const pauses = silencesRaw
    .split('\n')
    .filter(Boolean)
    .map((line) => {
      const m = line.match(/silence_end:\s*([\d.]+)/);
      return m ? `${parseFloat(m[1]).toFixed(1)}s` : null;
    })
    .filter(Boolean);

  console.log(`• ${f}: ${dur.toFixed(2)}s (${frames}f narration | +75f intro +15f resp = ${frames + 90}f)`);
  if (pauses.length) console.log(`  Pauses: ${pauses.join(', ')}`);
}
console.log(`\nTotal narration: ${(totalSec / 60).toFixed(2)} min (${totalSec.toFixed(2)}s)\n`);
