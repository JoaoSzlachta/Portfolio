import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../types/portfolio';
import { PerlinNoise2D } from '../utils/noise';

interface FlowFieldCanvasProps {
  theme: ThemeMode;
  pointerRef: React.RefObject<{ x: number; y: number; active: boolean }>;
}

interface Particle {
  x: number;
  y: number;
  px: number;
  py: number;
  speed: number;
  life: number;
  maxLife: number;
  alt: boolean;
}

function createParticle(width: number, height: number): Particle {
  const x = Math.random() * width;
  const y = Math.random() * height;
  return {
    x,
    y,
    px: x,
    py: y,
    speed: 0.9 + Math.random() * 1.1,
    life: Math.floor(Math.random() * 140),
    maxLife: 160 + Math.floor(Math.random() * 160),
    alt: Math.random() > 0.65,
  };
}

export function FlowFieldCanvas({ theme, pointerRef }: FlowFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const noise = new PerlinNoise2D(137);
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animId = 0;
    let zOffset = 0;
    let particles: Particle[] = [];

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        bg: styles.getPropertyValue('--hero-canvas-bg').trim() || '#0F172A',
        stroke:
          styles.getPropertyValue('--hero-canvas-stroke').trim() ||
          'rgba(45, 212, 191, 0.28)',
        strokeAlt:
          styles.getPropertyValue('--hero-canvas-stroke-alt').trim() ||
          'rgba(56, 189, 248, 0.22)',
      };
    };

    let palette = readPalette();

    const drawStaticField = () => {
      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, width, height);
      const count = 80;
      const steps = 42;

      for (let i = 0; i < count; i++) {
        let x = ((i * 73) % 100) * (width / 100);
        let y = ((i * 41) % 100) * (height / 100);
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let s = 0; s < steps; s++) {
          const angle = noise.sample(x * 0.0028, y * 0.0028) * Math.PI * 2.5;
          x += Math.cos(angle) * 6;
          y += Math.sin(angle) * 6;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i % 3 === 0 ? palette.strokeAlt : palette.stroke;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      palette = readPalette();

      if (reducedMotion) {
        drawStaticField();
        return;
      }

      const particleCount = width < 640 ? 55 : 95;
      particles = Array.from({ length: particleCount }, () =>
        createParticle(width, height),
      );

      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, width, height);
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    if (reducedMotion) {
      return () => resizeObserver.disconnect();
    }

    const renderFrame = () => {
      // Gentle translucent veil lets streamlines trail smoothly and fade out
      ctx.fillStyle = theme === 'dark' ? 'rgba(7, 12, 23, 0.06)' : 'rgba(15, 23, 42, 0.06)';
      ctx.fillRect(0, 0, width, height);

      const pointer = pointerRef.current;
      zOffset += 0.0018;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.px = p.x;
        p.py = p.y;

        let angle =
          noise.sample(p.x * 0.0026 + zOffset, p.y * 0.0026 - zOffset * 0.5) *
          Math.PI *
          2.6;

        if (pointer && pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 32000 && distSq > 16) {
            const influence = 1 - Math.sqrt(distSq) / 180;
            const targetAngle = Math.atan2(dy, dx) + Math.PI * 0.35;
            angle += (targetAngle - angle) * influence * 0.32;
          }
        }

        p.x += Math.cos(angle) * p.speed;
        p.y += Math.sin(angle) * p.speed;
        p.life += 1;

        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = p.alt ? palette.strokeAlt : palette.stroke;
        ctx.lineWidth = p.alt ? 1.1 : 1.35;
        ctx.stroke();

        const outOfBounds =
          p.x < -8 || p.x > width + 8 || p.y < -8 || p.y > height + 8;
        if (outOfBounds || p.life >= p.maxLife) {
          const fresh = createParticle(width, height);
          particles[i] = fresh;
        }
      }

      animId = window.requestAnimationFrame(renderFrame);
    };

    animId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animId);
      resizeObserver.disconnect();
    };
  }, [theme, pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
