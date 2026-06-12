import { useEffect, useRef } from 'react';

const BG_TOP = '#171613';
const BG_BOTTOM = '#21201D';
const GRID_COLOR = 'rgba(253, 146, 0, 0.08)';
const LINK_COLOR = 'rgba(253, 146, 0, 0.14)';
const NODE_COLOR = '#FFE5B4';
const PULSE_COLOR = '#FD9200';
const GLOW_COLOR = 'rgba(253, 146, 0, 0.18)';

interface NodePoint {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  radius: number;
  phase: number;
  drift: number;
}

interface LinkLine {
  from: number;
  to: number;
  speed: number;
  phase: number;
}

interface GlowOrb {
  x: number;
  y: number;
  radius: number;
  speed: number;
  phase: number;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function createScene(width: number, height: number) {
  const columns = width < 768 ? 4 : 6;
  const rows = width < 768 ? 5 : 6;
  const nodes: NodePoint[] = [];
  const links: LinkLine[] = [];
  const glows: GlowOrb[] = [];

  const left = width * 0.08;
  const right = width * 0.92;
  const top = height * 0.14;
  const bottom = height * 0.86;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const xRatio = x / (columns - 1);
      const yRatio = y / (rows - 1);
      const wave = Math.sin(xRatio * Math.PI * 1.6 + yRatio * 2.8) * 18;

      nodes.push({
        baseX: lerp(left, right, xRatio),
        baseY: lerp(top, bottom, yRatio) + wave,
        x: 0,
        y: 0,
        radius: 1.8 + ((x + y) % 3) * 0.6,
        phase: x * 0.7 + y * 0.9,
        drift: 6 + ((x * 13 + y * 7) % 5),
      });
    }
  }

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const index = y * columns + x;

      if (x < columns - 1) {
        links.push({
          from: index,
          to: index + 1,
          speed: 0.12 + ((x + y) % 3) * 0.03,
          phase: (x + y) * 0.17,
        });
      }

      if (y < rows - 1) {
        links.push({
          from: index,
          to: index + columns,
          speed: 0.1 + ((x + y + 1) % 4) * 0.025,
          phase: (x * 0.11 + y * 0.23) % 1,
        });
      }

      if (x < columns - 1 && y < rows - 1 && (x + y) % 2 === 0) {
        links.push({
          from: index,
          to: index + columns + 1,
          speed: 0.08 + ((x + y) % 2) * 0.03,
          phase: (x * 0.19 + y * 0.13) % 1,
        });
      }
    }
  }

  for (let i = 0; i < 4; i++) {
    glows.push({
      x: lerp(width * 0.15, width * 0.85, i / 3),
      y: lerp(height * 0.2, height * 0.72, (i * 0.31) % 1),
      radius: width < 768 ? 120 + i * 10 : 180 + i * 20,
      speed: 0.08 + i * 0.015,
      phase: i * 1.7,
    });
  }

  return { nodes, links, glows };
}

function drawBackground(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, BG_TOP);
  gradient.addColorStop(1, BG_BOTTOM);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
}

function drawGrid(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  const spacing = width < 768 ? 40 : 56;
  const drift = (time * 18) % spacing;

  ctx.strokeStyle = GRID_COLOR;
  ctx.lineWidth = 1;

  for (let x = -spacing; x <= width + spacing; x += spacing) {
    ctx.beginPath();
    ctx.moveTo(x + drift, 0);
    ctx.lineTo(x + drift, height);
    ctx.stroke();
  }

  for (let y = -spacing; y <= height + spacing; y += spacing) {
    ctx.beginPath();
    ctx.moveTo(0, y + drift * 0.35);
    ctx.lineTo(width, y + drift * 0.35);
    ctx.stroke();
  }
}

function drawGlows(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  glows: GlowOrb[],
  time: number,
  prefersReducedMotion: boolean
) {
  for (const glow of glows) {
    const x = glow.x + (prefersReducedMotion ? 0 : Math.sin(time * glow.speed + glow.phase) * 26);
    const y = glow.y + (prefersReducedMotion ? 0 : Math.cos(time * glow.speed * 1.2 + glow.phase) * 18);

    const radial = ctx.createRadialGradient(x, y, 0, x, y, glow.radius);
    radial.addColorStop(0, GLOW_COLOR);
    radial.addColorStop(0.4, 'rgba(253, 146, 0, 0.08)');
    radial.addColorStop(1, 'rgba(253, 146, 0, 0)');

    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, width, height);
  }
}

