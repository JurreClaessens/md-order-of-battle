import argparse, json, os, re, shutil, sqlite3, sys, tempfile
from collections import defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from pdx import parse

ROOT = Path(__file__).resolve().parent.parent


def read(path):
    return Path(path).read_text(encoding="utf-8-sig", errors="replace")


def children(items, key):
    return [v for k, v in items if k == key]


def one(items, key, default=None):
    found = children(items, key)
    return found[-1] if found else default


def words(value):
    if value is None:
        return []
    if isinstance(value, list):
        return [v for k, v in value if k is None and isinstance(v, str)]
    return [value]


def all_words(items, key):
    return sorted({w for v in children(items, key) for w in words(v)})


def number(value):
    try:
        f = float(value)
    except (TypeError, ValueError):
        return None
    return int(f) if f.is_integer() else f


def stats(items, key):
    out = {}
    for block in children(items, key):
        if isinstance(block, list):
            for k, v in block:
                if k and number(v) is not None:
                    out[k] = number(v)
    return out


SKIP = {"year", "priority", "visual_level", "air_map_icon_frame", "interface_overview_category_index", "lend_lease_cost", "manpower", "carrier_size"}


def base_stats(items, variables):
    out = {}
    for k, v in items:
        if k and isinstance(v, str) and k not in SKIP:
            n = number(variables.get(v, v))
            if n is not None:
                out[k] = n
    return out


def limits(items):
    out = []
    for b in children(items, "module_count_limit"):
        count = re.search(r"\d+", str(one(b, "count")))
        if count:
            kind = "category" if one(b, "category") else "module"
            out.append([kind, one(b, kind), int(count[0]) - 1])
    return out


def missions(items):
    out = []
    for block in children(items, "mission_type_stats"):
        entries = [v for k, v in block if k is None and isinstance(v, list)] or [block]
        for b in entries:
            out.append({"for": all_words(b, "limit"), "add": stats(b, "add_stats"), "average": stats(b, "add_average_stats"), "multiply": stats(b, "multiply_stats")})
    return out


def active_playset(user_dir):
    enabled = json.loads(read(user_dir / "dlc_load.json"))["enabled_mods"]
    mods = []
    for entry in enabled:
        text = read(user_dir / entry)
        field = lambda k: (re.search(rf'^{k}\s*=\s*"([^"]+)"', text, re.M) or [None, None])[1]
        mods.append({"id": field("remote_file_id") or Path(entry).stem, "name": field("name"), "path": field("path")})
    name = "Unknown playset"
    source = user_dir / "launcher-v2.sqlite"
    if source.exists():
        with tempfile.TemporaryDirectory() as tmp:
            copy = Path(tmp) / "launcher.sqlite"
            shutil.copy(source, copy)
            db = sqlite3.connect(copy)
            row = db.execute("select name from playsets where isActive=1").fetchone()
            db.close()
            name = row[0] if row else name
    return name, mods


def merged(mods, sub):
    files, overrides = {}, []
    for mod in mods:
        folder = Path(mod["path"]) / sub
        if not folder.is_dir():
            continue
        for path in folder.glob("*.txt"):
            if path.name in files:
                overrides.append({"file": f"{sub}/{path.name}", "was": files[path.name][1], "now": mod["name"]})
            files[path.name] = (path, mod["name"])
    return [(n, *files[n]) for n in sorted(files)], overrides


def localisation(mods):
    out = {}
    for replace in (False, True):
        for mod in mods:
            folder = Path(mod["path"]) / "localisation"
            for path in sorted(folder.rglob("*_l_english.yml")) if folder.is_dir() else []:
                if ("replace" in path.parts) != replace:
                    continue
                for line in read(path).splitlines():
                    m = re.match(r'\s*([\w.\-]+):\d*\s*"(.*)"', line)
                    if m:
                        out[m[1]] = re.sub(r"§.", "", m[2]).replace("\\n", " ").strip()
    return out


def slot_map(value):
    if not isinstance(value, list):
        return value
    out = {}
    for slot, body in value:
        if isinstance(body, list):
            out[slot] = {"required": one(body, "required") == "yes", "categories": all_words(body, "allowed_module_categories")}
        elif slot:
            out[slot] = body
    return out


