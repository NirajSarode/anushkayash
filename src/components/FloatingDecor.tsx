import React, { useEffect, useRef } from "react";

type PetalTheme = "red" | "golden";

/**
 * Petal particle physics engineered to match the falling petal
 * mechanics, frequency, speed, and count of https://www.yumisani.com/,
 * with two custom adjustments:
 * 1. Palette shifted to rich royal red & warm golden.
 * 2. Dimensions slightly scaled down for a refined, dainty aesthetic.
 */
class PetalParticle {
  x = 0;
  y = 0;
  w = 0;
  h = 0;
  opacity = 1;
  flip = 0;
  rotation = 0;
  xSpeed = 0;
  ySpeed = 0;
  flipSpeed = 0;
  rotationSpeed = 0;
  swayAmplitude = 0;
  swayPhase = 0;
  theme: PetalTheme = "red";

  reset(
    bounds: { width: number; height: number },
    isInitial = false,
    isMobile = false,
  ) {
    this.x = Math.random() * (bounds.width + 120) - 60;
    this.y = isInitial
      ? Math.random() * bounds.height * 2.0 - bounds.height * 1.2
      : -30 - Math.random() * bounds.height * 0.45;

    // Yumisani baseline: w: 18–34px, h: 14–26px
    // Reduced slightly: w: 13–24px, h: 10–18.5px
    const sizeMultiplier = isMobile ? 0.65 : 0.72;
    this.w = (18 + Math.random() * 14) * sizeMultiplier;
    this.h = (14 + Math.random() * 11) * sizeMultiplier;

    this.opacity = 0.55 + Math.random() * 0.35;
    this.flip = Math.random() * Math.PI * 2;
    this.rotation = (Math.random() - 0.5) * 1.2;

    // Gentle drift speeds
    this.xSpeed = 0.25 + Math.random() * 0.55;
    this.ySpeed = 0.55 + Math.random() * 0.65;
    this.flipSpeed = 0.015 + Math.random() * 0.02;
    this.rotationSpeed = (Math.random() - 0.5) * 0.018;
    this.swayAmplitude = 6 + Math.random() * 12;
    this.swayPhase = Math.random() * Math.PI * 2;

    // Balanced 58% Royal Red, 42% Golden
    this.theme = Math.random() < 0.58 ? "red" : "golden";
  }

  update(
    bounds: { width: number; height: number },
    time: number,
    wind: number,
    speedMultiplier = 1,
    isMobile = false,
  ) {
    this.x += (this.xSpeed + wind * 0.12) * speedMultiplier;
    this.y += this.ySpeed * speedMultiplier;
    this.flip += this.flipSpeed * speedMultiplier;
    this.rotation += this.rotationSpeed * speedMultiplier;
    this.swayPhase += 0.012 * speedMultiplier;

    if (this.y > bounds.height + 32 || this.x > bounds.width + 40) {
      this.reset(bounds, false, isMobile);
    }

    const drawX =
      this.x +
      Math.sin(time * 0.0012 + this.swayPhase) * this.swayAmplitude +
      wind;
    const drawY = this.y;
    const scaleX = 0.72 + Math.abs(Math.cos(this.flip)) * 0.42;
    const scaleY = 0.82 + Math.abs(Math.sin(this.flip)) * 0.22;

    return {
      drawX,
      drawY,
      scaleX,
      scaleY,
    };
  }
}

// 1. Offscreen Sprite: Royal Red Rose Petal (rich scarlet, ruby & velvet crimson red)
const createRedPetalSprite = (): HTMLCanvasElement => {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const grad = ctx.createLinearGradient(18, 10, 68, 82);
  grad.addColorStop(0, "rgba(235, 28, 48, 0.99)"); // Vibrant scarlet red tip (zero pink)
  grad.addColorStop(0.28, "rgba(202, 18, 38, 0.98)"); // Rich ruby red
  grad.addColorStop(0.68, "rgba(156, 12, 28, 0.98)"); // Deep royal crimson
  grad.addColorStop(1, "rgba(96, 6, 16, 0.97)"); // Velvet dark burgundy shadow

  ctx.save();
  ctx.translate(48, 48);
  ctx.rotate(-0.22);

  // Exact Yumisani organic curved petal contour
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.bezierCurveTo(22, -30, 34, -8, 30, 14);
  ctx.bezierCurveTo(26, 36, 10, 44, 0, 42);
  ctx.bezierCurveTo(-11, 44, -27, 35, -30, 14);
  ctx.bezierCurveTo(-33, -8, -22, -30, 0, -34);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.shadowColor = "rgba(185, 12, 28, 0.40)";
  ctx.shadowBlur = 10;
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(255, 90, 105, 0.35)";
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Subtle inner velvet luster (warm golden-red sheen, no blush pink)
  const highlight = ctx.createRadialGradient(-8, -12, 2, 0, 0, 34);
  highlight.addColorStop(0, "rgba(255, 130, 142, 0.65)");
  highlight.addColorStop(0.42, "rgba(220, 26, 44, 0.28)");
  highlight.addColorStop(1, "rgba(150, 10, 25, 0)");

  ctx.fillStyle = highlight;
  ctx.beginPath();
  ctx.ellipse(-6, -8, 18, 24, -0.24, 0, Math.PI * 2);
  ctx.fill();

  // Subtle center vein
  ctx.strokeStyle = "rgba(90, 5, 15, 0.42)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, -26);
  ctx.quadraticCurveTo(3, 4, 0, 30);
  ctx.stroke();

  ctx.restore();
  return canvas;
};

