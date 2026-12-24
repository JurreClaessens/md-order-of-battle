"use strict";

const Design = {
  labels: {
    build_cost_ic: ["Cost"], max_strength: ["HP"], naval_speed: ["Speed", "kn"], naval_range: ["Range", "km"],
    maximum_speed: ["Speed", "km/h"], air_range: ["Range", "km"], carrier_size: ["Aircraft"],
    soft_attack: ["Soft attack"], hard_attack: ["Hard attack"], ap_attack: ["Piercing"], air_attack: ["Air attack"],
    defense: ["Defence"], breakthrough: ["Breakthrough"], armor_value: ["Armour"], hardness: ["Hardness", "%"],
    air_defence: ["Air defence"], air_agility: ["Agility"], air_ground_attack: ["Ground attack"], air_bombing: ["Bombing"],
    naval_strike_attack: ["Naval attack"], naval_strike_targetting: ["Naval targeting"], air_superiority: ["Air superiority"],
    lg_attack: ["Light attack"], lg_armor_piercing: ["Light piercing"], hg_attack: ["Heavy attack"], hg_armor_piercing: ["Heavy piercing"],
    torpedo_attack: ["Torpedo attack"], sub_attack: ["Submarine attack"], anti_air_attack: ["Anti-air"],
    surface_detection: ["Surface detection"], sub_detection: ["Submarine detection"], surface_visibility: ["Surface visibility"], sub_visibility: ["Submarine visibility"],
    reliability: ["Reliability", "%"], fuel_consumption: ["Fuel use"], weight: ["Weight"], thrust: ["Thrust"],
  },

  shown: {
    land: ["build_cost_ic", "maximum_speed", "soft_attack", "hard_attack", "ap_attack", "air_attack", "defense", "breakthrough", "armor_value", "hardness", "reliability", "fuel_consumption"],
    air: ["build_cost_ic", "air_range", "maximum_speed", "air_attack", "air_defence", "air_agility", "air_superiority", "air_ground_attack", "air_bombing", "naval_strike_attack", "naval_strike_targetting", "sub_attack", "surface_detection", "sub_detection", "reliability", "weight"],
    sea: ["build_cost_ic", "max_strength", "naval_speed", "naval_range", "carrier_size", "lg_attack", "hg_attack", "torpedo_attack", "sub_attack", "anti_air_attack", "armor_value", "surface_detection", "sub_detection", "surface_visibility", "sub_visibility", "reliability"],
    missile: ["build_cost_ic", "air_range", "maximum_speed", "air_attack", "air_defence", "air_agility", "air_ground_attack", "air_bombing", "naval_strike_attack", "naval_strike_targetting", "reliability"],
  },

  missionNames: {
    air_superiority: "air superiority", interception: "interception", cas: "close air support", attack_logistics: "logistics strike", strategic_bomber: "strategic bombing",
    naval_bomber: "naval strike", port_strike: "port strike", recon: "reconnaissance", air_supply: "air supply", naval_patrol: "naval patrol", naval_mines_planting: "mine laying",
    naval_mines_sweeping: "mine sweeping", paradrop: "paradrop", training: "training", naval_kamikaze: "naval suicide strike", sam_mission: "air defence", barrage_mission: "missile barrage",
    drop_nuke: "nuclear strike", tactical_nuclear_strike: "tactical nuclear strike", convoy_raiding: "convoy raiding",
  },

  rolePreference: {
    fighter: ["air_superiority", "interception"], interceptor: ["interception", "air_superiority"], cas: ["cas", "attack_logistics"], tactical_bomber: ["air_superiority", "cas", "strategic_bomber"],
    strategic_bomber: ["strategic_bomber"], naval_bomber: ["naval_bomber", "port_strike"], maritime_patrol_plane: ["naval_patrol", "naval_bomber"], scout_plane: ["recon"],
    suicide: ["cas", "naval_bomber", "strategic_bomber"], air_transport: ["air_supply"], ballistic_missile: ["strategic_bomber"],
  },

  antiShip: /YJ-|Exocet|Harpoon|C-802|Qader|Nasr|Kh-35|Kh-22|Kh-32|RBS15|Atmaca|Neptune|Hsiung Feng (II|III)$|Naval Strike|LRASM|anti-ship|\bP-\d|Moskit|Khalij|LRAShM|Termit|Silkworm|Kormoran|Sea Eagle|Penguin|Gabriel|BrahMos|Zircon|Abu Mahdi|DF-21D/,

  split(design) {
    const match = /^(.+)_(\d+)$/.exec(design);
    const { equipment } = Archive.playset;
    if (!match) return { role: null, hull: design, base: design };
    const role = equipment[match[1]];
    const hull = `${role?.duplicateOf || match[1]}_${match[2]}`;
    return { role: role ? match[1] : null, hull, base: equipment[hull]?.archetype || match[1] };
  },

  slots(hull) {
    const item = Archive.playset.equipment[hull];
    if (!item) return {};
    const parent = item.parent || item.archetype;
    const own = item.slots;
    if (!own || typeof own !== "object") return parent ? this.slots(parent) : {};
    return Object.fromEntries(Object.entries(own).map(([slot, body]) => {
      if (body !== "inherit") return [slot, body];
      return [slot, this.slots(parent)[slot] || (item.archetype ? this.slots(item.archetype)[slot] : null)];
    }).filter(([, body]) => body));
  },

  domain(design) {
    if (/^sc_/.test(design)) return "missile";
    if (/_(hull|ship_mtg)_\d+$/.test(design)) return "sea";
    if (/airframe/.test(design)) return "air";
    return "land";
  },

  missions(variant) {
    const found = Object.values(variant.modules).flatMap((id) => Archive.module(id).allows || []);
    return [...new Set(found)].filter((m) => m !== "training");
  },

  mission(variant) {
    const missions = this.missions(variant);
    const { role, base } = this.split(variant.design);
    if (missions.includes("naval_bomber") && variant.design.startsWith("sc_") && this.antiShip.test(variant.name)) return "naval_bomber";
    if (missions.includes("cas") && variant.design.startsWith("sc_")) return "cas";
    const types = Archive.playset.equipment[role || base]?.types || [];
    const preferred = types.flatMap((type) => this.rolePreference[type] || []);
    return preferred.find((m) => missions.includes(m)) || missions[0] || null;
  },

  stats(variant) {
    const { equipment } = Archive.playset;
    const { role, hull, base } = this.split(variant.design);
    const totals = { ...equipment[base]?.stats, ...equipment[hull]?.stats, ...equipment[role]?.sets };
    const mission = this.mission(variant);
    const scale = {};
    const averages = {};
    const sum = (into, from) => Object.entries(from || {}).forEach(([key, value]) => { into[key] = (into[key] || 0) + value; });
    Object.values(variant.modules).forEach((id) => {
      const module = Archive.module(id);
      [module, ...(module.missions || []).filter((m) => m.for.includes(mission))].forEach((part) => {
        sum(totals, part.add);
        sum(scale, part.multiply);
        Object.entries(part.average || {}).forEach(([key, value]) => (averages[key] ||= []).push(value));
      });
    });
    Object.entries(averages).forEach(([key, list]) => { totals[key] = (totals[key] || 0) + list.reduce((a, b) => a + b, 0) / list.length; });
    Object.entries(scale).forEach(([key, value]) => { if (totals[key]) totals[key] *= 1 + value; });
    if (totals.carrier_size) totals.carrier_size *= 10;
    return totals;
  },

  number(value) {
    const digits = Math.abs(value) >= 100 ? 0 : Math.abs(value) >= 10 ? 1 : 2;
    return value.toLocaleString("en-GB", { maximumFractionDigits: digits });
  },

  sheet(variant) {
    const stats = this.stats(variant);
    return this.shown[this.domain(variant.design)].filter((key) => stats[key] > 0.004).map((key) => {
      const [label, unit] = this.labels[key];
      if (key === "weight") return stats.thrust ? ["Weight / thrust", `${this.number(stats.weight)} / ${this.number(stats.thrust)}`] : [label, this.number(stats.weight)];
      if (unit === "%") return [label, `${Math.round(stats[key] * 100)}%`];
      return [label, unit ? `${this.number(stats[key])} ${unit}` : this.number(stats[key])];
    });
  },
};
