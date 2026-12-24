"use strict";

const App = {
  state: { nation: "", alt: false, era: "2000", view: "divisions", design: "" },
  nation: null,
  focus: "",
  home: "usa",
  views: { home: "Home", divisions: "Divisions", equipment: "Equipment", prototypes: "Prototypes", other: "Other", playset: "Playset", suggestions: "Suggestions" },
  general: { home: () => Home.render(), playset: () => PlaysetView.render(), suggestions: () => Suggestions.render() },

  read() {
    const [key, era, view, design] = location.hash.slice(1).split("/");
    const id = (key || "").replace(/-alt$/, "");
    const nation = Archive.index.has(id) ? id : this.home;
    this.state = {
      nation,
      alt: key === `${nation}-alt` && Boolean(Archive.index.get(nation).alt),
      era: era === "all" || Archive.eras.includes(Number(era)) ? era : "2000",
      view: Object.hasOwn(this.views, view) ? view : key ? "divisions" : "home",
      design: /^[\w.-]+$/.test(design || "") ? design : "",
    };
  },

  link(change) {
    const kept = "nation" in change || "view" in change || "alt" in change ? { design: "" } : {};
    const next = { ...this.state, ...kept, ...change };
    const alt = next.alt && Archive.index.get(next.nation)?.alt;
    return `#${next.nation}${alt ? "-alt" : ""}/${next.era}/${next.view}${next.design ? `/${next.design}` : ""}`;
  },

  segment(label, items, current, key) {
    return `<nav aria-label="${label}" class="flex flex-wrap gap-y-1 pl-px">${items.map(([value, text]) => {
      const active = value === current;
      return `<a href="${this.link({ [key]: value })}" ${active ? 'aria-current="true"' : ""} class="-ml-px border border-seam px-3 py-1.5 font-sign text-lg leading-tight ${active ? "bg-brass text-hull" : "bg-deck text-paper hover:bg-plate"}">${text}</a>`;
    }).join("")}</nav>`;
  },

  groups() {
    const groups = new Map();
    Archive.index.forEach((item) => groups.set(item.group, [...(groups.get(item.group) || []), item]));
    return [...groups];
  },

  nations() {
    const e = Archive.escape;
    const general = this.state.view in this.general;
    const view = general ? "divisions" : this.state.view;
    const picked = (item) => item.id === this.state.nation && !general;
    const options = this.groups().map(([group, items]) => `<optgroup label="${group}">${items.map((item) => `<option value="${this.link({ nation: item.id, view })}" ${item.id === this.state.nation ? "selected" : ""}>${e(item.name)}</option>`).join("")}</optgroup>`).join("");
    const list = this.groups().map(([group, items]) => `<section data-group class="mb-3"><h2 class="px-4 py-1 font-sign text-base text-dust">${group}</h2><ul>${items.map((item) => `<li data-name="${e(`${item.name} ${item.tag}`.toLowerCase())}"><a href="${this.link({ nation: item.id, view })}" ${picked(item) ? 'aria-current="page"' : ""} class="flex items-baseline justify-between gap-3 border-l-4 px-3 py-1.5 leading-tight ${picked(item) ? "border-brass bg-plate" : "border-transparent hover:bg-plate"}"><span>${e(item.name)}</span><span class="font-sign text-sm text-dust">${e(item.tag)}</span></a></li>`).join("")}</ul></section>`).join("");
    return `<label class="block px-4 pb-3 lg:hidden"><span class="mb-1 block text-sm text-dust">Nation</span><select data-nation class="min-h-11 w-full border border-seam bg-hull px-3">${options}</select></label><div class="hidden lg:block">${list}</div>`;
  },

  find(text) {
    const wanted = text.trim().toLowerCase();
    document.querySelectorAll("#nations [data-group]").forEach((group) => {
      const items = [...group.querySelectorAll("[data-name]")];
      items.forEach((item) => { item.hidden = !item.dataset.name.includes(wanted); });
      group.hidden = items.every((item) => item.hidden);
    });
  },

  filters() {
    const eras = [...Archive.eras.map((era) => [String(era), era]), ["all", "All"]];
    const years = this.state.view in this.general ? "" : this.segment("Era", eras, this.state.era, "era");
    return years + this.segment("Category", Object.entries(this.views), this.state.view, "view");
  },

  sources(nation) {
    if (!nation.sources?.length) return "";
    return `<footer class="border-t border-seam pt-4 text-sm"><h2 class="font-sign text-xl">Recent sources</h2><ul class="mt-2 space-y-1">${nation.sources.map((s) => `<li><a class="text-line underline underline-offset-2" href="${Archive.escape(s.url)}" target="_blank" rel="noopener noreferrer">${Archive.escape(s.title)}</a></li>`).join("")}</ul></footer>`;
  },

  history() {
    const item = Archive.index.get(this.state.nation);
    if (!item.alt) return "";
    return `<div class="mt-4">${this.segment("History", [[false, "Real history"], [true, "Alt-history"]], this.state.alt, "alt")}</div>`;
  },

  body() {
    const general = this.general[this.state.view];
    if (general) return general();
    const { nation } = this;
    const e = Archive.escape;
    const eras = this.state.era === "all" ? Archive.eras : [Number(this.state.era)];
    const view = { divisions: Divisions, equipment: Equipment, prototypes: Prototypes, other: Others }[this.state.view];
    const warning = nation.fiction ? `<p class="mt-3 max-w-prose border-l-4 border-brass bg-deck px-3 py-2 text-sm leading-relaxed"><b class="font-semibold text-brass">Fictional.</b> ${e(nation.fiction)}</p>` : "";
    const known = !nation.eras || eras.some((era) => nation.eras.includes(era));
    const page = known ? view.render(nation, eras) : `<p class="max-w-prose">This timeline starts in ${nation.eras[0]}. <a class="text-line underline underline-offset-2" href="${this.link({ era: nation.eras[0] })}">Show ${nation.eras[0]}</a></p>`;
    return `<div class="mb-6"><h2 class="font-sign text-4xl leading-none">${e(nation.name)}</h2><p class="mt-2 max-w-prose text-dust">${e(nation.summary)}</p>${this.history()}${warning}</div>${page}${this.sources(nation)}`;
  },

  async render() {
    this.read();
    const wanted = `${this.state.nation}${this.state.alt}`;
    const [nation] = await Promise.all([Archive.open(this.state.nation, this.state.alt), this.state.view === "other" ? Archive.openOther(this.state.nation) : null]);
    if (wanted !== `${this.state.nation}${this.state.alt}`) return false;
    if (["equipment", "prototypes"].includes(this.state.view) && nation.members?.some((id) => !Archive.nations.has(id))) {
      document.getElementById("main").innerHTML = `<p class="text-dust">Loading the equipment of ${nation.members.length} members.</p>`;
      await Archive.openMembers(nation.id);
      if (wanted !== `${this.state.nation}${this.state.alt}`) return false;
    }
    this.nation = nation;
    const search = document.getElementById("find");
    const nations = document.getElementById("nations");
    nations.innerHTML = this.nations();
    this.find(search.value);
    document.getElementById("filters").innerHTML = this.filters();
    document.getElementById("main").innerHTML = this.body();
    const active = nations.querySelector("[aria-current]");
    const pane = nations.closest("[data-pane]");
    if (active && pane.scrollHeight > pane.clientHeight) {
      const top = active.getBoundingClientRect().top - pane.getBoundingClientRect().top;
      if (top < 60 || top > pane.clientHeight - 60) pane.scrollTop += top - pane.clientHeight / 2;
    }
    const list = document.getElementById("designs");
    const current = list?.querySelector("[aria-current]");
    if (current) list.scrollTop = current.offsetTop - list.clientHeight / 3;
    return true;
  },

  open(design, focus = "sheet") {
    this.focus = focus;
    location.hash = this.link({ design });
  },

  async move() {
    const before = this.state;
    const { focus } = this;
    this.focus = "";
    if (!(await this.render())) return;
    const same = ["nation", "alt", "era", "view"].every((key) => before[key] === this.state[key]);
    const sheet = document.getElementById("design");
    if (!same || !sheet) return scrollTo(0, 0);
    if (focus === "list") document.querySelector("#designs [aria-current]")?.focus({ preventScroll: true });
    if (focus === "select") document.querySelector("[data-choose]").focus({ preventScroll: true });
    if (focus === "sheet") sheet.focus({ preventScroll: true });
    if (focus === "sheet" || sheet.getBoundingClientRect().top < 0) sheet.scrollIntoView({ block: "start" });
  },

  fail(message) {
    document.getElementById("main").innerHTML = `<p class="text-alert">${Archive.escape(message)}</p>`;
  },

  async start() {
    try {
      const pictures = Pictures.start();
      await Promise.all([Archive.start(), Promise.race([pictures, new Promise((resolve) => { setTimeout(resolve, 800); })])]);
      const late = !Pictures.db;
      await this.render();
      if (late) pictures.then(() => Pictures.db && this.render());
      addEventListener("hashchange", () => {
        if (location.hash === "#main") return;
        this.move().catch((error) => this.fail(`Could not load ${error.message}. Pick another nation, or reload the page.`));
      });
      document.getElementById("find").addEventListener("input", (event) => this.find(event.target.value));
      document.getElementById("nations").addEventListener("change", (event) => {
        if (event.target.matches("[data-nation]")) location.hash = event.target.value;
      });
      const main = document.getElementById("main");
      Pictures.listen(main);
      Suggestions.listen(main);
      Home.listen(main);
      Generations.listen(main);
      main.addEventListener("click", (event) => {
        const turn = event.target.closest("[data-turn]");
        if (turn) return Equipment.turn(turn);
        const jump = event.target.closest("[data-jump]");
        if (jump) {
          const target = document.getElementById(jump.dataset.jump);
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: "start" });
          return;
        }
        if (event.target.closest("[data-pick]")) this.focus = "list";
        const done = event.target.closest("[data-done]");
        if (done) {
          const marked = done.getAttribute("aria-pressed") !== "true";
          Equipment.mark(done.dataset.done, marked);
          const next = main.querySelector("[data-open]:last-of-type");
          if (marked && !next.disabled) return this.open(next.dataset.open);
          this.render().then(() => main.querySelector("[data-done]").focus({ preventScroll: true }));
          return;
        }
        const open = event.target.closest("[data-open]");
        if (open) this.open(open.dataset.open);
      });
      main.addEventListener("change", (event) => {
        if (event.target.matches("[data-choose]")) this.open(event.target.value, "select");
        if (event.target.matches("[data-member]")) Members.choose(event.target.value).then(() => main.querySelector("[data-member]").focus({ preventScroll: true }));
      });
    } catch (error) {
      this.fail(`Could not load ${error.message}. Run tools/extract_playset.py if data/playset.js is missing.`);
    }
  },
};

App.start();
