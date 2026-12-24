"use strict";

const PlaysetView = {
  render() {
    const { playset, mods, conflicts, overrides, units } = Archive.playset;
    const e = (text) => Archive.escape(text);
    const unfillable = Object.entries(units).filter(([, unit]) => unit.missing?.length);
    const table = (head, rows) => `<div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead><tr>${head.map((h) => `<th class="border-b border-seam py-2 pr-4 font-normal text-dust">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td class="border-b border-seam/50 py-2 pr-4 align-top">${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const block = (title, text, body) => `<section class="mb-8 bg-deck p-4 lg:p-5"><h2 class="font-sign text-2xl">${title}</h2><p class="mb-3 mt-1 max-w-prose text-sm text-dust">${text}</p>${body}</section>`;
    return [
      block(`${e(playset)}, in load order`, "Every ID in this catalogue comes from these mods. Later mods win when two define the same thing.",
        `<ol class="list-decimal columns-1 gap-8 pl-5 text-sm md:columns-2">${mods.map((mod) => `<li class="py-0.5"><a href="${Archive.workshop(e(mod.id))}" rel="noopener" target="_blank" class="text-line underline">${e(mod.name)}</a></li>`).join("")}</ol>`),
      block("Units defined twice", "The later definition is the one the game loads.",
        table(["Unit", "First defined by", "Replaced by"], conflicts.map((c) => [`<code>${e(c.id)}</code>`, e(c.was), e(c.now)]))),
      block("Whole files replaced", "These base files are swapped out completely, so changes to them in Millennium Dawn updates will not appear until the submod catches up.",
        table(["File", "Replaced by"], overrides.map((o) => [`<code class="break-all">${e(o.file)}</code>`, e(o.now)]))),
      block("Units that need missing equipment", "These units ask for equipment that no mod in the playset defines, so they probably cannot be supplied. No template here uses them. This comes from reading the files, not from an in-game test.",
        table(["Unit", "Missing equipment"], unfillable.map(([id, unit]) => [`${e(unit.name)} <code class="break-all text-dust">${e(id)}</code>`, `<code class="break-all">${unit.missing.map(e).join(", ")}</code>`]))),
    ].join("");
  },
};
