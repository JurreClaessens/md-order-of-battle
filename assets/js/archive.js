"use strict";

const Archive = {
  eras: [2000, 2010, 2020, 2030],
  index: new Map(),
  nations: new Map(),
  others: new Map(),
  playset: null,
  photos: { names: {}, files: [] },
  art: { names: {}, files: [] },

  setNations(nations) {
    nations.forEach((item) => this.index.set(item.id, { group: "Nations", ...item }));
  },

  setFormables(formables) {
    formables.forEach((item) => this.index.set(item.id, { group: "Formables", fiction: true, ...item }));
  },

  addNation(nation) {
    this.nations.set(nation.id, nation);
  },

  addOther(id, lines) {
    this.others.set(id, lines);
  },

  setPlayset(playset) {
    this.playset = playset;
  },

  setPhotos(photos) {
    this.photos = photos;
  },

  setGame(art) {
    this.art = art;
  },

  workshop(id) {
    return `https://steamcommunity.com/sharedfiles/filedetails/?id=${id}`;
  },

  owners({ name, design, from }) {
    return (from || [App.nation.id.replace(/-alt$/, "")]).map((id) => `${id}/${name}|${design}`);
  },

  owned(variant) {
    return this.owners(variant)[0];
  },

  games(variant) {
    const { names, files } = this.art;
    const own = this.owners(variant).flatMap((key) => names[key] ?? []);
    const found = own.length ? own : [names[`${variant.name}|${variant.design}`] ?? []].flat();
    return [...new Set(found)].map((i) => files[i]);
  },

  photo(variant) {
    const { names, files } = this.photos;
    const { name, design } = variant;
    const own = this.owners(variant).find((key) => key in names);
    return files[names[own] ?? names[`${name}|${design}`] ?? names[name]] || null;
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
    await Promise.all(["data/photos.js", "data/game.js"].map((path) => this.load(path).catch(() => null)));
  },

  file(id, alt) {
    if (alt) return `data/alternates/${id}.js`;
    return `data/${this.index.get(id).group === "Formables" ? "formables" : "nations"}/${id}.js`;
  },

  async open(id, alt) {
    const key = alt ? `${id}-alt` : id;
    if (!this.nations.has(key)) await this.load(this.file(id, alt));
    if (!this.nations.has(key)) throw new Error(this.file(id, alt));
    return this.nations.get(key);
  },

  async openMembers(id) {
    const members = this.nations.get(id).members || [];
    await Promise.all(members.map((member) => this.open(member)));
  },

  async openOther(id) {
    if (!this.index.get(id).other) return [];
    if (!this.others.has(id)) await this.load(`data/others/${id}.js`);
    return this.others.get(id) || [];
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
