# Mohammed Israhar — Portfolio Website

Static portfolio built with HTML, CSS, JavaScript, and locally vendored GSAP, ScrollTrigger, and Lenis (zero CDN dependencies) for GitHub Pages.

## How to Add a Project (Edit Only `assets/js/projects.js`)

Open `assets/js/projects.js` and add a new object inside `PROJECTS`:

```js
{
  id: "my-project-id",
  featured: false, // true = featured row; showcase: true = full-width HUD block
  title: "Project Title",
  category: "Data Analysis", // used for filter tabs
  problem: "What business or engineering problem existed?",
  solution: "What did you build or analyze?",
  outcome: "Measurable impact or deliverable.",
  highlight: "One big metric",
  tags: ["Python", "SQL", "Power BI"],
  github: "https://github.com/Mk9743900/your-repo", // leave "" for private/in-progress
  githubLabel: "", // optional override when github is "" (e.g. "Private repo · Demo video")
  demo: "",
  image: "",
  poster: "assets/images/projects/my-project-id.webp",
  video: "assets/videos/my-project-id.mp4",
  status: "", // optional badge e.g. "Under Review" or "In Progress"
  year: "2026"
}
```

## How to Add Project Videos & Posters

1. Record a 5–10 second screen clip (`Win + Alt + R` on Windows).
2. Keep each video under ~3 MB and save as `assets/videos/<project-id>.mp4` (see `assets/videos/README.md` for `ffmpeg` compression commands).
3. Save a still frame as `assets/images/projects/<project-id>.webp`.
4. Set `video` and `poster` on that project entry in `assets/js/projects.js`.
   Videos lazy-load via `IntersectionObserver`, auto-play muted while visible, pause off-screen, and fall back gracefully when missing.

## Folder Structure

```text
portfolio/
├── index.html                  # Semantic page structure & SEO/OG meta
├── assets/
│   ├── css/main.css            # Obsidian dark + light themes & responsive styles
│   ├── js/
│   │   ├── projects.js         # Profile, counters, experience, services, skills, projects
│   │   └── main.js             # Rendering, GSAP/Lenis motion, lazy video, Web Audio FX
│   ├── vendor/                 # Local GSAP, ScrollTrigger, and Lenis (no CDN)
│   ├── fonts/                  # Self-hosted Space Grotesk, Inter, JetBrains Mono
│   ├── images/projects/        # Project .webp posters + og-cover.svg
│   ├── videos/                 # 5-10s muted looping .mp4 demo clips
│   └── docs/resume.pdf         # Resume PDF
```

## Branching & Deployment

- Preview changes on the `redesign` branch first before merging into `main`.
- GitHub Pages deploys directly from `main` (`/ root`).
