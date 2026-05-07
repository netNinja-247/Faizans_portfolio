import { useEffect, useRef } from "react";
import { useTheme } from "../ThemeContext";

export default function StarAnimation() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Background stars - bright & visible
    const bgColors = ["#ffffff", "#ffffff", "#ffffff", theme.accent, theme.accent, "#c4b5fd", "#e2e8f0"];
    const bgStars = Array.from({ length: 280 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.0 + 0.6,
      color: bgColors[Math.floor(Math.random() * bgColors.length)],
      alpha: Math.random() * 0.5 + 0.4,
      dAlpha: (Math.random() * 0.008 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
    }));

    const shootingStars = [];
    let lastSpawn = 0;
    const spawnInterval = 1200;

    function spawnShootingStar() {
      const angle = (Math.PI / 4) + (Math.random() * Math.PI) / 5;
      const speed = Math.random() * 4 + 5;
      const starColors = ["#ffffff", theme.accent, theme.primary, "#c4b5fd", "#ffffff"];
      shootingStars.push({
        x: Math.random() * canvas.width * 0.75,
        y: Math.random() * canvas.height * 0.55,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        width: Math.random() * 2.5 + 2.0,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        trail: [],
        maxTrail: Math.floor(Math.random() * 10 + 20),
      });
    }

    const draw = (timestamp) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background stars
      bgStars.forEach((s) => {
        s.alpha += s.dAlpha;
        if (s.alpha <= 0.25 || s.alpha >= 0.95) s.dAlpha *= -1;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha;
        ctx.shadowBlur = s.r > 1.2 ? 8 : 4;
        ctx.shadowColor = s.color;
        ctx.fill();
      });

      // Spawn shooting stars
      if (timestamp - lastSpawn > spawnInterval) {
        spawnShootingStar();
        if (Math.random() > 0.6) spawnShootingStar(); // sometimes 2 at once
        lastSpawn = timestamp;
      }

      // Draw shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];

        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > s.maxTrail) s.trail.shift();

        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= 0.008;

        if (s.alpha <= 0 || s.x > canvas.width + 100 || s.y > canvas.height + 100) {
          shootingStars.splice(i, 1);
          continue;
        }

        if (s.trail.length > 2) {
          const tail = s.trail[0];
          const head = s.trail[s.trail.length - 1];

          const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
          grad.addColorStop(0, "rgba(255,255,255,0)");
          grad.addColorStop(0.4, `${s.color}55`);
          grad.addColorStop(1, s.color);

          ctx.beginPath();
          ctx.moveTo(tail.x, tail.y);
          for (let j = 1; j < s.trail.length; j++) {
            ctx.lineTo(s.trail[j].x, s.trail[j].y);
          }
          ctx.lineTo(s.x, s.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = s.width;
          ctx.lineCap = "round";
          ctx.globalAlpha = s.alpha;
          ctx.shadowBlur = 16;
          ctx.shadowColor = s.color;
          ctx.stroke();

          // Second glow pass (wider, softer)
          ctx.beginPath();
          ctx.moveTo(tail.x, tail.y);
          for (let j = 1; j < s.trail.length; j++) {
            ctx.lineTo(s.trail[j].x, s.trail[j].y);
          }
          ctx.lineTo(s.x, s.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = s.width * 3;
          ctx.globalAlpha = s.alpha * 0.18;
          ctx.shadowBlur = 24;
          ctx.stroke();
        }

        // Bright head dot
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.width * 2, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = s.alpha;
        ctx.shadowBlur = 20;
        ctx.shadowColor = s.color;
        ctx.fill();

        // Outer glow on head
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.width * 4, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha * 0.25;
        ctx.shadowBlur = 30;
        ctx.shadowColor = s.color;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
