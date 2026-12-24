"use strict";

Object.assign(Silhouette, {
  ship(pen, spec) {
    const { l, bow = 9, deck = 6, stern = deck, step, rake = 0.06, wave = 0, items = [], ramp = 0, square = 0 } = spec;
    pen.stretch = 1.3;
    const top = [];
    if (ramp) top.push([-l * 0.005, -bow], [l * 0.1, -deck]);
    else top.push([0, -bow], [l * 0.16, -deck * 1.04]);
    if (step) top.push([l * step, -deck], [l * step + 0.6, -stern]);
    top.push([l * 0.995, -stern]);
    const under = wave ? [[l * 0.97, 0], [l * 0.05, 0], [-l * 0.03, -bow * 0.2]] : [[l * 0.985, 0], [l * (square ? 0.015 : rake), 0]];
    if (wave) top[0] = [l * 0.045, -bow];
    const hull = [...top, ...under];
    items.filter(([kind]) => !/^(line|mark)/.test(kind)).forEach((item) => this.fitting(pen, item, l, (x) => (step && x > step ? stern : deck)));
    pen.poly(hull, "a", 0.8);
    pen.poly([[l * (square ? 0.02 : rake * 0.75), -deck * 0.22], [l * 0.99, -deck * 0.22], [l * 0.985, 0], [l * (square ? 0.015 : rake), 0]], "b", 0.3);
    items.filter(([kind]) => /^(line|mark)/.test(kind)).forEach((item) => this.fitting(pen, item, l, () => deck));
  },

  fitting(pen, [kind, at, ...v], l, level) {
    const x = l * at;
    const y = -level(at);
    if (kind === "gun") {
      const [size = 1, aft = 0, z = 0] = v;
      const s = 2.6 * size;
      const d = aft ? 1 : -1;
      pen.poly([[x - s * 0.9 * -d, y - z], [x - s * 0.7 * -d, y - z - s * 0.95], [x + s * 0.8 * -d, y - z - s], [x + s * 0.95 * -d, y - z]], "c", 0.4);
      pen.line(x + d * s * 0.6, y - z - s * 0.6, x + d * s * 2.6, y - z - s * 0.85, 0.42 * size + 0.14, "c");
    }
    if (kind === "blk") {
      const [w, h, z = 0, lean = 0.8, tone = "a"] = v;
      pen.poly([[x, y - z + 0.4], [x + Math.min(w * 0.3, h * lean * 0.35), y - z - h], [x + w - Math.min(w * 0.3, h * lean * 0.18), y - z - h], [x + w, y - z + 0.4]], tone, 0.4);
    }
    if (kind === "win") pen.line(x, y - v[1], x + v[0], y - v[1], v[2] || 0.7, "k");
    if (kind === "mast") {
      const [h, z = 0, arms = 2] = v;
      pen.poly([[x - 0.9, y - z], [x - 0.25, y - z - h], [x + 0.25, y - z - h], [x + 0.9, y - z]], "c", 0.1);
      for (let i = 0; i < arms; i += 1) pen.line(x - 2.4 + i * 0.5, y - z - h * (0.62 + i * 0.18), x + 2.4 - i * 0.5, y - z - h * (0.62 + i * 0.18), 0.35, "c");
    }
    if (kind === "tower") {
      const [w, h, z = 0] = v;
      pen.poly([[x, y - z], [x + w * 0.28, y - z - h], [x + w * 0.68, y - z - h], [x + w, y - z]], "a", 0.3);
      pen.line(x + w * 0.48, y - z - h, x + w * 0.48, y - z - h * 1.35, 0.35, "c");
      pen.line(x + w * 0.2, y - z - h * 0.5, x + w * 0.8, y - z - h * 0.5, 0.25, "k");
    }
    if (kind === "panel") {
      const [w, h, z = 0] = v;
      pen.poly([[x + w * 0.2, y - z], [x, y - z - h * 0.5], [x + w * 0.2, y - z - h], [x + w * 0.8, y - z - h], [x + w, y - z - h * 0.5], [x + w * 0.8, y - z]], "k", 0.2);
    }
    if (kind === "fun") {
      const [w, h, z = 0, lean = 0.12] = v;
      pen.poly([[x, y - z], [x + h * lean, y - z - h], [x + w + h * lean, y - z - h], [x + w, y - z]], "c", 0.3);
      pen.line(x + h * lean, y - z - h + 0.5, x + w + h * lean, y - z - h + 0.5, 1.0, "b");
    }
    if (kind === "vls") for (let i = 0; i < 5; i += 1) pen.box4(x + (v[0] / 5) * i, y - 0.85, v[0] / 5 - 0.35, 1.1, "c", 0.1);
    if (kind === "box") {
      const [n = 2, size = 1, up = 16] = v;
      for (let i = 0; i < n; i += 1) {
        const from = x + i * 2.4 * size;
        pen.tilt(up, from, y - 1.6 * size, () => pen.box4(from - 3 * size, y - 2.6 * size, 6 * size, 1.5 * size, "c", 0.2));
      }
    }
    if (kind === "tubes") {
      const [n, long, d, up = 9] = v;
      for (let i = 0; i < n; i += 1) {
        const from = x + i * long * 0.72;
        pen.tilt(up, from, y - d, () => { pen.box4(from - long / 2, y - d * 1.5, long, d, i % 2 ? "c" : "d", d * 0.35); });
      }
    }
    if (kind === "ball") pen.circle(x, y - (v[1] || 0) - v[0] * 0.6, v[0], v[2] || "c");
    if (kind === "ciws") {
      const z = v[0] || 0;
      pen.box4(x - 0.9, y - z - 1.4, 1.8, 1.5, "c", 0.2);
      pen.circle(x, y - z - 2.0, 0.95, "a");
    }
    if (kind === "dish") {
      const [r, z] = v;
      pen.poly([[x - r * 0.3, y - z - r], [x + r * 0.15, y - z - r], [x + r * 0.35, y - z], [x + r * 0.15, y - z + r], [x - r * 0.3, y - z + r]], "c", 0.3);
    }
    if (kind === "helo") {
      pen.poly([[x, y - 1.2], [x + 1.4, y - 3.0], [x + 5.0, y - 3.0], [x + 6.4, y - 2.0], [x + 12.4, y - 2.4], [x + 12.4, y - 1.6], [x + 5.4, y - 0.6], [x + 1.0, y - 0.6]], "c", 0.5);
      pen.line(x - 2.6, y - 4.0, x + 9.6, y - 4.0, 0.3, "c");
    }
    if (kind === "jet") {
      pen.poly([[x, y - 1.4], [x + 5, y - 2.4], [x + 10.4, y - 2.3], [x + 13.2, y - 5.2], [x + 14.6, y - 5.2], [x + 14.6, y - 1.2], [x + 4.5, y - 0.9]], "c", 0.3);
    }
    if (kind === "crane") {
      pen.line(x, y, x, y - v[0], 0.9, "c");
      pen.line(x, y - v[0], x - v[1], y - v[0] * 1.2, 0.7, "c");
    }
    if (kind === "line") pen.line(x, -v[1], x + v[0], -v[1], 0.35, "k");
    if (kind === "mark") pen.box4(x, -v[2], v[0], v[1], "k", 0.3);
  },

  submarine(pen, { l = 70, d = 8, sail = [0.34, 9, 5], planes = "sail", hump, tail = "cross", nose = 0.12, end = 0.24, tubes = 0, casing = 0 }) {
    const r = d / 2;
    if (hump) pen.poly([[l * hump[0] - hump[2] * 1.5, -r * 0.6], [l * hump[0], -r - hump[2]], [l * (hump[0] + hump[1]) - 2, -r - hump[2]], [l * (hump[0] + hump[1]) + hump[2] * 3.2, -r * 0.6]], "d", 0.9);
    const [sx, sw, sh] = sail;
    const x = l * sx;
    if (tail === "cross" || tail === "x") {
      const span = tail === "x" ? r * 1.05 : r * 1.45;
      pen.poly([[l * 0.9, -r * 0.3], [l * 0.925, -span], [l * 0.965, -span], [l * 0.965, -r * 0.2]], "c", 0.3);
      pen.poly([[l * 0.9, r * 0.3], [l * 0.925, span * 0.9], [l * 0.965, span * 0.9], [l * 0.965, r * 0.2]], "c", 0.3);
      if (tail === "x") pen.line(l * 0.9, 0, l * 0.965, 0, 0.7, "c");
    }
    pen.line(l * 0.985, -r * 0.62, l * 0.985, r * 0.62, 0.8, "c");
    pen.poly([[x - sw * 0.06, -r * 0.7], [x + sw * 0.04, -r - sh], [x + sw * 0.9, -r - sh], [x + sw * 1.05, -r * 0.7]], "a", 0.8);
    [0.25, 0.42, 0.55].forEach((f, i) => pen.line(x + sw * f, -r - sh, x + sw * f, -r - sh - 2.2 + i * 0.6, 0.35, "c"));
    if (planes === "sail") pen.line(x + sw * 0.18, -r - sh * 0.55, x + sw * 0.5, -r - sh * 0.55, 0.8, "c");
    pen.poly([[0, 0], [l * nose * 0.12, -r * 0.62], [l * nose, -r], [l * (1 - end), -r], [l * 0.985, -r * 0.16], [l * 0.985, r * 0.16], [l * (1 - end), r], [l * nose, r], [l * nose * 0.12, r * 0.62]], "a", r * 0.9);
    if (casing) pen.poly([[l * 0.03, -r * 0.55], [l * 0.05, -r * 1.22], [l * 0.84, -r * 1.22], [l * 0.9, -r * 0.5]], "a", 0.7);
    if (planes === "bow") pen.line(l * 0.1, -r * 0.35, l * 0.145, -r * 0.35, 0.8, "c");
    pen.poly([[l * nose * 0.5, r * 0.45], [l * 0.9, r * 0.45], [l * (1 - end), r], [l * nose, r]], "b", 0.4);
    const from = hump ? l * hump[0] + 1.5 : x + sw * 1.4;
    const width = hump ? l * hump[1] - 4 : l * 0.22;
    for (let i = 0; i < tubes; i += 1) pen.line(from + (width / tubes) * (i + 0.2), -r - (hump ? hump[2] - 0.9 : -0.9), from + (width / tubes) * (i + 0.8), -r - (hump ? hump[2] - 0.9 : -0.9), 0.4, "k");
  },
});

