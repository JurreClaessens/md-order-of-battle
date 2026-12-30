"use strict";

const Equipment = {
  key: "order-of-battle-done",
  branch: "",

  domains: { land: "Land", sea: "Sea", air: "Air", missile: "Missiles and drones" },

  vague: ["Missile", "Portable missile", "Cancelled or prototype", "Warship", "Support aircraft"],

  types: [
    [/^sc_sam/, "Surface-to-air missile"], [/^sc_cruise/, "Cruise or anti-ship missile"], [/^sc_ballistic/, "Ballistic missile"], [/^sc_hypersonic/, "Hypersonic missile"],
    [/^sc_nirbm/, "Intermediate-range nuclear missile"], [/^sc_nuclear/, "Strategic nuclear missile"], [/^sc_suicide/, "One-way attack drone"],
    [/^Anti_tank/, "Portable anti-tank missile"], [/^Anti_Air/, "Portable anti-aircraft missile"], [/^Heavy_Anti/, "Heavy anti-tank missile"],
    [/^medium_tank_destroyer/, "Light tank or reconnaissance vehicle"], [/^medium_tank_flame/, "Infantry fighting vehicle"], [/^medium_tank_artillery/, "Self-propelled howitzer"],
    [/^medium_tank_aa/, "Air defence vehicle"], [/^medium_tank_amphibious/, "Armoured personnel carrier"], [/^medium_tank_rocket/, "Multiple rocket launcher"], [/^medium_tank/, "Main battle tank"],
    [/^heavy_tank_amphibious/, "Transport helicopter"], [/^heavy_tank/, "Attack helicopter"],
    [/air_transport/, "Transport aircraft"], [/awacs/, "Early warning aircraft"], [/maritime_patrol/, "Maritime patrol aircraft"], [/scout/, "Reconnaissance aircraft"],
    [/suicide_airframe/, "Unmanned aircraft"], [/cas_airframe/, "Ground-attack aircraft"], [/airframe/, "Fighter"],
    [/^carrier/, "Aircraft carrier"], [/^helicopter_operator/, "Amphibious ship"], [/cruiser/, "Cruiser"], [/destroyer/, "Destroyer"], [/frigate/, "Frigate"], [/corvette/, "Corvette"], [/submarine/, "Submarine"], [/^support_ship/, "Supply ship"], [/^repair_ship/, "Repair ship"],
  ],

  type(line, variant) {
    if (!this.vague.includes(line.class)) return line.class;
    return this.types.find(([pattern]) => pattern.test(variant.design))?.[1] || line.class;
  },

  sections: {
    vehicle: [["Turret and weapons", /armament|turret|ammunition|reload/], ["Hull", /suspension|armor|engine/], ["Special equipment", /./]],
    helicopter: [["Weapons", /gun|mount/], ["Airframe", /layout|chassis|engine|armor/], ["Systems", /./]],
    plane: [["Weapons", /weapon|gun/], ["Airframe", /engine|avionics|wingform|cockpit/], ["Special equipment", /./]],
    missile: [["Missile", /weapon|engine|avionics|wingform/], ["Special equipment", /./]],
    ship: [["Front to rear", /^(front|mid|rear)_/], ["Fixed slots", /./]],
  },

  marks() {
    try {
      return JSON.parse(localStorage.getItem(this.key)) || {};
    } catch {
      return {};
    }
  },

  mark(id, value) {
    const marks = this.marks();
    if (value) marks[id] = 1;
    else delete marks[id];
    try {
      localStorage.setItem(this.key, JSON.stringify(marks));
    } catch {
      return;
    }
  },

  slug(line, variant) {
    const name = variant.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/ł/g, "l").replace(/\+/g, " plus").toLowerCase();
    return `${line.id}.${name.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  },

  domain(design) {
    return design.startsWith("heavy_tank") ? "air" : Design.domain(design);
  },

  kind(design) {
    if (design.startsWith("heavy_tank")) return "helicopter";
    return { land: "vehicle", air: "plane", sea: "ship", missile: "missile" }[Design.domain(design)];
  },

  entries(lines, eras) {
    return lines.flatMap((line) => line.variants
      .filter((variant) => variant.eras.some((era) => eras.includes(era)))
      .map((variant) => ({ line, variant, slug: this.slug(line, variant), domain: this.domain(variant.design) })));
  },

  choose(entries, slug) {
    const line = slug?.split(".")[0];
    return entries.find((e) => e.slug === slug) || entries.find((e) => e.line.id === line) || entries.find((e) => e.domain === this.branch) || entries[0];
  },

  slots(variant) {
    const { hull } = Design.split(variant.design);
    const opened = new Set(Object.values(variant.modules).flatMap((id) => Object.keys(Archive.module(id).opens || {})));
    const sections = this.sections[this.kind(variant.design)];
    const sorted = new Map(sections.map(([name]) => [name, []]));
    Object.entries(Design.slots(hull)).forEach(([slot, body]) => {
      const [name] = sections.find(([, pattern]) => pattern.test(slot));
      sorted.get(name).push([slot, variant.modules[slot], body.categories.length > 0 || opened.has(slot)]);
    });
    return [...sorted].filter(([, slots]) => slots.length);
  },

  tile([slot, id, open]) {
    const e = Archive.escape;
    const title = e(Archive.playset.slotTitles[slot] || slot);
    if (id) {
      return `<li title="${e(id)}" class="min-w-0 border border-seam bg-plate px-3 py-2"><span class="block text-xs leading-snug text-dust">${title}</span><b class="block text-[15px] font-semibold leading-snug">${e(Archive.module(id).name)}</b></li>`;
    }
    return `<li class="min-w-0 border border-dashed border-seam px-3 py-2"><span class="block text-xs leading-snug text-dust">${title}</span><span class="block text-[15px] leading-snug text-dust">${open ? "Leave empty" : "Locked by this loadout"}</span></li>`;
  },

  loadout(variant) {
    return this.slots(variant).map(([name, slots]) => `<h4 class="mb-2 mt-5 font-sign text-lg text-line">${name}</h4><ul class="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4">${slots.map((slot) => this.tile(slot)).join("")}</ul>`).join("");
  },

  origin(variant) {
    const { basis } = variant;
    if (variant.design.startsWith("sc_")) return "Loadout built by hand from the real missile's main features. The frame year is only a starting point: research unlocks newer frames, so you can move the same loadout up.";
    if (basis === "fixed") return "Fixed equipment in the game, so there is nothing to design. Research it and put it into production.";
    if (basis === "mod") return "Loadout taken from Millennium Dawn's own design of this vehicle.";
    if (basis?.startsWith("adapted:")) return `Loadout based on the ${basis.slice(8)} design, the closest match.`;
    return "Loadout built by hand from the real vehicle's main features.";
  },

  notes(variant) {
    const hull = Archive.hull(variant.design);
    const years = variant.eras.length > 1 ? `${variant.eras[0]} to ${variant.eras.at(-1)}` : variant.eras[0];
    const missions = Design.missions(variant);
    const newest = Object.values(variant.modules).map((id) => Archive.module(id)).filter((m) => m.techYear).sort((a, b) => b.techYear - a.techYear)[0];
    const name = (mission) => Design.missionNames[mission] || mission.replaceAll("_", " ");
    return [
      `Shown for ${years}.`,
      Object.keys(variant.modules).length && hull.role !== hull.name && !variant.design.startsWith("sc_") ? `The game should list it as "${hull.role}".` : "",
      missions.length ? `Missions: ${missions.map(name).join(", ")}.${missions.length > 1 ? ` The stats above are for ${name(Design.mission(variant))}.` : ""}` : "",
      newest ? `Newest part: ${newest.name}, researched from ${newest.techYear}.` : "",
      this.origin(variant),
    ].filter(Boolean);
  },

  ids(variant) {
    const e = Archive.escape;
    const rows = [["Design", variant.design], ...Object.entries(variant.modules).map(([slot, id]) => [Archive.playset.slotTitles[slot] || slot, id])];
    return `<details class="mt-5"><summary class="cursor-pointer text-sm text-line">Game IDs</summary><dl class="mt-2 grid gap-x-6 gap-y-1 text-xs sm:grid-cols-2">${rows.map(([label, id]) => `<div class="min-w-0"><dt class="inline text-dust">${e(label)}</dt> <dd class="inline"><code class="break-all">${e(id)}</code></dd></div>`).join("")}</dl></details>`;
  },

  credit(game) {
    const e = Archive.escape;
    const link = (url, label) => `<a href="${url}" rel="noopener" target="_blank" class="text-line underline">${label}</a>`;
    const mod = Archive.playset.mods.find((item) => item.name === game.mod);
    const source = mod ? link(Archive.workshop(mod.id), e(mod.name)) : `${link("https://github.com/MillenniumDawn/Millennium-Dawn", "Millennium Dawn on GitHub")} (${link("https://millenniumdawn.github.io/Millennium-Dawn/", "website")})`;
    return `Game picture${game.shows ? ` of the ${e(game.shows)}` : ""} from ${source}, used with permission.`;
  },

  acknowledge(photo) {
    const e = Archive.escape;
    const licence = photo.terms ? `<a href="${e(photo.terms)}" rel="license noopener" target="_blank" class="text-line underline">${e(photo.licence)}</a>` : e(photo.licence);
    return `${photo.shows ? `<b class="font-semibold text-paper">${e(photo.shows)}.</b> ` : ""}${/artwork|drawing/i.test(photo.shows || "") ? "Image" : "Photo"} by ${e(photo.author)}, <a href="${e(photo.page)}" rel="noopener" target="_blank" class="text-line underline">source</a>, ${licence}. Resized.`;
  },

  slides(variant) {
    const e = Archive.escape;
    const photo = Archive.photo(variant);
    return [
      ...Archive.games(variant).map((game) => [`<div class="blueprint h-full p-4"><img src="assets/game/${e(game.file)}" alt="${e(game.shows || variant.name)}" loading="lazy" class="h-full w-full object-contain"></div>`, this.credit(game)]),
      ...(photo ? [[`<img src="assets/photos/${e(photo.file)}" alt="${e(photo.shows || variant.name)}" loading="lazy" decoding="async" class="h-full w-full bg-well object-contain">`, this.acknowledge(photo)]] : []),
    ];
  },

  picture(variant) {
    const e = Archive.escape;
    const own = Pictures.url(variant);
    if (own) return `<figure class="mt-4"><img src="${own}" alt="${e(variant.name)}" class="max-h-96 w-full bg-well object-contain"><figcaption class="mt-1 text-xs text-dust">Your own picture.</figcaption></figure>`;
    const slides = this.slides(variant);
    if (!slides.length) {
      return `<figure class="mt-4"><div class="blueprint h-40 p-4 sm:h-52">${Silhouette.draw(variant)}</div><figcaption class="mt-1 text-xs text-dust">${variant.status === "Fictional" ? "Drawing. This design is fictional." : Archive.photos.files.length ? "Drawing. No free photo found." : "Drawing."}</figcaption></figure>`;
    }
    const many = slides.length > 1;
    const height = Archive.games(variant).length ? (many ? "h-48 sm:h-72" : "h-40 sm:h-52") : "h-64 sm:h-96";
    const figures = slides.map(([image, credit], i) => `<figure data-slide ${i ? "hidden" : ""}><div class="${height}">${image}</div><figcaption class="mt-1 text-xs leading-relaxed text-dust">${credit}</figcaption></figure>`).join("");
    if (!many) return `<div class="mt-4">${figures}</div>`;
    const button = (step, label) => `<button type="button" data-turn="${step}" class="min-h-11 cursor-pointer border border-seam bg-deck px-4 font-sign text-base leading-tight hover:bg-plate">${label}</button>`;
    return `<section data-slides aria-label="Pictures of the ${e(variant.name)}" class="mt-4">${figures}<div class="mt-2 flex items-center gap-3">${button(-1, "Previous picture")}${button(1, "Next picture")}<p data-count aria-live="polite" class="text-sm text-dust">1 of ${slides.length}</p></div></section>`;
  },

  turn(button) {
    const box = button.closest("[data-slides]");
    const slides = [...box.querySelectorAll("[data-slide]")];
    const now = slides.findIndex((slide) => !slide.hidden);
    const next = (now + Number(button.dataset.turn) + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== next; });
    box.querySelector("[data-count]").textContent = `${next + 1} of ${slides.length}`;
  },

  thumb(variant) {
    const own = Pictures.url(variant);
    if (own) return `<img src="${own}" alt="" decoding="async" class="h-full w-full object-cover">`;
    const [game] = Archive.games(variant);
    if (game) return `<img src="assets/game/${Archive.escape(game.file)}" alt="" loading="lazy" decoding="async" class="h-full w-full object-contain">`;
    const photo = Archive.photo(variant);
    return photo ? `<img src="assets/photos/${Archive.escape(photo.file)}" alt="" loading="lazy" decoding="async" class="h-full w-full object-cover">` : Silhouette.draw(variant);
  },

  sheet(entries, entry, id) {
    const e = Archive.escape;
    const { line, variant } = entry;
    const at = entries.indexOf(entry);
    const done = Boolean(this.marks()[id]);
    const button = "min-h-11 cursor-pointer border border-seam px-4 py-2 font-sign text-lg leading-tight disabled:cursor-default disabled:opacity-40";
    return `<article id="design" data-generation="${e(Generations.of(variant))}" tabindex="-1" class="min-w-0 scroll-mt-20 border border-seam bg-deck p-4 outline-none lg:p-6">
<div class="flex flex-wrap items-baseline justify-between gap-x-6"><h3 class="font-sign text-3xl leading-tight">${e(variant.name)}</h3><p>${Archive.status(variant.status)}</p></div>
<p class="text-sm text-dust">${e(this.type(line, variant))}. ${variant.from?.length > 1 ? `${e(Archive.index.get(variant.from[0]).name)}: ` : ""}${e(variant.service)}.</p>${Members.origin(variant)}
<p class="mt-3">${Object.keys(variant.modules).length ? "Start from" : "Produce"}: <b class="font-semibold text-brass">${e(Archive.hull(variant.design).name)}</b></p>
${variant.note ? `<p class="mt-2 max-w-prose leading-relaxed">${e(variant.note)}</p>` : ""}
${this.picture(variant)}
${Pictures.controls(variant, this.type(line, variant), App.nation.fiction && !variant.from)}
${Object.keys(variant.modules).length ? this.loadout(variant) : ""}
<h4 class="mb-2 mt-6 font-sign text-lg text-line">What you should see</h4>
<dl class="grid grid-cols-[repeat(auto-fill,minmax(8.25rem,1fr))] gap-x-4 gap-y-3">${Design.sheet(variant).map(([label, value]) => `<div class="border-t border-seam pt-1"><dt class="text-xs text-dust">${label}</dt><dd class="font-sign text-xl leading-tight">${value}</dd></div>`).join("")}</dl>
<h4 class="mb-2 mt-6 font-sign text-lg text-line">Notes</h4>
<ul class="max-w-prose list-disc space-y-1 pl-5 text-sm leading-relaxed">${this.notes(variant).map((note) => `<li>${e(note)}</li>`).join("")}</ul>
${this.ids(variant)}
<div class="mt-6 flex flex-wrap gap-2"><button type="button" data-done="${e(id)}" aria-pressed="${done}" class="${button} ${done ? "bg-plate" : "bg-brass text-hull"}">${done ? "Mark as not done" : "Done, next design"}</button>
<button type="button" data-open="${entries[at - 1]?.slug || ""}" ${at > 0 ? "" : "disabled"} class="${button} bg-deck hover:bg-plate">Previous</button>
<button type="button" data-open="${entries[at + 1]?.slug || ""}" ${at < entries.length - 1 ? "" : "disabled"} class="${button} bg-deck hover:bg-plate">Next</button></div>
</article>`;
  },

  groups(entries) {
    const groups = new Map();
    entries.forEach((entry) => {
      if (!groups.has(entry.line)) groups.set(entry.line, []);
      groups.get(entry.line).push(entry);
    });
    return [...groups];
  },

  picker(entries, current, prefix) {
    const e = Archive.escape;
    const marks = this.marks();
    const groups = this.groups(entries);
    const list = groups.map(([line, items]) => `<li><h4 class="sticky top-0 z-[1] bg-hull px-3 py-1.5 font-sign text-base text-dust">${e(line.name)}</h4><ul>${items.map((item) => {
      const active = item === current;
      return `<li><a href="${App.link({ design: item.slug })}" data-pick ${active ? 'aria-current="true"' : ""} class="flex min-h-12 items-center gap-3 border-l-4 px-3 py-1.5 ${active ? "border-brass bg-plate" : "border-transparent hover:bg-deck"}"><span class="h-10 w-16 shrink-0">${this.thumb(item.variant)}</span><span class="min-w-0 flex-1"><span class="block text-sm leading-snug">${e(item.variant.name)}</span><span class="block text-xs leading-snug text-dust">${e(this.type(line, item.variant))}</span></span>${marks[prefix + item.slug] ? '<span class="text-xs text-support">Done</span>' : Members.isNew(item.variant) ? '<span class="text-xs text-brass">New</span>' : ""}</a></li>`;
    }).join("")}</ul></li>`).join("");
    const options = groups.map(([line, items]) => `<optgroup label="${e(line.name)}">${items.map((item) => `<option value="${item.slug}" ${item === current ? "selected" : ""}>${e(item.variant.name)}${marks[prefix + item.slug] ? " (done)" : Members.isNew(item.variant) ? " (new)" : ""}</option>`).join("")}</optgroup>`).join("");
    return `<div class="min-w-0"><label class="lg:hidden"><span class="mb-1 block text-sm text-dust">Design</span><select data-choose class="mb-4 min-h-11 w-full border border-seam bg-deck px-3">${options}</select></label>
<nav aria-label="Designs" class="hidden lg:block"><ul id="designs" class="scroller sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto overscroll-contain">${list}</ul></nav></div>`;
  },

  tabs(entries, open) {
    return `<nav aria-label="Branch" class="mb-4 flex flex-wrap gap-2">${Object.entries(this.domains).map(([domain, label]) => {
      const items = entries.filter((entry) => entry.domain === domain);
      if (!items.length) return "";
      const active = domain === open;
      return `<a href="${App.link({ design: active ? App.state.design : (Generations.cut(items, domain)[0] || items[0]).slug })}" ${active ? 'aria-current="true"' : ""} class="border px-3 py-1.5 font-sign text-lg leading-tight ${active ? "border-brass bg-plate" : "border-seam bg-deck hover:bg-plate"}">${label} <span class="text-brass">${items.length}</span></a>`;
    }).join("")}</nav>`;
  },

  list(lines, eras) {
    const entries = this.entries(lines, eras);
    if (!entries.length) return '<p class="text-dust">Nothing recorded for this year. Pick another year above.</p>';
    const near = this.choose(entries, App.state.design);
    const { domain } = near;
    this.branch = domain;
    if (near.slug === App.state.design && !Generations.cut([near], domain).length) Generations.chosen[domain] = "";
    const shown = Generations.cut(entries, domain);
    const controls = `${this.tabs(entries, domain)}${Generations.controls(entries, domain)}`;
    if (!shown.length) return `${controls}${Generations.empty(domain)}`;
    const current = shown.includes(near) ? near : shown.find((entry) => entry.line === near.line) || shown[0];
    const prefix = `${App.nation.id}/${App.state.view}/`;
    return `${controls}<div class="mb-8 grid items-start gap-x-6 lg:grid-cols-[17rem_minmax(0,1fr)]">${this.picker(shown, current, prefix)}${this.sheet(shown, current, prefix + current.slug)}</div>`;
  },

  render(nation, eras) {
    if (nation.members) return `<p class="mb-5 max-w-prose text-sm leading-relaxed">This state keeps the equipment of its members, each with its real loadout. ${Members.budgets[nation.budget]} Those are marked New and are made up. The expected stats leave out national bonuses, upgrades and doctrine.</p>${Members.render(nation, "equipment", eras)}`;
    return `<p class="mb-5 max-w-prose text-sm leading-relaxed">Copy each design into the game's designer slot by slot. The expected stats leave out national bonuses, upgrades and doctrine.</p>${this.list(nation.equipment, eras)}`;
  },
};

