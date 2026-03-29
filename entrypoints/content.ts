import { settingsStorage } from '@/utils/storage';

export default defineContentScript({
  matches: ['https://www.youtube.com/*'],
  main() {
    let targetSpeed = 1.0;
    let enabled = true;
    let observer: MutationObserver | null = null;

    function applySpeed(video: HTMLVideoElement) {
      if (!enabled) return;
      if (Math.abs(video.playbackRate - targetSpeed) > 0.001) {
        video.playbackRate = targetSpeed;
      }
    }

    function applySpeedToAll() {
      document.querySelectorAll<HTMLVideoElement>('video').forEach(applySpeed);
    }

    function attachRateChangeGuard(video: HTMLVideoElement) {
      video.addEventListener('ratechange', () => {
        if (!enabled) return;
        if (Math.abs(video.playbackRate - targetSpeed) > 0.001) {
          video.playbackRate = targetSpeed;
        }
      });
    }

    // ページ上の既存videoに適用
    function initVideos() {
      document.querySelectorAll<HTMLVideoElement>('video').forEach((video) => {
        applySpeed(video);
        attachRateChangeGuard(video);
      });
    }

    // DOM変更を監視して新しいvideo要素にも適用
    function startObserver() {
      observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          mutation.addedNodes.forEach((node) => {
            if (node instanceof HTMLVideoElement) {
              applySpeed(node);
              attachRateChangeGuard(node);
            } else if (node instanceof Element) {
              node.querySelectorAll<HTMLVideoElement>('video').forEach((video) => {
                applySpeed(video);
                attachRateChangeGuard(video);
              });
            }
          });
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }

    settingsStorage.getValue().then((settings) => {
      enabled = settings.enabled;
      targetSpeed = settings.speed;
      initVideos();
      startObserver();
    });

    settingsStorage.watch((settings) => {
      enabled = settings.enabled;
      targetSpeed = settings.speed;
      applySpeedToAll();
    });

    return () => {
      observer?.disconnect();
    };
  },
});
