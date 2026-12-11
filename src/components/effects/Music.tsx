"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type TourState = "idle" | "playing" | "paused";

type ScrollJourney = {
  start: number;
  end: number;
  duration: number;
  elapsed: number;
  startedAt: number;
};

export default function Music() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const journeyRef = useRef<ScrollJourney | null>(null);
  const frameRef = useRef<number | null>(null);
  const audioFadeFrameRef = useRef<number | null>(null);
  const audioFadeStartVolumeRef = useRef<number | null>(null);
  const stateRef = useRef<TourState>("idle");
  const originalScrollBehaviorRef = useRef("");
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const progressTrackRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const lastProgressRef = useRef(-1);
  const [tourState, setTourState] = useState<TourState>("idle");
  const [playbackError, setPlaybackError] = useState("");

  const updateTourState = (nextState: TourState) => {
    stateRef.current = nextState;
    setTourState(nextState);
  };

  const resetProgress = () => {
    lastProgressRef.current = -1;
    if (progressBarRef.current) progressBarRef.current.style.width = "0%";
    if (progressTrackRef.current) {
      progressTrackRef.current.setAttribute("aria-valuenow", "0");
    }
    if (progressTextRef.current) progressTextRef.current.textContent = "0%";
  };

  const finishJourney = useCallback((fadeAudio = false) => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    journeyRef.current = null;
    document.documentElement.style.scrollBehavior =
      originalScrollBehaviorRef.current;

    if (audioFadeFrameRef.current !== null) {
      cancelAnimationFrame(audioFadeFrameRef.current);
      audioFadeFrameRef.current = null;
    }

    const audio = audioRef.current;
    if (fadeAudio && audio && !audio.paused) {
      const startVolume = audio.volume;
      const fadeStartedAt = performance.now();
      audioFadeStartVolumeRef.current = startVolume;

      const fadeOut = (time: number) => {
        const progress = Math.min((time - fadeStartedAt) / 2_000, 1);
        audio.volume = startVolume * (1 - progress);

        if (progress >= 1) {
          audio.pause();
          audio.currentTime = 0;
          audio.volume = startVolume;
          audioFadeStartVolumeRef.current = null;
          audioFadeFrameRef.current = null;
          return;
        }

        audioFadeFrameRef.current = requestAnimationFrame(fadeOut);
      };

      audioFadeFrameRef.current = requestAnimationFrame(fadeOut);
    } else if (audio) {
      audio.pause();
      audio.currentTime = 0;
      if (audioFadeStartVolumeRef.current !== null) {
        audio.volume = audioFadeStartVolumeRef.current;
        audioFadeStartVolumeRef.current = null;
      }
    }

    stateRef.current = "idle";
    setTourState("idle");
    resetProgress();
  }, []);

  const animateScroll = useCallback(
    function animate(time: number) {
      const journey = journeyRef.current;
      const scrollElement = document.documentElement;
      if (!journey || !scrollElement || stateRef.current !== "playing") return;

      const elapsed = journey.elapsed + time - journey.startedAt;
      const progress = Math.min(elapsed / journey.duration, 1);
      window.scrollTo(
        0,
        journey.start + (journey.end - journey.start) * progress,
      );

      const percent = Math.floor(progress * 100);
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${progress * 100}%`;
      }
      if (percent !== lastProgressRef.current) {
        lastProgressRef.current = percent;
        progressTrackRef.current?.setAttribute(
          "aria-valuenow",
          String(percent),
        );
        if (progressTextRef.current) {
          progressTextRef.current.textContent = `${percent}%`;
        }
      }

      if (progress >= 1) {
        finishJourney(true);
        return;
      }

      frameRef.current = requestAnimationFrame(animate);
    },
    [finishJourney],
  );

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      if (audioFadeFrameRef.current !== null) {
        cancelAnimationFrame(audioFadeFrameRef.current);
      }
      document.documentElement.style.scrollBehavior =
        originalScrollBehaviorRef.current;
      audioRef.current?.pause();
      if (audioRef.current && audioFadeStartVolumeRef.current !== null) {
        audioRef.current.volume = audioFadeStartVolumeRef.current;
      }
    },
    [],
  );

  useEffect(() => {
    if (tourState !== "playing") return;

    const interruptJourney = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest("[data-journey-board]")) {
        return;
      }

      if (
        event.type === "click" &&
        (!(target instanceof Element) || !target.closest('a[href^="#"]'))
      ) {
        return;
      }

      finishJourney();
    };

    window.addEventListener("wheel", interruptJourney, { passive: true });
    window.addEventListener("touchstart", interruptJourney, { passive: true });
    document.addEventListener("click", interruptJourney);

    return () => {
      window.removeEventListener("wheel", interruptJourney);
      window.removeEventListener("touchstart", interruptJourney);
      document.removeEventListener("click", interruptJourney);
    };
  }, [finishJourney, tourState]);

  const reportPlaybackError = (error: unknown) => {
    console.error("Failed to play background music:", error);
    setPlaybackError(
      "Music could not start. The journey will continue silently.",
    );
  };

  const startJourney = () => {
    const audio = audioRef.current;
    const scrollElement = document.documentElement;
    if (!audio) {
      setPlaybackError("The journey could not start in this browser.");
      return;
    }

    const start = 0;
    const end = scrollElement.scrollHeight - window.innerHeight;
    const distance = end - start;
    if (distance <= 0) {
      setPlaybackError("You are already at the end of the page.");
      return;
    }

    setPlaybackError("");
    originalScrollBehaviorRef.current = scrollElement.style.scrollBehavior;
    scrollElement.style.scrollBehavior = "auto";
    window.scrollTo(0, start);
    resetProgress();
    if (audioFadeFrameRef.current !== null) {
      cancelAnimationFrame(audioFadeFrameRef.current);
      audioFadeFrameRef.current = null;
      if (audioFadeStartVolumeRef.current !== null) {
        audio.volume = audioFadeStartVolumeRef.current;
        audioFadeStartVolumeRef.current = null;
        audio.currentTime = 0;
      }
    }
    try {
      void audio.play().catch(reportPlaybackError);
    } catch (error) {
      reportPlaybackError(error);
    }

    journeyRef.current = {
      start,
      end,
      duration: Math.max(45_000, Math.min(80_000, distance * 18)),
      elapsed: 0,
      startedAt: performance.now(),
    };
    updateTourState("playing");
    frameRef.current = requestAnimationFrame(animateScroll);
  };

  const pauseJourney = () => {
    const journey = journeyRef.current;
    if (!journey) return;

    journey.elapsed += performance.now() - journey.startedAt;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    audioRef.current?.pause();
    updateTourState("paused");
  };

  const resumeJourney = () => {
    const journey = journeyRef.current;
    if (!journey) return;

    const audio = audioRef.current;
    if (audio) {
      try {
        void audio.play().catch(reportPlaybackError);
      } catch (error) {
        reportPlaybackError(error);
      }
    }

    journey.startedAt = performance.now();
    updateTourState("playing");
    frameRef.current = requestAnimationFrame(animateScroll);
  };

  return (
    <div
      data-journey-board
      aria-label="Guided journey controls"
      className="relative flex shrink-0 items-center gap-2"
    >
      <audio
        ref={audioRef}
        loop
        preload="auto"
        aria-hidden="true"
        className="hidden"
      >
        <source src="/music/background.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      {tourState === "idle" ? (
        <button
          type="button"
          onClick={startJourney}
          className="rounded-full border border-nomai/40 bg-nomai/8 px-3 py-2 font-mono text-[0.68rem] text-nomai shadow-[0_0_14px_rgba(111,231,210,0.08)] transition-colors hover:border-nomai/70 hover:bg-nomai/15 hover:text-cream focus-visible:outline-1 focus-visible:outline-nomai focus-visible:outline-offset-2 sm:px-4 sm:text-xs"
        >
          <span aria-hidden="true" className="mr-1.5 text-fire-light">
            ✦
          </span>
          <span className="sm:hidden">Journey</span>
          <span className="hidden sm:inline">Take a journey</span>
        </button>
      ) : (
        <>
          <span className="sr-only" aria-live="polite">
            {tourState === "paused" ? "Journey paused" : "Journey in progress"}
          </span>
          <div className="flex items-center gap-1.5 rounded-full border border-nomai/35 bg-bg-panel/90 px-2.5 py-1.5 shadow-[0_0_14px_rgba(111,231,210,0.08)] sm:gap-2 sm:px-3">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full bg-fire-light shadow-[0_0_8px_var(--color-fire-light)] ${
                tourState === "playing"
                  ? "animate-[signalPulse_1.6s_ease-in-out_infinite]"
                  : ""
              }`}
            />
            <div
              ref={progressTrackRef}
              role="progressbar"
              aria-label="Journey progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={0}
              className="h-1 w-9 overflow-hidden rounded-full bg-white/10 sm:w-12"
            >
              <span
                ref={progressBarRef}
                className="block h-full rounded-full bg-linear-to-r from-nomai to-fire-light"
                style={{ width: "0%" }}
              />
            </div>
            <span
              ref={progressTextRef}
              className="min-w-7 font-mono text-[0.6rem] text-dim"
            >
              0%
            </span>
            <button
              type="button"
              onClick={tourState === "paused" ? resumeJourney : pauseJourney}
              aria-label={
                tourState === "paused" ? "Resume journey" : "Pause journey"
              }
              className="rounded-full px-1.5 py-1 font-mono text-xs text-nomai transition-colors hover:bg-nomai/10 hover:text-cream focus-visible:outline-1 focus-visible:outline-nomai focus-visible:outline-offset-1"
            >
              {tourState === "paused" ? "▶" : "Ⅱ"}
            </button>
            <button
              type="button"
              onClick={() => finishJourney()}
              aria-label="End journey"
              className="rounded-full px-1.5 py-1 font-mono text-xs text-dim transition-colors hover:bg-fire/10 hover:text-cream focus-visible:outline-1 focus-visible:outline-nomai focus-visible:outline-offset-1"
            >
              ×
            </button>
          </div>
        </>
      )}

      {playbackError && (
        <span
          role="alert"
          className="absolute right-0 top-full z-60 mt-2 w-64 rounded-lg border border-ember/40 bg-bg-panel p-3 text-xs leading-5 text-fire-light shadow-lg"
        >
          {playbackError}
        </span>
      )}
    </div>
  );
}
