"use strict";

const Suggestions = {
  repository: "https://github.com/JurreClaessens/md-order-of-battle",

  kinds: ["Vehicle, ship or aircraft", "Division template", "Picture", "Correction", "Something else"],

  fields: [
    ["name", "What should be added or changed?", "For example: Eurofighter for Poland", true],
    ["details", "Details", "Years, version, loadout, or what is wrong now", false],
    ["source", "Source", "A link that shows it is accurate", false],
  ],

  nations() {
    const e = Archive.escape;
    const here = App.state.nation;
    const groups = App.groups().map(([group, items]) => `<optgroup label="${e(group)}">${items.map((item) => `<option ${item.id === here ? "selected" : ""}>${e(item.name)}</option>`).join("")}</optgroup>`);
    return `<option>All nations</option>${groups.join("")}`;
  },

  render() {
    const e = Archive.escape;
    const box = "mt-1 w-full border border-seam bg-hull px-3 py-2";
    const field = ([id, label, hint, needed]) => {
      const help = `<span id="suggest-${id}-hint" class="block text-sm text-dust">${e(hint)}</span>`;
      const control = id === "details"
        ? `<textarea name="${id}" rows="5" maxlength="3000" aria-describedby="suggest-${id}-hint" class="${box}"></textarea>`
        : `<input name="${id}" ${needed ? "required" : ""} maxlength="${id === "name" ? 120 : 500}" aria-describedby="suggest-${id}-hint" class="${box} min-h-11">`;
      return `<label class="block"><span class="font-semibold">${e(label)}${needed ? "" : ' <span class="font-normal text-dust">(optional)</span>'}</span>${help}${control}</label>`;
    };
    return `<h2 class="font-sign text-4xl leading-none">Suggestions</h2>
<p class="mt-3 max-w-prose leading-relaxed">Is something missing or wrong? Fill this in and send it on GitHub. Every suggestion is read, and the good ones are added to the site.</p>
<form data-suggest class="mt-6 max-w-2xl space-y-5">
<div class="grid gap-5 sm:grid-cols-2">
<label class="block"><span class="font-semibold">Kind</span><select name="kind" class="${box} min-h-11">${this.kinds.map((kind) => `<option>${e(kind)}</option>`).join("")}</select></label>
<label class="block"><span class="font-semibold">Nation</span><select name="nation" class="${box} min-h-11">${this.nations()}</select></label>
</div>
${this.fields.map(field).join("")}
<div class="flex flex-wrap gap-2">
<button type="submit" class="min-h-11 cursor-pointer border border-seam bg-brass px-4 py-2 font-sign text-lg leading-tight text-hull">Continue on GitHub</button>
<a href="${this.repository}/issues?q=is%3Aissue+label%3Asuggestion" target="_blank" rel="noopener" class="flex min-h-11 items-center border border-seam bg-deck px-4 py-2 font-sign text-lg leading-tight hover:bg-plate">See earlier suggestions</a>
</div>
<p class="max-w-prose text-sm leading-relaxed text-dust">GitHub opens in a new tab with your text filled in. You need a free GitHub account to send it, and anyone can read it there. Nothing is sent until you press the button on GitHub.</p>
</form>`;
  },

  address(form) {
    const values = Object.fromEntries(new FormData(form));
    const query = new URLSearchParams({
      template: "suggestion.yml",
      title: `${values.nation}: ${values.name.trim()}`,
      kind: values.kind,
      nation: values.nation,
      name: values.name.trim(),
      details: values.details.trim(),
      source: values.source.trim(),
    });
    return `${this.repository}/issues/new?${query}`;
  },

  listen(main) {
    main.addEventListener("submit", (event) => {
      if (!event.target.matches("[data-suggest]")) return;
      event.preventDefault();
      open(this.address(event.target), "_blank", "noopener");
    });
  },
};
