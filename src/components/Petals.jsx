import { useEffect, useRef } from 'react';

const COLORS = ['255, 176, 209', '255, 207, 225', '255, 148, 190', '255, 228, 238'];

export default function Petals() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let petals = [];
    let raf = 0;

    const createPetal = (initial = false) => ({
      x: Math.random() * width,
      y: initial ? Math.random() * height : -30 - Math.random() * height * 0.5,
      size: 4 + Math.random() * 7,
      speed: 0.3 + Math.random() * 0.85,
      sway: 0.25 + Math.random() * 0.8,
      swaySpeed: 0.0006 + Math.random() * 0.0012,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: 0.3 + Math.random() * 0.5,
      flip: 0.5 + Math.random() * 0.5,
    });

    const drawPetal = (petal) => {
      ctx.save();
      ctx.translate(petal.x, petal.y);
      ctx.rotate(petal.rotation);
      ctx.scale(1, petal.flip);
      ctx.globalAlpha = petal.alpha;
      ctx.fillStyle = `rgb(${petal.color})`;
      ctx.beginPath();
      ctx.moveTo(0, -petal.size);
      ctx.bezierCurveTo(
        petal.size * 0.95,
        -petal.size * 0.65,
        petal.size * 0.8,
        petal.size * 0.5,
        0,
        petal.size
      );
      ctx.bezierCurveTo(
        -petal.size * 0.8,
        petal.size * 0.5,
        -petal.size * 0.95,
        -petal.size * 0.65,
        0,
        -petal.size
      );
      ctx.fill();
      ctx.restore();
    };

    const drawStillFrame = () => {
      ctx.clearRect(0, 0, width, height);
      petals.forEach(drawPetal);
    };

    const drawFrame = (now) => {
      ctx.clearRect(0, 0, width, height);
      const wind = Math.sin(now * 0.00015) * 0.4;

      for (const petal of petals) {
        petal.y += petal.speed;
        petal.x += Math.sin(now * petal.swaySpeed + petal.phase) * petal.sway + wind;
        petal.rotation += petal.spin;

        if (petal.y > height + 40) {
          Object.assign(petal, createPetal(false));
        } else if (petal.x > width + 40) {
          petal.x = -30;
        } else if (petal.x < -40) {
          petal.x = width + 30;
        }

        drawPetal(petal);
      }

      raf = requestAnimationFrame(drawFrame);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 14 : width < 1024 ? 22 : 32;
      petals = Array.from({ length: count }, () => createPetal(true));

      if (reducedMotion) drawStillFrame();
    };

    resize();

    if (!reducedMotion) {
      raf = requestAnimationFrame(drawFrame);
    }

    const handleVisibility = () => {
      if (reducedMotion) return;
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(drawFrame);
      }
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="petal-canvas" aria-hidden="true" />;
}
