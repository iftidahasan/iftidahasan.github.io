import { useEffect, useRef } from 'react';

/* Futuristic outer-space background:
   - CSS nebula clouds (glowing indigo + emerald)
   - CSS star field with twinkle
   - CSS shooting stars
   - Canvas star particles with mouse parallax + drift
   - Glow star pulses
*/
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

    const starCount = 6250;
    const stars = [];

    // Create star clusters (constellations)
    const clusterCount = 48;
    for (let c = 0; c < clusterCount; c++) {
      const cx = Math.random() * width;
      const cy = Math.random() * height;
      const clusterSize = 18 + Math.floor(Math.random() * 35);
      const clusterColor = Math.random() > 0.82 ? '#a5f3fc' : '#ffffff';

      for (let i = 0; i < clusterSize; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 45 + 5;
        stars.push({
          x: cx + Math.cos(angle) * distance,
          y: cy + Math.sin(angle) * distance,
          size: Math.random() * 2.5,
          speed: Math.random() * 0.35 + 0.05,
          baseAlpha: Math.random() * 0.6 + 0.2,
          twinkleOffset: Math.random() * Math.PI * 2,
          driftX: (Math.random() - 0.5) * 0.6,
          color: clusterColor,
        });
      }
    }

    // Fill remaining with random scattered stars
    const remaining = starCount - stars.length;
    for (let i = 0; i < remaining; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2,
        speed: Math.random() * 0.35 + 0.05,
        baseAlpha: Math.random() * 0.6 + 0.2,
        twinkleOffset: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.6,
        color: Math.random() > 0.88 ? '#a5f3fc' : '#ffffff',
      });
    }

    // Glow star pulses
    const glowCount = 40;
    const glowStars = Array.from({ length: glowCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 60 + 20,
      alpha: Math.random() * 0.15 + 0.05,
      speed: Math.random() * 0.02 + 0.01,
      offset: Math.random() * Math.PI * 2,
    }));

    let frame = 0;

    const animate = () => {
      frame += 1;

      // deep space base
      ctx.fillStyle = '#020205';
      ctx.fillRect(0, 0, width, height);

      // central glow for depth
      const grad = ctx.createRadialGradient(
        width / 2,
        height / 3,
        0,
        width / 2,
        height / 3,
        Math.max(width, height) * 1.2
      );
      grad.addColorStop(0, 'rgba(16, 185, 129, 0.03)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // mouse parallax factor
      const dx = ((mouse.x - width / 2) / width) * 30;
      const dy = ((mouse.y - height / 2) / height) * 30;

      // Draw glow stars (large soft pulses)
      glowStars.forEach((g) => {
        const pulse = Math.sin(frame * g.speed + g.offset) * 0.5 + 0.5;
        const a = g.alpha * (0.5 + pulse * 0.5);
        const ggrad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.size);
        ggrad.addColorStop(0, `rgba(16, 185, 129, ${a})`);
        ggrad.addColorStop(1, 'transparent');
        ctx.fillStyle = ggrad;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw stars
      ctx.fillStyle = '#ffffff';
      stars.forEach((s) => {
        const twinkle = Math.sin(frame * 0.015 + s.twinkleOffset) * 0.5 + 0.5;
        const alpha = s.baseAlpha * twinkle;

        const sx = s.x + dx * 0.4;
        const sy = s.y + dy * 0.4;

        ctx.globalAlpha = alpha;
        ctx.shadowBlur = alpha > 0.6 ? 6 : 0;
        ctx.shadowColor = s.color;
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
    <div className="space-bg fixed inset-0 z-[-1] pointer-events-none" aria-hidden="true">
      <div className="nebula" />
      <div className="stars" />
      <div className="star-twinkle" />
      <div className="shooting-star" style={{ '--angle': '35deg', '--start-x': '-50px', '--end-x': '80px' }} />
      <div className="shooting-star" style={{ '--angle': '50deg', '--start-x': '-80px', '--end-x': '120px' }} />
      <div className="shooting-star" style={{ '--angle': '40deg', '--start-x': '-60px', '--end-x': '100px' }} />
      <div className="shooting-star" style={{ '--angle': '45deg', '--start-x': '-70px', '--end-x': '90px' }} />
      <div className="shooting-star" style={{ '--angle': '55deg', '--start-x': '-90px', '--end-x': '140px' }} />
      <div className="shooting-star" style={{ '--angle': '30deg', '--start-x': '-40px', '--end-x': '60px' }} />
      <div className="shooting-star" style={{ '--angle': '50deg', '--start-x': '-100px', '--end-x': '150px' }} />
      <div className="shooting-star" style={{ '--angle': '45deg', '--start-x': '-50px', '--end-x': '70px' }} />
      <div className="shooting-star" style={{ '--angle': '40deg', '--start-x': '-70px', '--end-x': '110px' }} />
      <div className="shooting-star" style={{ '--angle': '55deg', '--start-x': '-60px', '--end-x': '90px' }} />
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-[-1] pointer-events-none select-none"
      />
    </div>
  );
}