const Prototypes = {
  render(nation, eras) {
    if (nation.members) return `<p class="mb-5 max-w-prose text-sm leading-relaxed">Cancelled, planned and competing designs from the member nations. A larger state could pay to finish them. The expected stats leave out national bonuses, upgrades and doctrine.</p>${Members.render(nation, "prototypes", eras)}`;
    if (nation.fiction) return '<p class="text-dust">Everything in this timeline is under Equipment.</p>';
    if (!nation.prototypes?.length) return '<p class="text-dust">No cancelled or prototype designs recorded for this nation.</p>';
    return `<p class="mb-5 max-w-prose text-sm leading-relaxed">These never entered normal service with this nation. They are here for players who want to put them into production. Each sits in the years when that was a realistic choice. The expected stats leave out national bonuses, upgrades and doctrine.</p>${Equipment.list(nation.prototypes, eras)}`;
  },
};

const Others = {
  render(nation, eras) {
    const lines = Archive.others.get(App.state.nation) || [];
    if (!lines.length) return '<p class="text-dust">Nothing here for this nation. No older equipment is recorded, and everything the mods have a picture of is under Equipment, Prototypes or Alt-history.</p>';
    return `<p class="mb-5 max-w-prose text-sm leading-relaxed">Older equipment and vehicles that fit no other tab. "Retired before 2000" really served with this nation but was gone by the start of the game. A decade, such as the 1960s, means the exact year is not confirmed. "Not in service" is a real vehicle this nation never used. "Fictional" has no real counterpart that we found, so its loadout is a best guess. The expected stats leave out national bonuses, upgrades and doctrine.</p>${Equipment.list(lines, eras)}`;
  },
};