function updateNodes(nodes: NodePoint[], time: number, prefersReducedMotion: boolean) {
  for (const node of nodes) {
    const offsetX = prefersReducedMotion ? 0 : Math.sin(time * 0.75 + node.phase) * node.drift;
    const offsetY = prefersReducedMotion ? 0 : Math.cos(time * 0.55 + node.phase) * (node.drift * 0.7);
    node.x = node.baseX + offsetX;
    node.y = node.baseY + offsetY;
  }
}

function drawLinks(
  ctx: CanvasRenderingContext2D,
  nodes: NodePoint[],
  links: LinkLine[],
  time: number,
  prefersReducedMotion: boolean
) {
  for (const link of links) {
    const from = nodes[link.from];
    const to = nodes[link.to];
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2 - 12;

    ctx.strokeStyle = LINK_COLOR;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.quadraticCurveTo(midX, midY, to.x, to.y);
    ctx.stroke();

    const pulseT = prefersReducedMotion ? 0.5 : (time * link.speed + link.phase) % 1;
    const pulseX = (1 - pulseT) * (1 - pulseT) * from.x + 2 * (1 - pulseT) * pulseT * midX + pulseT * pulseT * to.x;
    const pulseY = (1 - pulseT) * (1 - pulseT) * from.y + 2 * (1 - pulseT) * pulseT * midY + pulseT * pulseT * to.y;

    const glow = ctx.createRadialGradient(pulseX, pulseY, 0, pulseX, pulseY, 14);
    glow.addColorStop(0, 'rgba(253, 146, 0, 0.95)');
    glow.addColorStop(0.3, 'rgba(253, 146, 0, 0.45)');
    glow.addColorStop(1, 'rgba(253, 146, 0, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(pulseX, pulseY, 14, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawNodes(ctx: CanvasRenderingContext2D, nodes: NodePoint[], time: number, prefersReducedMotion: boolean) {
  for (const node of nodes) {
    const pulse = prefersReducedMotion ? 1 : 1 + Math.sin(time * 1.4 + node.phase) * 0.18;
    const radius = node.radius * pulse;

    ctx.fillStyle = 'rgba(253, 146, 0, 0.2)';
    ctx.beginPath();
    ctx.arc(node.x, node.y, radius * 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = NODE_COLOR;
    ctx.beginPath();
    ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PULSE_COLOR;
    ctx.beginPath();
    ctx.arc(node.x, node.y, Math.max(0.8, radius * 0.45), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawForegroundScan(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  const scanY = (time * 38) % (height + 180) - 90;
  const gradient = ctx.createLinearGradient(0, scanY - 80, 0, scanY + 80);
  gradient.addColorStop(0, 'rgba(253, 146, 0, 0)');
  gradient.addColorStop(0.5, 'rgba(253, 146, 0, 0.045)');
  gradient.addColorStop(1, 'rgba(253, 146, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, scanY - 80, width, 160);
}

export function useHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;
    const canvasEl: HTMLCanvasElement = canvas;
    const ctx: CanvasRenderingContext2D = context;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let lastTime = 0;
    let animId = 0;
    let frozenTime = 0;
    let nodes: NodePoint[] = [];
    let links: LinkLine[] = [];
    let glows: GlowOrb[] = [];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio, 2);

      canvasEl.width = width * dpr;
      canvasEl.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const scene = createScene(width, height);
      nodes = scene.nodes;
      links = scene.links;
      glows = scene.glows;
    }

    function animate(time: number) {
      const seconds = time / 1000;
      let dt = lastTime ? seconds - lastTime : 0;
      if (dt > 0.1) dt = 0.016;
      lastTime = seconds;

      if (prefersReducedMotion) {
        frozenTime = seconds;
      }

      const effectiveTime = prefersReducedMotion ? frozenTime : seconds;

      drawBackground(ctx, width, height);
      drawGlows(ctx, width, height, glows, effectiveTime, prefersReducedMotion);
      drawGrid(ctx, width, height, prefersReducedMotion ? 0 : effectiveTime);
      updateNodes(nodes, effectiveTime, prefersReducedMotion);
      drawLinks(ctx, nodes, links, effectiveTime, prefersReducedMotion);
      drawNodes(ctx, nodes, effectiveTime, prefersReducedMotion);
      drawForegroundScan(ctx, width, height, prefersReducedMotion ? 0 : effectiveTime);

      animId = requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    resize();
    animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return canvasRef;
}
