"use strict";

const Members = {
  chosen: { nation: "", member: "" },
  joined: new Map(),

  lines: [
    ["tanks", "Main battle tanks", "Main battle tank"],
    ["cavalry", "Cavalry and light armour", "Reconnaissance vehicle"],
    ["ifv", "Infantry fighting vehicles", "Infantry fighting vehicle"],
    ["apc", "Armoured personnel carriers", "Armoured personnel carrier"],
    ["imv", "IMVs and MRAPs", "IMV or MRAP"],
    ["vehicles", "Utility vehicles and trucks", "Utility vehicle"],
    ["atgmcarriers", "Missile carriers", "Anti-tank missile carrier"],
    ["spg", "Self-propelled howitzers", "Self-propelled howitzer"],
    ["rockets", "Rocket artillery", "Multiple rocket launcher"],
    ["artillery", "Towed artillery", "Towed howitzer"],
    ["airdefence", "Ground-based air defence", "Air defence vehicle"],
    ["missiles", "Infantry missiles", "Portable missile"],
    ["attackhelo", "Attack helicopters", "Attack helicopter"],
    ["transporthelo", "Transport helicopters", "Transport helicopter"],
    ["fighters", "Fighters", "Fighter"],
    ["naval", "Carrier aircraft", "Carrier fighter"],
    ["strike", "Ground-attack aircraft", "Ground-attack aircraft"],
    ["trainer", "Trainers", "Armed trainer"],
    ["bombers", "Bombers", "Strategic bomber"],
    ["support", "Patrol, early warning and transport aircraft", "Support aircraft"],
    ["drones", "Armed and surveillance drones", "Unmanned aircraft"],
    ["carriers", "Carriers and amphibious ships", "Warship"],
    ["destroyers", "Destroyers and cruisers", "Warship"],
    ["frigates", "Frigates and corvettes", "Warship"],
    ["subs", "Submarines", "Submarine"],
    ["support-ships", "Supply and repair ships", "Warship"],
  ],

  same: { towed: "artillery", airforce: "fighters", navalfighters: "naval" },

  ships: [[/^carrier|^helicopter_operator/, "carriers"], [/destroyer|cruiser|battleship/, "destroyers"], [/submarine/, "subs"], [/^support_ship|^repair_ship/, "support-ships"], [/./, "frigates"]],

  ranks: ["In service", "Limited service", "Contracted", "Planned", "Projected", "Reserve"],

  budgets: {
    "very large": "Its members' combined defence budget is one of the largest in the world and pays for new designs in nearly every branch.",
    large: "Its members' defence budgets together pay for new designs in most branches.",
    medium: "Its members' defence budgets together pay for a fair number of new designs.",
    small: "Its members' defence budgets are small even together, so its new designs are simpler or built with a partner.",
  },

  place(line, variant) {
    if (Equipment.domain(variant.design) === "sea") return this.ships.find(([pattern]) => pattern.test(variant.design))[1];
    return this.same[line.id] || line.id;
  },

  rank(variant) {
    const at = this.ranks.indexOf(variant.status);
    return at < 0 ? this.ranks.length : at;
  },

  join(nation, kind) {
    const key = `${nation.id}/${kind}`;
    if (this.joined.has(key)) return this.joined.get(key);
    const lines = new Map(this.lines.map(([id, name, type]) => [id, { id, name, class: type, variants: [] }]));
    const found = new Map();
    const line = (source, variant) => {
      const id = this.place(source, variant);
      if (!lines.has(id)) lines.set(id, { id, name: source.name, class: source.class, variants: [] });
      return lines.get(id);
    };
    const keys = (home, variant) => [Equipment.slug(home, variant), `${variant.name}|${variant.design}`];
    nation.members.forEach((member) => Archive.nations.get(member)[kind].forEach((source) => source.variants.forEach((variant) => {
      const eras = variant.eras.filter((era) => nation.eras.includes(era));
      if (!eras.length || variant.status === "Retired") return;
      const home = line(source, variant);
      const names = keys(home, variant);
      const old = names.map((name) => found.get(name)).find(Boolean);
      if (!old) {
        const entry = { ...variant, eras, from: [member] };
        home.variants.push(entry);
        names.forEach((name) => found.set(name, entry));
        return;
      }
      const from = old.from.includes(member) ? old.from : [...old.from, member];
      const years = Archive.eras.filter((era) => old.eras.includes(era) || eras.includes(era));
      const better = this.rank(variant) < this.rank(old) && variant.design === old.design && variant.name === old.name;
      Object.assign(old, better ? variant : {}, { eras: years, from: better ? [member, ...from.filter((id) => id !== member)] : from });
    })));
    if (kind === "equipment") {
      nation.equipment.forEach((source) => {
        const own = source.variants.filter((variant) => !keys(line(source, variant), variant).some((name) => found.has(name)));
        own.reverse().forEach((variant) => line(source, variant).variants.unshift(variant));
      });
    }
    const order = Object.keys(Equipment.domains);
    const at = (item) => order.indexOf(Equipment.domain(item.variants[0].design));
    const result = [...lines.values()].filter((item) => item.variants.length).sort((a, b) => at(a) - at(b));
    this.joined.set(key, result);
    return result;
  },

  isNew(variant) {
    return Boolean(App.nation.members) && !variant.from;
  },

  belongs(variant, member) {
    return member === "own" ? !variant.from : variant.from?.includes(member);
  },

  pick(lines, eras) {
    const nation = App.nation.id;
    const { design } = App.state;
    if (this.chosen.nation !== nation) this.chosen = { nation, member: "" };
    const cut = () => lines.map((line) => ({ ...line, variants: line.variants.filter((variant) => this.belongs(variant, this.chosen.member)) }));
    if (!lines.some((line) => line.variants.some((variant) => this.belongs(variant, this.chosen.member)))) this.chosen.member = "";
    if (!this.chosen.member) return lines;
    const has = (list) => Equipment.entries(list, eras).some((entry) => entry.slug === design);
    if (design && has(lines) && !has(cut())) this.chosen.member = "";
    return this.chosen.member ? cut() : lines;
  },

  choose(member) {
    this.chosen = { nation: App.nation.id, member };
    history.replaceState(null, "", App.link({ design: "" }));
    return App.render();
  },

  select(lines, eras) {
    const e = Archive.escape;
    const variants = Equipment.entries(lines, eras).map((entry) => entry.variant);
    const row = (value, name) => {
      const count = value ? variants.filter((variant) => this.belongs(variant, value)).length : variants.length;
      return count || value === this.chosen.member ? `<option value="${e(value)}" ${value === this.chosen.member ? "selected" : ""}>${e(name)} (${count})</option>` : "";
    };
    const members = App.nation.members.map((id) => row(id, Archive.index.get(id).name)).join("");
    return `<label class="mb-5 block max-w-md"><span class="mb-1 block text-sm text-dust">Show designs from</span><select data-member class="min-h-11 w-full border border-seam bg-deck px-3">${row("", "Everything")}${row("own", `New for ${App.nation.name}`)}${members}</select></label>`;
  },

  render(nation, kind, eras) {
    const lines = this.join(nation, kind);
    if (!lines.length) return '<p class="text-dust">No cancelled or prototype designs recorded for these members.</p>';
    const shown = this.pick(lines, eras);
    return `${this.select(lines, eras)}${Equipment.list(shown, eras)}`;
  },

  origin(variant) {
    if (!variant.from) return "";
    const names = variant.from.map((id) => Archive.index.get(id).name);
    const listed = names.length > 8 ? [...names.slice(0, 7), `${names.length - 7} more members`] : names;
    const text = listed.length > 1 ? `${listed.slice(0, -1).join(", ")} and ${listed.at(-1)}` : listed[0];
    return `<p class="text-sm text-dust">From ${Archive.escape(text)}.</p>`;
  },
};
