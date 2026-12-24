"use strict";

const Divisions = {
  rows: 5,
  columns: 5,
  imagined: '<p class="mb-6 max-w-prose text-sm leading-relaxed">Each template is a whole division or brigade. A column is one regiment or battalion, and each tile is one block of the game’s designer.</p>',
  scale: '<p class="mb-6 max-w-prose text-sm leading-relaxed">Each template is one brigade or regiment, and the note says how many copies make a full division. A column is one real battalion, or a battalion-sized regiment. Each tile in it is one real company, squadron or battery. The game calls these units battalions, but gives them only 120 to 200 men, the size of a company.</p><p class="mb-6 max-w-prose text-sm leading-relaxed">Motorized Infantry rides in trucks and unprotected utility vehicles. Heavy Motorized Infantry rides in IMVs and MRAPs, and its counter has two wheels at the bottom. Infantry in larger armoured carriers is mechanised. Some countries have ordinary trucks in the game’s IMV / MRAP line, or IMVs in the utility line, so the choice also follows each country’s research tree. Airborne and marine infantry have no heavy version.</p>',

  tile(id, kind) {
    return `<div class="min-w-0">${Symbols.counter(id, kind)}<div class="mt-1 text-center text-[11px] tracking-tight leading-tight text-dust">${Archive.escape(Archive.unit(id).name)}</div></div>`;
  },

  empty() {
    return '<div aria-hidden="true" class="mt-[20%] h-9 border border-dashed border-seam/60"></div>';
  },

  support(ids) {
    const slots = [...ids.map((id) => this.tile(id, "support"))];
    if (slots.length % 2) slots.push(this.empty());
    return `<section class="bg-well p-3">
<h4 class="font-sign text-base text-support">Support companies</h4>
<div class="mt-2 grid grid-cols-3 gap-x-2 gap-y-3 sm:grid-cols-6 xl:grid-cols-2">${slots.join("")}</div>
</section>`;
  },

  column(column) {
    const depth = Array.from({ length: this.rows }, (_, i) =>
      column.battalions[i] ? this.tile(column.battalions[i], "battalion") : this.empty()
    );
    const regimental = column.regimental || [];
    const attached = Array.from({ length: 2 }, (_, i) =>
      regimental[i] ? this.tile(regimental[i], "regimental") : this.empty()
    );
    return `<div class="grid grid-rows-subgrid content-start gap-y-2 [grid-row:1/-1]">
<h5 class="self-end pb-1 text-center text-xs leading-tight">${Archive.escape(column.label)}</h5>
${depth.join("")}
<div class="border-t border-seam"></div>
${attached.join("")}
</div>`;
  },

  combat(columns) {
    const filled = columns.map((column) => this.column(column)).join("");
    const spare = Array.from({ length: this.columns - columns.length }, () => this.column({ label: "", battalions: [] })).join("");
    return `<section class="min-w-0 overflow-x-auto bg-well p-3">
<div class="flex min-w-[30rem] flex-wrap items-baseline justify-between gap-x-4">
<h4 class="font-sign text-base text-line">Combat companies, one battalion or regiment per column</h4>
<p class="text-xs text-regimental">Regimental support sits below the line</p>
</div>
<div class="mt-2 grid min-w-[30rem] grid-cols-5 grid-rows-[repeat(9,auto)] gap-x-3 gap-y-2">${filled}${spare}</div>
</section>`;
  },

  totals(division) {
    const line = division.columns.flatMap((c) => c.battalions);
    const attached = division.columns.flatMap((c) => c.regimental || []);
    const all = [...line, ...attached, ...division.support].map((id) => Archive.unit(id));
    const width = all.reduce((sum, unit) => sum + unit.width, 0);
    const manpower = all.reduce((sum, unit) => sum + unit.manpower, 0);
    return { width: Math.round(width * 10) / 10, manpower, line: line.length, attached: attached.length };
  },

  facts(division) {
    const totals = this.totals(division);
    const rows = [
      ["Combat width", division.targetWidth],
      ["Combat units", totals.line],
      ["Support units", `${division.support.length} of 16`],
      ["Regimental units", totals.attached],
      ["Manpower", totals.manpower.toLocaleString("en-GB")],
    ];
    const list = rows.map(([label, value]) => `<div class="flex items-baseline justify-between gap-4 border-b border-seam/60 py-1.5"><dt class="text-sm text-dust">${label}</dt><dd class="font-sign text-xl text-brass">${value}</dd></div>`).join("");
    const drift = totals.width === division.targetWidth ? "" : `<p class="mt-2 text-sm text-alert">The units add up to ${totals.width} width, not ${division.targetWidth}. Check this template against the playset.</p>`;
    return `<dl>${list}</dl>${drift}`;
  },

  recipe(division) {
    const count = (ids) => {
      const tally = new Map();
      ids.forEach((id) => tally.set(id, (tally.get(id) || 0) + 1));
      return [...tally].map(([id, n]) => `<li><span class="text-brass">${n}×</span> ${Archive.escape(Archive.unit(id).name)} <code class="break-all text-dust">${Archive.escape(id)}</code></li>`).join("");
    };
    const block = (title, ids) => ids.length ? `<div><h5 class="font-sign text-base">${title}</h5><ul class="mt-1 space-y-1">${count(ids)}</ul></div>` : "";
    return `<details class="mt-4 border-t border-seam pt-3">
<summary class="cursor-pointer text-sm text-line">Unit IDs for the template file</summary>
<div class="mt-3 grid gap-5 text-sm md:grid-cols-3">
${block("Combat", division.columns.flatMap((c) => c.battalions))}
${block("Regimental", division.columns.flatMap((c) => c.regimental || []))}
${block("Support", division.support)}
</div>
</details>`;
  },

  card(division) {
    const e = (text) => Archive.escape(text);
    return `<article id="${e(division.id)}" class="mb-8 bg-deck p-4 lg:p-5">
<div class="flex flex-wrap items-start justify-between gap-x-8 gap-y-1">
<div><h3 class="font-sign text-2xl leading-tight">${e(division.name)}</h3><p class="text-dust">${e(division.designation)}</p></div>
<div class="text-sm sm:text-right"><p><span class="text-line">${e(division.type)}</span></p><p>${e(division.role)}</p><p>${Archive.status(division.status)}</p></div>
</div>
<div class="mt-4 grid gap-3 xl:grid-cols-[13rem_minmax(0,1fr)_16rem]">
${this.support(division.support)}
${this.combat(division.columns)}
<div class="xl:px-2">${this.facts(division)}<p class="mt-4 max-w-prose text-sm leading-relaxed">${e(division.note)}</p></div>
</div>
${this.recipe(division)}
</article>`;
  },

  render(nation, eras) {
    return eras.map((era) => {
      const listed = nation.divisions.filter((d) => d.era === era);
      const fielded = listed.filter((d) => d.type !== "Experimental");
      const trials = listed.filter((d) => d.type === "Experimental");
      const cards = (items) => items.map((d) => this.card(d)).join("");
      const jumps = Archive.jumps(`Jump to a formation, ${era}`, listed.map((d) => [d.id, `${d.type}: ${d.name}`]));
      const extra = trials.length ? `<h3 class="font-sign text-2xl text-brass">Experimental formations, ${era}</h3><p class="mb-6 mt-1 max-w-prose text-sm leading-relaxed">Real formations that armies tested or planned. They were not standard units in this year.</p>${cards(trials)}` : "";
      return `<section><h2 class="mb-3 font-sign text-3xl text-brass">${era}</h2>${App.nation.fiction ? this.imagined : this.scale}${jumps}${cards(fielded) || '<p class="mb-8 text-dust">No division template recorded for this year.</p>'}${extra}</section>`;
    }).join("");
  },
};
