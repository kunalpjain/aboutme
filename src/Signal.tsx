import { useEffect, useRef } from 'react';

// A twisted torus, projected as strands. Generate it once at the display density.
export default function Signal() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { sin, cos, PI } = Math;
    function draw() {
      if (!ctx) return;
      const width = Math.min(
        1800,
        Math.round(canvas.clientWidth * Math.max(2, window.devicePixelRatio)),
      );
      if (!width || width === canvas.width) return;
      canvas.width = width;
      canvas.height = width;
      ctx.scale(width / 600, width / 600);
      const points = [];
      for (let i = 0; i < 540; i++) {
        const u = (2 * PI * i) / 540;
        for (let j = 0; j < 96; j++) {
          const v = (2 * PI * j) / 96;
          const twist = 1.5 * u + 0.38;
          const a = 109 * cos(v),
            b = 51 * sin(v);
          const radius = 178 + a * cos(twist) - b * sin(twist);
          const h = a * sin(twist) + b * cos(twist) + 51 * cos(3 * u + 0.9);
          const x = radius * cos(u),
            y = radius * sin(u);
          const py = y * 0.735 - h * 0.678,
            depth = y * 0.678 + h * 0.735;
          const d = (depth + 280) / 560;
          points.push([300 + x * 0.866 + py * 0.5, 302 - x * 0.5 + py * 0.866, d, j]);
        }
      }
      points.sort((a, b) => a[2] - b[2]);
      for (const [x, y, d, j] of points) {
        ctx.fillStyle =
          'hsla(' +
          (222 + 13 * cos(j * 0.065)) +
          ',96%,' +
          (70 - 29 * d) +
          '%,' +
          (0.16 + 0.83 * d) +
          ')';
        ctx.beginPath();
        ctx.arc(x, y, 0.48 + 1.08 * d, 0, 2 * PI);
        ctx.fill();
      }
    }
    const watch = new ResizeObserver(draw);
    watch.observe(canvas);
    draw();
    return () => watch.disconnect();
  }, []);
  return <canvas className="signal" ref={ref} aria-hidden="true" width="1" height="1" />;
}