def main():
    home = Path.home() / "Documents/Paradox Interactive/Hearts of Iron IV"
    ap = argparse.ArgumentParser()
    ap.add_argument("--user-dir", type=Path, default=home)
    ap.add_argument("--game-dir", type=Path, default=Path("C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV"))
    args = ap.parse_args()
    playset, mods = active_playset(args.user_dir)
    loc = localisation(mods)
    units, modules, equipment, conflicts, overrides = {}, {}, {}, [], []

    def put(target, key, entry, kind):
        if key in target:
            conflicts.append({"id": key, "kind": kind, "was": target[key]["mod"], "now": entry["mod"]})
        target[key] = entry

    files, o = merged(mods, "common/units"); overrides += o
    for fn, path, mod in files:
        for block in children(parse(read(path)), "sub_units"):
            for uid, b in block:
                if not isinstance(b, list):
                    continue
                group = one(b, "group")
                kind = "battalion"
                if group == "support":
                    kind = "regimental" if one(b, "divisional") == "no" else "support"
                if group is None:
                    kind = "other"
                put(units, uid, {
                    "name": loc.get(uid, uid), "mod": mod, "kind": kind, "group": group,
                    "width": number(one(b, "combat_width")) or 0, "manpower": number(one(b, "manpower")) or 0,
                    "org": number(one(b, "max_organisation")) or 0, "need": stats(b, "need"),
                    "groups": all_words(b, "allowed_battalion_groups"),
                    "hqOnly": one(b, "allow_in_non_army_hq") == "no",
                    "locked": one(b, "active") == "no",
                }, "unit")

    files, o = merged(mods, "common/units/equipment/modules"); overrides += o
    for fn, path, mod in files:
        for block in children(parse(read(path)), "equipment_modules"):
            for mid, b in block:
                if not isinstance(b, list) or mid == "limit":
                    continue
                opens = {}
                for a in children(b, "allowed_module_categories"):
                    for slot, cats in a:
                        if slot:
                            opens.setdefault(slot, []).extend(words(cats))
                exact_for = [[k, w] for v in children(b, "forbid_equipment_type_exact_match_for_category") for k, w in v]
                put(modules, mid, {
                    "name": loc.get(mid, mid), "mod": mod, "category": one(b, "category"), "opens": opens,
                    "roles": sorted(set(all_words(b, "allow_equipment_type") + all_words(b, "add_equipment_type"))),
                    "forbid": all_words(b, "forbid_equipment_type"),
                    "forbidExact": all_words(b, "forbid_equipment_type_exact_match"),
                    "forbidExactFor": exact_for,
                    "forbidCategories": all_words(b, "forbid_module_categories"),
                    "add": stats(b, "add_stats"), "average": stats(b, "add_average_stats"), "multiply": stats(b, "multiply_stats"),
                    "missions": missions(b), "allows": all_words(b, "allow_mission_type"),
                }, "module")

    files, o = merged(mods, "common/units/equipment"); overrides += o
    for fn, path, mod in files:
        tree = parse(read(path))
        variables = {k: v for k, v in tree if k and k.startswith("@")}
        for block in children(tree, "duplicate_archetypes"):
            for eid, b in block:
                put(equipment, eid, {"name": loc.get(eid, eid), "mod": mod, "duplicateOf": one(b, "archetype"), "types": all_words(b, "type"),
                                          "sets": {k: number(one(v, "set")) for each in children(b, "for_each") for k, v in each if isinstance(v, list) and number(one(v, "set")) is not None}}, "equipment")
        for block in children(tree, "equipments"):
            for eid, b in block:
                if not isinstance(b, list):
                    continue
                put(equipment, eid, {
                    "name": loc.get(eid, eid), "mod": mod, "year": number(one(b, "year")),
                    "archetype": one(b, "archetype"), "parent": one(b, "parent"), "types": all_words(b, "type"),
                    "slots": slot_map(one(b, "module_slots")), "base": one(b, "is_archetype") == "yes",
                    "stats": base_stats(b, variables), "limits": limits(b),
                }, "equipment")

    files, o = merged(mods, "common/technologies"); overrides += o
    for fn, path, mod in files:
        for block in children(parse(read(path)), "technologies"):
            for tid, b in block:
                if not isinstance(b, list):
                    continue
                year = number(one(b, "start_year"))
                for key, target in (("enable_equipment_modules", modules), ("enable_subunits", units), ("enable_equipments", equipment)):
                    for i in all_words(b, key):
                        if i in target and year is not None:
                            old = target[i].get("techYear")
                            if old is None or year < old:
                                target[i].update(tech=tid, techYear=year)

    titles = {}
    loc = {**localisation([{"path": args.game_dir}]), **loc}
    for key, text in sorted(loc.items()):
        m = re.fullmatch(r"EQ_MOD_SLOT_(.+)_TITLE", key)
        if m:
            while text.startswith("$") and text.strip("$") in loc:
                text = loc[text.strip("$")]
            titles[m[1]] = text

    needed = set(equipment)
    for uid, u in units.items():
        missing = sorted(k for k in u["need"] if k not in needed)
        if missing:
            u["missing"] = missing

    data = {"playset": playset, "mods": [{"id": m["id"], "name": m["name"]} for m in mods],
            "conflicts": conflicts, "overrides": overrides, "slotTitles": titles, "units": units, "modules": modules, "equipment": equipment}
    (ROOT / "data").mkdir(exist_ok=True)
    (ROOT / "data/playset.js").write_text("Archive.setPlayset(" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ");\n", encoding="utf-8")

    lines = []
    groups = defaultdict(list)
    for mid, m in modules.items():
        groups[m["category"] or "-"].append(f'  {mid}  [{m.get("techYear", "special project or start")}]  {m["name"]}')
    for c in sorted(groups):
        lines += [c, *groups[c], ""]
    (ROOT / "data/playset-modules.txt").write_text("\n".join(lines), encoding="utf-8")
    print(f"{playset}: {len(units)} units, {len(modules)} modules, {len(equipment)} equipment, {len(conflicts)} redefinitions, {len(overrides)} file overrides")


main()
