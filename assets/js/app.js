"use strict";

const App = {
  state: { nation: "", era: "2000", view: "divisions", design: "" },
  focus: "",
  views: { divisions: "Divisions", equipment: "Equipment", prototypes: "Prototypes", playset: "Playset" },

  read() {
    const [nation, era, view, design] = location.hash.slice(1).split("/");
    this.state = {
      nation: Archive.nations.has(nation) ? nation : Archive.order[0],
      era: era === "all" || Archive.eras.includes(Number(era)) ? era : "2000",
      view: Object.hasOwn(this.views, view) ? view : "divisions",
      design: /^[\w.-]+$/.test(design || "") ? design : "",
    };
  },

  link(change) {
    const kept = "nation" in change || "view" in change ? { design: "" } : {};
    const next = { ...this.state, ...kept, ...change };
    return `#${next.nation}/${next.era}/${next.view}${next.design ? `/${next.design}` : ""}`;
  },

  segment(label, items, current, key) {
    return `<nav aria-label="${label}" class="flex">${items.map(([value, text]) => {
      const active = value === current;
      return `<a href="${this.link({ [key]: value })}" ${active ? 'aria-current="true"' : ""} class="border border-l-0 border-seam px-3 py-1.5 font-sign text-lg leading-tight first:border-l ${active ? "bg-brass text-hull" : "bg-deck text-paper hover:bg-plate"}">${text}</a>`;
    }).join("")}</nav>`;
  },

  nations() {
    return Archive.order.map((id) => {
      const active = id === this.state.nation && this.state.view !== "playset";
      const view = this.state.view === "playset" ? "divisions" : this.state.view;
      return `<a href="${this.link({ nation: id, view })}" ${active ? 'aria-current="page"' : ""} class="flex shrink-0 items-baseline justify-between gap-3 whitespace-nowrap border-b-4 px-3 py-1.5 lg:border-b-0 lg:border-l-4 lg:px-4 lg:py-2 ${active ? "border-brass bg-plate" : "border-transparent hover:bg-plate"}"><span>${Archive.escape(Archive.nations.get(id).name)}</span><span class="hidden font-sign text-sm text-dust lg:inline">${Archive.escape(Archive.nations.get(id).tag)}</span></a>`;
    }).join("");
  },

  filters() {
    const eras = [...Archive.eras.map((era) => [String(era), era]), ["all", "All"]];
    const years = this.state.view === "playset" ? "<span></span>" : this.segment("Era", eras, this.state.era, "era");
    return years + this.segment("Category", Object.entries(this.views), this.state.view, "view");
  },

  sources(nation) {
    if (!nation.sources?.length) return "";
    return `<footer class="border-t border-seam pt-4 text-sm"><h2 class="font-sign text-xl">Recent sources</h2><ul class="mt-2 space-y-1">${nation.sources.map((s) => `<li><a class="text-line underline underline-offset-2" href="${Archive.escape(s.url)}" target="_blank" rel="noopener noreferrer">${Archive.escape(s.title)}</a></li>`).join("")}</ul></footer>`;
  },

  body() {
    if (this.state.view === "playset") return PlaysetView.render();
    const nation = Archive.nations.get(this.state.nation);
    const eras = this.state.era === "all" ? Archive.eras : [Number(this.state.era)];
    const view = { divisions: Divisions, equipment: Equipment, prototypes: Prototypes }[this.state.view];
    return `<div class="mb-6"><h2 class="font-sign text-4xl leading-none">${Archive.escape(nation.name)}</h2><p class="mt-2 max-w-prose text-dust">${Archive.escape(nation.summary)}</p></div>${view.render(nation, eras)}${this.sources(nation)}`;
  },

  render() {
    this.read();
    document.getElementById("nations").innerHTML = this.nations();
    document.getElementById("filters").innerHTML = this.filters();
    document.getElementById("main").innerHTML = this.body();
    document.querySelector("#nations [aria-current]")?.scrollIntoView({ block: "nearest", inline: "nearest" });
    const list = document.getElementById("designs");
    const current = list?.querySelector("[aria-current]");
    if (current) list.scrollTop = current.offsetTop - list.clientHeight / 3;
  },

  open(design, focus = "sheet") {
    this.focus = focus;
    location.hash = this.link({ design });
  },

  move() {
    const before = this.state;
    const { focus } = this;
    this.focus = "";
    this.render();
    const same = ["nation", "era", "view"].every((key) => before[key] === this.state[key]);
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
      const failed = await Archive.start();
      if (!Archive.order.length) return this.fail("No nation files loaded. Check the list in data/nations.js.");
      this.render();
      if (failed.length) {
        document.getElementById("main").insertAdjacentHTML("afterbegin", `<p class="mb-6 text-alert">Could not load ${failed.map(Archive.escape).join(", ")}. Check that each file exists in data/nations and is valid JSON inside Archive.addNation().</p>`);
      }
      addEventListener("hashchange", () => {
        if (location.hash === "#main") return;
        this.move();
      });
      const main = document.getElementById("main");
      main.addEventListener("click", (event) => {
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
          this.render();
          main.querySelector("[data-done]").focus({ preventScroll: true });
          return;
        }
        const open = event.target.closest("[data-open]");
        if (open) this.open(open.dataset.open);
      });
      main.addEventListener("change", (event) => {
        if (event.target.matches("[data-choose]")) this.open(event.target.value, "select");
      });
    } catch (error) {
      this.fail(`Could not load ${error.message}. Run tools/extract_playset.py if data/playset.js is missing.`);
    }
  },
};

App.start();
