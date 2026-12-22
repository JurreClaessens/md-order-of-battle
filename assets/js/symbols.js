"use strict";

const Symbols = {
  parts: {
    infantry: '<path d="M4 8 60 44M60 8 4 44"/>',
    armor: '<rect x="14" y="16" width="36" height="20" rx="10"/>',
    motor: '<path d="M32 8v36"/>',
    wheels: '<circle cx="24" cy="39" r="3" fill="currentColor"/><circle cx="40" cy="39" r="3" fill="currentColor"/>',
    recon: '<path d="M4 44 60 8"/>',
    gun: '<circle cx="32" cy="26" r="4.5" fill="currentColor"/>',
    rocket: '<path d="m26 18 6-6 6 6M26 23l6-6 6 6"/><circle cx="32" cy="29" r="4" fill="currentColor"/>',
    airDefence: '<path d="M4 44c0-16 56-16 56 0"/>',
    antiTank: '<path d="M4 44 32 8l28 36"/>',
    airborne: '<path d="M22 42c0-6 10-6 10 0 0-6 10-6 10 0"/>',
    airAssault: '<path d="m24 37 8 5 8-5"/>',
    marine: '<path d="M32 13v27M26 18h12M23 33c1 9 17 9 18 0"/>',
    helicopter: '<path d="M14 16v20l36-20v20z" fill="currentColor"/>',
    engineer: '<path d="M18 36V19h28v17M32 19v14"/>',
    signal: '<path d="M4 8 34 32V20l26 24"/>',
    supply: '<path d="M4 36h56"/>',
    maintenance: '<path d="M22 20c-6 0-6 12 0 12M42 20c6 0 6 12 0 12M17 26h30"/>',
    medical: '<path d="M32 8v36M4 26h56"/>',
    mortar: '<path d="M32 36V14m-6 7 6-7 6 7"/><circle cx="32" cy="37" r="3"/>',
    drone: '<path d="m16 20 16 12 16-12-16 6z" fill="currentColor"/>',
    headquarters: '<path d="M4 19h56"/>',
  },

  letters: { police: "MP", special: "SOF", sniper: "SN", militia: "MIL", ranger: "RGR", weapons: "WPN", naval: "NL", path: "PF" },

  rules: [
    [/^drone_tactical/, ["drone"]],
    [/^Drone_Recce/, ["recon", "drone"]],
    [/HQ_Comp/, ["headquarters"]],
    [/police/, ["police"]],
    [/pathfinder/, ["path"]],
    [/Sniper/, ["sniper"]],
    [/^Special_Forces/, ["special"]],
    [/Ranger_Recce/, ["recon", "ranger"]],
    [/Ranger/, ["ranger"]],
    [/^Mot_Militia/, ["militia", "motor"]],
    [/Militia/, ["militia"]],
    [/amphibious_landing/, ["naval"]],
    [/Weapons_company/, ["weapons"]],
    [/mortar/, ["mortar"]],
    [/SP_AA/, ["airDefence", "armor"]],
    [/AA_/, ["airDefence"]],
    [/AT_/, ["antiTank"]],
    [/SP_R_/i, ["armor", "rocket"]],
    [/SP_Arty/i, ["armor", "gun"]],
    [/air_assault_arty/i, ["gun", "airAssault"]],
    [/arty/i, ["gun"]],
    [/helicopter_combat_service|helicopter_logistics/, ["supply", "airAssault"]],
    [/airmobile_maintenance/, ["maintenance", "airAssault"]],
    [/helo/, ["helicopter"]],
    [/Air_Transport/, ["helicopter", "supply"]],
    [/Armored_Engi|Bridging/, ["engineer", "armor"]],
    [/engi/i, ["engineer"]],
    [/communications/, ["signal"]],
    [/medical/, ["medical"]],
    [/maint/, ["maintenance"]],
    [/logistics|service_support/, ["supply"]],
    [/^air_recon/, ["recon", "airborne"]],
    [/^(armor|Arm|Mech)_Recce/, ["recon", "armor"]],
    [/^Mot_Recce/, ["recon", "motor"]],
    [/Recce/, ["recon"]],
    [/(Arm|Mech)_Air_Inf/, ["infantry", "armor", "airborne"]],
    [/Mot_Air_Inf/, ["infantry", "motor", "airborne"]],
    [/L_Air_Inf/, ["infantry", "airborne"]],
    [/Air_assault/, ["infantry", "airAssault"]],
    [/(Arm|Mech)_Marine/, ["infantry", "armor", "marine"]],
    [/Mot_Marine/, ["infantry", "motor", "marine"]],
    [/Marine/, ["infantry", "marine"]],
    [/(Arm|Mech)_Inf/, ["infantry", "armor"]],
    [/Hvy_Mot_Inf/, ["infantry", "motor", "wheels"]],
    [/Mot_Inf/, ["infantry", "motor"]],
    [/Inf_Bat/, ["infantry"]],
    [/L_arm/, ["armor", "recon"]],
    [/arm/i, ["armor"]],
  ],

  fills: { battalion: "var(--color-line)", support: "var(--color-support)", regimental: "var(--color-regimental)" },

  echelon(id, kind) {
    if (/^Team_/.test(id)) return "ø";
    if (/^XS_/.test(id)) return "•••";
    if (kind === "battalion") return "I";
    return /Battalion/.test(Archive.unit(id).name) ? "II" : "I";
  },

  counter(id, kind) {
    const rule = this.rules.find(([pattern]) => pattern.test(id));
    const marks = (rule ? rule[1] : []).map((part) =>
      this.parts[part] ||
      `<text x="32" y="32" text-anchor="middle" font-size="16" font-weight="700" stroke="none" fill="currentColor">${this.letters[part]}</text>`
    ).join("");
    const unit = Archive.unit(id);
    const title = Archive.escape(`${unit.name}\n${id}\nWidth ${unit.width}, ${unit.manpower} men\nFrom ${unit.mod}`);
    return `<svg class="counter" viewBox="0 -13 64 59" role="img" aria-label="${Archive.escape(unit.name)}"><title>${title}</title>
<text x="32" y="0" text-anchor="middle" font-size="12" font-weight="700" fill="var(--color-paper)">${this.echelon(id, kind)}</text>
<rect x="4" y="8" width="56" height="36" fill="${this.fills[kind]}"/>
<g fill="none" stroke="currentColor" stroke-width="2">${marks}<rect x="4" y="8" width="56" height="36"/></g></svg>`;
  },
};
