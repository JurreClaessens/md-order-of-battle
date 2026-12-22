"use strict";

const Equipment = {
  groups: [
    ["Weapons", /armament|weapon|gun|rocket_module|missile|ammo|atgm|cannon|autocannon|bombs|torpedo|vls|battery|mortar|coax|point_defense/],
    ["Sensors and control", /fire_control|avionics|battlestation|radar|sonar|esm|tgp|cockpit/],
    ["Protection", /armor|smoke|countermeasures|stealth_shape|stealth_materials|redundant/],
    ["Power and mobility", /engine|jet|light_single|light_double|power_source|suspension|wingforms|thrust|refuel/],
    ["Fittings", /.*/],
  ],

  missileGroups: [
    ["Weapons", /_warhead$/],
    ["Sensors and control", /_guidance$/],
    ["Protection", /_countermeasures$|_reentry$/],
    ["Power and mobility", /_(motor|propulsion|booster)$/],
    ["Fittings", /.*/],
  ],

  group(category) {
    if (category.startsWith("sc_")) return this.missileGroups.find(([, pattern]) => pattern.test(category))[0];
    if (/stealth_(mr_)?weapons/.test(category)) return "Weapons";
    if (/tank_(heavy_|nera_|composite_)?armor|additional_armor|_armor_type/.test(category)) return "Protection";
    return this.groups.find(([, pattern]) => pattern.test(category))[0];
  },

  modules(variant) {
    const sorted = new Map(this.groups.map(([name]) => [name, []]));
    Object.entries(variant.modules).forEach(([slot, id]) => {
      sorted.get(this.group(Archive.module(id).category)).push([slot, id]);
    });
    return [...sorted].filter(([, items]) => items.length).map(([name, items]) => `<div class="bg-well p-3">
<h5 class="font-sign text-base text-line">${name}</h5>
<ul class="mt-2 space-y-2">${items.map(([slot, id]) => {
      const module = Archive.module(id);
      return `<li title="${Archive.escape(`Slot: ${slot}\nFrom ${module.mod}`)}"><p class="text-sm leading-snug">${Archive.escape(module.name)}</p><code class="block break-all text-[11px] leading-snug text-dust">${Archive.escape(id)}</code></li>`;
    }).join("")}</ul></div>`).join("");
  },

  origin(variant) {
    const { basis } = variant;
    if (variant.design.startsWith("sc_")) return "Loadout built by hand from the real missile's main features. The frame year is only a starting point: research unlocks newer frames, so you can move the same loadout up.";
    if (basis === "fixed") return "Fixed equipment in the game, so there is nothing to design.";
    if (basis === "mod") return "Loadout taken from Millennium Dawn's own design of this vehicle.";
    if (basis?.startsWith("adapted:")) return `Loadout based on the ${basis.slice(8)} design, the closest match.`;
    return "Loadout built by hand from the real vehicle's main features.";
  },

  variant(variant) {
    const e = (text) => Archive.escape(text);
    const hull = Archive.hull(variant.design);
    const parts = Object.keys(variant.modules).length;
    const years = variant.eras.length > 1 ? `${variant.eras[0]} to ${variant.eras.at(-1)}` : variant.eras[0];
    const loadout = parts ? `<details class="mt-3"><summary class="cursor-pointer text-sm text-line">Loadout, ${parts} modules</summary>
<div class="mt-2 grid gap-2 sm:grid-cols-2">${this.modules(variant)}</div></details>` : "";
    return `<li class="bg-well p-3">
<div class="flex flex-wrap items-baseline justify-between gap-x-4"><h4 class="font-sign text-xl leading-tight">${e(variant.name)}</h4><p class="text-sm">${Archive.status(variant.status)}</p></div>
<p class="text-sm text-dust">${e(variant.service)}. Shown for ${years}.</p>
${variant.note ? `<p class="mt-1 text-sm leading-relaxed">${e(variant.note)}</p>` : ""}
<p class="mt-2 text-sm">${e(variant.design.startsWith("sc_") || hull.role === hull.name ? hull.name : `${hull.role} on ${hull.name}`)} <code class="break-all text-xs text-dust">${e(variant.design)}</code></p>
<p class="text-xs text-dust">${e(this.origin(variant))}</p>
${loadout}
</li>`;
  },

  line(line, eras) {
    const at = (era) => line.variants.filter((v) => v.eras.includes(era));
    const steps = Archive.eras.map((era) => {
      const current = eras.length === 1 && eras[0] === era;
      const count = at(era).length;
      return `<li class="min-w-0 flex-1"><button type="button" data-era="${era}" ${current ? 'aria-current="true"' : ""} class="h-full w-full cursor-pointer border-t-4 px-2 py-2 text-left ${current ? "border-brass bg-plate" : "border-seam hover:bg-plate"}">
<span class="font-sign text-lg ${current ? "text-brass" : "text-dust"}">${era}</span>
<span class="block text-sm leading-snug">${count ? `${count} ${count === 1 ? "model" : "models"}` : "None"}</span></button></li>`;
    }).join("");
    const shown = line.variants.filter((v) => v.eras.some((era) => eras.includes(era)));
    const body = shown.length ? `<ul class="mt-4 grid gap-3 xl:grid-cols-2">${shown.map((v) => this.variant(v)).join("")}</ul>` : `<p class="mt-4 text-sm text-dust">None recorded for this year.</p>`;
    return `<article id="${Archive.escape(line.id)}" class="mb-8 bg-deck p-4 lg:p-5">
<div class="flex flex-wrap items-baseline justify-between gap-x-6"><h3 class="font-sign text-2xl leading-tight">${Archive.escape(line.name)}</h3><p class="text-dust">${Archive.escape(line.class)}</p></div>
<ol class="mt-3 grid grid-cols-2 gap-1 sm:flex">${steps}</ol>
${body}
</article>`;
  },

  list(lines, eras) {
    const index = lines.map((line) => {
      const count = line.variants.filter((v) => v.eras.some((era) => eras.includes(era))).length;
      return count ? [line.id, line.name, count] : null;
    }).filter(Boolean);
    return Archive.jumps("Jump to a type", index) + lines.map((line) => this.line(line, eras)).join("");
  },

  render(nation, eras) {
    return this.list(nation.equipment, eras);
  },
};

const Prototypes = {
  render(nation, eras) {
    if (!nation.prototypes?.length) return '<p class="text-dust">No cancelled or prototype designs recorded for this nation.</p>';
    return `<p class="mb-6 max-w-prose text-sm leading-relaxed">These never entered normal service with this nation. They are here for players who want to put them into production. Each sits in the years when that was a realistic choice.</p>${Equipment.list(nation.prototypes, eras)}`;
  },
};
