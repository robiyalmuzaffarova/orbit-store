"use client";

import React, { useEffect, useRef } from "react";

interface StarParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  tint: string;
}

export function CosmicCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 768 ? 32 : 64;
    const palette = ["#C4B5FD", "#E4DEFA", "#BFC4CC", "#F3D58B"];
    const particles: StarParticle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.05 - Math.random() * 0.12,
      radius: 0.6 + Math.random() * 1.35,
      alpha: 0.14 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2,
      tint: palette[i % palette.length],
    }));

    const pointer = { x: -9999, y: -9999, active: false };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${e.clientX - 240}px, ${
          e.clientY - 240
        }px, 0)`;
        auraRef.current.style.opacity = "1";
      }
    };
    const onPointerLeave = () => {
      pointer.active = false;
      if (auraRef.current) {
        auraRef.current.style.opacity = "0";
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        // Gentle orbital pointer gravity
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 28000 && distSq > 40) {
            const force = (1 - distSq / 28000) * 0.014;
            p.x += dx * force;
            p.y += dy * force;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const twinkle = 0.65 + 0.35 * Math.sin(tick * 2.2 + p.phase);
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.tint;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] opacity-75"
      />
      {/* Ultra-soft desktop pointer studio glow */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[2] hidden lg:block h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(circle, rgba(196,181,253,0.085) 0%, rgba(126,100,224,0.035) 38%, transparent 70%)",
          willChange: "transform",
        }}
      />
    </>
  );
}
