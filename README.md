# Vital Decor DC — website prototype

Next.js 15 (App Router, JavaScript/JSX only) · Tailwind CSS · GSAP + ScrollTrigger · Framer Motion · Lucide.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Signature feature — scroll-scrubbed video

`components/video/ScrollVideo.jsx` pins a section with ScrollTrigger and maps scroll progress
(0 → 1) to `video.currentTime` (0 → duration) inside a single `requestAnimationFrame` loop.
The file is fetched as a Blob first, so seeks are served from memory, not byte-range requests.
Progress is exposed as a Framer Motion `MotionValue` that drives the overlays.

| Section | Source (in `assets/`, untouched) | Served file |
| --- | --- | --- |
| Hero — residence walkthrough | `video asset2.mp4` (57 s) | `public/videos/residence-{desktop,mobile}.mp4` |
| 05 — Experience Every Detail | `Video asset1.mp4` (22.8 s) | `public/videos/studio-{desktop,mobile}.mp4` |

The served files are the same footage re-encoded for seeking: the originals have a keyframe only
every ~4 s, which makes scrubbing stutter. The copies use a keyframe every 8 frames, no B-frames,
no audio. Desktop: 1600×900 @ 24 fps. Mobile: 960×540 @ 24 fps (picked on small screens or Save-Data).
Visitors who prefer reduced motion get the footage unpinned, with a play/pause button.

## Content status

- Projects, testimonials, studio figures and contact details are **sample/placeholder content**.
- Photography: Unsplash (Unsplash License), loaded through `lib/imageLoader.js` (AVIF/WebP, responsive widths).
- Favourites are stored in `localStorage`.
- The inquiry form has **no backend**. It validates, saves a draft locally, and on submit says plainly
  that nothing was sent. To connect one, set `NEXT_PUBLIC_INQUIRY_ENDPOINT` (multipart POST) or edit `lib/inquiry.js`.