// 2. Offscreen Sprite: Golden Petal (rich 24K temple gold & warm lustrous amber)
const createGoldenPetalSprite = (): HTMLCanvasElement => {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const grad = ctx.createLinearGradient(18, 10, 68, 82);
  grad.addColorStop(0, "rgba(248, 206, 86, 0.96)"); // Luminous warm gold tip
  grad.addColorStop(0.32, "rgba(229, 178, 52, 0.95)"); // Radiant 24K temple gold
  grad.addColorStop(0.70, "rgba(212, 152, 34, 0.94)"); // Rich lustrous satin gold
  grad.addColorStop(1, "rgba(176, 118, 22, 0.90)"); // Warm burnished amber-gold base

  ctx.save();
  ctx.translate(48, 48);
  ctx.rotate(-0.22);

  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.bezierCurveTo(22, -30, 34, -8, 30, 14);
  ctx.bezierCurveTo(26, 36, 10, 44, 0, 42);
  ctx.bezierCurveTo(-11, 44, -27, 35, -30, 14);
  ctx.bezierCurveTo(-33, -8, -22, -30, 0, -34);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.shadowColor = "rgba(212, 165, 40, 0.35)";
  ctx.shadowBlur = 8;
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(212, 165, 45, 0.65)";
  ctx.lineWidth = 1.1;
  ctx.stroke();

  const highlight = ctx.createRadialGradient(-8, -12, 2, 0, 0, 34);
  highlight.addColorStop(0, "rgba(255, 232, 140, 0.60)");
  highlight.addColorStop(0.42, "rgba(242, 198, 72, 0.25)");
  highlight.addColorStop(1, "rgba(212, 160, 40, 0)");

  ctx.fillStyle = highlight;
  ctx.beginPath();
  ctx.ellipse(-6, -8, 18, 24, -0.24, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(158, 102, 18, 0.38)";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(0, -26);
  ctx.quadraticCurveTo(3, 4, 0, 30);
  ctx.stroke();

  ctx.restore();
  return canvas;
};

export const FloatingDecor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Generate pre-rendered vector-crisp petal sprites
    const redSprite = createRedPetalSprite();
    const goldSprite = createGoldenPetalSprite();

    let width = window.innerWidth;
    let height = window.innerHeight;
    const isMobile = width < 768;

    // Reduced petal frequency (16 on desktop, 10 on mobile)
    const petalCount = isMobile ? 10 : 16;
    const petals = Array.from({ length: petalCount }, () => {
      const p = new PetalParticle();
      p.reset({ width, height }, true, isMobile);
      return p;
    });

    const dprCap = 1.5;
    const maxFps = 60;
    const minFrameInterval = 1000 / maxFps;
    let animId = 0;
    let isDisposed = false;
    let lastFrameTime = 0;

    const updateDimensions = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (animId) {
          window.cancelAnimationFrame(animId);
          animId = 0;
        }
      } else if (!animId && !isDisposed) {
        lastFrameTime = performance.now() - minFrameInterval;
        animId = window.requestAnimationFrame(loop);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const loop = (timestamp: number) => {
      if (isDisposed || document.hidden) {
        animId = 0;
        return;
      }

      if (timestamp - lastFrameTime < minFrameInterval) {
        animId = window.requestAnimationFrame(loop);
        return;
      }
      lastFrameTime = timestamp;

      ctx.clearRect(0, 0, width, height);

      // Exact wind function from Yumisani:
      const wind =
        Math.sin(timestamp * 0.0009) * 2.6 + Math.cos(timestamp * 0.0016) * 1.2;

      for (const p of petals) {
        const { drawX, drawY, scaleX, scaleY } = p.update(
          { width, height },
          timestamp,
          wind,
          1,
          isMobile,
        );

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(drawX, drawY);

        // Exact rotation sway oscillation from Yumisani:
        ctx.rotate(
          p.rotation + Math.sin(timestamp * 0.0008 + p.swayPhase) * 0.18,
        );

        const sprite = p.theme === "red" ? redSprite : goldSprite;
        ctx.drawImage(
          sprite,
          -p.w * 0.5,
          -p.h * 0.5,
          p.w * scaleX,
          p.h * scaleY,
        );

        ctx.restore();
      }

      animId = window.requestAnimationFrame(loop);
    };

    animId = window.requestAnimationFrame(loop);

    return () => {
      isDisposed = true;
      if (animId) {
        window.cancelAnimationFrame(animId);
        animId = 0;
      }
      window.removeEventListener("resize", updateDimensions);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[1]"
      style={{
        width: "100vw",
        height: "100vh",
        opacity: 0.88,
      }}
      aria-hidden="true"
    />
  );
};
