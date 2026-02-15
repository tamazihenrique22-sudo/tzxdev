"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  pulse: number;
}

interface FloatingShape {
  x: number;
  y: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  type: "circle" | "triangle" | "square";
}

interface AnimatedBackgroundProps {
  mousePosition: { x: number; y: number };
}

export default function AnimatedBackground({
  mousePosition,
}: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const backgroundCanvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const shapesRef = useRef<FloatingShape[]>([]);
  const animationRef = useRef<number>();
  const backgroundAnimationRef = useRef<number>();

  useEffect(() => {
    initParticles();
    initFloatingShapes();
    animate();
    animateBackground();

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        initParticles();
      }
      if (backgroundCanvasRef.current) {
        backgroundCanvasRef.current.width = window.innerWidth;
        backgroundCanvasRef.current.height = window.innerHeight;
        initFloatingShapes();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (backgroundAnimationRef.current) {
        cancelAnimationFrame(backgroundAnimationRef.current);
      }
    };
  }, []);

  const initFloatingShapes = () => {
    if (!backgroundCanvasRef.current) return;

    const canvas = backgroundCanvasRef.current;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const shapes: FloatingShape[] = [];
    const shapeCount = 10;
    for (let i = 0; i < shapeCount; i++) {
      shapes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 40 + 15,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 0.15,
        opacity: Math.random() * 0.05 + 0.01,
        type: ["circle", "triangle", "square"][
          Math.floor(Math.random() * 3)
        ] as "circle" | "triangle" | "square",
      });
    }

    shapesRef.current = shapes;
  };

  const animateBackground = () => {
    if (!backgroundCanvasRef.current) return;

    const canvas = backgroundCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    shapesRef.current.forEach((shape) => {
      shape.rotation += shape.rotationSpeed;

      ctx.save();
      ctx.translate(shape.x, shape.y);
      ctx.rotate((shape.rotation * Math.PI) / 180);
      ctx.globalAlpha = shape.opacity;

      ctx.fillStyle = `rgba(59, 130, 246, ${shape.opacity})`;
      switch (shape.type) {
        case "circle":
          ctx.beginPath();
          ctx.arc(0, 0, shape.size, 0, Math.PI * 2);
          ctx.fill();
          break;
        case "triangle":
          ctx.beginPath();
          ctx.moveTo(0, -shape.size);
          ctx.lineTo(-shape.size * 0.866, shape.size * 0.5);
          ctx.lineTo(shape.size * 0.866, shape.size * 0.5);
          ctx.closePath();
          ctx.fill();
          break;
        case "square":
          ctx.fillRect(
            -shape.size / 2,
            -shape.size / 2,
            shape.size,
            shape.size,
          );
          break;
      }

      ctx.restore();
    });

    backgroundAnimationRef.current = requestAnimationFrame(animateBackground);
  };

  const initParticles = () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Particle[] = [];
    const particleCount = window.innerWidth < 768 ? 40 : 80;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        color: Math.random() > 0.5 ? "#3b82f6" : "#1e40af",
        pulse: Math.random() * Math.PI * 2,
      });
    }

    particlesRef.current = particles;
  };

  const animate = () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesRef.current.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.pulse += 0.01;
      if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

      const dx = mousePosition.x - particle.x;
      const dy = mousePosition.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 80) {
        const force = (80 - distance) / 80;
        particle.vx -= (dx / distance) * force * 0.01;
        particle.vy -= (dy / distance) * force * 0.01;
      }

      const pulseSize = particle.size + Math.sin(particle.pulse) * 0.3;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, pulseSize, 0, Math.PI * 2);
      ctx.fillStyle =
        particle.color +
        Math.floor(particle.opacity * 255)
          .toString(16)
          .padStart(2, "0");
      ctx.fill();

      particlesRef.current.forEach((otherParticle, otherIndex) => {
        if (index !== otherIndex) {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 60) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.1 * (1 - distance / 60)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
    });

    animationRef.current = requestAnimationFrame(animate);
  };

  return (
    <>
      <canvas
        ref={backgroundCanvasRef}
        className="fixed inset-0 pointer-events-none z-0"
      />
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-10"
      />
    </>
  );
}
