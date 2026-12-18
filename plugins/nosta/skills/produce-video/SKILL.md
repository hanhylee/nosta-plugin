---
name: produce-video
description: Deterministically render, edit, mux voiceover audio, and verify 16:9 presentation videos and clips using Nosta's native `nosta video` CLI (`render`, `edit`, `probe`) and presenter-paced captions.
---

# Produce Video (Nosta Core Video Engine)

Use Nosta's native deterministic video engine (`nosta video`) whenever a workflow produces an animated walkthrough, product presentation, standup deck video, or edited clip. All rendering and editing runs deterministically through local Chromium virtual-clock capture and `ffmpeg` — zero AI video generation.

## Core CLI Commands

```bash
# 1. Render any virtual-clock HTML presentation (exposing window.__nostaWalkthrough.seek(ms)) to MP4/WebM + WebVTT
nosta video render --html tmp/stage.html --duration-ms 48000 --fps 15 --out tmp/walkthrough/demo.mp4 [--audio tmp/voice.mp3 --normalize-audio]

# 2. Edit an existing clip: trim timestamps, mux or replace voiceover audio, and master loudness to -14 LUFS
nosta video edit --video tmp/raw.mp4 --out tmp/master.mp4 [--start 2.5 --end 52.0] [--audio tmp/voice.mp3 --normalize-audio]

# 3. Inspect codec/resolution/fps/duration and extract keyframes for visual verification
nosta video probe --video tmp/walkthrough/demo.mp4 --extract-at 2,12,24,36 --out-dir tmp/video-frames
```

## Presenter Pacing & Caption Overlay Rules

Videos must be comfortably readable inline without pausing or fullscreening. Never flash dense technical slides for 2–3 seconds, and never wrap captions inside card widgets or progress boxes.

1. **Floating subtitle overlay (default `30px` bold):** Render captions as a centered floating bottom overlay over a translucent dark scrim with zero extra badge chrome, readable even in small inline video players.
2. **Multi-beat presenter narration:** Break every slide into 2–3 concise spoken-style `narration` beats (1–2 sentences each) describing what is on screen as a presenter would in a review or standup.
3. **Reading-speed timing (~130 WPM):** Give each narration beat at least **4.0 seconds** (`Math.max(4000, Math.round((words / 2.2) * 1000) + 1200)` ms), resulting in **9–13 seconds per slide**. Never let a slide end before the viewer finishes reading both the visual and the caption.
4. **Beat-synced choreography:** Bind `focusTarget` on the specific narration beat that mentions the cell, SQL span, or state edge so the visual spotlight activates exactly when the presenter calls it out.
5. **Objective tone:** State passing proofs AND open gaps, warnings, or regressions plainly. Never spin failing or incomplete evidence as green.
6. **Synced WebVTT & optional voiceover:** Every render emits a beat-aligned `.vtt` caption track. To add voiceover later, pass `--audio <file> --normalize-audio` (applies EBU R128 `-14 LUFS` mastering) to `nosta video render` or `nosta video edit`.
7. **Remotion compatibility:** When authoring custom React video compositions in a Remotion studio workspace, follow `remotion-dev/skills` (`remotion-best-practices`, `remotion-captions`, `remotion-markup`, `remotion-render`).

## Domain Pipeline Integration

- **Coding verification (`shipping-a-flow` / `build-artifact`):** **Every proof artifact leads with this video first.** Run `nosta proof render-video --bundle tmp/ship/proof.json --reel <id> --out tmp/walkthrough/<id>.mp4` to compile a `ProofBundle` + `WalkthroughReel` through this core engine, upload the MP4 and `.vtt` via `/api/media/:ticket/:name`, and attach `videoUrl` + `vttUrl` on `walkthroughReels[0]` so `renderProofBundleHtml` and `<VerificationBundle>` render the walkthrough player at the top of the Ship tab.
- **Visual proof before sharing:** Always run `nosta video probe --video <out.mp4> --extract-at <timestamps>` and inspect the extracted keyframes to confirm legible typography, readable captions, and zero layout clipping before delivering the video.
