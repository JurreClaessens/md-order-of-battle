"use strict";

const Generations = {
  chosen: {},
  years: { land: "model", sea: "hull", air: "model", missile: "frame" },

  of(variant) {
    const { name } = Archive.hull(variant.design);
    const [, generation] = /^(\d\w\w(?:\/\d\w\w)?\+?) Gen/.exec(name) || [];
    if (generation) return `${generation} gen`;
    if (/_airframe_0$/.test(name)) return "Before 3rd gen";
    const [year] = /(?:19|20)\d\d/.exec(name) || [];
    return year ? `${year} ${this.years[Equipment.domain(variant.design)]}` : "Other";
  },

  rank(label) {
    if (label === "Other") return 9999;
    const [number, second] = label.match(/\d+/g).map(Number);
    if (!label.endsWith("gen")) return number;
    return (second ? (number + second) / 2 : number) + (label.includes("+") ? 0.5 : 0) - (label.startsWith("Before") ? 0.5 : 0);
  },

  cut(entries, domain) {
    const wanted = this.chosen[domain];
    return entries.filter((entry) => entry.domain === domain && (!wanted || this.of(entry.variant) === wanted));
  },

  choose(domain, label) {
    this.chosen[domain] = label;
    const main = document.getElementById("main");
    const name = main.querySelector("#design")?.dataset.generation;
    if (label && name !== label) history.replaceState(null, "", App.link({ design: "" }));
    return App.render();
  },

  controls(entries, domain) {
    const e = Archive.escape;
    const wanted = this.chosen[domain] || "";
    const items = entries.filter((entry) => entry.domain === domain);
    const counts = new Map(wanted ? [[wanted, 0]] : []);
    items.forEach(({ variant }) => counts.set(this.of(variant), (counts.get(this.of(variant)) || 0) + 1));
    if (counts.size < 2) return "";
    const rows = [["", "All", items.length], ...[...counts].sort(([a], [b]) => this.rank(a) - this.rank(b)).map(([label, count]) => [label, label, count])];
    const title = [...counts.keys()].some((label) => label.endsWith("gen")) ? "Generation" : "Year of design";
    const options = rows.map(([value, label, count]) => `<option value="${e(value)}" ${value === wanted ? "selected" : ""}>${e(label)} (${count})</option>`).join("");
    const buttons = rows.map(([value, label, count]) => `<button type="button" data-generation-pick="${e(value)}" aria-pressed="${value === wanted}" class="cursor-pointer border px-3 py-1 text-sm ${value === wanted ? "border-brass bg-plate" : "border-seam bg-deck hover:bg-plate"}">${e(label)} <span class="text-brass">${count}</span></button>`).join("");
    return `<div data-generations="${domain}" class="mb-4"><label class="block lg:hidden"><span class="mb-1 block text-sm text-dust">${title}</span><select data-generation-choose class="min-h-11 w-full border border-seam bg-deck px-3">${options}</select></label><div role="group" aria-label="${title}" class="hidden flex-wrap items-center gap-2 lg:flex"><span class="mr-1 text-sm text-dust">${title}</span>${buttons}</div></div>`;
  },

  empty(domain) {
    const label = Archive.escape(this.chosen[domain]);
    return `<p class="mb-8 text-dust">No ${label} designs here for this year. Pick another above, or choose All.</p>`;
  },

  listen(main) {
    const pick = (event, selector, read) => {
      const control = event.target.closest(selector);
      if (!control) return;
      const { generations: domain } = control.closest("[data-generations]").dataset;
      const value = read(control);
      this.choose(domain, value).then(() => {
        const again = [...main.querySelectorAll(selector)];
        (again.find((item) => read(item) === value) || again[0])?.focus({ preventScroll: true });
      });
    };
    main.addEventListener("click", (event) => pick(event, "[data-generation-pick]", (item) => item.dataset.generationPick));
    main.addEventListener("change", (event) => pick(event, "[data-generation-choose]", (item) => item.value));
  },
};
