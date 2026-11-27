# Project Video & Poster Media Guide

Drop your 5–10 second screen recordings (MP4 or WebM, under ~3 MB each) and still posters here using the project's `id` from `assets/js/projects.js`:

- `assets/videos/jarvis.mp4` + `assets/images/projects/jarvis.webp`
- `assets/videos/ai-clip-tool.mp4` + `assets/images/projects/ai-clip-tool.webp`
- `assets/videos/telco-churn.mp4` + `assets/images/projects/telco-churn.webp`
- `assets/videos/zomato-eda.mp4` + `assets/images/projects/zomato-eda.webp`
- `assets/videos/ai-prompt-generator.mp4` + `assets/images/projects/ai-prompt-generator.webp`

## Compress a Windows `Win + Alt + R` Clip Under 3 MB

```bash
ffmpeg -i input.mp4 -t 10 -vf "scale=1280:-2,fps=30" -c:v libx264 -crf 26 -preset slow -an -movflags +faststart assets/videos/<project-id>.mp4
```

Then grab a WebP poster frame:

```bash
ffmpeg -i assets/videos/<project-id>.mp4 -vframes 1 -q:v 80 assets/images/projects/<project-id>.webp
```

Finally, set `video: "assets/videos/<project-id>.mp4"` and `poster: "assets/images/projects/<project-id>.webp"` on that entry in `assets/js/projects.js`.
