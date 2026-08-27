import { useEffect, useRef } from "react";

type ReactBitsBackgroundProps = { dark: boolean };

/** Dot Field inspired by the React Bits background treatment. */
export default function ReactBitsBackground({ dark }: ReactBitsBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -1000, y: -1000, active: false };
    let width = 0;
    let height = 0;
    let frame = 0;
    const spacing = 28;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height);
      const baseColor = dark ? "225, 222, 255" : "65, 55, 156";
      const accentColor = dark ? "137, 128, 255" : "96, 86, 212";
      const offsetX = (width % spacing) / 2;
      const offsetY = (height % spacing) / 2;
      for (let x = offsetX; x < width; x += spacing) {
        for (let y = offsetY; y < height; y += spacing) {
          const distance = Math.hypot(x - pointer.x, y - pointer.y);
          const proximity = Math.max(0, 1 - distance / 180);
          const breathe = reducedMotion ? 0 : (Math.sin(time / 1400 + (x + y) / 100) + 1) * 0.012;
          const radius = 0.72 + proximity * 1.25;
          const alpha = (dark ? 0.105 : 0.09) + breathe + proximity * 0.5;
          context.beginPath();
          context.arc(x, y, radius, 0, Math.PI * 2);
          context.fillStyle = proximity > 0.04 ? `rgba(${accentColor}, ${alpha})` : `rgba(${baseColor}, ${alpha})`;
          context.fill();
        }
      }
      if (pointer.active && !reducedMotion) {
        const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 170);
        glow.addColorStop(0, `rgba(${accentColor}, ${dark ? 0.09 : 0.06})`);
        glow.addColorStop(1, "rgba(0,0,0,0)");
        context.fillStyle = glow;
        context.fillRect(pointer.x - 170, pointer.y - 170, 340, 340);
      }
      if (!reducedMotion) frame = window.requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => { pointer.x = event.clientX; pointer.y = event.clientY; pointer.active = true; };
    const leave = () => { pointer.active = false; pointer.x = -1000; pointer.y = -1000; };

    resize(); draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", leave);
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", move); window.removeEventListener("pointerleave", leave); };
  }, [dark]);
  return <canvas ref={canvasRef} className="react-bits-background" aria-hidden="true" />;
}
