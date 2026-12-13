"use client";

import { useEffect, useRef, useState } from "react";

import type { Demo } from "@/content/projects";
import { asset } from "@/content/profile";
import styles from "./project-demo.module.css";

function setCaptionMode(track: TextTrack, enabled: boolean) {
  track.mode = enabled ? "showing" : "hidden";
}

export function ProjectDemo({ demo, label, preview = false }: { demo: Demo; label: string; preview?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [captions, setCaptions] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (!video) return;
      const active = visible && !document.hidden;
      video.autoplay = active && !reduced.matches;
      if (!video.autoplay) {
        video.pause();
        setNeedsTap(active);
        return;
      }
      // A browser can reject inline autoplay even for muted media in power-saving mode.
      video.play().catch(() => {
        if (video.autoplay && video.paused) setNeedsTap(true);
      });
    }
    // The initial pageshow can arrive after someone has already tapped Play.
    function restore(event: PageTransitionEvent) {
      if (event.persisted) sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      // Fetch the caption cues before the first line, without showing them by default.
      const track = video.textTracks[0];
      if (visible && track?.mode === "disabled") setCaptionMode(track, false);
      sync();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pageshow", restore);
    reduced.addEventListener("change", sync);
    return () => {
      video.autoplay = false;
      video.pause();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pageshow", restore);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  function toggleSound() {
    const video = ref.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (video.paused) void video.play().catch(() => setNeedsTap(true));
  }

  function toggleCaptions() {
    const track = ref.current?.textTracks[0];
    if (!track) return;
    setCaptionMode(track, !captions);
    setCaptions(!captions);
  }

  return (
    <div className={styles.player}>
      <video
        ref={ref}
        aria-hidden={preview || undefined}
        aria-label={preview ? undefined : label}
        src={asset(preview ? demo.preview : demo.src)}
        poster={asset(demo.poster)}
        width={demo.width}
        height={demo.height}
        muted={muted}
        loop
        playsInline
        preload="none"
        onPlaying={() => setNeedsTap(false)}
        onError={() => setFailed(true)}
      >
        {!preview && <track kind="captions" src={asset(demo.captions)} srcLang="en" label="English" />}
      </video>
      {!preview && (failed ? (
        <a className={styles.play} href={asset(demo.src)}>Open video</a>
      ) : needsTap ? (
        <button type="button" className={styles.play} onClick={() => ref.current?.play().catch(() => setFailed(true))}>
          Play demo
        </button>
      ) : (
        <div className={styles.tools}>
          <button type="button" aria-label={muted ? "Turn sound on" : "Mute sound"} onClick={toggleSound}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 4 5 9H2v6h3l6 5z" fill="currentColor" />
              <path d={muted ? "m16 9 6 6m0-6-6 6" : "M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"} />
            </svg>
          </button>
          <button type="button" aria-label="CC, English captions" aria-pressed={captions} onClick={toggleCaptions}>CC</button>
        </div>
      ))}
    </div>
  );
}
