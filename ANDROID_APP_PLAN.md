# TJR Clip Studio Android integration

## Goal

Deliver one Android APK named TJR Clip Studio. The existing GitHub Pages PWA remains the editor interface and update source. The APK supplies the native Android runtime needed by Maglev's downloader.

## Architecture decision

Use Maglev's Android/Expo application as the native host rather than wrapping the PWA in a plain WebView-only APK. Maglev's downloader is implemented across its React Native/Expo app, Kotlin native module, and Rust/JNI engine; a browser-only PWA cannot load those native components.

Add a TJR Clip Studio screen inside that host using the existing hosted editor. Connect it to the native download flow through a narrow, explicit bridge:
1. The TJR screen sends a video URL to the native host.
2. The host opens the integrated Maglev video-site download flow and lets the user choose a quality.
3. The native host saves the completed file locally.
4. The host passes the saved file URI back to the editor so the user can trim and export it.

The user must remain in one installed TJR Clip Studio app. No separate Maglev app hand-off.

## Build approach

- Keep the PWA deployment on GitHub Pages.
- Build Android APKs in GitHub Actions; no local computer or Android SDK is required from the app owner.
- Keep native downloader code and the app's source available in the repository.
- Test the APK on a real Android phone before publishing a release.

## Maglev attribution and licensing

Maglev source: https://github.com/Kaos599/Maglev

Maglev is GPL-3.0. Before distributing a combined/modified APK, include the required GPL-3.0 license text, preserve copyright and attribution notices, identify modifications, and provide the corresponding source code and build instructions as required by the license. Do not remove Maglev branding/attribution notices until the redistribution and branding approach is reviewed.

## Technical constraints

- The native downloader cannot run inside GitHub Pages or a normal browser tab.
- A hosted editor can be updated independently, but native downloader changes require a new APK.
- The editor must receive a real local file URI/document handle from Android; a YouTube watch URL is not a video file.
- The native bridge must handle download completion, cancellation, errors, and file permissions without exposing arbitrary native methods to page scripts.

## Current status

Architecture groundwork only. No APK has been built and no downloader has yet been integrated. The next implementation work is to bring the Maglev Android source into a TJR-controlled source tree, add the Clip Studio screen/bridge, and set up a reproducible GitHub Actions APK build.
