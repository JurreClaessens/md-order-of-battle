"use strict";

class Pen {
  constructor() {
    this.parts = [];
    this.box = [Infinity, Infinity, -Infinity, -Infinity];
    this.turn = null;
    this.stretch = 1;
  }

  at(x, y) {
    if (this.turn) {
      const [angle, ox, oy] = this.turn;
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      [x, y] = [ox + (x - ox) * c - (y - oy) * s, oy + (x - ox) * s + (y - oy) * c];
    }
    return [x, y * this.stretch];
  }

  reach(x, y, r = 0) {
    this.box = [Math.min(this.box[0], x - r), Math.min(this.box[1], y - r), Math.max(this.box[2], x + r), Math.max(this.box[3], y + r)];
  }

  n(value) {
    return +value.toFixed(2);
  }

  poly(points, tone = "a", round = 0.06) {
    const list = points.map(([x, y]) => this.at(x, y));
    list.forEach(([x, y]) => this.reach(x, y));
    const toward = ([ax, ay], [bx, by]) => {
      const gap = Math.hypot(bx - ax, by - ay) || 1;
      const step = Math.min(round, gap / 2) / gap;
      return `${this.n(ax + (bx - ax) * step)} ${this.n(ay + (by - ay) * step)}`;
    };
    const path = list.map((point, i) => {
      const before = list[(i + list.length - 1) % list.length];
      const after = list[(i + 1) % list.length];
      return `${i ? "L" : "M"}${toward(point, before)}Q${this.n(point[0])} ${this.n(point[1])} ${toward(point, after)}`;
    }).join("");
    this.parts.push(`<path class="tone-${tone}" d="${path}Z"/>`);
  }

  pair(points, tone, round) {
    this.poly(points, tone, round);
    this.poly(points.map(([x, y]) => [x, -y]), tone, round);
  }

  box4(x, y, w, h, tone, round) {
    this.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], tone, round);
  }

  circle(x, y, r, tone = "a") {
    [x, y] = this.at(x, y);
    this.reach(x, y, r);
    this.parts.push(`<circle class="tone-${tone}" cx="${this.n(x)}" cy="${this.n(y)}" r="${this.n(r)}"/>`);
  }

  oval(x, y, rx, ry, tone = "a") {
    const points = Array.from({ length: 24 }, (_, i) => [x + rx * Math.cos(i * Math.PI / 12), y + ry * Math.sin(i * Math.PI / 12)]);
    this.poly(points, tone, Math.max(rx, ry));
  }

  line(x1, y1, x2, y2, w, tone = "a") {
    const gap = Math.hypot(x2 - x1, y2 - y1) || 1;
    const dx = (y2 - y1) / gap * w / 2;
    const dy = (x2 - x1) / gap * w / 2;
    this.poly([[x1 - dx, y1 + dy], [x2 - dx, y2 + dy], [x2 + dx, y2 - dy], [x1 + dx, y1 - dy]], tone, w / 5);
  }

  tilt(degrees, x, y, draw) {
    const before = this.turn;
    this.turn = [degrees * Math.PI / 180, x, y];
    draw();
    this.turn = before;
  }

  svg() {
    const [x1, y1, x2, y2] = this.box;
    const w = x2 - x1;
    const h = y2 - y1;
    const pad = Math.max(w, h) * 0.02;
    return `<svg viewBox="${[x1 - pad, y1 - pad, w + pad * 2, h + pad * 2].map((v) => this.n(v)).join(" ")}" class="silhouette" aria-hidden="true" focusable="false">${this.parts.join("")}</svg>`;
  }
}

