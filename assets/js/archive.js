"use strict";

const Archive = {
  eras: [2000, 2010, 2020, 2030],
  order: [],
  nations: new Map(),
  playset: null,

  setNations(ids) {
    this.order = ids;
  },

  addNation(nation) {
    this.nations.set(nation.id, nation);
  },

  setPlayset(playset) {
    this.playset = playset;
  },

  load(path) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = path;
      script.onload = resolve;
      script.onerror = () => reject(new Error(path));
      document.head.append(script);
    });
  },

  async start() {
    await Promise.all([this.load("data/nations.js"), this.load("data/playset.js")]);
    const results = await Promise.allSettled(this.order.map((id) => this.load(`data/nations/${id}.js`)));
    const failed = this.order.filter((id, i) => results[i].status === "rejected" || !this.nations.has(id));
    this.order = this.order.filter((id) => this.nations.has(id));
    return failed;
  },

  unit(id) {
    return this.playset.units[id] || { name: id, width: 0, manpower: 0, kind: "unknown", mod: "Missing from playset" };
  },

  module(id) {
    return this.playset.modules[id] || { name: id, category: "", mod: "Missing from playset" };
  },

  hull(design) {
    const match = /^(.+)_(\d+)$/.exec(design);
    const { equipment } = this.playset;
    if (!match) return { role: design, name: design };
    const role = equipment[match[1]];
    const base = role?.duplicateOf || match[1];
    const hull = equipment[`${base}_${match[2]}`];
    return { role: role?.name || hull?.name || design, name: hull?.name || design, year: hull?.year };
  },

  escape(text) {
    return String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  },

  jumps(label, items) {
    if (items.length < 2) return "";
    return `<nav aria-label="${label}" class="mb-6"><h3 class="font-sign text-base text-dust">${label}</h3><ul class="mt-2 flex flex-wrap gap-2">${items.map(([id, name, count]) => `<li><button type="button" data-jump="${this.escape(id)}" class="cursor-pointer border border-seam bg-deck px-3 py-1 text-sm hover:bg-plate">${this.escape(name)}${count ? ` <span class="text-brass">${count}</span>` : ""}</button></li>`).join("")}</ul></nav>`;
  },

  status(value) {
    const tone = value === "In service" ? "text-support" : "text-brass";
    return `<span class="${tone}">${this.escape(value)}</span>`;
  },
};
