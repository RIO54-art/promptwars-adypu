"use client";

import React, { useEffect, useRef } from "react";

export function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracking for parallax & particle interaction
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);

    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Create 3D particle nodes with subtle Indian Tricolour + Chakra palette
    const particleCount = Math.min(85, Math.floor((width * height) / 17000));
    const particles = Array.from({ length: particleCount }, () => {
      const colorRoll = Math.random();
      let color = { r: 255, g: 255, b: 255 }; // White
      if (colorRoll < 0.35) {
        color = { r: 255, g: 153, b: 51 }; // Saffron (#FF9933)
      } else if (colorRoll < 0.7) {
        color = { r: 19, g: 136, b: 8 }; // India Green (#138808)
      } else if (colorRoll < 0.88) {
        color = { r: 59, g: 130, b: 246 }; // Ashoka Chakra Blue (#3B82F6)
      }

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 2 + 0.5, // Depth factor
        radius: Math.random() * 2.2 + 1,
        baseAlpha: Math.random() * 0.35 + 0.15,
        alpha: 0,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        color,
      };
    });

    // Ambient light nodes
    let time = 0;

    const render = () => {
      time += prefersReducedMotion ? 0.002 : 0.008;

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const parallaxX = (mouse.x - width / 2) * 0.03;
      const parallaxY = (mouse.y - height / 2) * 0.03;

      // Deep premium black background fill
      ctx.fillStyle = "#05080E";
      ctx.fillRect(0, 0, width, height);

      // Render Subtle Volumetric Tricolour Lighting Orbs
      // Saffron Top-Left Aura
      const light1X = width * 0.25 + Math.sin(time * 0.4) * 100 + parallaxX * 1.2;
      const light1Y = height * 0.25 + Math.cos(time * 0.3) * 70 + parallaxY * 1.2;
      const grad1 = ctx.createRadialGradient(light1X, light1Y, 10, light1X, light1Y, width * 0.4);
      grad1.addColorStop(0, "rgba(255, 153, 51, 0.09)"); // Saffron glow
      grad1.addColorStop(0.6, "rgba(255, 153, 51, 0.02)");
      grad1.addColorStop(1, "rgba(5, 8, 14, 0)");
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      // India Green Bottom-Right Aura
      const light2X = width * 0.75 + Math.cos(time * 0.35) * 120 - parallaxX * 1.2;
      const light2Y = height * 0.7 + Math.sin(time * 0.5) * 90 - parallaxY * 1.2;
      const grad2 = ctx.createRadialGradient(light2X, light2Y, 10, light2X, light2Y, width * 0.45);
      grad2.addColorStop(0, "rgba(19, 136, 8, 0.08)"); // India Green glow
      grad2.addColorStop(0.6, "rgba(19, 136, 8, 0.02)");
      grad2.addColorStop(1, "rgba(5, 8, 14, 0)");
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Navy Chakra Center-Blue Aura
      const light3X = width * 0.5 + Math.sin(time * 0.2) * 80;
      const light3Y = height * 0.45 + Math.cos(time * 0.25) * 60;
      const grad3 = ctx.createRadialGradient(light3X, light3Y, 10, light3X, light3Y, width * 0.35);
      grad3.addColorStop(0, "rgba(59, 130, 246, 0.07)"); // Chakra Blue glow
      grad3.addColorStop(1, "rgba(5, 8, 14, 0)");
      ctx.fillStyle = grad3;
      ctx.fillRect(0, 0, width, height);

      // Render Particles with 3D Depth & Mouse Reaction
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx * p.z;
          p.y += p.vy * p.z;

          // Wrap edges smoothly
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }

        // Parallax offset based on depth (z)
        const renderX = p.x + parallaxX * p.z;
        const renderY = p.y + parallaxY * p.z;

        // Proximity reaction to mouse
        const dx = mouse.x - renderX;
        const dy = mouse.y - renderY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const mouseGlow = Math.max(0, 1 - dist / 180);

        p.alpha = p.baseAlpha + mouseGlow * 0.4;
        const radius = p.radius * (1 + mouseGlow * 0.5) * p.z;

        // Draw particle node
        ctx.beginPath();
        ctx.arc(renderX, renderY, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.alpha})`;
        ctx.fill();

        // Connect nearby particles with subtle depth lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const render2X = p2.x + parallaxX * p2.z;
          const render2Y = p2.y + parallaxY * p2.z;
          const ldx = renderX - render2X;
          const ldy = renderY - render2Y;
          const ldist = Math.sqrt(ldx * ldx + ldy * ldy);

          if (ldist < 105) {
            const lineAlpha = (1 - ldist / 105) * 0.12 * Math.min(p.alpha, p2.alpha);
            ctx.beginPath();
            ctx.moveTo(renderX, renderY);
            ctx.lineTo(render2X, render2Y);
            ctx.strokeStyle = `rgba(148, 163, 184, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
