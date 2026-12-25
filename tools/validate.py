import json
import re
import sys

from rules import ROOT, Rules, unwrap

ERAS = (2000, 2010, 2020, 2030)
STATUSES = {"In service", "Limited service", "Contracted", "Planned", "Projected", "Reserve"}
FIELDED = STATUSES | {"Retired"}
TRIALS = {"Experimental", "Cancelled", "Planned"}
SHELVED = {"Cancelled", "Prototype", "Export only", "Planned", "Concept", "Lost contest"}
IMAGINED = {"Fictional"}
UNUSED = {"Retired before 2000", "Not in service", "Fictional"}
BASIS = ("built", "mod", "fixed", "adapted:")
NATION = {"id": str, "tag": str, "name": str, "summary": str, "divisions": list, "equipment": list, "prototypes": list, "sources": list}
DIVISION = {"id": str, "type": str, "era": int, "name": str, "designation": str, "role": str, "status": str, "targetWidth": (int, float), "columns": list, "support": list, "note": str}
LINE = {"id": str, "name": str, "class": str, "variants": list}
VARIANT = {"name": str, "eras": list, "design": str, "basis": str, "status": str, "service": str, "modules": dict, "note": str}


def shape(item, fields, where):
    return [f"{where}: field {key} is missing or has the wrong type" for key, kind in fields.items() if not isinstance(item.get(key), kind)]


def check_division(rules, division, fiction):
    where = f"{division.get('era')} {division.get('name')}"
    errors = shape(division, DIVISION, where)
    if errors:
        return errors
    errors = [f"{where}: {e}" for e in rules.division(division)]
    if division["era"] not in ERAS:
        errors.append(f"{where}: unknown era")
    if division["status"] not in (IMAGINED if fiction else TRIALS if division["type"] == "Experimental" else STATUSES):
        errors.append(f"{where}: unknown status {division['status']}")
    width = rules.width(division)
    if width != division["targetWidth"]:
        errors.append(f"{where}: targetWidth is {division['targetWidth']}, units add up to {width:g}")
    return errors


def check_line(rules, line, statuses):
    errors, warnings = shape(line, LINE, line.get("name", "equipment line")), []
    if errors:
        return errors, warnings
    names = [v.get("name") for v in line["variants"]]
    errors += [f"{line['name']}: {n} is listed twice" for n in sorted({n for n in names if names.count(n) > 1})]
    for variant in line["variants"]:
        where = f"{line['name']} / {variant.get('name')}"
        broken = shape(variant, VARIANT, where)
        if broken:
            errors += broken
            continue
        eras = variant["eras"]
        if not eras or eras != sorted(set(eras)) or not set(eras) <= set(ERAS):
            errors.append(f"{where}: eras {eras} are not a sorted list of {list(ERAS)}")
            continue
        if not variant["basis"].startswith(BASIS):
            errors.append(f"{where}: unknown basis {variant['basis']}")
        if variant["status"] not in statuses:
            errors.append(f"{where}: unknown status {variant['status']}")
        found = rules.design(variant["design"], variant["modules"])
        errors += [f"{where}: {e}" for e in found]
        if rules.split(variant["design"]) and all(m in rules.modules for m in variant["modules"].values()):
            late = rules.late(variant["design"], variant["modules"], min(variant["eras"]))
            warnings += [f"{where}: {i} is dated {y} in the game" for i, y in late]
    return errors, warnings


def check_nation(rules, folder, nation_id, key):
    path = ROOT / "data" / folder / f"{nation_id}.js"
    if not path.exists():
        return [f"{path.name} is listed in data/nations.js but does not exist"], [], (0, 0, 0)
    try:
        nation = unwrap(path)
    except ValueError as error:
        return [f"{path.name} is not valid JSON: {error}"], [], (0, 0, 0)
    errors, warnings = shape(nation, NATION, nation_id), []
    if errors:
        return errors, warnings, (0, 0, 0)
    if nation["id"] != key:
        errors.append(f"id is {nation['id']}, expected {key}")
    if (folder != "nations") != bool(nation.get("fiction")):
        errors.append("only alternates and formables carry the fiction text, and they must have it")
    for division in nation["divisions"]:
        errors += check_division(rules, division, folder != "nations")
    for key, statuses in (("equipment", FIELDED), ("prototypes", SHELVED)):
        for line in nation[key]:
            found, late = check_line(rules, line, statuses if folder == "nations" else IMAGINED)
            errors += found
            warnings += late
    members = nation.get("members", [])
    if folder == "formables" and not members:
        errors.append("a formable needs a list of members")
    if folder == "formables" and nation.get("budget") not in ("very large", "large", "medium", "small"):
        errors.append("budget must be very large, large, medium or small")
    errors += [f"member {m} has no file in data/nations" for m in members if not (ROOT / "data" / "nations" / f"{m}.js").exists()]
    errors += [f"member {m} is listed twice" for m in sorted({m for m in members if members.count(m) > 1})]
    wanted = ERAS if folder == "nations" else nation.get("eras", ERAS)
    missing = [e for e in wanted if e not in {d.get("era") for d in nation["divisions"]}]
    if missing:
        errors.append(f"no division for {missing}")
    ids = [item.get("id") for item in nation["divisions"] + nation["equipment"] + nation["prototypes"]]
    errors += [f"duplicate id {i}" for i in sorted({i for i in ids if ids.count(i) > 1})]
    return errors, warnings, (len(nation["divisions"]), sum(len(l["variants"]) for l in nation["equipment"]), sum(len(l["variants"]) for l in nation["prototypes"]))


