import { useEffect } from 'react';

// 3D tilt for every `.tile`: rotates toward the pointer and moves a light reflection.
// Only for mouse/trackpad users who haven't asked for reduced motion.
export default function useTilt() {
  useEffect(() => {
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return undefined;

    let active = null;
    let frame = 0;

    const reset = (tile) => {
      tile.classList.remove('is-tilting');
      ['--rx', '--ry', '--mx', '--my'].forEach((v) => tile.style.removeProperty(v));
    };

    const onMove = (e) => {
      // Ignore pointers inside open dialogs (they live in the DOM under a tile).
      const tile = e.target.closest?.('dialog') ? null : e.target.closest?.('.tile');
      if (active && active !== tile) reset(active);
      active = tile;
      if (!tile) return;
      const { clientX, clientY } = e;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = tile.getBoundingClientRect();
        const x = (clientX - r.left) / r.width;
        const y = (clientY - r.top) / r.height;
        // Big tiles tilt less so wide sections don't swing.
        const max = Math.min(7, 2200 / r.width);
        tile.style.setProperty('--ry', `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
        tile.style.setProperty('--rx', `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
        tile.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        tile.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        tile.classList.add('is-tilting');
      });
    };

    const onOut = (e) => {
      if (!e.relatedTarget && active) {
        reset(active);
        active = null;
      }
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
      if (active) reset(active);
    };
  }, []);
}
