# Guide de Production — LE GRAND ÉCHIQUIER AFRICAIN

## Workflow rapide pour un nouvel épisode (Épisode 02+)

1. **Ouvrir une nouvelle conversation propre** dans ce dossier `/home/zeki/Downloads/YOUTUBE`.
2. **Déposer le script sourcé + les voix-off par chapitre** dans `voix off/`.
3. **Analyser automatiquement les durées et pauses :**
   ```bash
   node scripts/probe_audio.mjs "voix off"
   ```
4. **Valider le storyboard**, puis **générer uniquement un fichier JSON d'épisode** (sur le modèle de `src/episodes/ep_template.json`) et l'importer dans `src/engine/episodesRegistry.ts`.
   * *Règles intégrées au moteur pour la suite :* textes secondaires agrandis (`>= 15px` pour crédits/sources, `17–20px` pour sous-titres), **aucune barre de progression** à l'écran, et **intro de chapitre à 75 frames (`2.5s`)**.
5. **Lancer le rendu complet, mixage musical et export en une seule commande :**
   ```bash
   node scripts/build_episode.mjs src/episodes/ep02.json
   ```
   * Le script est **résumable** : en cas d'interruption, il reprend exactement au chapitre non terminé.
   * Il applique automatiquement le **ducking audio**, la normalisation YouTube **-14 LUFS (48 kHz)** et exporte directement dans `rendus_finaux/`.
