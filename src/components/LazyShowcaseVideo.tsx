"use client";

import React, { useEffect, useRef, useState } from "react";

interface LazyShowcaseVideoProps {
  src: string;
  className?: string;
}

/**
 * Defers downloading and playing the showcase MP4 until scrolled near the viewport
 * so initial PageSpeed network payload stays lightweight.
 */
export default function LazyShowcaseVideo({ src, className = "" }: LazyShowcaseVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={containerRef} className="w-full aspect-video bg-black/5">
      {shouldLoad && (
        <video
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className={`w-full h-full object-cover ${className}`}
        />
      )}
    </div>
  );
}
