# Film « L'Atelier des champions » v4 (142 s)

Style de la landing (Fraunces + Inter, fond clair, cartes arrondies). Scènes en HTML/CSS pilotées par le temps, boutique en 3D (Three.js) en lumière du jour, rendu image par image (Playwright), son synthétisé mixé sur la musique.

- Tout est calé sur les mesures de la musique (150 BPM, 1 mesure = 1,6 s) : `tb(e) = 0,8345 + 1,6·e`.
- Musique rallongée à 142 s en répétant, sur des raccords de mesure, la partie « drop » (x3) et la fin du climax : `music_ext.py` (à partir de `track.mp3`, récupérable avec `git show "origin/claude/laughing-meitner-xjgid2:Epic No Copyright Trailer Music  Powerful Action Synths  High Impact by ArcticFoxMusic.mp3" > track.mp3`, puis `ffmpeg -i track.mp3 -ar 44100 -ac 2 orig.wav`).
- `npm i three@0.170 playwright`, servir ce dossier sur le port 8766 (avec `/repo` -> racine du repo), puis `node render.js <i> 3 4270 30` pour i = 0, 1, 2.
- `python3 audio.py` (effets synthétisés d'après `cues.json`), puis `ffmpeg -framerate 30 -i frames/%05d.jpg -i audio.wav -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -movflags +faststart out.mp4`.

Le plan de la boutique est un schéma d'organisation proposé (pas de plan réel). Les compteurs Brevo sont des exemples ; 30 % et 50 % sont des hypothèses, signalées à l'écran.
