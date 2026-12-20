# Portfolio Images Directory

Add your local media assets into these folders. The frontend automatically detects and imports images/videos from here via the `@images` Vite alias (`portfolio/images`).

Until a file is added, the site renders clean placeholder frames indicating the exact path to drop your asset into.

## Required & Optional Assets

| File Path | Usage | Recommended Size / Format |
| --- | --- | --- |
| `profile/profile.jpg` | Hero right-side portrait inside red blob | `800 x 960 px` (4:5 portrait, JPG/PNG/WebP) |
| `profile/about.jpg` | About section portrait inside blob frame | `800 x 960 px` (4:5 portrait, JPG/PNG/WebP) |
| `projects/washwear.png` | WashWear project card & detail modal | `1280 x 800 px` (16:10 landscape, PNG/JPG/WebP) |
| `projects/margdarshak.png` | MARGDARSHAK bus tracker screenshot | `1280 x 800 px` (16:10 landscape, PNG/JPG/WebP) |
| `projects/visitor-pass.png` | Visitor Pass Management System screenshot | `1280 x 800 px` (16:10 landscape, PNG/JPG/WebP) |
| `projects/fl-dp-xai.png` | Federated Learning + DP + XAI architecture/chart | `1280 x 800 px` (16:10 landscape, PNG/JPG/WebP) |
| `hero/hero-bg.mp4` | Optional soft looping background video for Hero (or `/images/hero-bg.mp4`) | `1920 x 1080 px`, MP4 (H.264), muted loop, < 5 MB |
| `certificates/*.png` | Optional certificate thumbnails (`oci-2025.png`, `ibm-ml.png`, `google-ai.png`, `pw-java-dsa.png`, `hackerrank-frontend.png`, `zoho-gfg.png`) | `1200 x 850 px` (landscape, PNG/JPG) |
| `icons/` | Optional custom SVG icons or favicon overrides | `64 x 64 px` SVG/PNG |
| `hero/3d-assets/` | Optional custom `.glb`/`.gltf` 3D models if extending Hero3D | `.glb` (< 2 MB) |