def check_other(rules, nation):
    path = ROOT / "data" / "others" / f"{nation['id']}.js"
    if path.exists() != bool(nation.get("other")):
        return [f"{nation['id']}: data/others and the other field in data/nations.js do not match"], 0
    if not path.exists():
        return [], 0
    text = path.read_text(encoding="utf-8")
    head = f'Archive.addOther("{nation["id"]}", '
    if not text.startswith(head):
        return [f"{path.name} does not start with {head}"], 0
    try:
        lines = json.loads(text[len(head):text.rindex(")")])
    except ValueError as error:
        return [f"{path.name} is not valid JSON: {error}"], 0
    errors = [e for line in lines for e in check_line(rules, line, UNUSED)[0]]
    ids = [line.get("id") for line in lines]
    errors += [f"duplicate id {i}" for i in sorted({i for i in ids if ids.count(i) > 1})]
    return errors, sum(len(line["variants"]) for line in lines)


def listing():
    text = (ROOT / "data" / "nations.js").read_text(encoding="utf-8")
    nations, formables = [json.loads(m) for m in re.findall(r"Archive\.set\w+\((\[.*?\])\);", text, re.S)]
    jobs = [("nations", n["id"], n["id"]) for n in nations]
    jobs += [("alternates", n["id"], f"{n['id']}-alt") for n in nations if n.get("alt")]
    return jobs + [("formables", n["id"], n["id"]) for n in formables]


def check_photos():
    path = ROOT / "data" / "photos.js"
    if not path.exists():
        return []
    photos = unwrap(path)
    files, names = photos["files"], photos["names"]
    folder = ROOT / "assets" / "photos"
    stored = {p.name for p in folder.iterdir()}
    errors = [f"photo of {name} points to nothing" for name, i in names.items() if not (-1 if "|" in name else 0) <= i < len(files)]
    for item in files:
        errors += [f"photo {item.get('file')} has no {key}" for key in ("file", "author", "page", "licence") if not item.get(key)]
        if item.get("licence", "").startswith("CC BY") and not item.get("terms"):
            errors.append(f"photo {item['file']} has no licence link")
        if item.get("file") not in stored:
            errors.append(f"photo {item.get('file')} is missing")
    errors += [f"photo {name} is not used" for name in sorted(stored - {item.get("file") for item in files})]
    return errors


def check_game():
    path = ROOT / "data" / "game.js"
    if not path.exists():
        return []
    art = unwrap(path)
    files, names = [item["file"] for item in art["files"]], art["names"]
    stored = {p.name for p in (ROOT / "assets" / "game").iterdir()}
    errors = [f"game picture of {name} points to nothing" for name, found in names.items() if not found and found != 0 or any(not 0 <= i < len(files) for i in (found if isinstance(found, list) else [found]))]
    errors += [f"game picture {name} is missing" for name in sorted(set(files) - stored)]
    return errors + [f"game picture {name} is not used" for name in sorted(stored - set(files))]


def main():
    rules = Rules(unwrap(ROOT / "data" / "playset.js"))
    jobs = listing()
    failures = 0
    for folder, nation_id, key in jobs:
        errors, warnings, (divisions, designs, shelved) = check_nation(rules, folder, nation_id, key)
        failures += len(errors)
        print(f"{key}: {divisions} divisions, {designs} designs, {shelved} prototypes, {len(errors)} errors")
        for line in errors:
            print(f"  error    {line}")
        if "--game-years" in sys.argv:
            for line in warnings:
                print(f"  game year  {line}")
    nations = json.loads(re.search(r"Archive\.setNations\((\[.*?\])\);", (ROOT / "data" / "nations.js").read_text(encoding="utf-8"), re.S)[1])
    for nation in nations:
        errors, count = check_other(rules, nation)
        failures += len(errors)
        if count or errors:
            print(f"{nation['id']}: {count} other designs, {len(errors)} errors")
        for line in errors:
            print(f"  error    {line}")
    known = {nation["id"] for nation in nations}
    for path in sorted((ROOT / "data" / "others").glob("*.js")):
        if path.stem not in known:
            failures += 1
            print(f"error: data/others/{path.name} is not listed in data/nations.js")
    listed = {(folder, nation_id) for folder, nation_id, _ in jobs}
    for folder in ("nations", "alternates", "formables"):
        for path in sorted((ROOT / "data" / folder).glob("*.js")):
            if (folder, path.stem) not in listed:
                failures += 1
                print(f"error: data/{folder}/{path.name} is not listed in data/nations.js")
    for line in check_photos() + check_game():
        failures += 1
        print(f"error: {line}")
    print("All checks passed." if not failures else f"{failures} errors.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
