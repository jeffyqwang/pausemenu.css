#!/bin/sh
# Rebuilds docs/demo.gif, docs/themes.png and docs/guide.png from the screenshots of `node tests/check.mjs`. Needs ffmpeg.
cd "$(dirname "$0")/../tests/out" || exit 1
crop="crop=1280:800:0:0,scale=960:-1:flags=lanczos,format=rgb24,fps=12,settb=AVTB"
ffmpeg -nostdin -y -loglevel error \
  -loop 1 -t 2.3 -i midnight-en-1280.png -loop 1 -t 2.3 -i heist-en-1280.png -loop 1 -t 2.3 -i channel-en-1280.png \
  -loop 1 -t 2.3 -i hud-en-1280.png -loop 1 -t 2.3 -i gilded-en-1280.png -loop 1 -t 0.3 -i midnight-en-1280.png \
  -filter_complex "[0]$crop[a];[1]$crop[b];[2]$crop[c];[3]$crop[d];[4]$crop[e];[5]$crop[f];
    [a][b]xfade=duration=0.25:offset=2.0[1x];[1x][c]xfade=duration=0.25:offset=4.0[2x];[2x][d]xfade=duration=0.25:offset=6.0[3x];
    [3x][e]xfade=duration=0.25:offset=8.0[4x];[4x][f]xfade=duration=0.25:offset=10.0,split[x][y];
    [x]palettegen=stats_mode=diff[p];[y][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle" ../../docs/demo.gif
t="crop=1280:1180:0:0,scale=640:-1:flags=lanczos"
ffmpeg -nostdin -y -loglevel error -i heist-en-1280.png -i channel-en-1280.png -i hud-en-1280.png -i gilded-en-1280.png \
  -filter_complex "[0]$t[a];[1]$t[b];[2]$t[c];[3]$t[d];[a][b]hstack[u];[c][d]hstack[v];[u][v]vstack" -frames:v 1 ../../docs/themes.png
g="crop=1280:1640:0:0,scale=640:-1:flags=lanczos"
ffmpeg -nostdin -y -loglevel error -i guide-heist-en-1280.png -i guide-hud-en-1280.png \
  -filter_complex "[0]$g[a];[1]$g[b];[a][b]hstack" -frames:v 1 ../../docs/guide.png
ls -l ../../docs
