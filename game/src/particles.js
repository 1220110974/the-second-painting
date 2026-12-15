// Little bursts of gallery dust: gold sparks on a find, grey puffs on a
// mistake, a slow ring where a hint is pointing.

export class Particles {
  constructor() {
    this.sparks = [];
    this.rings = [];
    this.floaters = [];
  }

  burst(x, y, colors = ['#ffd678', '#fff3cf', '#f6a83c'], count = 26) {
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 40 + Math.random() * 130;
      this.sparks.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 36,
        life: 0,
        ttl: 0.55 + Math.random() * 0.5,
        size: 2 + Math.random() * 3.4,
        color: colors[i % colors.length],
      });
    }
  }

  puff(x, y) {
    this.burst(x, y, ['#9a8f82', '#c9beb0', '#7d7264'], 14);
  }

  ring(x, y, color = '#ffd678') {
    this.rings.push({ x, y, life: 0, ttl: 1.15, color });
  }

  floater(x, y, value, color = '#ffd678') {
    this.floaters.push({ x, y, value, color, life: 0, ttl: 1.25 });
  }

  update(dt) {
    for (const p of this.sparks) {
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 190 * dt;
      p.vx *= 1 - 1.8 * dt;
    }
    this.sparks = this.sparks.filter((p) => p.life < p.ttl);
    for (const r of this.rings) r.life += dt;
    this.rings = this.rings.filter((r) => r.life < r.ttl);
    for (const f of this.floaters) {
      f.life += dt;
      f.y -= 42 * dt;
    }
    this.floaters = this.floaters.filter((f) => f.life < f.ttl);
  }

  draw(ctx) {
    for (const p of this.sparks) {
      const fade = 1 - p.life / p.ttl;
      ctx.globalAlpha = fade;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * fade + 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (const r of this.rings) {
      const t = r.life / r.ttl;
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = 1 - t;
      ctx.lineWidth = 3.4 - t * 2;
      ctx.beginPath();
      ctx.arc(r.x, r.y, 14 + t * 52, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const f of this.floaters) {
      const t = f.life / f.ttl;
      ctx.globalAlpha = 1 - t * t;
      ctx.font = 'bold 24px Georgia, serif';
      ctx.fillStyle = 'rgba(30,22,14,0.75)';
      ctx.fillText(f.value, f.x + 1.6, f.y + 1.6);
      ctx.fillStyle = f.color;
      ctx.fillText(f.value, f.x, f.y);
    }
    ctx.globalAlpha = 1;
  }
}
