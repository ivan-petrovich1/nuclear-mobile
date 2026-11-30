/**
 * Detects Linux WebKitGTK runtime (Tauri desktop WebView on Linux),
 * excluding Chromium/Android/jsdom environments.
 *
 * WebKitGTK's GStreamer `AudioSourceProviderGStreamer` corrupts active
 * `<audio>` pipelines on `currentTime` seeks when Web Audio DSP is attached;
 * callers use this check to isolate seek workarounds to that runtime.
 */
export const isLinuxWebKitRuntime = (
  userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '',
): boolean =>
  /Linux/i.test(userAgent) &&
  /AppleWebKit/i.test(userAgent) &&
  !/Android|Chrome|Chromium|Edg|jsdom/i.test(userAgent);
