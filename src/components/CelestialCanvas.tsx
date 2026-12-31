import { useEffect, useRef } from 'react';

interface CelestialCanvasProps {
  fireworks?: boolean;
  petals?: boolean;
}

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotSpeed: number;
  alpha: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

const FIREWORK_COLORS = ['#E8C98A', '#FFF4E8', '#E7B5C4', '#D99B66', '#F4D9A6'];

export function CelestialCanvas({ fireworks = false, petals = true }: CelestialCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const stars: Star[] = Array.from({ length: Math.min(130, Math.floor((width * height) / 11000)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.45 + 0.35,
      alpha: Math.random() * 0.7 + 0.25,
      speed: Math.random() * 0.014 + 0.004,
      phase: Math.random() * Math.PI * 2,
    }));

    const petalList: Petal[] = petals
      ? Array.from({ length: 14 }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 5.5 + 3.5,
          speedY: Math.random() * 0.45 + 0.2,
          speedX: Math.random() * 0.35 - 0.175,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.012,
          alpha: Math.random() * 0.28 + 0.12,
        }))
      : [];

    const particles: Particle[] = [];
    let lastBurst = 0;

    const spawnFirework = () => {
      const cx = width * (0.15 + Math.random() * 0.7);
      const cy = height * (0.12 + Math.random() * 0.42);
      const count = 34 + Math.floor(Math.random() * 20);
      const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speed = 1.1 + Math.random() * 2.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 65 + Math.random() * 45,
          color,
          size: 1.2 + Math.random() * 1.8,
        });
      }
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Draw stars
      for (const s of stars) {
        const twinkle = reducedMotion ? 1 : 0.65 + 0.35 * Math.sin(time * s.speed * 0.1 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 244, 232, ${s.alpha * twinkle})`;
        ctx.fill();
      }

      // Draw drifting rose petals
      if (!reducedMotion && petals) {
        for (const p of petalList) {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(time * 0.0006 + p.rotation) * 0.2;
          p.rotation += p.rotSpeed;

          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) p.x = -20;
          if (p.x < -20) p.x = width + 20;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = `rgba(190, 82, 114, ${p.alpha})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Draw fireworks
      if (!reducedMotion && fireworks) {
        if (time - lastBurst > 1300) {
          spawnFirework();
          lastBurst = time;
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.vy += 0.024;
          pt.vx *= 0.99;
          pt.life += 1;

          const progress = pt.life / pt.maxLife;
          if (progress >= 1) {
            particles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = (1 - progress) * 0.9;
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size * (1 - progress * 0.4), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [fireworks, petals]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
