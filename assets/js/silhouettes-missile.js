"use strict";

Object.assign(Silhouette, {
  missile(pen, { l = 5, d = 0.4, nose = "ogive", tip = 2.4, fins = [], stages = [], booster, wing, intake, tail = 0.9, bands = [], neck }) {
    const r = d / 2;
    if (wing) pen.poly([[l * wing[0], -r * 0.2], [l * wing[0] + wing[3], -r - wing[2]], [l * wing[0] + wing[3] + wing[1] * 0.55, -r - wing[2]], [l * wing[0] + wing[1], -r * 0.2]], "c", 0.03);
    fins.forEach(([at, chord, height, sweep = 0.5]) => {
      const x = l * at;
      [-1, 1].forEach((side) => pen.poly([[x, side * r * 0.7], [x + chord * sweep, side * (r + height)], [x + chord, side * (r + height)], [x + chord, side * r * 0.7]], "c", d * 0.06));
    });
    if (booster) {
      const [long, wide, height = 0] = booster;
      if (height) [-1, 1].forEach((side) => pen.poly([[l + long * 0.55, side * wide * 0.4], [l + long * 0.75, side * (wide / 2 + height)], [l + long, side * (wide / 2 + height)], [l + long, side * wide * 0.4]], "c", 0.03));
      pen.box4(l - 0.05, -wide / 2, long, wide, "d", d * 0.12);
      pen.poly([[l + long, -wide * 0.3], [l + long + wide * 0.35, -wide * 0.42], [l + long + wide * 0.35, wide * 0.42], [l + long, wide * 0.3]], "b", 0.03);
    } else {
      pen.poly([[l, -r * 0.6], [l + d * 0.3, -r * 0.82], [l + d * 0.3, r * 0.82], [l, r * 0.6]], "b", 0.03);
    }
    const t = tip * d;
    const front = {
      ogive: [[0, 0], [t * 0.45, -r * 0.66], [t, -r]],
      cone: [[0, 0], [t, -r]],
      round: [[0, -r * 0.35], [t * 0.3, -r * 0.85], [t * 0.6, -r]],
      step: [[0, 0], [t * 0.5, -r * 0.5], [t * 1.25, -r * 0.5], [t * 1.7, -r]],
      blunt: [[0, -r * 0.7], [t * 0.12, -r]],
      wedge: [[0, -r * 0.18], [t, -r]],
      glide: [[0, 0], [t * 1.6, -r * 0.55], [t * 1.9, -r * 0.55], [t * 2.3, -r]],
    }[nose];
    const body = [...front, [l * 0.97, -r], [l, -r * tail]];
    pen.poly([...body, ...body.slice(0).reverse().map(([x, y]) => [x, -y])], "a", nose === "round" ? r * 0.8 : d * 0.12);
    if (neck) [-1, 1].forEach((side) => pen.poly([[l * neck[0], side * r * 1.03], [l * neck[0], side * r * neck[2]], [l * neck[1], side * r * neck[2]], [l * neck[1], side * r * 1.03]], "k", 0.02));
    stages.forEach((at) => { pen.line(l * at, -r, l * at, r, d * 0.1, "k"); });
    bands.forEach((at) => pen.line(l * at, -r, l * at, r, d * 0.14, "c"));
    if (intake) pen.poly([[l * intake[0], r * 0.7], [l * intake[0] + d * 0.35, r + d * intake[2]], [l * intake[1], r + d * intake[2]], [l * intake[1] + d * 0.4, r * 0.7]], "c", 0.03);
    if (wing && wing[4]) pen.poly([[l * wing[0], -r * 0.1], [l * wing[0] + wing[3], r * 0.5], [l * wing[0] + wing[3] + wing[1] * 0.6, r * 0.5], [l * wing[0] + wing[1], -r * 0.1]], "c", 0.03);
  },

  quad(pen, { fibre = 0, tube = 0 }) {
    [[-1.5, -1.1], [1.5, -1.1], [-1.5, 1.1], [1.5, 1.1]].forEach(([x, y]) => {
      pen.line(0, 0, x, y, 0.2, "c");
      pen.circle(x, y, 0.86, "b");
      pen.circle(x, y, 0.76, "k");
      pen.line(x - 0.7, y - 0.14, x + 0.7, y + 0.14, 0.13, "a");
      pen.circle(x, y, 0.16, "c");
    });
    pen.box4(-0.95, -0.4, 1.9, 0.8, "a", 0.18);
    if (tube) pen.poly([[-2.3, 0], [-1.8, -0.24], [0.5, -0.24], [0.5, 0.24], [-1.8, 0.24]], "d", 0.1);
    pen.box4(-1.2, -0.2, 0.3, 0.4, "c", 0.08);
    if (fibre) {
      pen.circle(1.5, 0, 0.44, "d");
      pen.circle(1.5, 0, 0.18, "k");
      pen.line(1.9, 0, 4.0, 0.5, 0.05, "c");
    }
  },

  winged(pen, { l = 3, d = 0.3, wings = [], prop = 0, fin = 0, nose = "round", jet = 0 }) {
    const r = d / 2;
    wings.forEach(([x, chord, half, sweep = 0, tone = "a"]) => pen.pair([[x, -r * 0.5], [x + sweep, -half], [x + sweep + chord * 0.75, -half], [x + chord, -r * 0.5]], tone, 0.05));
    if (jet) pen.box4(l * 0.62, -r * 0.7, l * 0.3, r * 1.4, "c", 0.05);
    pen.poly([[0, 0], [nose === "round" ? d * 0.3 : d * 1.2, -r], [l * 0.85, -r], [l, -r * 0.6], [l, r * 0.6], [l * 0.85, r], [nose === "round" ? d * 0.3 : d * 1.2, r]], "a", nose === "round" ? r * 0.7 : 0.04);
    if (jet) pen.box4(l * 0.66, -r * 0.45, l * 0.24, r * 0.9, "c", 0.04);
    if (fin) pen.line(l * 0.86, 0, l * 1.02, 0, 0.07, "b");
    if (prop) pen.line(l + 0.08, -prop, l + 0.08, prop, 0.07, "c");
  },
});

