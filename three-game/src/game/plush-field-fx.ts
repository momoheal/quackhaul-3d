import type { Game } from './game';

type Shape = 'round' | 'ring' | 'smooth';
type Emit = (shape: Shape, x: number, y: number, z: number, width: number, height: number,
  depth: number, color: string, angle: number, alpha: number, lit?: boolean) => void;
type Visible = (x: number, y: number, margin: number) => boolean;
const motion = typeof window === 'undefined' ? undefined : window.matchMedia?.('(prefers-reduced-motion: reduce)');
const tau = Math.PI * 2;
const unit = (v: number) => Math.min(1, Math.max(0, v));

/** Cosmetic only. Shared deterministic stamps go through ordinary world depth/fog, never the HUD.
 *  In particular, no random draws, colliders or consumption of gameplay particle slots. */
export function plushFieldFx(g: Game, visible: Visible, stamp: Emit) {
  const still = motion?.matches ?? false;
  const small = still || g.maxParticles <= 450;
  const countLimit = small ? 2 : 4;
  let bursts = 0, flashes = 0, clouds = 0;

  // Grenade plush bursts
  for (let n = g.plushBursts.length - 1; n >= 0 && bursts < countLimit; n--) {
    const b = g.plushBursts[n], t = g.t - b.born;
    if (t < 0 || t >= .60 || !visible(b.x, b.y, b.r + 45)) continue;
    bursts++;
    const k = t / .60, swell = still ? .5 : 1 - (1 - k) ** 3, fade = unit((1 - k) * 1.65);
    const radius = b.r * (.10 + .83 * swell);
    stamp('ring', b.x, b.y, 3, radius * 2, 3, radius * 2, '#ffca85', 0, fade * .80, true);
    stamp('round', b.x, b.y, 12, b.r * .76, 31, b.r * .72, '#ffac63', 0, unit(1 - k * 2) * .67, true);
    const total = small ? 7 : 13;
    for (let i = 0; i < total; i++) {
      const a = i * tau / total + Math.sin(i * 24) * .1, c = Math.cos(a), s = Math.sin(a);
      const d = radius * (.64 + .09 * (i % 4)), z = 7 + (still ? 15 : Math.sin(k * Math.PI) * (19 + i % 4 * 7));
      const puff = b.r * (.11 + .055 * (i % 3)) * (.65 + swell * .55);
      stamp('round', b.x + c * d, b.y + s * d, z, puff, puff * .84, puff * .94, i % 3 ? '#ffe2ad' : '#d19a76', a, fade * .80);
      if (!small && i % 2 === 0) stamp('round', b.x + c * (d + 6), b.y + s * (d + 6), z + 6, puff * .68, puff * .56, puff * .58, '#fff6dd', a, fade * .65);
      stamp('smooth', b.x + c * d * .78, b.y + s * d * .78, z + 6, 12 + 11 * (1 - k), 4, 4, '#ffe581', a, fade * .83, true);
    }
  }

  // Flash / stun grenade volumetric shockwave + radiant light rays + core flare
  for (let n = g.flashBursts.length - 1; n >= 0 && flashes < countLimit; n--) {
    const f = g.flashBursts[n], t = g.t - f.born;
    if (t < 0 || t >= .85 || !visible(f.x, f.y, f.r + 50)) continue;
    flashes++;
    const k = t / .85;
    const wave = still ? .65 : 1 - (1 - k) ** 3;
    const fade = unit((1 - k) * 1.45);
    const outerR = f.r * (.12 + .92 * wave);
    const innerR = f.r * (.08 + .68 * wave);
    // Double supersonic shockwave rings (blinding white-gold + electric cyan)
    stamp('ring', f.x, f.y, 5, outerR * 2, 4, outerR * 2, '#9cf2ff', 0, fade * .82, true);
    stamp('ring', f.x, f.y, 8, innerR * 2, 4, innerR * 2, '#fffbe0', 0, fade * .92, true);
    // Blinding central flash sphere that collapses cleanly
    const coreFade = unit(1 - k * 2.4);
    if (coreFade > .02) {
      const coreR = f.r * (.44 * (1 - k * .6));
      stamp('round', f.x, f.y, 18, coreR, coreR * .75, coreR, '#ffffff', 0, coreFade * .88, true);
      stamp('round', f.x, f.y, 14, coreR * 1.35, coreR * .5, coreR * 1.35, '#fff099', 0, coreFade * .52, true);
    }
    // 10 radiant light spears shooting outward
    const rays = small ? 6 : 10;
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * tau + k * .35;
      const dist = f.r * (.18 + .72 * wave);
      const len = f.r * (.22 + .18 * (1 - k));
      const z = 14 + Math.sin(k * Math.PI) * 18;
      stamp('smooth', f.x + Math.cos(a) * dist, f.y + Math.sin(a) * dist, z,
        len, 4.5, 4.5, i % 2 ? '#ffffff' : '#ffe97d', a, fade * .86, true);
    }
  }

  // Explosion-style tufted fire puffs for all active burning zones (Molotov, napalm, dragon breath, thermobaric)
  let fireCount = 0;
  for (const f of g.fires) {
    if (fireCount >= countLimit || f.cotton) continue;
    if (!visible(f.x, f.y, f.r + 50)) continue;
    fireCount++;
    const fade = unit((f.dur - f.t) / .75) * unit(.25 + f.t * 3.5);
    const t = still ? 0 : f.t;
    const count = small ? 5 : 9;
    stamp('ring', f.x, f.y, 2.5, f.r * 1.92, 3, f.r * 1.92, '#ffae5c', 0, fade * .55, true);
    stamp('round', f.x, f.y, 9, f.r * .72, 18, f.r * .68, '#ff7b2e', 0, fade * .42, true);
    for (let i = 0; i < count; i++) {
      const a = i * 2.399 + f.x * .005 + t * .55;
      const phase = t * 4.2 + i * 1.9;
      const pulse = .5 + .5 * Math.sin(phase);
      const d = f.r * (.16 + .62 * Math.sqrt(i / count));
      const x = f.x + Math.cos(a) * d, y = f.y + Math.sin(a) * d;
      const puff = f.r * (.22 + .11 * pulse);
      const z = 6 + pulse * 14;
      stamp('round', x, y, z, puff, puff * .85, puff * .92, i % 2 ? '#ff8b3d' : '#e35c2a', a, fade * .66, true);
      if (!small || i % 2 === 0) {
        stamp('round', x, y, z + puff * .32, puff * .62, puff * .62, puff * .62, '#ffe082', -a, fade * .72, true);
      }
      if (!small && i % 3 === 0) {
        stamp('smooth', x, y, z + puff * .55, 8 + pulse * 9, 3.5, 3.5, '#fff4b8', a, fade * .75, true);
      }
    }
  }

  // Reworked volumetric billowing smoke clouds: multi-tier cool shadow base, dense swirling body, sunlit cotton crowns
  for (const s of g.smokes) {
    if (clouds >= countLimit) break;
    if (!visible(s.x, s.y, s.r + 65)) continue;
    clouds++;
    const fade = unit((s.dur - s.t) / 1.05) * unit(.18 + s.t * 2.6);
    const t = still ? 0 : s.t;
    const spread = still ? 1 : .35 + .65 * unit(t / .65);
    const count = small ? 9 : 16;
    // Soft perimeter ring so players clearly feel the concealment edge
    stamp('ring', s.x, s.y, 2, s.r * 1.94 * spread, 2.5, s.r * 1.94 * spread, '#b8ccd6', 0, fade * .28);
    // Central billowing column
    const coreS = s.r * (.62 + .06 * Math.sin(t * 2.2)) * spread;
    stamp('round', s.x, s.y, coreS * .28, coreS, coreS * .66, coreS, '#d4e0e6', t * .2, fade * .48);
    stamp('round', s.x, s.y, coreS * .48, coreS * .68, coreS * .52, coreS * .68, '#f4f9fc', -t * .25, fade * .42);
    for (let i = 0; i < count; i++) {
      const a = i * 2.399 + s.x * .003 + t * (.18 + (i % 3) * .05);
      const phase = t * 1.65 + i * 2.1;
      const d = s.r * (.14 + .62 * Math.sqrt(i / count)) * spread;
      const x = s.x + Math.cos(a) * d, y = s.y + Math.sin(a) * d;
      const size = s.r * (.44 + .09 * Math.cos(phase)) * (i % 3 === 0 ? 1.18 : 1) * spread;
      const z = size * (.24 + .08 * Math.sin(phase));
      stamp('round', x, y, z, size, size * .64, size * .94, i % 2 ? '#8ca5b8' : '#b2c4cf', a, fade * .52);
      stamp('round', x - size * .09, y + size * .05, z + size * .22, size * .78, size * .58, size * .74, '#e3edf2', a, fade * .54);
      if (!small && i % 2 === 0) {
        stamp('round', x + size * .14, y - size * .06, z + size * .38, size * .46, size * .42, size * .46, '#ffffff', a, fade * .42);
      }
    }
  }
}

/** The 2D fallback receives the same local coordinates beneath walls, actors and fog. */
export function paintPlushFieldFx(ctx: CanvasRenderingContext2D, g: Game, visible: Visible) {
  ctx.save();
  plushFieldFx(g, visible, (shape, x, y, z, w, _h, d, color, a, opacity) => {
    ctx.globalAlpha = opacity;
    ctx.fillStyle = ctx.strokeStyle = color;
    ctx.beginPath();
    if (shape === 'ring') {
      ctx.lineWidth = 3; ctx.arc(x, y, w * .5, 0, tau); ctx.stroke();
    } else {
      ctx.ellipse(x, y - z * .7, w * .5, d * .49, a, 0, tau); ctx.fill();
    }
  });
  ctx.restore();
}
