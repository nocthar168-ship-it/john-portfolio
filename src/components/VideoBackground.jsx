import { useEffect, useMemo, useRef, useState } from 'react';

export default function VideoBackground() {
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [reducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const stars = useMemo(
    () =>
      Array.from({ length: 34 }, (_, index) => {
        const color =
          index % 9 === 0 ? '#ffd1e3' : index % 6 === 0 ? '#a5f3ff' : '#ffffff';
        return {
          id: index,
          top: Math.random() * 52,
          left: Math.random() * 100,
          size: Math.random() < 0.15 ? 2.6 : 1.8,
          color,
          opacity: 0.25 + Math.random() * 0.55,
          duration: 3 + Math.random() * 4,
          delay: Math.random() * 6,
        };
      }),
    []
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const tryPlay = () => {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    };

    tryPlay();

    const handleVisibility = () => {
      if (!document.hidden) tryPlay();
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  return (
    <div className={`video-bg ${ready ? 'is-ready' : ''}`} aria-hidden="true">
      <video
        ref={videoRef}
        className="video-bg__video"
        src="/media/twixxel.mp4"
        poster="/media/twixxel-poster.jpg"
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setReady(true)}
        onPlaying={() => setReady(true)}
      />

      <div className="video-bg__tint" />
      <div className="video-bg__glow" />

      <div className="video-bg__stars">
        {stars.map((star) => (
          <span
            key={star.id}
            className="star"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              background: star.color,
              boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
              opacity: star.opacity,
              '--dur': `${star.duration}s`,
              '--delay': `${star.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="video-bg__veil" />
      <div className="scene-grain" />
      <div className="video-bg__vignette" />
    </div>
  );
}