(() => {
  const m = (l, d, more = {}) => ["missile", { l, d, ...more }];
  const cruise = (more = {}) => m(5.6, 0.52, { nose: "round", tip: 2, wing: [0.42, 1.5, 0.0, 0.5, 1], fins: [[0.9, 0.4, 0.24]], intake: [0.62, 0.78, 0.42], ...more });
  const stealth = (more = {}) => m(4.4, 0.62, { nose: "wedge", tip: 1.6, wing: [0.36, 1.5, 0.0, 0.5, 1], fins: [[0.88, 0.46, 0.3]], ...more });
  const sea = (more = {}) => m(4.6, 0.36, { nose: "ogive", tip: 2, fins: [[0.42, 0.62, 0.3], [0.9, 0.38, 0.24]], ...more });
  const boosted = (more = {}) => sea({ booster: [0.85, 0.36, 0.26], ...more });
  const ram = (l, d, more = {}) => m(l, d, { nose: "cone", tip: 2.2, fins: [[0.5, l * 0.13, d * 0.7, 0.75], [0.9, l * 0.08, d * 0.55, 0.6]], ...more });
  const soviet = (l, d, more = {}) => m(l, d, { nose: "round", tip: 2, fins: [[0.4, l * 0.2, d * 1.5, 0.85], [0.86, l * 0.12, d * 0.9, 0.7]], ...more });
  const srbm = (l, d, more = {}) => m(l, d, { nose: "cone", tip: 2.8, fins: [[0.92, l * 0.075, d * 0.4, 0.7]], ...more });
  const scud = (more = {}) => m(11.2, 0.95, { nose: "cone", tip: 2.8, fins: [[0.9, 1.1, 0.5, 0.75]], stages: [0.26], ...more });
  const icbm = (l, d, stages, more = {}) => m(l, d, { nose: "cone", tip: 1.6, stages, ...more });
  const slbm = (l, d, stages, more = {}) => m(l, d, { nose: "round", tip: 1.1, stages, ...more });
  const sam = (l, d, more = {}) => m(l, d, { nose: "ogive", tip: 3, fins: [[0.92, l * 0.075, d * 0.75, 0.6]], ...more });
  const winged = (l, d, more = {}) => sam(l, d, { fins: [[0.5, l * 0.3, d * 0.75, 0.9], [0.92, l * 0.075, d * 0.8, 0.5]], ...more });
  const delta = (more = {}) => ["planform", { half: [[0, 0], [0.5, -0.2], [1.1, -0.3], [2.5, -1.25], [3.0, -1.25], [3.0, -0.25], [3.4, -0.22], [3.4, 0]], marks: [[[2.4, -1.18], [3.25, -1.32], [3.25, -1.16], [2.5, -1.14]]], prop: [3.5, 0.4, 0.08], ...more }];

  Silhouette.add(/suicide_drone/, [
    [/Fibre/, ["quad", { fibre: 1 }]],
    [/FPV|Neros/, ["quad", { tube: 1 }]],
    [/Kargu|FireFly|MX-10/, ["quad", {}]],
    [/Geran-3|238/, delta({ prop: null, marks: [[[2.4, -1.18], [3.25, -1.32], [3.25, -1.16], [2.5, -1.14]], [[2.2, -0.2], [3.7, -0.16], [3.7, 0], [2.2, 0]]] })],
    [/Geran|Shahed|LUCAS|LOCAAS|Arash|ASN-301|Chien Hsiang|Harpy/, delta()],
    [/Harop/, ["planform", { half: [[0, 0], [0.5, -0.18], [0.7, -0.6], [0.95, -0.6], [1.0, -0.18], [1.4, -0.26], [2.2, -1.3], [2.5, -1.9], [2.7, -1.9], [2.75, -0.3], [3.0, -0.2], [3.0, 0]], prop: [3.1, 0.4, 0.08] }]],
    [/Lancet|KUB/, ["winged", { l: 2.4, d: 0.22, wings: [[0.55, 0.3, 0.75, 0.05], [1.5, 0.3, 0.75, 0.05]], prop: 0.25, nose: "point" }]],
    [/Switchblade|CH-901|Hero|ALTIUS|Ghost|Alpagu|SkyStriker|HX-2|Virtus|Warmate|Gladius/, ["winged", { l: 2.2, d: 0.24, wings: [[0.6, 0.22, 1.1, 0.0], [1.65, 0.2, 0.8, 0.05, "c"]], prop: 0.26 }]],
    [/Palianytsia|Peklo|Kemankeş/, ["winged", { l: 3.8, d: 0.36, wings: [[1.4, 0.55, 1.25, 0.45], [3.2, 0.35, 0.6, 0.2, "c"]], jet: 1, nose: "point" }]],
    [/Bober/, ["winged", { l: 2.5, d: 0.36, wings: [[0.35, 0.3, 0.7, 0.0, "c"], [1.6, 0.45, 1.25, 0.35]], prop: 0.35, fin: 1 }]],
    [/./, ["winged", { l: 4.2, d: 0.5, wings: [[1.4, 0.7, 2.9, 0.05], [3.6, 0.45, 0.9, 0.1, "c"]], prop: 0.55, fin: 1 }]],
  ]);

  Silhouette.add(/cruise_missile/, [
    [/P-1000|P-700/, soviet(9.6, 0.85, { nose: "round", tip: 1.2, booster: [0.8, 0.85], intake: [0.1, 0.55, 0.25] })],
    [/P-15|HY-2|Silkworm/, soviet(5.8, 0.78, { tip: 1.1, booster: [0.9, 0.5] })],
    [/P-21/, soviet(5.8, 0.78, { tip: 1.1, booster: [0.9, 0.5] })],
    [/Kh-22|Kh-32/, m(11.6, 0.95, { tip: 3, fins: [[0.42, 4.2, 1.2, 0.95], [0.88, 1.3, 0.8, 0.7]] })],
    [/P-270|Moskit/, ram(9.7, 0.8, { neck: null, intake: [0.45, 0.85, 0.4] })],
    [/P-800|BrahMos|YJ-12|Hsiung Feng III|Yun Feng|CJ-100/, ram(8.3, 0.68, { nose: "step", tip: 1 })],
    [/Kh-31|YJ-91|Nasr/, ram(4.7, 0.36, { intake: [0.5, 0.92, 0.6] })],
    [/HARM|ARMAT/, m(4.2, 0.26, { tip: 3, fins: [[0.48, 0.7, 0.36, 0.5], [0.9, 0.4, 0.24, 0.3]] })],
    [/Popeye|Delilah|Rampage|Gabriel$|Sea Eagle|Kormoran|Penguin|Kh-59|Gabriel /, m(4.7, 0.5, { nose: "round", tip: 1.4, fins: [[0.12, 0.35, 0.22], [0.66, 0.9, 0.55, 0.7]] })],
    [/Exocet|MM38|MM40|Harpoon$|C-802|YJ-83|YJ-62|Kh-35|RBS15|Atmaca|Neptune|Qader|Hsiung Feng II$|Naval Strike|Kh-59MK/, boosted()],
    [/3M54|YJ-18/, m(6.2, 0.53, { nose: "round", tip: 1.4, wing: [0.42, 1.1, 0.0, 0.35, 1], fins: [[0.92, 0.36, 0.22]], booster: [1.8, 0.53, 0.26] })],
    [/Burevestnik/, m(9, 0.9, { nose: "wedge", tip: 1.8, wing: [0.4, 2.6, 0, 0.9, 1], fins: [[0.9, 0.7, 0.4]], intake: [0.62, 0.84, 0.35], booster: [2.4, 0.9, 0.4] })],
    [/FP-5|Flamingo/, m(12, 0.9, { nose: "round", tip: 1.4, wing: [0.45, 1.8, 0, 0.3, 1], fins: [[0.88, 1.0, 0.8]], neck: null })],
    [/JASSM|LRASM|SCALP|Storm Shadow|Taurus|SOM|Kh-69|AGM-129|LRSO|Apache|MdCN|SLAM|Wan Chien|Gezgin/, stealth()],
    [/9M72|3M14|Tomahawk|CJ-10|Soumar|Paveh|Abu Mahdi|Nirbhay|Hsiung Feng IIE|Babur/, cruise({ booster: [0.9, 0.52, 0.22] })],
    [/./, cruise()],
  ]);

  Silhouette.add(/hypersonic/, [
    [/Kinzhal/, srbm(7.6, 0.95, { fins: [[0.88, 0.9, 0.5, 0.6]], bands: [0.9] })],
    [/Zircon/, ram(8.4, 0.65, { nose: "wedge", tip: 2.4, booster: [1.5, 0.65, 0.2] })],
    [/HACM|HSTDV|X-51|LRAShM/, m(5.4, 0.55, { nose: "wedge", tip: 2.6, fins: [[0.84, 0.7, 0.4, 0.7]], intake: [0.34, 0.8, 0.35], booster: [2.2, 0.62, 0.35] })],
    [/YJ-21/, srbm(8, 0.75, { nose: "step", booster: [1.4, 0.75] })],
    [/./, m(9.6, 0.9, { nose: "glide", tip: 1.5, stages: [0.5], fins: [[0.93, 0.7, 0.36]] })],
  ]);

  Silhouette.add(/ballistic_missile/, [
    [/R-17|Shahab-1|Qiam/, scud()],
    [/Shahab-3|Ghadr|Emad/, m(15.8, 1.3, { nose: "step", tip: 1.3, fins: [[0.92, 1.3, 0.5, 0.75]], stages: [0.24] })],
    [/Khorramshahr/, m(13, 1.6, { nose: "cone", tip: 1.8, stages: [0.26] })],
    [/Sejjil/, m(17.6, 1.3, { nose: "step", tip: 1.3, stages: [0.3, 0.62], fins: [[0.93, 1.1, 0.5]] })],
    [/DF-21|DF-26|DF-16|Kheibar|Haj Qasem/, m(11, 1.3, { nose: "step", tip: 1.3, stages: [0.3, 0.62], fins: [[0.94, 0.6, 0.35]] })],
    [/Prithvi/, m(9, 1.05, { nose: "cone", tip: 2, fins: [[0.42, 1.7, 0.75, 0.8], [0.93, 0.6, 0.45]] })],
    [/Tochka/, m(6.4, 0.65, { nose: "ogive", tip: 2.6, fins: [[0.56, 0.8, 0.42], [0.93, 0.44, 0.42]] })],
    [/ATACMS|Precision|CTM|LORA|ROCKS|Rampage|Tien Chi/, srbm(4.6, 0.6, { tip: 2.2 })],
    [/./, srbm(7.6, 0.85, { stages: [0.42] })],
  ]);

  Silhouette.add(/nirbm|nuclear_missile/, [
    [/ASMP|ASN4G/, m(5.4, 0.45, { nose: "ogive", tip: 3, fins: [[0.6, 0.6, 0.3, 0.7], [0.92, 0.4, 0.26]], intake: [0.42, 0.95, 0.75] })],
    [/DF-3A|DF-4$/, icbm(24, 2.2, [0.2], { fins: [[0.93, 1.6, 0.8, 0.8]] })],
    [/Agni-I$|K-15|Agni-P/, icbm(14, 1.05, [0.24], { tip: 3, fins: [[0.93, 0.8, 0.4]] })],
    [/DF-5/, icbm(32, 3.3, [0.24, 0.56])],
    [/R-36|Sarmat/, icbm(34, 3, [0.18, 0.42], { nose: "round", tip: 1.6 })],
    [/Avangard|UR-100/, icbm(24, 2.5, [0.22, 0.4], { nose: "round", tip: 1.5 })],
    [/Peacekeeper|Molodets/, icbm(22, 2.3, [0.2, 0.36, 0.58], { nose: "round", tip: 1.4 })],
    [/Minuteman|Sentinel/, icbm(18.2, 1.7, [0.2, 0.36, 0.56], { nose: "step", tip: 1.1 })],
    [/Trident II/, slbm(13.4, 2.1, [0.2, 0.44])],
    [/Trident I |M45|M51|JL-|K-4|R-29|R-39|Bulava/, slbm(12.4, 1.9, [0.24, 0.5])],
    [/Topol|Yars|Rubezh|DF-31|DF-41|DF-61|Agni-V/, icbm(21, 1.85, [0.26, 0.42, 0.62], { nose: "step", tip: 1.1 })],
    [/./, icbm(15, 1.6, [0.24, 0.54], { nose: "step", tip: 1.2 })],
  ]);

  Silhouette.add(/sam_missile/, [
    [/5V28/, m(9.0, 0.86, { tip: 3.4, fins: [[0.3, 4.6, 0.75, 0.95], [0.93, 0.55, 0.5]], booster: [2.0, 1.35, 0.5] })],
    [/Nike/, m(8.2, 0.65, { nose: "cone", tip: 4, fins: [[0.3, 4.2, 0.6, 0.95], [0.9, 0.6, 0.6]], booster: [4.2, 0.9, 0.8] })],
    [/HQ-2( |$)/, m(8.2, 0.5, { nose: "cone", tip: 4, fins: [[0.1, 0.3, 0.2], [0.55, 1.3, 0.8, 0.8], [0.92, 0.45, 0.3]], booster: [2.6, 0.65, 0.8] })],
    [/5V27/, m(4.2, 0.38, { nose: "cone", tip: 4, fins: [[0.14, 0.3, 0.2], [0.62, 0.9, 0.42, 0.5]], booster: [1.8, 0.55, 0.42] })],
    [/HAWK|SM-1|Taer|HQ-16|9M38|9M317|Sayyad-2/, winged(5.0, 0.38)],
    [/3M9|Akash$/, m(5.8, 0.34, { tip: 4, fins: [[0.4, 0.6, 0.42, 0.7], [0.9, 0.5, 0.42]], intake: [0.42, 0.95, 0.5] })],
    [/SM-2|SM-6|SM-3/, winged(4.7, 0.34, { booster: [1.7, 0.53, 0.2] })],
    [/Arrow|THAAD|Ground-Based|53T6|77N6|HQ-19|9M82|40N6|David|Stunner/, m(6.6, 0.6, { nose: "step", tip: 1.5, stages: [0.5], fins: [[0.93, 0.5, 0.3]] })],
    [/Aster|Barak 8|MRSAM|LRAD|VL-SRSAM|QRSAM/, winged(4.0, 0.24, { booster: [1.4, 0.38, 0.22] })],
    [/57E6|9M311/, m(1.9, 0.12, { tip: 5, fins: [[0.86, 0.16, 0.1]], booster: [1.2, 0.2, 0.1] })],
    [/PAC-3/, m(5.2, 0.32, { nose: "ogive", tip: 4, fins: [[0.6, 0.45, 0.2], [0.92, 0.36, 0.26]] })],
    [/PAC-2|48N6|5V55|HQ-9|HQ-22|9M96|Tien Kung|Chiang|Sayyad|Siper|SİPER|TC-1/, sam(6.4, 0.5)],
    [/Stinger|Igla|Verba|Grom|Piorun|Mistral|RAM$|RIM-116/, m(1.6, 0.09, { nose: "round", tip: 1.6, fins: [[0.12, 0.08, 0.06], [0.93, 0.1, 0.08]] })],
    [/358/, m(2.7, 0.18, { nose: "round", tip: 1.4, fins: [[0.3, 0.25, 0.28], [0.86, 0.25, 0.24]] })],
    [/Tamir|Rapier|Roland|Crotale|9M33|HQ-7|HQ-17|9M331|9M330/, m(3.0, 0.2, { nose: "ogive", tip: 3, fins: [[0.18, 0.24, 0.18], [0.86, 0.36, 0.24]] })],
    [/./, m(3.7, 0.2, { nose: "ogive", tip: 4, fins: [[0.46, 0.4, 0.2], [0.9, 0.34, 0.2]] })],
  ]);
})();
