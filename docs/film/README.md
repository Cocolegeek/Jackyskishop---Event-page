# Film 3D « L'Atelier des champions » (v3, 84,77 s)

Rendu déterministe : Three.js (WebGL logiciel) piloté par Playwright, image par image, synchronisé sur la musique.

1. `npm i three@0.170 playwright` puis servir ce dossier (avec `/repo` pointant vers la racine du repo) : `python3 -m http.server 8765`.
2. Musique (non commitée sur cette branche) : `git show "origin/claude/laughing-meitner-xjgid2:Epic No Copyright Trailer Music  Powerful Action Synths  High Impact by ArcticFoxMusic.mp3" > track.mp3`
3. `music.json` = analyse des temps forts (librosa). `cues.py` -> `cues.json` = instants des effets.
4. Images : `for w in 0 1 2; do node render.js $w 3 2543 30 & done`
5. Son : `python3 audio.py` (SFX synthétisés numpy, mixés avec la musique, -14 LUFS) -> `audio.wav`
6. `ffmpeg -framerate 30 -i frames/%05d.jpg -i audio.wav -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -movflags +faststart out.mp4`

Le plan de la boutique est un schéma d'organisation proposé (pas de plan réel fourni). Les chiffres Brevo et les taux (30 %, 50 %) sont des exemples/hypothèses.
