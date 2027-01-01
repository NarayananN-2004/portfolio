import { useEffect, useRef } from 'react';

// Coordinates are in hundredths of the badge width, matching the SVG viewBox.
const links = 8;
const length = 80;
const step = 1000 / 120;

export default function useLanyard() {
  const root = useRef(null);
  const dragged = useRef(false);

  useEffect(() => {
    const node = root.current;
    const strap = node.querySelector('path');
    const holder = node.querySelector('.badge-holder');
    const button = node.querySelector('button');
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!motion) return;

    const points = Array.from({ length: links + 1 }, (_, index) => ({
      x: 0, y: index * length / links, lastX: 0, lastY: index * length / links,
    }));
    const tip = points[links];
    let drag, frame, previous, elapsed, tilt = 0, spin = 0;

    function simulate() {
      // Verlet integration: gravity and drag, then constrain each segment.
      for (let i = 1; i <= links; i++) {
        const p = points[i];
        const vx = (p.x - p.lastX) * .986;
        const vy = (p.y - p.lastY) * .986;
        p.lastX = p.x;
        p.lastY = p.y;
        p.x += vx;
        p.y += vy + .18;
      }
      if (dragged.current && drag) {
        tip.x += (drag.x - tip.x) * .65;
        tip.y += (drag.y - tip.y) * .65;
      }
      for (let pass = 0; pass < 12; pass++) {
        for (let i = 1; i <= links; i++) {
          const a = points[i - 1], b = points[i];
          const dx = b.x - a.x, dy = b.y - a.y;
          const stretch = 1 - length / links / (Math.hypot(dx, dy) || 1);
          const share = i === 1 ? 0 : i === links ? .8 : .5;
          a.x += dx * stretch * share;
          a.y += dy * stretch * share;
          b.x -= dx * stretch * (1 - share);
          b.y -= dy * stretch * (1 - share);
        }
      }
      // The card swivels independently on its metal clasp.
      spin = spin * .92 + (-tip.x * .003 - tilt) * .013 + (tip.x - tip.lastX) * .006;
      tilt += spin;
    }

    function tick(now) {
      elapsed += Math.min(50, now - previous);
      previous = now;
      while (elapsed >= step) {
        simulate();
        elapsed -= step;
      }
      strap.setAttribute('d', 'M' + points.map(p => `${p.x},${p.y}`).join(' L'));
      holder.style.transform = `translate(${tip.x}cqw, ${tip.y}cqw) rotate(${tilt}rad)`;
      const moving = points.some(p => Math.abs(p.x) > .15 || Math.abs(p.x - p.lastX) + Math.abs(p.y - p.lastY) > .01);
      frame = drag || moving || Math.abs(tilt) > .002 ? requestAnimationFrame(tick) : null;
    }

    function start() {
      if (frame || motion.matches) return;
      previous = performance.now();
      elapsed = 0;
      frame = requestAnimationFrame(tick);
    }
    function down(event) {
      if (motion.matches || !event.isPrimary || event.button !== 0) return;
      dragged.current = false;
      drag = { id: event.pointerId, left: event.clientX, top: event.clientY, x0: tip.x, y0: tip.y };
      button.setPointerCapture(event.pointerId);
    }
    function move(event) {
      if (drag?.id !== event.pointerId) return;
      const dx = event.clientX - drag.left, dy = event.clientY - drag.top;
      if (!dragged.current && Math.hypot(dx, dy) < 5) return;
      dragged.current = true;
      const scale = 100 / node.offsetWidth;
      const x = drag.x0 + dx * scale, y = Math.max(8, drag.y0 + dy * scale);
      const limit = Math.max(1, Math.hypot(x, y) / length);
      drag.x = x / limit;
      drag.y = y / limit;
      start();
    }
    function release() { drag = null; }
    function reset() {
      cancelAnimationFrame(frame);
      frame = null;
      drag = null;
      dragged.current = false;
      strap.setAttribute('d', 'M0 0V80');
      holder.style.transform = '';
    }
    const observer = window.IntersectionObserver && new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !motion.matches && !frame) {
        tip.lastX = tip.x + 4;
        start();
      }
    });
    observer?.observe(node);
    motion.addEventListener('change', reset);
    button.addEventListener('pointerdown', down);
    button.addEventListener('pointermove', move);
    button.addEventListener('lostpointercapture', release);
    return () => {
      reset();
      observer?.disconnect();
      motion.removeEventListener('change', reset);
      button.removeEventListener('pointerdown', down);
      button.removeEventListener('pointermove', move);
      button.removeEventListener('lostpointercapture', release);
    };
  }, []);

  return { root, dragged };
}
