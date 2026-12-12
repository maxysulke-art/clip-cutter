# TJR Clip Studio + Maglev integration map

Status: source inspection complete; implementation and APK build are not complete.

## Confirmed upstream structure

- Upstream project: https://github.com/Kaos599/Maglev
- License: GPL-3.0 (retain license, notices, and corresponding source obligations for any distributed combined/modified build).
- App framework: Expo / React Native with Expo Router.
- Existing native downloader: `modules/maglev-engine` (TypeScript API + Kotlin Android module + Rust/JNI core).
- Existing video-site flow: `app/add-download.tsx` and `app/download-options.tsx`; browser and video-site support already live in the Maglev app.
- Main tabs: `app/(tabs)/_layout.tsx`; current tabs are Transfers, Search, Feeds, Settings, Assistant, Browser.
- TJR editor source in this repository: root `index.html`, `manifest.json`, `sw.js`.

## Integration direction

1. Use Maglev as the Android native application base so its real Kotlin/Rust downloader remains intact.
2. Add a TJR Clip Studio destination inside the same Expo app (not a second app launch).
3. In the TJR screen, send the supplied video URL into Maglev's existing video-site download/options flow.
4. After a completed download, pass the resulting local file URI to the TJR editor import flow. The editor must receive a local file, never a YouTube watch URL.
5. Keep the GitHub Pages PWA available as the independent web version.

## Engineering checks before APK

- Pin an exact Maglev upstream commit; do not build from a moving `main` branch.
- Confirm the video-site API and local completed-file URI contract from the exact pinned source.
- Add the TJR route and bridge without bypassing Maglev's native engine.
- Preserve Maglev's GPL-3.0 license and required notices/source.
- Add a reproducible Android APK build workflow, run it, inspect build logs, and test install/import on a real Android device.

## Current state

This file records verified source locations and the intended integration seam. No native code has been merged, no APK has been produced, and no device test has occurred.
