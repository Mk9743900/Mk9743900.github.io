# Custom Background Audio

If you want to use your own licensed music file (for example, an MP3 of *Kuura* by Claudio Constantini):

1. Save the file here as `assets/audio/bg-music.mp3` (keep it compressed under ~4 MB for fast mobile loading).
2. In `assets/js/projects.js`, set:
   ```js
   bgAudio: "assets/audio/bg-music.mp3",
   ```
3. When visitors turn **Audio On**, your track plays smoothly on loop alongside the interactive clicker and scroll whoosh effects. If `bgAudio` is blank (`""`), the site plays the built-in royalty-free **Neoclassical Felt Piano (Em)** synthesizer by default.
