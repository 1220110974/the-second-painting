// Mouse and keyboard, translated into gallery coordinates.
// The canvas is letterboxed to 1280x720 whatever the window shape, and
// every pointer position is mapped back into that logical space.

import { PANEL, VIEW } from './config.js';

export function fitCanvas(canvas) {
  const scale = Math.min(window.innerWidth / VIEW.w, window.innerHeight / VIEW.h);
  canvas.style.width = `${Math.floor(VIEW.w * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW.h * scale)}px`;
  canvas.style.left = `${Math.floor((window.innerWidth - VIEW.w * scale) / 2)}px`;
  canvas.style.top = `${Math.floor((window.innerHeight - VIEW.h * scale) / 2)}px`;
  canvas.style.position = 'fixed';
}

export function toGallery(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.w,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.h,
  };
}

// Which painting (0 original, 1 copy) a gallery point falls in, and where
// inside that 560x500 picture. Null when it falls on the wall.
export function panelAt(point) {
  const origins = [PANEL.leftX, PANEL.rightX];
  for (let panel = 0; panel < 2; panel += 1) {
    const x = point.x - origins[panel];
    const y = point.y - PANEL.y;
    if (x >= 0 && x <= PANEL.w && y >= 0 && y <= PANEL.h) {
      return { panel, x, y };
    }
  }
  return null;
}

export function inside(point, rect) {
  return point.x >= rect.x && point.x <= rect.x + rect.w
    && point.y >= rect.y && point.y <= rect.y + rect.h;
}

export function attachInput(canvas, handlers) {
  window.addEventListener('resize', () => fitCanvas(canvas));
  fitCanvas(canvas);

  canvas.addEventListener('pointermove', (event) => {
    handlers.onMove(toGallery(canvas, event));
  });
  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    handlers.onPress(toGallery(canvas, event));
  });
  canvas.addEventListener('pointerleave', () => handlers.onLeave());
  window.addEventListener('keydown', (event) => {
    const handled = handlers.onKey(event.key, event);
    if (handled) event.preventDefault();
  });
}
