import { useEffect, useRef, useState } from 'react';

// Keep the original torus in camera space. Its small tilt lets us reuse the
// back-to-front blend order and point colors throughout the motion.
function makePoints() {
  const { sin, cos, PI } = Math;
  const points = [];
  for (let i = 0; i < 540; i++) {
    const u = (2 * PI * i) / 540;
    const twist = 1.5 * u + 0.38;
    for (let j = 0; j < 96; j++) {
      const v = (2 * PI * j) / 96;
      const a = 109 * cos(v),
        b = 51 * sin(v);
      const radius = 178 + a * cos(twist) - b * sin(twist);
      const h = a * sin(twist) + b * cos(twist) + 51 * cos(3 * u + 0.9);
      const x = radius * cos(u),
        y = radius * sin(u);
      const py = y * 0.735 - h * 0.678;
      const z = y * 0.678 + h * 0.735;
      const d = (z + 280) / 560;
      points.push({
        x: x * 0.866 + py * 0.5,
        y: -x * 0.5 + py * 0.866,
        z,
        hue: 222 + 13 * cos(j * 0.065),
        light: 70 - 29 * d,
        alpha: 0.16 + 0.83 * d,
        radius: 0.48 + 1.08 * d,
      });
    }
  }
  return points.sort((a, b) => a.z - b.z);
}

type Points = ReturnType<typeof makePoints>;

function createRenderer(canvas: HTMLCanvasElement, points: Points) {
  const gl = canvas.getContext('webgl', { antialias: false, depth: false });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  function attach(type: number, source: string) {
    if (!gl || !program) return;
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(
    gl.VERTEX_SHADER,
    `
    attribute vec3 position;
    attribute vec4 paint;
    uniform vec4 tilt;
    uniform float scale;
    varying lowp vec4 color;
    varying mediump float diameter;
    void main() {
      float x = position.x * tilt.x + position.z * tilt.y;
      float z = position.z * tilt.x - position.x * tilt.y;
      float y = position.y * tilt.z - z * tilt.w;
      gl_Position = vec4(x / 300.0, -(y + 2.0) / 300.0, 0.0, 1.0);
      diameter = (0.96 + 2.16 * (position.z + 280.0) / 560.0) * scale;
      gl_PointSize = diameter + 1.0;
      color = paint;
    }`,
  );
  attach(
    gl.FRAGMENT_SHADER,
    `
    precision mediump float;
    varying lowp vec4 color;
    varying mediump float diameter;
    void main() {
      float edge = (0.5 - length(gl_PointCoord - 0.5)) * (diameter + 1.0);
      gl_FragColor = vec4(color.rgb, color.a * clamp(edge, 0.0, 1.0));
    }`,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  const data = new Float32Array(points.length * 7);
  points.forEach(({ x, y, z, hue, light, alpha }, i) => {
    // The original blue palette lies entirely between cyan and blue in HSL.
    const l = light / 100,
      c = 0.96 * Math.min(l, 1 - l);
    data.set([x, y, z, l - c, l - c + 2 * c * (4 - hue / 60), l + c, alpha], i * 7);
  });
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  for (const name of ['position', 'paint']) {
    const loc = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(
      loc,
      name === 'position' ? 3 : 4,
      gl.FLOAT,
      false,
      28,
      name === 'position' ? 0 : 12,
    );
  }
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const tilt = gl.getUniformLocation(program, 'tilt');
  const scale = gl.getUniformLocation(program, 'scale');
  return {
    draw(phase: number) {
      const yaw = 0.135 * Math.sin(phase);
      const pitch = 0.088 * Math.sin(phase * 2);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(scale, canvas.width / 600);
      gl.uniform4f(tilt, Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch));
      gl.drawArrays(gl.POINTS, 0, points.length);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

export default function Signal() {
  const [fallback, setFallback] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const points = makePoints();
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let renderer = fallback ? undefined : createRenderer(canvas, points);
    if (!fallback && !renderer) {
      // A failed shader can leave this canvas locked to WebGL. Remount for 2D.
      setFallback(true);
      return;
    }
    let visible = false,
      frame = 0,
      elapsed = 0,
      last = 0;

    function draw() {
      if (renderer) return renderer.draw((elapsed * Math.PI * 2) / 16000);
      // Preserve the original still illustration when WebGL isn't available.
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const scale = canvas.width / 600;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, 600, 600);
      for (const p of points) {
        ctx.fillStyle = `hsla(${p.hue},96%,${p.light}%,${p.alpha})`;
        ctx.beginPath();
        ctx.arc(300 + p.x, 302 + p.y, p.radius, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
    function tick(now: number) {
      const delta = now - last;
      if (delta >= 1000 / 30 - 1) {
        if (last) elapsed += Math.min(delta, 100);
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (motion.matches) {
        if (elapsed) {
          elapsed = 0;
          draw();
        }
      } else if (renderer && visible && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    }
    function resize() {
      const width = Math.min(
        1800,
        Math.round(canvas.clientWidth * Math.max(2, window.devicePixelRatio)),
      );
      if (!width || width === canvas.width) return;
      canvas.width = canvas.height = width;
      draw();
    }
    function lost(event: Event) {
      event.preventDefault();
      renderer = undefined;
      cancelAnimationFrame(frame);
    }
    function restored() {
      renderer = createRenderer(canvas, points);
      if (!renderer) {
        setFallback(true);
        return;
      }
      draw();
      sync();
    }
    const watch = new ResizeObserver(resize);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    watch.observe(canvas);
    view.observe(canvas);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      view.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
      renderer?.dispose();
    };
  }, [fallback]);
  return (
    <canvas
      key={fallback ? 'still' : 'animated'}
      className="signal"
      ref={ref}
      aria-hidden="true"
      width="1"
      height="1"
    />
  );
}
