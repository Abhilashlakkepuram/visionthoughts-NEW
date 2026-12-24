"use client";
import { useEffect, useRef } from "react";
export default function Engine() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mobile = document.querySelector("details")!;
    function close(e: KeyboardEvent) {
      if (e.key === "Escape" && mobile.open) {
        mobile.open = false;
        mobile.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("keydown", close);
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined,
      version = 0;
    function setup() {
      const id = ++version;
      dispose?.();
      dispose = undefined;
      if (mq.matches) return;
      import("./scene")
        .then(({ mount }) => {
          if (id === version) dispose = mount(host.current!);
        })
        .catch(() => host.current?.setAttribute("data-stage", "fallback"));
    }
    // Defer past the first paint: building the scene is heavy enough to block
    // the browser from showing the already-ready server-rendered fallback.
    let raf1 = 0,
      raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(setup);
    });
    mq.addEventListener("change", setup);
    return () => {
      version++;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      dispose?.();
      mq.removeEventListener("change", setup);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <div aria-hidden className="engine" ref={host}>
      <picture>
        <source
          media="(max-width: 850px), (max-aspect-ratio:6/5)"
          srcSet="/compact.webp"
        />
        <img src="/poster.webp" alt="" fetchPriority="high" />
      </picture>
      <svg
        className="measure"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeWidth=".8"
      >
        <path d="M956 219v-60m0 15 316-66m0-12v50m-9-36 9-2-8 5M956 174l8-4-8 4 9 1M1297 158l91-18m-18 4v314m-39 8 57-12M1367 153l3-9 3 9m-6 296 3 9 3-9" />
        <path
          strokeDasharray="5 3"
          d="M82 682 780 419M114 770 803 506M271 626Q465 270 712 280M689 280h46M712 257v46M110 704h40m-20-20v40"
        />
        <g stroke="none" fill="currentColor">
          <text x="1090" y="130" transform="rotate(-12 1090 130)">
            128.0
          </text>
          <text x="1380" y="300">
            72.0
          </text>
        </g>
      </svg>
    </div>
  );
}
