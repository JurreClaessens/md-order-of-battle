"use strict";

const Home = {
  chart: [
    ["Land", [
      ["uk", 2000, "tanks.challenger-2", "Challenger 2", "eng-land-challenger-2"],
      ["south-africa", 2000, "cavalry.rooikat", "Rooikat", "saf-land-rec2"],
      ["japan", 2020, "tanks.type-10", "Type 10", "jap-land-mbt5"],
      ["germany", 2000, "spg.pzh-2000", "PzH 2000", "ger-land-pzh-2000-a3"],
    ]],
    ["Air", [
      ["iran", 2000, "fighters.f-14a-tomcat", "F-14A Tomcat", "per-air-f-14a"],
      ["russia", 2020, "attackhelo.ka-52", "Ka-52", "sov-heli-ka-52"],
      ["greece", 2000, "fighters.f-4e-phantom-ii", "F-4E Phantom II", "gre-air-mr1"],
      ["usa", 2000, "bombers.b-2a-spirit", "B-2A Spirit", "usa-air-b-2a"],
    ]],
    ["Sea", [
      ["usa", 2000, "carriers.nimitz-class", "Nimitz class", "usa-nav-nimitz"],
      ["uk", 2020, "carriers.queen-elizabeth-class", "Queen Elizabeth class", "eng-nav-elis"],
      ["japan", 2020, "carriers.izumo-class", "Izumo class", "jap-nav-aac2-izumo"],
      ["india", 2030, "carriers.ins-vikrant", "INS Vikrant", "raj-nav-cv3"],
    ]],
  ],

  guide: [
    ["divisions", "Real brigades and regiments, company by company, ready to copy into the 5x5 division designer."],
    ["equipment", "Every main vehicle, ship, aircraft and missile the nation used, with a loadout for the game's designer."],
    ["prototypes", "Cancelled, planned and competing designs that never entered service."],
    ["other", "Vehicles the mods have pictures of that fit no other tab: retired before 2000, never used by the nation, or invented for the game."],
    ["playset", "The mods this site is built on, with links."],
    ["suggestions", "Ask for something that is missing, or report a mistake."],
  ],

  reel() {
    const e = Archive.escape;
    const rows = this.chart.map(([name, items]) => `<section class="border-t border-[#2a5064] first:border-t-0 sm:grid sm:grid-cols-[4.5rem_minmax(0,1fr)]"><h3 class="px-4 pt-3 font-sign text-lg text-line sm:pt-5">${name}</h3><ul class="grid grid-cols-2 xl:grid-cols-4">${items.map(([nation, era, slug, title, file]) => `<li><a href="#${nation}/${era}/equipment/${slug}" class="group block px-3 py-4 text-center hover:bg-hull/40"><img src="assets/game/${file}.png" alt="" class="mx-auto h-20 w-full object-contain sm:h-24"><span class="mt-2 block font-sign text-lg leading-tight group-hover:underline">${e(title)}</span><span class="block text-sm text-dust">${e(Archive.index.get(nation).name)}</span></a></li>`).join("")}</ul></section>`).join("");
    return `<section class="mt-10"><h2 class="font-sign text-2xl">Recognition chart</h2><p class="mb-3 mt-1 text-sm text-dust">Pick one to see its loadout. Pictures from <a href="https://github.com/MillenniumDawn/Millennium-Dawn" target="_blank" rel="noopener" class="text-line underline">Millennium Dawn</a>, used with permission.</p><div class="blueprint">${rows}</div></section>`;
  },

  start() {
    const e = Archive.escape;
    const box = "mt-1 min-h-11 w-full border border-seam bg-hull px-3";
    const nations = App.groups().map(([group, items]) => `<optgroup label="${e(group)}">${items.map((item) => `<option value="${e(item.id)}" ${item.id === App.state.nation ? "selected" : ""}>${e(item.name)}</option>`).join("")}</optgroup>`).join("");
    const years = Archive.eras.map((era) => `<option ${String(era) === App.state.era ? "selected" : ""}>${era}</option>`).join("");
    return `<form data-start class="mt-6 grid max-w-3xl items-end gap-3 sm:grid-cols-[minmax(0,1fr)_7rem_auto_auto]">
<label class="block"><span class="text-sm text-dust">Nation</span><select name="nation" class="${box}">${nations}</select></label>
<label class="block"><span class="text-sm text-dust">Year</span><select name="era" class="${box}">${years}</select></label>
<button type="submit" value="divisions" class="min-h-11 cursor-pointer bg-brass px-4 font-sign text-lg leading-tight text-hull">Show divisions</button>
<button type="submit" value="equipment" class="min-h-11 cursor-pointer border border-seam bg-deck px-4 font-sign text-lg leading-tight hover:bg-plate">Show equipment</button>
</form>`;
  },

  render() {
    const items = [...Archive.index.values()];
    const count = (test) => items.filter(test).length;
    return `<h2 class="max-w-3xl font-sign text-4xl leading-[1.05] sm:text-5xl">Real armies for Millennium Dawn, ready to copy into the game</h2>
<p class="mt-4 max-w-prose leading-relaxed">Division templates and equipment loadouts for ${count((item) => !item.fiction)} nations, based on what they really had in 2000, 2010, 2020 and 2030. There are also ${count((item) => item.alt)} alt-history versions and ${count((item) => item.fiction)} nations you can form.</p>
${this.start()}
${this.reel()}
<section class="mt-10 max-w-3xl"><h2 class="font-sign text-2xl">What each tab holds</h2><dl class="mt-3">${this.guide.map(([view, text]) => `<div class="border-t border-seam py-3 sm:grid sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4"><dt><a href="${App.link({ view })}" class="font-sign text-lg text-line underline underline-offset-4">${App.views[view]}</a></dt><dd class="leading-relaxed">${text}</dd></div>`).join("")}</dl></section>`;
  },

  listen(main) {
    main.addEventListener("submit", (event) => {
      if (!event.target.matches("[data-start]")) return;
      event.preventDefault();
      const { nation, era } = Object.fromEntries(new FormData(event.target));
      location.hash = App.link({ nation, era, view: event.submitter?.value || "divisions", alt: false });
    });
  },
};