const Silhouette = {
  sections: [],
  spares: [],

  add(scope, rows) {
    this.sections.push([scope, rows]);
  },

  spare(scope, build) {
    this.spares.push([scope, build]);
  },

  match(role, name) {
    for (const [scope, rows] of this.sections) {
      const row = scope.test(role) && rows.find(([pattern]) => pattern.source !== "." && pattern.test(name));
      if (row) return row[1];
    }
    return null;
  },

  find(variant) {
    const role = variant.design.replace(/_\d+$/, "");
    const base = /^adapted:(.+)$/.exec(variant.basis)?.[1];
    const named = this.match(role, variant.name) || (base && this.match(role, base));
    if (named) return named;
    for (const [scope, rows] of this.sections) {
      const row = scope.test(role) && rows.find(([pattern]) => pattern.source === ".");
      if (row) return row[1];
    }
    const spare = this.spares.find(([scope]) => scope.test(role));
    return spare ? spare[1](variant) : null;
  },

  draw(variant) {
    const spec = this.find(variant);
    if (!spec) return "";
    const pen = new Pen();
    const [kind, ...rest] = spec;
    this[kind](pen, ...rest, variant);
    return pen.svg();
  },

  has(variant, pattern) {
    return Object.values(variant?.modules || {}).some((id) => pattern.test(Archive.module(id).category || "") || pattern.test(id));
  },

  tracks(pen, x0, x1, n, { r = 0.34, skirt = 0, gap = 0, top = 0.86 } = {}) {
    pen.poly([[x0 + 0.55, 0], [x1 - 0.6, 0], [x1, -0.48], [x1 - 0.12, -top], [x0 + 0.12, -top], [x0, -0.55]], "b", 0.22);
    pen.poly([[x0 + 0.62, -0.09], [x1 - 0.66, -0.09], [x1 - 0.14, -0.5], [x1 - 0.22, -top + 0.09], [x0 + 0.22, -top + 0.09], [x0 + 0.13, -0.55]], "k", 0.18);
    pen.circle(x0 + 0.36, -0.55, 0.26, "c");
    pen.circle(x1 - 0.36, -0.52, 0.26, "c");
    const from = x0 + 0.95;
    const to = x1 - 0.98;
    for (let i = 0; i < n; i += 1) {
      const step = (to - from - gap) / (n - 1);
      const x = from + step * i + (i ? gap : 0);
      pen.circle(x, -r - 0.07, r, "c");
      pen.circle(x, -r - 0.07, r * 0.42, "b");
    }
    if (skirt) pen.poly([[x0 + 0.1, -top - 0.12], [x1 - 0.05, -top - 0.12], [x1 - 0.12, -top - 0.12 + skirt], [x0 + 0.32, -top - 0.12 + skirt]], "d", 0.05);
  },

  tyres(pen, places, r) {
    places.forEach((x) => {
      pen.circle(x, -r, r * 1.14, "k");
      pen.circle(x, -r, r, "b");
      pen.circle(x, -r, r * 0.52, "c");
      pen.circle(x, -r, r * 0.2, "b");
    });
  },

  barrel(pen, x, y, length, { bore = 0.17, brake = 0, sleeve = 0.45, up = 0 } = {}) {
    pen.tilt(up, x, y, () => {
      pen.line(x + 0.4, y, x - length, y, bore, "a");
      if (sleeve) pen.line(x - length * sleeve - 0.28, y, x - length * sleeve + 0.28, y, bore * 1.65, "a");
      if (brake) pen.line(x - length - 0.02, y, x - length + brake, y, bore * 1.9, "a");
      pen.line(x + 0.1, y, x - length * 0.16, y, bore * 1.9, "a");
    });
  },

  machineGun(pen, x, y) {
    pen.line(x, y, x, y - 0.26, 0.09, "c");
    pen.line(x + 0.28, y - 0.3, x - 0.72, y - 0.34, 0.08, "c");
  },

  bricks(pen, x, y, w, h, n) {
    for (let i = 0; i < n; i += 1) pen.box4(x + (w / n) * i + 0.02, y, w / n - 0.05, h, "c", 0.03);
  },

  turrets: {
    cast: (p, x, y) => {
      p.poly([[x - 1.5, y - 0.28], [x - 0.85, y - 0.82], [x + 0.9, y - 0.86], [x + 1.75, y - 0.42], [x + 1.6, y + 0.02], [x - 1.05, y + 0.02]], "a", 0.35);
      p.poly([[x - 0.1, y - 0.8], [x + 0.05, y - 1.12], [x + 0.75, y - 1.12], [x + 0.9, y - 0.8]], "c", 0.08);
      return [x - 1.25, y - 0.42];
    },
    dome: (p, x, y) => {
      p.poly([[x - 1.45, y + 0.02], [x - 1.2, y - 0.42], [x - 0.45, y - 0.78], [x + 0.55, y - 0.78], [x + 1.25, y - 0.36], [x + 1.4, y + 0.02]], "a", 0.45);
      p.poly([[x + 0.0, y - 0.72], [x + 0.08, y - 0.96], [x + 0.62, y - 0.96], [x + 0.72, y - 0.72]], "c", 0.06);
      return [x - 1.15, y - 0.36];
    },
    dome2: (p, x, y) => {
      p.poly([[x - 1.5, y + 0.02], [x - 1.62, y - 0.28], [x - 0.7, y - 0.76], [x + 0.75, y - 0.78], [x + 1.75, y - 0.62], [x + 1.75, y - 0.08], [x + 1.2, y + 0.02]], "a", 0.2);
      p.poly([[x + 0.0, y - 0.74], [x + 0.08, y - 0.98], [x + 0.66, y - 0.98], [x + 0.74, y - 0.74]], "c", 0.06);
      return [x - 1.2, y - 0.36];
    },
    wedgeEra: (p, x, y) => {
      p.poly([[x - 1.95, y - 0.3], [x - 0.75, y - 0.82], [x + 1.0, y - 0.86], [x + 2.35, y - 0.78], [x + 2.4, y - 0.12], [x + 1.1, y + 0.02], [x - 1.1, y + 0.02]], "a", 0.08);
      p.line(x + 1.05, y - 0.82, x + 1.05, y - 0.04, 0.05, "k");
      p.line(x - 0.75, y - 0.8, x - 1.0, y - 0.03, 0.05, "k");
      p.box4(x + 0.0, y - 1.14, 0.55, 0.3, "c", 0.05);
      return [x - 1.4, y - 0.36];
    },
    leo4: (p, x, y) => {
      p.poly([[x - 1.75, y - 0.72], [x + 2.2, y - 0.78], [x + 2.35, y - 0.12], [x + 1.1, y + 0.02], [x - 1.75, y + 0.02]], "a", 0.06);
      p.line(x + 1.05, y - 0.72, x + 1.05, y - 0.04, 0.04, "k");
      p.box4(x - 0.7, y - 1.0, 0.5, 0.28, "c", 0.04);
      return [x - 1.55, y - 0.38];
    },
    leo5: (p, x, y) => {
      p.poly([[x - 2.45, y - 0.36], [x - 1.3, y - 0.78], [x + 2.2, y - 0.8], [x + 2.4, y - 0.12], [x + 1.1, y + 0.02], [x - 1.3, y + 0.02]], "a", 0.05);
      p.line(x - 1.3, y - 0.75, x - 1.3, y - 0.02, 0.05, "k");
      p.line(x + 1.05, y - 0.75, x + 1.05, y - 0.04, 0.04, "k");
      p.box4(x + 0.2, y - 1.12, 0.42, 0.34, "c", 0.04);
      return [x - 1.9, y - 0.38];
    },
    abrams: (p, x, y) => {
      p.poly([[x - 1.95, y - 0.24], [x - 1.45, y - 0.68], [x + 0.4, y - 0.82], [x + 2.35, y - 0.76], [x + 2.45, y - 0.14], [x + 1.0, y + 0.02], [x - 1.6, y + 0.02]], "a", 0.05);
      p.line(x + 1.2, y - 0.76, x + 1.3, y - 0.06, 0.04, "k");
      p.box4(x + 2.42, y - 0.68, 0.3, 0.5, "c", 0.03);
      p.poly([[x - 0.05, y - 0.8], [x + 0.05, y - 1.04], [x + 0.65, y - 1.04], [x + 0.7, y - 0.8]], "c", 0.05);
      return [x - 1.6, y - 0.36];
    },
    merkava: (p, x, y) => {
      p.poly([[x - 2.1, y - 0.12], [x + 0.35, y - 0.78], [x + 2.2, y - 0.8], [x + 2.65, y - 0.3], [x + 2.1, y + 0.02], [x - 1.5, y + 0.02]], "a", 0.08);
      p.line(x + 0.5, y - 0.72, x - 0.1, y - 0.03, 0.05, "k");
      p.poly([[x + 0.6, y - 0.78], [x + 0.7, y - 1.0], [x + 1.2, y - 1.0], [x + 1.3, y - 0.78]], "c", 0.05);
      for (let i = 0; i < 5; i += 1) p.line(x + 2.0 + i * 0.13, y, x + 2.0 + i * 0.13, y + 0.32, 0.03, "c");
      return [x - 1.5, y - 0.32];
    },
    flat: (p, x, y) => {
      p.poly([[x - 1.9, y - 0.2], [x - 0.95, y - 0.7], [x + 2.1, y - 0.74], [x + 2.3, y - 0.1], [x + 1.1, y + 0.02], [x - 1.4, y + 0.02]], "a", 0.06);
      p.line(x - 0.95, y - 0.68, x - 1.1, y - 0.02, 0.05, "k");
      p.line(x + 1.1, y - 0.72, x + 1.15, y - 0.03, 0.04, "k");
      p.box4(x + 0.1, y - 1.02, 0.44, 0.3, "c", 0.04);
      return [x - 1.55, y - 0.36];
    },
    unmanned: (p, x, y) => {
      p.poly([[x - 1.6, y - 0.42], [x - 1.0, y - 0.72], [x + 1.4, y - 0.8], [x + 1.8, y - 0.55], [x + 1.6, y + 0.02], [x - 1.2, y + 0.02]], "a", 0.06);
      p.box4(x + 0.2, y - 1.3, 0.5, 0.5, "c", 0.06);
      p.line(x - 0.2, y - 0.75, x - 0.5, y - 0.04, 0.05, "k");
      return [x - 1.35, y - 0.42];
    },
    howitzer: (p, x, y) => {
      p.poly([[x - 1.5, y - 0.5], [x - 1.1, y - 1.32], [x + 2.2, y - 1.42], [x + 2.4, y - 0.05], [x + 1.6, y + 0.02], [x - 1.4, y + 0.02]], "a", 0.1);
      p.line(x + 0.9, y - 1.36, x + 0.9, y - 0.04, 0.04, "k");
      p.box4(x + 0.2, y - 1.62, 0.55, 0.26, "c", 0.05);
      return [x - 1.3, y - 0.7];
    },
    howitzerRound: (p, x, y) => {
      p.poly([[x - 1.35, y + 0.02], [x - 1.15, y - 0.6], [x - 0.35, y - 0.95], [x + 1.0, y - 0.95], [x + 1.6, y - 0.5], [x + 1.7, y + 0.02]], "a", 0.35);
      p.box4(x + 0.1, y - 1.14, 0.5, 0.2, "c", 0.05);
      return [x - 1.05, y - 0.45];
    },
    ifv: (p, x, y) => {
      p.poly([[x - 1.05, y - 0.35], [x - 0.65, y - 0.72], [x + 0.95, y - 0.76], [x + 1.15, y + 0.02], [x - 0.95, y + 0.02]], "a", 0.08);
      p.box4(x + 0.1, y - 0.98, 0.42, 0.24, "c", 0.05);
      return [x - 0.85, y - 0.36];
    },
    ifvLarge: (p, x, y) => {
      p.poly([[x - 1.35, y - 0.3], [x - 0.8, y - 0.82], [x + 1.35, y - 0.86], [x + 1.55, y - 0.1], [x + 1.2, y + 0.02], [x - 1.15, y + 0.02]], "a", 0.06);
      p.line(x + 0.55, y - 0.82, x + 0.55, y - 0.03, 0.04, "k");
      p.box4(x + 0.1, y - 1.14, 0.38, 0.32, "c", 0.05);
      return [x - 1.05, y - 0.4];
    },
    cone: (p, x, y) => {
      p.poly([[x - 0.9, y + 0.02], [x - 0.45, y - 0.52], [x + 0.45, y - 0.52], [x + 0.85, y + 0.02]], "a", 0.2);
      return [x - 0.55, y - 0.3];
    },
    small: (p, x, y) => {
      p.poly([[x - 0.6, y + 0.02], [x - 0.4, y - 0.46], [x + 0.4, y - 0.48], [x + 0.6, y + 0.02]], "a", 0.1);
      return [x - 0.4, y - 0.25];
    },
    station: (p, x, y) => {
      p.box4(x - 0.16, y - 0.22, 0.32, 0.24, "c", 0.04);
      p.poly([[x - 0.45, y - 0.22], [x - 0.35, y - 0.62], [x + 0.35, y - 0.62], [x + 0.45, y - 0.22]], "a", 0.06);
      return [x - 0.3, y - 0.42];
    },
  },

  hulls: {
    mbt: (p, l, h) => p.poly([[0, -h * 0.72], [1.7, -h], [l - 0.15, -h * 1.03], [l, -h * 0.72], [l - 0.35, -0.5], [0.55, -0.5]], "a", 0.08),
    steep: (p, l, h) => p.poly([[0.02, -h * 0.72], [0.85, -h], [l - 0.1, -h], [l, -h * 0.75], [l - 0.35, -0.5], [0.5, -0.5]], "a", 0.08),
    merkava: (p, l, h) => p.poly([[0, -h * 0.62], [2.7, -h], [l - 0.1, -h * 1.02], [l, -h * 0.5], [l - 0.35, -0.5], [0.55, -0.5]], "a", 0.08),
    wedge: (p, l, h) => p.poly([[0, -h * 0.66], [2.3, -h], [l - 0.12, -h], [l, -0.62], [0.65, -0.52]], "a", 0.06),
    box: (p, l, h) => p.poly([[0.1, -0.62], [0.05, -h * 0.55], [1.0, -h], [l, -h], [l, -0.6]], "a", 0.08),
    marder: (p, l, h) => p.poly([[0, -h * 0.55], [2.0, -h * 0.92], [2.3, -h], [l - 0.55, -h], [l, -0.62], [0.5, -0.52]], "a", 0.06),
    btr: (p, l, h) => {
      p.poly([[0, -h * 0.52], [0.55, -h * 0.72], [1.7, -h], [l - 0.7, -h], [l, -h * 0.55], [l - 0.4, -0.45], [0.7, -0.4]], "a", 0.08);
      p.poly([[1.0, -h * 0.76], [1.55, -h * 0.94], [2.0, -h * 0.94], [2.0, -h * 0.76]], "k", 0.04);
    },
    eight: (p, l, h) => {
      p.poly([[0, -h * 0.45], [1.35, -h * 0.86], [2.0, -h], [l - 0.1, -h * 1.02], [l, -h * 0.4], [l - 0.4, -0.45], [0.7, -0.4]], "a", 0.06);
      p.line(0.9, -h * 0.58, l - 0.2, -h * 0.58, 0.04, "k");
    },
    amphibian: (p, l, h) => p.poly([[0, -h * 0.72], [0.7, -h], [l - 0.1, -h], [l, -h * 0.6], [l - 0.4, -0.5], [1.0, -0.5]], "a", 0.12),
    open: (p, l, h) => p.poly([[0.1, -h * 0.55], [0.4, -h], [l, -h], [l, -0.55], [0.5, -0.5]], "a", 0.05),
  },

  armour(pen, spec, variant) {
    const { l = 7, h = 1.35, hull = "mbt", n = 6, r, gap, skirt = 0, wheels, tyre = 0.55, turret, at, guns = [], missiles, mast, spade } = spec;
    if (wheels) this.hulls[hull](pen, l, h);
    if (wheels) this.tyres(pen, wheels, tyre);
    if (!wheels) {
      this.tracks(pen, 0.05, l - 0.05, n, { r, gap });
      this.hulls[hull](pen, l, h);
      const top = Math.min(0.86, h * 0.68);
      pen.poly([[0.12, -0.62], [l - 0.12, -0.62], [l - 0.2, -0.5], [0.2, -0.5]], "k", 0.05);
      this.tracks(pen, 0.05, l - 0.05, n, { r, gap, skirt, top });
    }
    if (spade) pen.poly([[l, -0.6], [l + 0.7, -0.05], [l + 0.55, 0], [l - 0.1, -0.35]], "c", 0.05);
    const x = at ?? l * 0.47;
    const era = this.has(variant, /additional_armor_era/);
    if (era && !wheels) this.bricks(pen, l * 0.14, -h * 0.98, l * 0.5, 0.2, 7);
    if (!turret) {
      if (!spec.bare) this.machineGun(pen, x, -h);
      return;
    }
    const [gx, gy] = this.turrets[turret](pen, x, -h);
    if (era && /dome|cast/.test(turret)) this.bricks(pen, x - 1.35, -h - 0.5, 1.35, 0.36, 4);
    guns.forEach((gun, i) => this.barrel(pen, gx, gy - (gun.dy || 0) - i * 0.0, gun.len, gun));
    if (missiles) {
      const [mx, my, w, d = 0.26, up = 6] = missiles;
      pen.tilt(up, x + mx, -h - my, () => pen.box4(x + mx - w / 2, -h - my - d / 2, w, d, "c", 0.04));
    }
    if (mast) pen.line(x + 1.0, -h - 0.7, x + 1.1, -h - 1.9, 0.04, "c");
    if (/abrams|leo|flat|wedge|cast|dome|merkava/.test(turret)) this.machineGun(pen, x + 0.35, -h - 0.88);
  },

  chassis(pen, { l = 8, cab = "over", wheels = [1.2, 4.6, 6.0], tyre = 0.58, deck = 1.25, cabL = 2.0, cabH = 2.7 }) {
    pen.poly([[0.25, -0.75], [l, -0.75], [l, -deck], [0.25, -deck]], "c", 0.04);
    if (cab === "over") {
      pen.poly([[0.05, -0.7], [0, -1.55], [0.22, -cabH], [cabL, -cabH], [cabL, -0.75]], "a", 0.1);
      pen.poly([[0.16, -1.7], [0.33, -cabH + 0.22], [0.95, -cabH + 0.22], [0.95, -1.7]], "k", 0.05);
      pen.poly([[1.08, -1.7], [1.08, -cabH + 0.22], [cabL - 0.2, -cabH + 0.22], [cabL - 0.2, -1.7]], "k", 0.05);
    }
    if (cab === "nose") {
      pen.poly([[0, -0.75], [0.05, -1.5], [0.3, -1.68], [1.45, -1.78], [1.75, -cabH], [cabL + 1.0, -cabH], [cabL + 1.05, -0.75]], "a", 0.1);
      pen.poly([[1.68, -1.8], [1.9, -cabH + 0.2], [cabL + 0.75, -cabH + 0.2], [cabL + 0.75, -1.8]], "k", 0.05);
    }
    if (cab === "low") {
      pen.poly([[0, -0.7], [0, -1.3], [0.55, -1.95], [cabL, -1.95], [cabL, -0.75]], "a", 0.08);
      pen.poly([[0.22, -1.34], [0.62, -1.82], [1.2, -1.82], [1.2, -1.34]], "k", 0.04);
    }
    this.tyres(pen, wheels, tyre);
  },

  tubes(pen, x, y, w, h, up, rows) {
    pen.tilt(up, x, y, () => {
      pen.box4(x - w, y - h, w, h, "a", 0.04);
      for (let i = 1; i < rows; i += 1) pen.line(x - w + 0.03, y - (h / rows) * i, x - 0.03, y - (h / rows) * i, 0.045, "k");
      pen.line(x - w * 0.22, y - h, x - w * 0.22, y, 0.07, "c");
      pen.line(x - w * 0.78, y - h, x - w * 0.78, y, 0.07, "c");
    });
  },

  canisters(pen, x, y, w, h, n) {
    for (let i = 0; i < n; i += 1) {
      const at = x + i * (w + 0.06);
      pen.box4(at, y - h, w, h, i % 2 ? "c" : "a", 0.12);
      [0.2, 0.5, 0.8].forEach((f) => pen.line(at, y - h * f, at + w, y - h * f, 0.05, "k"));
    }
  },

  rocket(pen, x, y, l, d, up = 0, { fin = 0.24, wing = 0.5, tone = "a" } = {}) {
    pen.tilt(up, x, y, () => {
      pen.poly([[x - l, y], [x - l + d * 2.2, y - d / 2], [x, y - d / 2], [x, y + d / 2], [x - l + d * 2.2, y + d / 2]], tone, d * 0.4);
      pen.poly([[x - l * wing, y], [x - l * wing + 0.5, y - fin - d / 2], [x - l * wing + 0.72, y - fin - d / 2], [x - l * wing + 0.72, y + fin + d / 2], [x - l * wing + 0.5, y + fin + d / 2]], "c", 0.03);
      pen.poly([[x - 0.5, y], [x - 0.12, y - fin - d / 2], [x, y - fin - d / 2], [x, y + fin + d / 2], [x - 0.12, y + fin + d / 2]], "c", 0.03);
    });
  },

  payload(pen, item, top) {
    const [kind, ...v] = item;
    if (kind === "bed") {
      const [x, w, h = 1.4] = v;
      pen.poly([[x, top], [x, top - h], [x + w, top - h], [x + w, top]], "a", 0.08);
      for (let i = 1; i < 5; i += 1) pen.line(x + (w / 5) * i, top - h + 0.05, x + (w / 5) * i, top - 0.45, 0.04, "k");
      pen.line(x, top - 0.42, x + w, top - 0.42, 0.05, "k");
    }
    if (kind === "box") pen.box4(v[0], top - v[2], v[1], v[2], v[3] || "a", 0.06);
    if (kind === "tubes") {
      const [x, w, h, up, rows] = v;
      const rise = Math.tan(up * Math.PI / 180);
      const post = w * 0.42;
      if (up < 60) pen.poly([[x - post - 0.55, top], [x - post - 0.3, top - 0.35 - rise * (post + 0.3)], [x - 0.25, top - 0.4], [x - 0.1, top]], "c", 0.08);
      this.tubes(pen, x, top - 0.3, w, h, up, rows);
    }
    if (kind === "stand") pen.poly([[v[0] - 0.5, top], [v[0] - 0.3, top - 0.45], [v[0] + 0.3, top - 0.45], [v[0] + 0.5, top]], "c", 0.05);
    if (kind === "cans") this.canisters(pen, v[0], top + (v[4] || 0), v[1], v[2], v[3]);
    if (kind === "rails") {
      const [x, l, d, up, count] = v;
      pen.poly([[x - 1.6, top], [x - 1.3, top - 0.5], [x - 0.2, top - 0.5], [x + 0.2, top]], "c", 0.08);
      for (let i = 0; i < count; i += 1) this.rocket(pen, x + 0.4, top - 0.62 - i * (d + 0.3), l, d, up);
    }
    if (kind === "dish") {
      pen.line(v[0], top, v[0], top - v[1], 0.16, "c");
      pen.poly([[v[0] - 0.15, top - v[1] - v[2] / 2], [v[0] + 0.12, top - v[1] - v[2] / 2 - 0.1], [v[0] + 0.12, top - v[1] + v[2] / 2 + 0.1], [v[0] - 0.15, top - v[1] + v[2] / 2]], "a", 0.12);
    }
    if (kind === "panel") {
      const [x, w, h, lean = -12] = v;
      pen.tilt(lean, x, top, () => pen.box4(x - w / 2, top - h, w, h, "a", 0.05));
      pen.tilt(lean, x, top, () => pen.box4(x - w / 2 + 0.06, top - h + 0.12, w * 0.32, h - 0.24, "k", 0.03));
    }
    if (kind === "gun") {
      const [x, l, up = 14, d = 0.24, brake = 0.5] = v;
      pen.poly([[x - 0.7, top], [x - 0.5, top - 0.7], [x + 0.6, top - 0.75], [x + 0.9, top]], "c", 0.08);
      this.barrel(pen, x, top - 0.75, l, { bore: d, brake, sleeve: 0, up });
      pen.tilt(up, x, top - 0.75, () => pen.box4(x - 0.4, top - 1.0, 1.5, 0.48, "a", 0.08));
    }
    if (kind === "turret") {
      const [name, x, gun] = v;
      const [gx, gy] = this.turrets[name](pen, x, top);
      if (gun) this.barrel(pen, gx, gy, gun.len, gun);
    }
    if (kind === "pod") {
      const [x, z, w, h, up = 12] = v;
      pen.line(x, top, x, top - z, 0.22, "c");
      pen.tilt(up, x, top - z, () => {
        pen.box4(x - w / 2, top - z - h / 2, w, h, "a", 0.05);
        pen.line(x - w / 2 + 0.05, top - z, x + w / 2 - 0.05, top - z, 0.04, "k");
      });
    }
    if (kind === "gatling") {
      pen.poly([[v[0] - 0.6, top], [v[0] - 0.4, top - 0.8], [v[0] + 0.5, top - 0.8], [v[0] + 0.7, top]], "a", 0.1);
      pen.tilt(18, v[0], top - 0.55, () => { pen.line(v[0], top - 0.55, v[0] - 1.9, top - 0.55, 0.2, "c"); });
      pen.circle(v[0] + 0.1, top - 1.35, 0.42, "a");
    }
    if (kind === "leg") pen.line(v[0], top + 0.3, v[0], -0.04, 0.16, "c");
  },

  articulated(pen, { l = 3, gap = 0.5, h = 1.9 }) {
    [0, l + gap].forEach((x, i) => {
      this.tracks(pen, x, x + l, 4, { r: 0.26 });
      pen.poly([[x + (i ? 0.05 : 0), -0.8], [x + (i ? 0.05 : 0.1), -1.2], [x + (i ? 0.05 : 0.7), -h], [x + l - 0.05, -h], [x + l, -0.8]], "a", 0.08);
      pen.poly(i ? [[x + 0.4, -1.3], [x + 0.4, -h + 0.2], [x + l - 0.5, -h + 0.2], [x + l - 0.5, -1.3]] : [[x + 0.42, -1.25], [x + 0.82, -h + 0.2], [x + 1.5, -h + 0.2], [x + 1.5, -1.25]], "k", 0.05);
    });
    pen.line(l, -0.8, l + gap, -0.8, 0.2, "c");
  },

  truck(pen, spec) {
    this.chassis(pen, spec);
    (spec.load || []).forEach((item) => this.payload(pen, item, -(spec.deck || 1.25)));
  },

  carrier(pen, spec, variant) {
    this.armour(pen, { ...spec, turret: null, bare: true }, variant);
    (spec.load || []).forEach((item) => this.payload(pen, item, -(spec.h || 1.35)));
  },

  trailer(pen, spec) {
    const { l = 7, deck = 1.2, wheels = [5.2, 6.2], tyre = 0.5, load = [] } = spec;
    pen.poly([[0, -deck + 0.1], [0, -deck], [l, -deck], [l, -deck + 0.32], [1.4, -deck + 0.32]], "c", 0.05);
    pen.line(1.1, -deck + 0.1, 1.1, -0.05, 0.14, "c");
    pen.line(0.85, -0.05, 1.35, -0.05, 0.1, "c");
    this.tyres(pen, wheels, tyre);
    load.forEach((item) => this.payload(pen, item, -deck));
  },

  car(pen, spec) {
    const { l = 4.8, h = 1.85, nose = 1.35, belt = 1.1, wheels = [0.9, 3.8], tyre = 0.45, back = "wagon", windows = 2, slope = 0.5, load = [] } = spec;
    const rear = back === "open" ? nose + slope + 0.15 : back === "pickup" ? l * 0.62 : l - 0.12;
    if (back === "tub") {
      pen.poly([[0, -0.45], [0.05, -belt], [nose, -belt - 0.08], [nose + 0.4, -belt + 0.1], [l, -belt], [l, -0.5]], "a", 0.08);
      pen.line(nose + 0.1, -belt, nose + 0.55, -h, 0.07, "a");
      pen.line(nose + 0.55, -h, l - 0.25, -h, 0.07, "a");
      pen.line(l - 0.25, -h, l - 0.2, -belt, 0.07, "a");
      pen.line(l * 0.6, -h, l * 0.6, -belt, 0.07, "a");
      [nose + 0.95, l * 0.72].forEach((x) => pen.poly([[x, -belt + 0.05], [x + 0.12, -belt - 0.42], [x + 0.28, -belt - 0.42], [x + 0.45, -belt + 0.05]], "c", 0.06));
    } else {
      pen.poly([[0, -0.45], [0.04, -belt * 0.92], [0.22, -belt], [nose, -belt - 0.1], [nose + slope, -h], [rear, -h], [back === "wagon" ? l : rear + 0.08, -belt], [l, -belt], [l, -0.5]], "a", 0.09);
      const from = nose + slope * 0.32;
      const width = (rear - 0.16 - from) / windows;
      for (let i = 0; i < windows; i += 1) {
        const x = from + width * i;
        pen.poly([[x + (i ? 0.05 : 0), -belt - 0.1], [x + (i ? 0.05 : slope * 0.62), -h + 0.13], [x + width - 0.06, -h + 0.13], [x + width - 0.06, -belt - 0.1]], "k", 0.05);
      }
      if (back === "pickup") pen.line(rear + 0.1, -belt - 0.03, l, -belt - 0.03, 0.09, "a");
    }
    pen.line(0.2, -0.52, l - 0.1, -0.52, 0.1, "c");
    this.tyres(pen, wheels, tyre);
    load.forEach((item) => this.payload(pen, item, -h));
  },

  howitzer(pen, { barrel = 5, shield = 0, brake = 0.4, tyre = 0.55, trail = 4, bore = 0.2, up = 16, axles = 1 }) {
    pen.poly([[0.2, -0.75], [trail, -0.12], [trail + 0.25, 0], [trail - 0.3, 0], [0, -0.45]], "c", 0.05);
    pen.poly([[-0.3, -0.5], [-0.1, -1.25], [0.8, -1.3], [1.0, -0.6]], "a", 0.1);
    this.barrel(pen, 0.5, -1.2, barrel, { bore, brake, sleeve: 0, up });
    pen.tilt(up, 0.5, -1.2, () => {
      pen.line(1.5, -1.2, -1.6, -1.2, bore * 1.7, "a");
      pen.line(0.9, -1.45, -1.3, -1.45, bore * 0.8, "c");
    });
    if (shield) pen.poly([[-0.25, -0.55], [-0.45, -1.05 - shield], [-0.3, -1.08 - shield], [-0.05, -0.55]], "a", 0.04);
    this.tyres(pen, axles === 2 ? [0.0, 1.15] : [0.25], tyre);
  },

  tripod(pen, { tube = 1.2, d = 0.16, sight = 1 }) {
    pen.line(0.05, -0.55, -0.42, 0, 0.045, "c");
    pen.line(0.05, -0.55, 0.1, 0, 0.045, "c");
    pen.line(0.05, -0.55, 0.62, 0, 0.045, "c");
    pen.box4(-0.1, -0.68, 0.3, 0.16, "c", 0.03);
    pen.line(-tube * 0.52, -0.8, tube * 0.48, -0.8, d, "a");
    pen.line(-tube * 0.52, -0.8, -tube * 0.52 + 0.06, -0.8, d * 1.35, "c");
    pen.line(tube * 0.48 - 0.06, -0.8, tube * 0.48, -0.8, d * 1.35, "c");
    if (sight) pen.box4(-0.16, -0.99 - d / 2, 0.3, 0.2, "c", 0.03);
  },

  shoulder(pen, { tube = 1.5, d = 0.09, grip = 1, unit = 0.24, nose = 0 }) {
    pen.line(0, 0, tube, 0, d, "a");
    pen.line(0, 0, 0.05, 0, d * 1.5, "c");
    pen.line(tube - 0.1, 0, tube, 0, d * 1.5, "c");
    if (nose) pen.poly([[-0.16, 0], [0, -d * 0.4], [0, d * 0.4]], "c", 0.02);
    if (unit) pen.box4(tube * 0.26, d * 0.4, unit, 0.13, "c", 0.03);
    if (grip) pen.poly([[tube * 0.42, d * 0.4], [tube * 0.46, d * 0.4], [tube * 0.49, 0.22], [tube * 0.44, 0.22]], "c", 0.01);
    pen.box4(tube * 0.3, -d * 0.5 - 0.1, 0.16, 0.1, "c", 0.02);
  },
};
