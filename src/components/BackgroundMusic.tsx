import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetUrl';

const BGM_SRC = resolveAssetUrl('/assets/aistudio/Remake_Beat_con_co_e0cc30d4.mp3');
const TARGET_VOLUME = 0.42;
const FADE_OUT_MS = 650;
const FADE_IN_MS = 1400;
const RESUME_DEBOUNCE_MS = 180;

export const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const isUserMutedRef = useRef(false);
  const isDuckedRef = useRef(false);
  const needsUnlockRef = useRef(false);

  const [isUserMuted, setIsUserMuted] = useState(false);
  const [isActuallyPlaying, setIsActuallyPlaying] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);

  const stopFade = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const clearResumeTimer = useCallback(() => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const setVolumeSafe = useCallback((el: HTMLAudioElement, vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    try {
      el.volume = clamped;
    } catch {
      // Some mobile browsers treat HTMLAudioElement.volume as read-only
    }
  }, []);

  const fadeTo = useCallback(
    (target: number, durationMs: number, pauseAtZero: boolean) => {
      const el = audioRef.current;
      if (!el) return;
      stopFade();

      const startVol = el.volume;
      const startTime = performance.now();

      if (Math.abs(target - startVol) < 0.005 || durationMs <= 0) {
        setVolumeSafe(el, target);
        if (pauseAtZero && target === 0 && !el.paused) {
          el.pause();
        }
        return;
      }

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        // Smooth ease-in-out curve for gentle audio transitions
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const nextVol = startVol + (target - startVol) * eased;
        setVolumeSafe(el, nextVol);

        if (t < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          setVolumeSafe(el, target);
          if (pauseAtZero && target === 0 && !el.paused) {
            el.pause();
          }
        }
      };

      rafRef.current = requestAnimationFrame(step);
    },
    [setVolumeSafe, stopFade]
  );

  const hasOtherAudibleMedia = useCallback(() => {
    const bgmEl = audioRef.current;
    const mediaList = document.querySelectorAll('video, audio');
    for (const node of mediaList) {
      if (node === bgmEl) continue;
      const media = node as HTMLMediaElement;
      if (!media.paused && !media.ended && !media.muted && media.volume > 0) {
        return true;
      }
    }
    return false;
  }, []);

  const startAndFadeIn = useCallback(
    async (durationMs = FADE_IN_MS) => {
      const el = audioRef.current;
      if (!el || isUserMutedRef.current || isDuckedRef.current) return;

      if (el.paused) {
        setVolumeSafe(el, 0);
        try {
          await el.play();
          needsUnlockRef.current = false;
          setNeedsGesture(false);
        } catch {
          needsUnlockRef.current = true;
          setNeedsGesture(true);
          return;
        }
      }
      if (!isUserMutedRef.current && !isDuckedRef.current) {
        fadeTo(TARGET_VOLUME, durationMs, false);
      }
    },
    [fadeTo, setVolumeSafe]
  );

  const syncDuckingState = useCallback(() => {
    const otherPlaying = hasOtherAudibleMedia();

    if (otherPlaying) {
      clearResumeTimer();
      if (!isDuckedRef.current) {
        isDuckedRef.current = true;
        const el = audioRef.current;
        if (el && !el.paused) {
          fadeTo(0, FADE_OUT_MS, true);
        }
      }
    } else if (isDuckedRef.current) {
      clearResumeTimer();
      resumeTimerRef.current = window.setTimeout(() => {
        resumeTimerRef.current = null;
        if (hasOtherAudibleMedia()) return;
        isDuckedRef.current = false;
        if (!isUserMutedRef.current) {
          void startAndFadeIn(FADE_IN_MS);
        }
      }, RESUME_DEBOUNCE_MS);
    }
  }, [clearResumeTimer, fadeTo, hasOtherAudibleMedia, startAndFadeIn]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const handlePlayState = () => setIsActuallyPlaying(!el.paused);
    el.addEventListener('play', handlePlayState);
    el.addEventListener('pause', handlePlayState);

    // Attempt autoplay on app launch
    isDuckedRef.current = hasOtherAudibleMedia();
    if (!isDuckedRef.current && !isUserMutedRef.current) {
      void startAndFadeIn(1100);
    }

    // Unlock audio smoothly on first user interaction if browser blocked initial autoplay
    const handleUnlockGesture = (e: Event) => {
      if ((e.target as HTMLElement | null)?.closest?.('[data-bgm-toggle="true"]')) return;
      if (!needsUnlockRef.current || isUserMutedRef.current) return;
      const activeEl = audioRef.current;
      if (!activeEl) return;

      if (hasOtherAudibleMedia()) {
        // Briefly prime & pause within the user gesture so future fade-in succeeds without another click
        setVolumeSafe(activeEl, 0);
        void activeEl
          .play()
          .then(() => {
            activeEl.pause();
            needsUnlockRef.current = false;
            setNeedsGesture(false);
          })
          .catch(() => {});
        return;
      }

      void startAndFadeIn(1100);
    };

    window.addEventListener('pointerdown', handleUnlockGesture, true);
    window.addEventListener('keydown', handleUnlockGesture, true);

    const handleMediaEvent = (e: Event) => {
      if (e.target === el) return;
      syncDuckingState();
    };

    document.addEventListener('play', handleMediaEvent, true);
    document.addEventListener('pause', handleMediaEvent, true);
    document.addEventListener('ended', handleMediaEvent, true);
    document.addEventListener('volumechange', handleMediaEvent, true);

    // Watch DOM removals so closing a modal/lightbox with an active <video> immediately resumes BGM
    const observer = new MutationObserver(() => {
      if (isDuckedRef.current) {
        syncDuckingState();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      stopFade();
      clearResumeTimer();
      el.removeEventListener('play', handlePlayState);
      el.removeEventListener('pause', handlePlayState);
      window.removeEventListener('pointerdown', handleUnlockGesture, true);
      window.removeEventListener('keydown', handleUnlockGesture, true);
      document.removeEventListener('play', handleMediaEvent, true);
      document.removeEventListener('pause', handleMediaEvent, true);
      document.removeEventListener('ended', handleMediaEvent, true);
      document.removeEventListener('volumechange', handleMediaEvent, true);
      observer.disconnect();
    };
  }, [clearResumeTimer, hasOtherAudibleMedia, setVolumeSafe, startAndFadeIn, stopFade, syncDuckingState]);

  const handleToggleMute = () => {
    const el = audioRef.current;
    if (!el) return;

    if (isUserMutedRef.current) {
      isUserMutedRef.current = false;
      setIsUserMuted(false);
      isDuckedRef.current = hasOtherAudibleMedia();
      if (!isDuckedRef.current) {
        void startAndFadeIn(800);
      }
    } else if (needsGesture && !isActuallyPlaying) {
      isUserMutedRef.current = false;
      setIsUserMuted(false);
      isDuckedRef.current = hasOtherAudibleMedia();
      if (!isDuckedRef.current) {
        void startAndFadeIn(800);
      }
    } else {
      isUserMutedRef.current = true;
      setIsUserMuted(true);
      clearResumeTimer();
      if (!el.paused) {
        fadeTo(0, 450, true);
      }
    }
  };

  const showMutedIcon = isUserMuted || (!isActuallyPlaying && needsGesture);

  return (
    <>
      <audio ref={audioRef} src={BGM_SRC} loop preload="auto" playsInline />
      <button
        type="button"
        data-bgm-toggle="true"
        onClick={handleToggleMute}
        aria-label={showMutedIcon ? 'Bật nhạc nền' : 'Tắt nhạc nền'}
        title={showMutedIcon ? 'Bật nhạc nền' : 'Tắt nhạc nền'}
        className="fixed bottom-4 right-4 z-30 w-10 h-10 rounded-full border border-[#e8c47c]/65 bg-[var(--card)] backdrop-blur-md text-[#e8c47c] grid place-items-center shadow-[0_6px_18px_rgba(0,0,0,0.45)] hover:border-[#e8c47c] hover:scale-105 active:scale-95 transition-all cursor-pointer"
      >
        {showMutedIcon ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>
    </>
  );
};