(() => {
  const ship = (l, spec, items) => ["ship", { l, ...spec, items }];
  const sub = (spec) => ["submarine", spec];
  const carrier = (l, at, spec = {}, more = []) => ship(l, { bow: 20, deck: 18, rake: 0.1, ...spec }, [["blk", at, l * 0.075, 14, 0, 0.3], ["win", at + 0.008, l * 0.055, 11, 1.2], ["mast", at + 0.045, 13, 14, 3], ["ball", at + 0.02, 1.8, 15], ["dish", at + 0.062, 2.8, 17], ["jet", 0.2], ["jet", 0.3], ["jet", 0.42], ["jet", 0.88], ["mark", 0.32, 20, 5, 12], ["mark", 0.74, 20, 5, 12], ["line", 0.1, l * 0.84, 14], ...more]);
  const lhd = (l, spec = {}, more = []) => ship(l, { bow: 17, deck: 16, rake: 0.05, ...spec }, [["blk", 0.4, l * 0.24, 10, 0, 0.3], ["win", 0.42, l * 0.2, 7.5, 1.0], ["mast", 0.46, 10, 10, 3], ["fun", 0.54, 7, 7, 9], ["mast", 0.6, 8, 10, 2], ["helo", 0.18], ["helo", 0.72], ["helo", 0.84], ["mark", 0.28, 12, 5, 11], ["mark", 0.74, 12, 5, 11], ...more]);
  const lpd = (l, spec = {}, more = []) => ship(l, { bow: 12, deck: 9, stern: 8, step: 0.68, ...spec }, [["gun", 0.13, 0.7], ["blk", 0.24, l * 0.44, 7, 0, 0.6], ["blk", 0.26, l * 0.2, 5, 7, 0.8], ["win", 0.29, l * 0.12, 9.8, 1.0], ["mast", 0.38, 13, 12, 3], ["fun", 0.55, 6, 7, 7], ["mast", 0.6, 7, 7, 2], ["helo", 0.8], ...more]);
  const lst = (l) => ship(l, { bow: 9, deck: 6, square: 1 }, [["gun", 0.1, 0.8], ["crane", 0.36, 9, 9], ["blk", 0.6, l * 0.24, 8, 0, 0.7], ["win", 0.62, l * 0.1, 6.5, 0.9], ["mast", 0.7, 9, 8, 2], ["fun", 0.77, 5, 5, 7]]);
  const burke = ship(155, { bow: 11, deck: 7.4, stern: 6.6, step: 0.79 }, [["gun", 0.13, 1.1], ["vls", 0.19, 9], ["blk", 0.27, 27, 9, 0, 1], ["blk", 0.285, 20, 5, 9, 1], ["win", 0.31, 14, 12, 1], ["panel", 0.36, 6, 6, 3], ["mast", 0.4, 17, 13, 3], ["fun", 0.44, 9, 10, 5, 0.2], ["blk", 0.44, 40, 5, 0, 0.5], ["fun", 0.59, 9, 10, 5, 0.2], ["blk", 0.66, 20, 6.5, 0, 0.5], ["ball", 0.5, 1.4, 7], ["ciws", 0.735, 7], ["vls", 0.7, 0.1], ["helo", 0.86]]);
  const aegisLike = (l, more = []) => ship(l, { bow: 11, deck: 7.4, stern: 6.6, step: 0.8 }, [["gun", 0.13, 1.1], ["vls", 0.19, 10], ["ciws", 0.255, 0.6], ["blk", 0.28, 24, 11, 0, 1], ["win", 0.31, 14, 8.8, 1], ["panel", 0.35, 6.5, 6.5, 2], ["tower", 0.37, 10, 11, 11], ["blk", 0.44, l * 0.13, 4.5, 0, 0.5], ["fun", 0.48, 9, 9, 3, 0.2], ["box", 0.6, 2, 0.9], ["blk", 0.64, l * 0.15, 8, 0, 0.5], ["dish", 0.67, 2.4, 10], ["mast", 0.7, 7, 8, 1], ["helo", 0.87], ...more]);
  const frigate = (l, spec = {}, more = []) => ship(l, { bow: 9.5, deck: 6.4, stern: 5.8, step: 0.8, ...spec }, [["gun", 0.13, 0.95], ["vls", 0.2, 7], ["blk", 0.29, l * 0.17, 8.5, 0, 1], ["win", 0.32, l * 0.1, 6.6, 0.9], ["tower", 0.37, 8, 10, 8.5], ["box", 0.49, 2, 0.8], ["fun", 0.54, 7, 7, 1, 0.2], ["blk", 0.52, l * 0.1, 3, 0, 0.5], ["blk", 0.63, l * 0.17, 6.5, 0, 0.6], ["ciws", 0.71, 6.5], ["helo", 0.86], ...more]);
  const stealth = (l, more = []) => ship(l, { bow: 9.5, deck: 6.4, stern: 5.8, step: 0.8 }, [["gun", 0.13, 0.95], ["vls", 0.2, 7], ["blk", 0.27, l * 0.53, 7.5, 0, 1.4], ["blk", 0.29, l * 0.16, 4, 7.5, 1.6], ["win", 0.325, l * 0.1, 9, 0.9], ["tower", 0.36, 8, 12, 11], ["tower", 0.55, 7, 7, 7.5], ["mark", 0.49, l * 0.05, 3, 10.5], ["helo", 0.86], ...more]);
  const classic = (l, more = []) => ship(l, { bow: 10, deck: 6.4, stern: 5.6, step: 0.74 }, [["gun", 0.12, 1.05], ["gun", 0.19, 0.95, 0, 1.6], ["blk", 0.26, l * 0.16, 7.5, 0, 0.8], ["win", 0.28, l * 0.09, 6, 0.9], ["mast", 0.36, 16, 7.5, 3], ["fun", 0.44, 8, 9, 0, 0.12], ["blk", 0.42, l * 0.22, 3.2, 0, 0.5], ["mast", 0.55, 11, 3, 2], ["fun", 0.58, 7, 8, 0, 0.12], ["blk", 0.66, l * 0.1, 5, 0, 0.6], ["helo", 0.85], ...more]);
  const missileBoat = (l, more = []) => ship(l, { bow: 5.4, deck: 3.2, rake: 0.09 }, [["gun", 0.18, 0.75], ["blk", 0.3, l * 0.27, 4.4, 0, 1], ["win", 0.34, l * 0.14, 3.4, 0.7], ["mast", 0.46, 8, 4.4, 2], ["box", 0.68, 2, 0.75], ["ciws", 0.88, 0], ...more]);
  const corvette = (l, more = []) => ship(l, { bow: 7.4, deck: 4.8, rake: 0.07 }, [["gun", 0.15, 0.85], ["blk", 0.26, l * 0.27, 6.4, 0, 1.1], ["win", 0.3, l * 0.14, 5, 0.8], ["tower", 0.37, 6.5, 8, 6.4], ["fun", 0.55, 5.5, 5, 0.5], ["box", 0.53, 1, 0.75], ["blk", 0.63, l * 0.15, 5, 0, 0.6], ["ciws", 0.7, 5], ...more]);
  const boat = (l, spec = {}) => sub({ l, ...spec });
  const kilo = sub({ l: 72, d: 9.9, sail: [0.38, 15, 4.6], planes: "bow", nose: 0.16, end: 0.3 });
  const type209 = sub({ l: 60, d: 6.3, sail: [0.36, 9, 4.8], planes: "bow", nose: 0.12, end: 0.3 });
  const type212 = sub({ l: 58, d: 7.4, sail: [0.38, 11, 5.2], planes: "sail", tail: "x", nose: 0.16, end: 0.34 });
  const old = sub({ l: 90, d: 7.2, sail: [0.4, 13, 4.4], planes: "bow", nose: 0.06, end: 0.2, casing: 1 });
  const midget = sub({ l: 29, d: 3.4, sail: [0.4, 5, 2.4], planes: "bow", nose: 0.12, end: 0.26 });

  Silhouette.add(/submarine_hull/, [
    [/Typhoon/, sub({ l: 172, d: 21, sail: [0.52, 27, 11], planes: "bow", nose: 0.1, end: 0.18, tubes: 0, casing: 1 })],
    [/Delta/, sub({ l: 163, d: 12.4, sail: [0.22, 14, 7.5], hump: [0.34, 0.28, 5.4], tubes: 8 })],
    [/Borei/, sub({ l: 168, d: 13.6, sail: [0.24, 17, 7.5], planes: "bow", hump: [0.36, 0.3, 2.4], tubes: 8 })],
    [/Ohio/, sub({ l: 170, d: 13, sail: [0.16, 12, 7.4], tubes: 12 })],
    [/Triomphant|Redoutable/, sub({ l: 134, d: 12.4, sail: [0.2, 12, 7.4], hump: [0.28, 0.28, 1.6], tubes: 8 })],
    [/Type 09[24]|Arihant/, sub({ l: 128, d: 12, sail: [0.21, 12, 7], hump: [0.31, 0.25, 4.0], tubes: 6 })],
    [/Oscar/, sub({ l: 154, d: 17, sail: [0.3, 30, 6], planes: "bow", nose: 0.12, end: 0.22, tubes: 0 })],
    [/Akula|INS Chakra/, sub({ l: 112, d: 13, sail: [0.38, 27, 5.4], planes: "bow", nose: 0.14, end: 0.3 })],
    [/Sierra|Victor/, sub({ l: 106, d: 11.6, sail: [0.36, 19, 5], planes: "bow", nose: 0.14, end: 0.3 })],
    [/Yasen/, sub({ l: 130, d: 13, sail: [0.36, 20, 6], planes: "bow", nose: 0.12, end: 0.26, tubes: 4 })],
    [/Virginia|Seawolf/, sub({ l: 115, d: 10.8, sail: [0.27, 10, 5.6], planes: "bow", nose: 0.09, end: 0.2 })],
    [/Los Angeles|Sturgeon/, sub({ l: 110, d: 10.1, sail: [0.26, 9, 5.4], nose: 0.09, end: 0.2 })],
    [/Suffren/, sub({ l: 99, d: 8.8, sail: [0.34, 11, 5.4], planes: "bow", tail: "x", nose: 0.12, end: 0.26 })],
    [/Rubis/, sub({ l: 74, d: 7.6, sail: [0.32, 9, 5.6], nose: 0.13, end: 0.26 })],
    [/Type 09[13]/, sub({ l: 107, d: 11, sail: [0.28, 12, 5.8], nose: 0.12, end: 0.26 })],
    [/Kilo|Fateh/, kilo],
    [/Foxtrot|Guppy|Type 033|Type 035/, old],
    [/Agosta/, sub({ l: 68, d: 6.8, sail: [0.38, 11, 4.8], planes: "bow", nose: 0.12, end: 0.28 })],
    [/212|Dolphin|A26|Hai Kun/, type212],
    [/Ghadir/, midget],
    [/Kobben|206/, sub({ l: 47, d: 4.7, sail: [0.36, 9, 3.4], planes: "bow", nose: 0.12, end: 0.3 })],
    [/Type 039A/, sub({ l: 77, d: 8.4, sail: [0.35, 13, 5.2], nose: 0.13, end: 0.28 })],
    [/./, type209],
  ]);

  Silhouette.add(/^carrier_hull/, [
    [/Kuznetsov|Liaoning|Shandong|Vikramaditya/, carrier(300, 0.5, { ramp: 1, bow: 27 }, [["fun", 0.55, 9, 9, 9]])],
    [/INS Vikrant/, carrier(262, 0.47, { ramp: 1, bow: 26 })],
    [/Viraat/, carrier(227, 0.4, { ramp: 1, bow: 25 }, [["fun", 0.44, 7, 6, 12]])],
    [/Ford/, carrier(337, 0.68)],
    [/Fujian/, carrier(316, 0.52)],
    [/Ulyanovsk/, carrier(321, 0.56, { ramp: 1, bow: 25 })],
    [/Nimitz/, carrier(333, 0.6)],
    [/Enterprise/, carrier(342, 0.56, {}, [["blk", 0.57, 14, 10, 14, 0.1]])],
    [/Kitty|Kennedy/, carrier(326, 0.62, {}, [["fun", 0.655, 8, 8, 12, 0.3], ["mast", 0.72, 17, 0, 3]])],
    [/Foch/, carrier(265, 0.42, {}, [["fun", 0.46, 8, 7, 12, 0.3]])],
    [/Charles/, carrier(261, 0.33)],
    [/./, carrier(285, 0.4, {}, [["blk", 0.56, 18, 12, 0, 0.3]])],
  ]);

  Silhouette.add(/helicopter_operator/, [
    [/Mistral|Type 075|Type 076/, lhd(200, { bow: 19 }, [])],
    [/Anadolu/, lhd(231, { ramp: 1, bow: 24 })],
    [/Wasp|America|Tarawa/, lhd(255)],
    [/San Antonio/, lpd(208, {}, [["tower", 0.33, 12, 14, 11], ["tower", 0.52, 12, 14, 7]])],
    [/Type 072|Ropucha|Osmangazi|Bayraktar|Hengam|Magar|Chung Ho/, lst(120)],
    [/Alligator|Ivan Gren/, lst(125)],
    [/./, lpd(170)],
  ]);

  Silhouette.add(/support_ship/, [
    [/./, ship(175, { bow: 15, deck: 8, stern: 9.5, step: 0.7 }, [["blk", 0.17, 20, 13, 0, 0.7], ["win", 0.19, 14, 10.6, 1.1], ["mast", 0.23, 13, 13, 2], ["mast", 0.37, 19, 0, 3], ["mast", 0.48, 19, 0, 3], ["mast", 0.59, 19, 0, 3], ["blk", 0.7, 24, 11, 0, 0.4], ["win", 0.72, 14, 8.4, 1], ["fun", 0.76, 8, 8, 11, 0.1], ["helo", 0.89]])],
  ]);

  Silhouette.add(/repair_ship/, [
    [/./, ship(160, { bow: 14, deck: 9, stern: 8, step: 0.75 }, [["mast", 0.19, 16, 0, 2], ["blk", 0.28, 62, 9, 0, 0.6], ["blk", 0.32, 34, 6, 9, 0.6], ["win", 0.34, 24, 12.4, 1], ["win", 0.31, 44, 5.4, 0.9], ["mast", 0.41, 13, 15, 3], ["fun", 0.5, 9, 8, 14, 0.1], ["mast", 0.76, 17, 0, 2]])],
  ]);

  Silhouette.add(/battle_cruiser/, [
    [/./, ship(252, { bow: 15, deck: 10, stern: 7.5, step: 0.72 }, [["vls", 0.1, 16], ["vls", 0.19, 22], ["blk", 0.33, 40, 9, 0, 1], ["blk", 0.35, 26, 9, 9, 1], ["win", 0.37, 16, 15, 1.2], ["dish", 0.34, 3.4, 13], ["mast", 0.42, 22, 18, 3], ["fun", 0.46, 14, 17, 4, 0.1], ["dish", 0.53, 5, 27], ["blk", 0.52, 48, 9, 0, 0.6], ["mast", 0.6, 17, 9, 2], ["dish", 0.65, 3.4, 13], ["ciws", 0.69, 9], ["gun", 0.76, 1.4, 1], ["helo", 0.89]])],
  ]);

  Silhouette.add(/cruiser_hull/, [
    [/Slava|Ukraina/, ship(186, { bow: 13, deck: 8, stern: 6.5, step: 0.8 }, [["gun", 0.12, 1.4], ["tubes", 0.2, 4, 13, 2.6, 9], ["blk", 0.36, 24, 9, 0, 1], ["blk", 0.37, 15, 6, 9, 0.8], ["win", 0.385, 10, 12.5, 1], ["mast", 0.43, 20, 14, 3], ["dish", 0.45, 4.4, 28], ["blk", 0.49, 20, 8, 0, 0.4], ["mast", 0.53, 17, 7, 2], ["fun", 0.57, 9, 9, 3, 0.15], ["fun", 0.63, 8, 8, 3, 0.15], ["dish", 0.73, 3.4, 9], ["blk", 0.72, 13, 7, 0, 0.6], ["helo", 0.87]])],
    [/Ticonderoga/, ship(173, { bow: 12, deck: 7.6, stern: 6.6, step: 0.82 }, [["gun", 0.12, 1.15], ["vls", 0.2, 10], ["blk", 0.28, 27, 14, 0, 0.6], ["win", 0.3, 16, 11.6, 1], ["panel", 0.34, 7, 7, 4], ["mast", 0.41, 17, 14, 3], ["fun", 0.44, 8, 14, 3, 0.1], ["blk", 0.44, 34, 6, 0, 0.4], ["mast", 0.54, 18, 6, 3], ["fun", 0.57, 8, 12, 4, 0.1], ["blk", 0.63, 24, 12, 0, 0.4], ["panel", 0.68, 7, 7, 3], ["vls", 0.79, 6], ["gun", 0.9, 1.15, 1]])],
    [/Kara/, classic(173, [["dish", 0.47, 4.4, 24], ["tubes", 0.31, 1, 11, 3]])],
    [/./, ship(182, { bow: 12, deck: 8, stern: 8 }, [["gun", 0.14, 1.1], ["box", 0.23, 2, 1], ["blk", 0.3, 32, 10, 0, 0.7], ["win", 0.32, 20, 8, 1], ["mast", 0.38, 20, 10, 3], ["fun", 0.43, 8, 10, 8, 0.1], ["helo", 0.62], ["helo", 0.78], ["gun", 0.95, 1, 1]])],
  ]);

  Silhouette.add(/destroyer_hull/, [
    [/Zumwalt/, ship(186, { bow: 9, deck: 9.5, stern: 7.5, step: 0.8, wave: 1 }, [["gun", 0.2, 1.1], ["gun", 0.29, 1.1, 0, 1], ["vls", 0.08, 12], ["blk", 0.38, 62, 18, 0, 1.6], ["win", 0.43, 34, 15.4, 1.2], ["panel", 0.52, 7, 8, 5], ["line", 0.1, 140, 5]])],
    [/Burke/, burke],
    [/Type 055|Lider/, stealth(180, [["panel", 0.33, 7, 6, 4]])],
    [/Type 052[CD]|Kolkata|Visakhapatnam|TF-2000/, aegisLike(157)],
    [/Type 051C|Type 051B|Type 052B|Delhi/, aegisLike(155, [["dish", 0.46, 3.4, 18]])],
    [/Horizon/, ship(153, { bow: 10.5, deck: 7, stern: 6.2, step: 0.8 }, [["gun", 0.12, 0.95], ["vls", 0.18, 10], ["blk", 0.27, 25, 9, 0, 1.2], ["win", 0.31, 14, 7, 1], ["tower", 0.33, 12, 17, 9], ["ball", 0.373, 3.2, 26, "a"], ["blk", 0.43, 18, 5, 0, 0.5], ["fun", 0.47, 8, 8, 4], ["box", 0.55, 2, 0.9], ["blk", 0.6, 30, 8, 0, 0.6], ["dish", 0.66, 4, 13], ["mast", 0.62, 9, 8, 2], ["helo", 0.87]])],
    [/Sovremenny/, ship(156, { bow: 12, deck: 7.6, stern: 6.4, step: 0.76 }, [["gun", 0.12, 1.4], ["dish", 0.25, 2, 9], ["blk", 0.23, 32, 9, 0, 1], ["box", 0.3, 2, 1.3, 14], ["blk", 0.29, 18, 6, 9, 0.8], ["win", 0.31, 12, 12.6, 1], ["mast", 0.38, 18, 15, 3], ["dish", 0.4, 4, 30], ["blk", 0.46, 40, 5, 0, 0.4], ["fun", 0.56, 12, 12, 3, 0.1], ["mast", 0.66, 11, 4, 2], ["gun", 0.9, 1.4, 1]])],
    [/Udaloy|Chabanenko/, ship(163, { bow: 13, deck: 7.8, stern: 6.6, step: 0.8 }, [["gun", 0.12, 1.1], ["gun", 0.19, 1.1, 0, 2], ["tubes", 0.31, 2, 10, 3, 14], ["blk", 0.25, 34, 8, 0, 1], ["blk", 0.29, 18, 5, 8, 0.8], ["win", 0.31, 12, 10.8, 1], ["mast", 0.39, 19, 12, 3], ["fun", 0.43, 9, 9, 4, 0.1], ["blk", 0.42, 60, 4, 0, 0.4], ["mast", 0.54, 16, 4, 3], ["fun", 0.58, 9, 9, 4, 0.1], ["blk", 0.72, 14, 7, 0, 0.6], ["helo", 0.88]])],
    [/Kashin|Rajput|Warszawa/, classic(147, [["dish", 0.33, 2.6, 13], ["dish", 0.64, 2.6, 9]])],
    [/Spruance|Kee Lung/, ship(171, { bow: 12, deck: 7.8, stern: 6.4, step: 0.76 }, [["gun", 0.12, 1.1], ["vls", 0.19, 9], ["blk", 0.28, 30, 9, 0, 0.7], ["win", 0.3, 16, 7, 1], ["mast", 0.38, 18, 9, 3], ["fun", 0.44, 9, 12, 2, 0.05], ["blk", 0.42, 50, 5, 0, 0.4], ["mast", 0.53, 17, 5, 3], ["fun", 0.59, 9, 12, 2, 0.05], ["blk", 0.66, 17, 9, 0, 0.4], ["gun", 0.91, 1.1, 1]])],
    [/Gearing/, classic(119, [["gun", 0.93, 1, 1]])],
    [/Luda|Lütjens/, classic(133, [["gun", 0.91, 1.05, 1]])],
    [/Georges|Cassard/, ship(139, { bow: 10.5, deck: 7, stern: 6, step: 0.82 }, [["gun", 0.13, 1], ["blk", 0.26, 28, 8.5, 0, 0.8], ["win", 0.29, 15, 6.8, 0.9], ["mast", 0.37, 16, 8, 3], ["box", 0.5, 2, 0.9], ["fun", 0.55, 13, 10, 0, 0.08], ["blk", 0.68, 19, 7, 0, 0.6], ["ball", 0.66, 3, 8, "a"], ["helo", 0.88]])],
    [/Suffren|Tourville/, ship(155, { bow: 11, deck: 7, stern: 6, step: 0.76 }, [["gun", 0.11, 1], ["gun", 0.18, 1, 0, 1.8], ["blk", 0.26, 24, 9, 0, 0.8], ["ball", 0.33, 5.6, 12, "a"], ["win", 0.28, 12, 7, 0.9], ["fun", 0.45, 10, 20, 0, 0.02], ["blk", 0.42, 40, 4, 0, 0.4], ["box", 0.62, 2, 0.9], ["blk", 0.67, 14, 6, 0, 0.5], ["helo", 0.86]])],
    [/./, aegisLike(150)],
  ]);

  Silhouette.add(/frigate_hull/, [
    [/Perry|Gabya|Cheng Kung|Pułaski/, ship(136, { bow: 10, deck: 7, stern: 6.6 }, [["blk", 0.23, 82, 7.5, 0, 0.6], ["box", 0.16, 1, 1, 30], ["win", 0.25, 12, 6, 0.9], ["ball", 0.31, 2.2, 8, "a"], ["mast", 0.37, 15, 7, 3], ["gun", 0.51, 0.9, 0, 7.5], ["mast", 0.46, 9, 7, 2], ["fun", 0.62, 9, 5, 7, 0.1], ["ciws", 0.8, 7.5], ["helo", 0.89]])],
    [/Knox|Chi Yang|Tepe/, ship(134, { bow: 11, deck: 7, stern: 5.8, step: 0.78 }, [["gun", 0.13, 1.1], ["box", 0.21, 1, 1.2, 10], ["blk", 0.27, 22, 8.5, 0, 0.6], ["win", 0.29, 13, 7, 0.9], ["fun", 0.42, 11, 13, 0, 0.02], ["mast", 0.465, 13, 12, 3], ["blk", 0.42, 48, 4, 0, 0.4], ["blk", 0.64, 18, 7, 0, 0.5], ["ciws", 0.92, 0]])],
    [/La Fayette|Kang Ding|Type 054|Talwar|Shivalik|Nilgiri class \(Project|Gorshkov|Niedersachsen|Baden|Wicher|Constellation|İstif|FDI|Grigorovich/, stealth(135)],
    [/Aquitaine/, stealth(142, [["tower", 0.33, 13, 20, 11]])],
    [/Sachsen/, stealth(143, [["blk", 0.51, 12, 13, 7, 1.4, "d"]])],
    [/Krivak|Sahaidachny|Neustrashimyy/, classic(123, [["box", 0.05, 1, 1.4, 8]])],
    [/Alvand|Jamaran|Sahand/, classic(94)],
    [/Type 053H|Godavari|Brahmaputra|Nilgiri/, classic(115, [["box", 0.52, 2, 0.9]])],
    [/Floréal/, ship(94, { bow: 9, deck: 6, stern: 6 }, [["gun", 0.16, 0.95], ["blk", 0.28, 40, 7, 0, 0.6], ["win", 0.3, 12, 5.6, 0.9], ["blk", 0.29, 14, 3.4, 7, 0.8], ["mast", 0.42, 12, 7, 3], ["fun", 0.54, 7, 4, 7], ["helo", 0.8]])],
    [/./, frigate(118)],
  ]);

  Silhouette.add(/corvette_hull/, [
    [/Independence/, ship(127, { bow: 7, deck: 8, stern: 8, wave: 0, rake: 0.2 }, [["gun", 0.27, 0.7], ["blk", 0.33, 48, 10, 0, 1.4], ["win", 0.36, 18, 8, 1], ["mast", 0.52, 11, 10, 3], ["ciws", 0.68, 10], ["helo", 0.84]])],
    [/Freedom/, ship(118, { bow: 9, deck: 6.6 }, [["gun", 0.16, 0.75], ["blk", 0.28, 58, 9, 0, 1.1], ["win", 0.31, 16, 7.4, 1], ["tower", 0.4, 10, 12, 9], ["ciws", 0.72, 9], ["helo", 0.84]])],
    [/Type 022/, ship(43, { bow: 5, deck: 3.4, rake: 0.12 }, [["blk", 0.26, 17, 4.6, 0, 1.6], ["win", 0.33, 7, 3.6, 0.6], ["gun", 0.17, 0.42], ["mast", 0.52, 6.4, 4.4, 2], ["blk", 0.68, 10, 3.6, 0, 1, "c"]])],
    [/Tuo Chiang/, ship(60, { bow: 5.4, deck: 5, wave: 1 }, [["gun", 0.22, 0.7], ["blk", 0.32, 25, 6, 0, 1.6], ["win", 0.38, 10, 4.8, 0.7], ["tower", 0.45, 6, 7, 6], ["box", 0.76, 2, 0.7], ["ciws", 0.68, 5.6]])],
    [/Bora/, ship(65, { bow: 8.4, deck: 6.4, square: 1 }, [["gun", 0.13, 0.8], ["blk", 0.22, 30, 6, 0, 1], ["win", 0.27, 12, 4.8, 0.8], ["mast", 0.4, 13, 6, 3], ["tubes", 0.55, 2, 9, 1.7, 10], ["fun", 0.77, 5, 4, 0]])],
    [/Sa.ar 6|Braunschweig|K131|Ada|Mazepa|Steregush|Type 056|Kamorta|Gawron|Rüzgar|Ślązak|Sa.ar 5/, corvette(92)],
    [/D.Estienne|Burak|P400|Khukri|Kora|Bayandor|Kaszub|Grisha|Abhay|Arnala|Volodymyr|Köln/, corvette(78)],
    [/Buyan|Gepard class$/, corvette(74, [["vls", 0.56, 7]])],
    [/Tarantul|Veer|Nanuchka|Orkan/, ship(56, { bow: 6, deck: 4 }, [["gun", 0.17, 0.85], ["blk", 0.27, 20, 4.8, 0, 1], ["win", 0.31, 9, 3.8, 0.7], ["ball", 0.4, 1.9, 5, "a"], ["mast", 0.47, 9, 4.6, 3], ["tubes", 0.47, 1, 8, 1.7, 10], ["ciws", 0.8, 0]])],
    [/Type 037|Cyclone/, ship(58, { bow: 5.6, deck: 3.6 }, [["gun", 0.18, 0.7], ["blk", 0.32, 15, 4.6, 0, 0.8], ["win", 0.34, 9, 3.6, 0.7], ["mast", 0.44, 8, 4.6, 2], ["fun", 0.52, 3.4, 3, 1], ["gun", 0.82, 0.7, 1]])],
    [/./, missileBoat(58)],
  ]);

  Silhouette.spare(/battleship|arsenal/, () => ship(252, { bow: 15, deck: 10, stern: 7.5, step: 0.72 }, [["vls", 0.1, 16], ["gun", 0.2, 1.6], ["blk", 0.33, 60, 10, 0, 1], ["win", 0.36, 16, 15, 1.2], ["mast", 0.42, 26, 12, 4], ["vls", 0.66, 18], ["helo", 0.86]]));
  Silhouette.spare(/hull|ship/, () => ship(118, { bow: 9, deck: 6, stern: 5 }, [["gun", 0.14, 1], ["blk", 0.3, 34, 8, 0, 0.8], ["win", 0.32, 14, 7, 1], ["mast", 0.42, 14, 10, 3], ["fun", 0.54, 7, 7, 2], ["helo", 0.82]]));
})();
