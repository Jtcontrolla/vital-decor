"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionValue } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * ScrollVideo — maps pinned ScrollTrigger progress to <video>.currentTime.
 *
 * - The footage is never autoplayed: scroll position *is* the playhead.
 * - The file is fetched as a Blob (with progress) so seeking is served from memory
 *   instead of byte-range requests → far less stutter while scrubbing.
 * - Seeks run inside one requestAnimationFrame loop, lerped toward the scroll target,
 *   and are skipped while the decoder is still busy with a previous seek.
 * - Progress is exposed as a Framer Motion MotionValue so overlays animate without
 *   re-rendering React on every frame.
 */
export default function ScrollVideo({
  id,
  src,                 // { desktop, mobile }
  poster,
  scrollLength = 4,    // viewport heights the section stays pinned (desktop)
  mobileScrollLength = 2.5,
  eager = false,       // hero loads immediately; others load when approaching
  ariaLabel,
  className = "",
  children,            // (progress: MotionValue<number>, state) => ReactNode
}) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const progress = useMotionValue(0);
  const [state, setState] = useState({ loaded: 0, ready: false, reduced: false });

  // ---- Loading -------------------------------------------------------------
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmall = window.matchMedia("(max-width: 767px)").matches;
    const conn = navigator.connection;
    const lite = isSmall || conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType || "");
    const url = lite ? src.mobile : src.desktop;

    let objectUrl;
    let aborted = false;
    const controller = new AbortController();

    const markReady = () => {
      if (aborted) return;
      // iOS Safari only paints seeked frames after the element has been "activated".
      const p = video.play();
      if (p && p.then) p.then(() => video.pause()).catch(() => {});
      else video.pause();
      video.currentTime = 0;
      setState((s) => ({ ...s, loaded: 1, ready: true, reduced }));
      ScrollTrigger.refresh();
    };

    const loadBlob = async () => {
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok || !res.body) throw new Error("fetch failed");
        const total = Number(res.headers.get("content-length")) || 0;
        const reader = res.body.getReader();
        const chunks = [];
        let received = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.length;
          if (total) setState((s) => ({ ...s, loaded: Math.min(0.99, received / total) }));
        }
        if (aborted) return;
        objectUrl = URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
        video.src = objectUrl;
      } catch (e) {
        if (aborted) return;
        video.src = url; // graceful fallback: stream it directly
      }
      video.load();
    };

    const onData = () => markReady();
    video.addEventListener("loadeddata", onData, { once: true });

    let io;
    if (eager) loadBlob();
    else {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io.disconnect();
            loadBlob();
          }
        },
        { rootMargin: "150% 0px" }
      );
      io.observe(section);
    }

    return () => {
      aborted = true;
      controller.abort();
      io?.disconnect();
      video.removeEventListener("loadeddata", onData);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src.desktop, src.mobile, eager]);

  // ---- Scroll scrubbing ----------------------------------------------------
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let target = 0;
    let smooth = 0;
    let raf = 0;
    let running = false;

    const loop = () => {
      smooth += (target - smooth) * 0.14;
      if (Math.abs(target - smooth) < 0.0005) smooth = target;
      progress.set(smooth);

      const d = video.duration;
      if (d && isFinite(d) && video.readyState >= 1 && !video.seeking) {
        const t = Math.min(d - 0.04, Math.max(0, smooth * d));
        if (Math.abs(video.currentTime - t) > 0.012) video.currentTime = t;
      }

      if (smooth === target && !trigger?.isActive) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };

    const mm = window.matchMedia("(max-width: 767px)").matches;
    const length = mm ? mobileScrollLength : scrollLength;

    let trigger;
    if (!reduced) {
      trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * length}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          target = self.progress;
          kick();
        },
        onToggle: kick,
      });
    }

    return () => {
      cancelAnimationFrame(raf);
      trigger?.kill();
    };
  }, [scrollLength, mobileScrollLength, progress]);

  // Reduced motion → let visitors play the footage normally instead.
  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.paused ? v.play() : v.pause();
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label={ariaLabel}
      className={`relative h-[100svh] w-full overflow-hidden bg-espresso ${className}`}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster={poster}
        muted
        playsInline
        preload="none"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        loop={state.reduced}
      />
      {children?.(progress, { ...state, togglePlay })}
    </section>
  );
}
