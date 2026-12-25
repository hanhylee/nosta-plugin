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

# 3. Inspect codec/resolution/fps/duration and extract keyframes (ALWAYS include 0 for resting thumbnail) for visual verification
nosta video probe --video tmp/walkthrough/demo.mp4 --extract-at 0,2,12,24,36 --out-dir tmp/video-frames
```

## Presenter Pacing & Caption Overlay Rules

Videos must be comfortably readable inline without pausing or fullscreening. Never flash dense technical slides for 2–3 seconds, and never wrap captions inside card widgets or progress boxes.

1. **Responsive floating subtitle overlay (never hardcode `30px` or `max-width > 100%`):** Render captions in flex flow below `.v-visual` (`align-self: center; margin-top: auto; margin-bottom: clamp(48px, 10vh, 68px)` plus `.v-root` bottom padding, giving `>=68px` clearance above native `<video controls>`) over a translucent dark scrim bounded strictly within the video frame (`max-width: min(100%, 1080px); width: fit-content; overflow-wrap: break-word`) and scaled to viewport width (`font-size: clamp(14px, 1.95vw, 24px)`). Captions must never clip left/right at `960×540` or `1280×720`, overlap slide proof rows, or get covered by the scrubber bar.
2. **Non-blank Frame 0 & real slide visuals:** Always pass `--bundle` / `bundle` so every `proofId`-bound slide renders its real visual proof (timeline, file tree, command trace, matrix, or ledger) instead of empty black space. Keep slide 1 fully visible at `t = 0` (`opacity: 1`) so the resting `<video>` thumbnail is never a blank black box.
3. **Multi-beat presenter narration:** Break every slide into 2–3 concise spoken-style `narration` beats (1–2 sentences each) describing what is on screen as a presenter would in a review or standup.
4. **Reading-speed timing (~130 WPM):** Give each narration beat at least **4.0 seconds** (`Math.max(4000, Math.round((words / 2.2) * 1000) + 1200)` ms), resulting in **9–13 seconds per slide**. Never let a slide end before the viewer finishes reading both the visual and the caption.
5. **Beat-synced choreography:** Bind `focusTarget` on the specific narration beat that mentions the cell, SQL span, or state edge so the visual spotlight activates exactly when the presenter calls it out.
6. **Objective tone:** State passing proofs AND open gaps, warnings, or regressions plainly. Never spin failing or incomplete evidence as green.
7. **Voiceover + synced WebVTT (recommended for shareable walkthroughs):** Every render emits a beat-aligned `.vtt` caption track. For shareable demos and Ship dossiers, generate a voiceover WAV (for example via local neural TTS such as Kokoro, locking each slide's `narration` beat `durationMs` to the synthesized audio durations so speech, slides, and baked-in captions stay frame-locked) and pass `--audio voiceover.wav --normalize-audio` to apply EBU R128 `-14 LUFS` mastering at 48 kHz.
8. **Remotion compatibility:** When authoring custom React video compositions in a Remotion studio workspace, follow `remotion-dev/skills` (`remotion-best-practices`, `remotion-captions`, `remotion-markup`, `remotion-render`).

## Domain Pipeline Integration

- **Coding verification (`shipping-a-flow` / `build-artifact`):** **Every proof artifact leads with this video first.** Run `nosta proof render-video --bundle tmp/ship/proof.json --reel <id> --out tmp/walkthrough/<id>.mp4` (always passing `--bundle` so slides render live proof visuals), attach bundled `./assets/...` (for standalone/shared frames) or `/api/media/:ticket/:name` (authenticated Console views) on `walkthroughReels[0]` so `renderProofBundleHtml` and `<VerificationBundle>` render the walkthrough player at the top of the Ship tab.
- **Mandatory frame-by-frame visual proof before sharing:** Always run `nosta video probe --video <out.mp4> --extract-at 0,<slide-midpoints> --out-dir tmp/video-frames` and visually inspect EVERY extracted PNG — confirming (a) frame `0` is populated (not a black box), (b) every slide shows its proof visual (not text over dead space), and (c) captions fit cleanly inside left/right margins and clear the bottom `<video controls>` bar.
