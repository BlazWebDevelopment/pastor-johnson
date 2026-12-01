"use client";

import { useEffect, useRef, useState } from "react";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    videoRef.current?.play().catch(() => setBlocked(true));
  }, []);

  return (
    <div className="hero-media absolute inset-0 overflow-hidden" aria-hidden="true">
      {!blocked && (
        <video
          ref={videoRef}
          className="pointer-events-none block size-full object-cover object-center motion-reduce:hidden"
          src="/hero-trailer.mp4"
          poster="/hero-trailer-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      )}
    </div>
  );
}
