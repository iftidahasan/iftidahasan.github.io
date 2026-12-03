import { useEffect, useRef } from 'react';

/* Minimal futuristic space background: canvas stars with mouse parallax + gentle drift. */
export default function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;
    const mouse = { x: 0, y: 0 };

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const starCount = 140;
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.6,
      speed: Math.random() * 0.25 + 0.05,
      baseAlpha: Math.random() * 0.4 + 0.25,
      twinkleOffset: Math.random() * Math.PI * 2,
      driftX: (Math.random() - 0.5) * 0.4,
    }));

    let frame = 0;

    const animate = () => {
      frame += 1;

      // deep space base
      ctx.fillStyle = '#07070a';
      ctx.fillRect(0, 0, width, height);

      // very faint central glow for depth
      const grad = ctx.createRadialGradient(
        width / 2,
        height / 3,
        0,
        width / 2,
        height / 3,
        Math.max(width, height)
      );
      grad.addColorStop(0, 'rgba(16, 185, 129, 0.04)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // mouse parallax factor (stars shift opposite to cursor)
      const dx = ((mouse.x - width / 2) / width) * 24;
      const dy = ((mouse.y - height / 2) / height) * 24;

      ctx.fillStyle = '#ffffff';
      stars.forEach((s) => {
        const twinkle =
          Math.sin(frame * 0.018 + s.twinkleOffset) * 0.5 + 0.5;
        const alpha = s.baseAlpha * twinkle;

        const sx = s.x + dx * 0.5;
        const sy = s.y + dy * 0.5;

        ctx.globalAlpha = alpha;
        ctx.shadowBlur = alpha > 0.5 ? 6 : 0;
        ctx.shadowColor = '#a5f3fc';
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      // gentle drift
      stars.forEach((s) => {
        s.y += s.speed;
        s.x += s.driftX * 0.1;
        if (s.y > height) {
          s.y = -10;
          s.x = Math.random() * width;
        }
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
      });

      requestAnimationFrame(animate);
    };

    animate();

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', onMove);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[-1] pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}
