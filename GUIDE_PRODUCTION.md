# Guide de Production — LE GRAND ÉCHIQUIER AFRICAIN

## Workflow rapide pour un nouvel épisode

1. **Ouvrir une nouvelle conversation propre** dans ce dossier `/home/zeki/Downloads/YOUTUBE`.
2. **Déposer le script sourcé + les voix-off par chapitre** dans `voix off/`.
3. **Analyser automatiquement les durées et pauses :**
   ```bash
   node scripts/probe_audio.mjs "voix off"
   ```
4. **Valider le storyboard**, puis **générer uniquement un fichier JSON d'épisode** (sur le modèle de [src/episodes/ep_template.json](src/episodes/ep_template.json)) et l'importer dans [src/engine/episodesRegistry.ts](src/engine/episodesRegistry.ts).
   * *Règles intégrées au moteur :* textes secondaires agrandis (`>= 15px` pour crédits/sources, `17–20px` pour sous-titres), **aucune barre de progression** à l'écran, **intro de chapitre à 75 frames (`2.5s`)**, couche cinéma unifiée (fuites lumineuses, poussière, grain `grain.png`), et **pas de zoom brusque automatique** en milieu de plan photo.
5. **Préparer d'éventuels clips B-roll vidéo** (4 à 6 clips de 4–8 s, libres de droits : Pexels Video, Pixabay Video, Wikimedia Commons) pour éviter l'effet diaporama :
   ```bash
   ffmpeg -i clip_brut.mp4 -an -t 8 -vf scale=1920:-2 -c:v libx264 -crf 24 -pix_fmt yuv420p public/assets/epXX/video/nom_clip.mp4
   ```
6. **Lancer le rendu complet (2 options) :**
   * **Recommandé — Cloud gratuit via GitHub Actions** *(dépôt public, `CONCURRENCY=2`, `ubuntu-latest`)* :
     1. Pousser les changements (`git add . && git commit -m "..." && git push`).
     2. Déclencher le workflow [render_episode.yml](.github/workflows/render_episode.yml) depuis l'onglet **Actions → Rendu Épisode Remotion → Run workflow** ou en CLI :
        ```bash
        gh workflow run render_episode.yml -f episode_config=src/episodes/epXX.json -f crf=21
        ```
     3. Récupérer le `.mp4` dans la section **Artifacts** (conservé 3 jours) ou via `gh run download <RUN_ID>`.
   * **En local (résumable chapitre par chapitre) :**
     ```bash
     node scripts/build_episode.mjs src/episodes/epXX.json
     ```
     * Variables d'environnement optionnelles : `CRF=21` (`18` max, `23` plus léger) et `CONCURRENCY=2`.
     * Applique automatiquement le **ducking audio**, la normalisation YouTube **-14 LUFS (48 kHz)** et exporte dans `rendus_finaux/`.

---

## Règles visuelles anti-template (à appliquer à chaque JSON)

* **Jamais 2 fois la même famille visuelle d'affilée.** Alternez entre 5 registres :
  1. **Terrain** : `photo`, `split`, ou `video` (B-roll)
  2. **Géographie** : `africa-map`, `world-map`
  3. **Preuve** : `document-highlight`
  4. **Chiffre choc** : `big-number`
  5. **Analyse** : `chess-board`, `bars`, `timeline`, `cards`, `macro-gauges`
* **Varier les `callout`** : alternez `left`, `right`, `center` au lieu de tout laisser à gauche.
* **Faire respirer l'image** : laissez environ **1 photo sur 3 sans boîte ni texte** (juste la photo et son crédit).
* **Limiter les plans trop longs** : au-delà de 8–10 s sur une même idée, découpez en 2 scènes distinctes (ex. `photo` 5 s → `big-number` 5 s).
* **Éviter la signature « AI slop »** : privilégiez des photos/vidéos réelles créditées, des extraits sourcés et une voix off naturelle avec respirations (gardez des miniatures sobres et lisibles, sans excès de lueurs synthétiques).
* **Pas de fluo ni de dégradés de couleur** *(miniatures & visuels)* : préférez des **aplats francs et mats** (bleu nuit uni, blanc cassé, or mat, rouge sobre) et des séparateurs unis, sans effets néon/glow ni dégradés multicolores ou bicolores (ex. pas de barre dégradée or→rouge).

---

## Référence rapide des nouvelles scènes V2

### `video` (B-roll via `<OffthreadVideo>`)
```json
{
  "type": "video",
  "durationInFrames": 180,
  "wipe": "left",
  "whoosh": true,
  "src": "assets/epXX/video/train.mp4",
  "location": "LIGNE SGR • KENYA",
  "credit": "Auteur / Pexels",
  "startFrom": 0,
  "playbackRate": 1,
  "volume": 0,
  "darken": 0.22,
  "tint": "navy"
}
```
*Note : `volume: 0` (muet par défaut). Utilisable aussi avec un `callout` optionnel et `shakeOnFrame`.*

### `document-highlight` (fiche dossier + surligneurs + tampon)
```json
{
  "type": "document-highlight",
  "durationInFrames": 210,
  "wipe": "left",
  "whoosh": true,
  "backdropSrc": "assets/epXX/photos/gare.jpg",
  "docRef": "RAPPORT OFFICIEL • EXTRAIT",
  "docHeader": "TITRE DU DOCUMENT",
  "docDate": "2026",
  "lines": [
    { "text": "Phrase de contexte neutre." },
    { "text": "Passage clé surligné en or.", "highlight": true, "highlightColor": "gold", "highlightDelay": 20 },
    { "text": "Point critique surligné en rouge.", "highlight": true, "highlightColor": "red", "highlightDelay": 42 }
  ],
  "stampText": "BLOQUÉ",
  "stampDelay": 62,
  "stampColor": "red",
  "source": "Source officielle (2026)"
}
```
*Déclenche automatiquement `sfx_tick.wav` à chaque surlignage et `sfx_stamp.wav` à l'impact du tampon.*

### `big-number` (chiffre géant plein écran sans boîte)
```json
{
  "type": "big-number",
  "durationInFrames": 180,
  "wipe": "up",
  "whoosh": true,
  "riserBefore": true,
  "backdropSrc": "assets/epXX/photos/fond.jpg",
  "eyebrow": "CONTEXTE COURT",
  "value": 340,
  "prefix": "~",
  "suffix": " M$",
  "decimals": 0,
  "label": "MESSAGE PRINCIPAL",
  "subLabel": "Précision complémentaire courte",
  "accent": "red",
  "source": "Source officielle (2026)"
}
```
*Déclenche automatiquement des ticks de compteur (`sfx_tick.wav`) et un impact final (`sfx_stamp.wav`).*
