import { useEffect, useRef } from "react";

// Sample these outlines by distance so leaves stay evenly spaced around corners.
const outlines = [
  "M50 4 Q67 16 88 18 V48 Q86 76 50 96 Q14 76 12 48 V18 Q33 16 50 4 M31 48 L45 62 L69 35",
  "M50 24 Q30 10 4 17 V79 Q29 72 50 86 Q71 72 96 79 V17 Q70 10 50 24 V86 M14 33 Q25 29 40 36 M60 36 Q75 29 86 33",
  "M4 67 H96 Q90 80 82 80 H18 Q10 80 4 67 M9 60 Q9 25 50 25 Q91 25 91 60 Z M50 25 V18 M45 17 H55 M25 48 Q29 41 36 40",
];
const lightColors = ["#cd722f", "#ecad38", "#a6a23e", "#648342", "#305733"];
const darkColors = ["#d94e2a", "#e87a24", "#f0b43c", "#b83622", "#c97a35"];
const count = 90;
const blade = new Path2D("M-12 0Q-6 -10 4 -5L12 -2Q4 9 -12 0");
const fold = new Path2D("M-12 0Q0 -1 12 -2Q4 9 -12 0");

function trace(d: string) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

  path.setAttribute("d", d);
  const step = path.getTotalLength() / count;

  return Array.from({ length: count }, (_, i) => {
    const p = path.getPointAtLength(i * step);
    const q = path.getPointAtLength(i * step + 1);

    return {
      x: p.x - 50,
      y: p.y - 50,
      angle: Math.atan2(q.y - p.y, q.x - p.x),
    };
  });
}

export default function Leaves() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const leaves = Array.from({ length: count }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      phase: Math.random() * Math.PI * 2,
      scale: 0.38 + Math.random() ** 2 * 0.95,
      colorIndex: i % lightColors.length,
    }));
    const shapes = new Map<string, ReturnType<typeof trace>>();
    let target: ReturnType<typeof trace> | undefined;
    let project: Element | null = null;
    let w = 0,
      h = 0,
      t = 0,
      last = 0,
      frame = 0,
      blend = 0,
      forming = false;
    const wind = { x: 0, y: 0, start: -10 };

    function select(node: EventTarget | null) {
      const next =
        node instanceof Element
          ? node.closest<HTMLElement>("[data-project]")
          : null;
      const id = next?.dataset.project;

      project = next;
      forming = !!id && w > 900 && !reduced.matches;
      if (forming && id) {
        if (target !== shapes.get(id)) blend = 0;
        if (!shapes.has(id)) shapes.set(id, trace(outlines[Number(id)]));
        target = shapes.get(id);
      }
    }
    function enter(e: Event) {
      select(e.target);
    }
    function leave(e: FocusEvent | PointerEvent) {
      select(e.relatedTarget);
    }
    function whirl(e: MouseEvent) {
      if ((e.target as Element).closest("button,a")) return;
      wind.x = e.clientX;
      wind.y = e.clientY;
      wind.start = t;
    }
    function draw(now: number) {
      frame = requestAnimationFrame(draw);
      if (now - last < 1000 / 45) return;
      const dt = Math.min((now - last) / 1000, 0.05);

      last = now;
      t += dt;
      if (forming && !project?.isConnected) forming = false;
      blend = Math.max(0, Math.min(1, blend + dt * (forming ? 1.6 : -1.25)));
      const fit = blend * blend * (3 - 2 * blend);
      const age = t - wind.start;
      const gust = age < 3.6 ? Math.sin((Math.PI * age) / 3.6) * (1 - fit) : 0;
      const size = Math.min(w * 0.003, h * 0.004);

      ctx.clearRect(0, 0, w, h);
      const drifting = w <= 720 ? 13 : 26;
      const total = fit ? count : gust ? 64 : drifting;

      const dark = document.documentElement.dataset.theme === "dark";
      const palette = dark ? darkColors : lightColors;

      for (let i = 0; i < total; i++) {
        const l = leaves[i];
        const a = l.phase + t * (0.7 + l.scale * 0.4);
        let x =
          (w + 90) * ((l.x + 2 - ((t * 0.019 * l.scale) % 1)) % 1) -
          45 +
          Math.sin(a) * 43;
        let y =
          (h + 80) * ((l.y + t * 0.054 * l.scale) % 1) -
          40 +
          Math.sin(a * 1.9) * 12;
        let turn = Math.sin(a) * 1.3 + l.phase + t * 0.2;

        if (gust) {
          const radius =
            (24 + Math.min(w, h) * 0.48 * l.x) * (1.6 - 0.9 * gust);
          const angle = l.phase + age * (2.9 + l.scale);

          x += (wind.x + Math.cos(angle) * radius - x) * gust;
          y += (wind.y + Math.sin(angle) * radius * 0.73 - y) * gust;
          turn += gust * angle;
        }
        if (fit && target) {
          const p = target[i];

          x += (w * 0.77 + p.x * size + Math.cos(a) * 1.8 - x) * fit;
          y += (h * 0.5 + p.y * size + Math.sin(a) * 2 - y) * fit;
          turn += (p.angle - turn) * fit;
        }
        const faint = w <= 900 ? x < w * 0.89 && y < h * 0.72 : x < w * 0.56;
        const opacity = faint ? 0.1 + 0.52 * gust : 0.98;

        ctx.globalAlpha =
          (opacity + (1 - opacity) * fit) *
          (i < drifting ? 1 : Math.max(fit, gust));
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(turn);
        const scale = l.scale + (size * 0.29 - l.scale) * fit;

        ctx.scale(scale, scale * (Math.cos(a * 1.6) * (1 - fit) + fit * 0.79));
        ctx.fillStyle =
          fit > 0.65
            ? (dark
                ? ["#ffd090", "#f08c3a", "#e85d35"]
                : ["#fff3b0", "#ffcc52", "#f5e599"])[i % 3]
            : palette[l.colorIndex];
        ctx.fill(blade);
        ctx.fillStyle = "#321b0c44";
        ctx.fill(fold);
        ctx.restore();
      }
    }
    function refresh() {
      cancelAnimationFrame(frame);
      w = el.clientWidth;
      h = el.clientHeight;
      if (w <= 900) {
        forming = false;
        blend = 0;
      }
      const dpr = Math.min(devicePixelRatio, 1.4);

      el.width = w * dpr;
      el.height = h * dpr;
      ctx.scale(dpr, dpr);
      if (!reduced.matches) frame = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(refresh);

    resize.observe(el);
    reduced.addEventListener("change", refresh);
    document.addEventListener("click", whirl);
    document.addEventListener("pointerover", enter);
    document.addEventListener("focusin", enter);
    document.addEventListener("pointerout", leave);
    document.addEventListener("focusout", leave);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      reduced.removeEventListener("change", refresh);
      document.removeEventListener("click", whirl);
      document.removeEventListener("pointerover", enter);
      document.removeEventListener("focusin", enter);
      document.removeEventListener("pointerout", leave);
      document.removeEventListener("focusout", leave);
    };
  }, []);

  return <canvas ref={canvas} />;
}
