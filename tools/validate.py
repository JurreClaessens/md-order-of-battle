import sys

from rules import ROOT, Rules, unwrap

ERAS = (2000, 2010, 2020, 2030)
STATUSES = {"In service", "Limited service", "Contracted", "Planned", "Projected", "Reserve"}
FIELDED = STATUSES | {"Retired"}
TRIALS = {"Experimental", "Cancelled", "Planned"}
SHELVED = {"Cancelled", "Prototype", "Export only"}
BASIS = ("built", "mod", "fixed", "adapted:")
NATION = {"id": str, "tag": str, "name": str, "summary": str, "divisions": list, "equipment": list, "prototypes": list, "sources": list}
DIVISION = {"id": str, "type": str, "era": int, "name": str, "designation": str, "role": str, "status": str, "targetWidth": (int, float), "columns": list, "support": list, "note": str}
LINE = {"id": str, "name": str, "class": str, "variants": list}
VARIANT = {"name": str, "eras": list, "design": str, "basis": str, "status": str, "service": str, "modules": dict, "note": str}


def shape(item, fields, where):
    return [f"{where}: field {key} is missing or has the wrong type" for key, kind in fields.items() if not isinstance(item.get(key), kind)]


def check_division(rules, division):
    where = f"{division.get('era')} {division.get('name')}"
    errors = shape(division, DIVISION, where)
    if errors:
        return errors
    errors = [f"{where}: {e}" for e in rules.division(division)]
    if division["era"] not in ERAS:
        errors.append(f"{where}: unknown era")
    if division["status"] not in (TRIALS if division["type"] == "Experimental" else STATUSES):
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


def check_nation(rules, nation_id):
    path = ROOT / "data" / "nations" / f"{nation_id}.js"
    if not path.exists():
        return [f"{path.name} is listed in data/nations.js but does not exist"], [], (0, 0, 0)
    try:
        nation = unwrap(path)
    except ValueError as error:
        return [f"{path.name} is not valid JSON: {error}"], [], (0, 0, 0)
    errors, warnings = shape(nation, NATION, nation_id), []
    if errors:
        return errors, warnings, (0, 0, 0)
    if nation["id"] != nation_id:
        errors.append(f"id is {nation['id']}, file is {nation_id}.js")
    for division in nation["divisions"]:
        errors += check_division(rules, division)
    for key, statuses in (("equipment", FIELDED), ("prototypes", SHELVED)):
        for line in nation[key]:
            found, late = check_line(rules, line, statuses)
            errors += found
            warnings += late
    missing = [e for e in ERAS if e not in {d.get("era") for d in nation["divisions"]}]
    if missing:
        errors.append(f"no division for {missing}")
    ids = [item.get("id") for item in nation["divisions"] + nation["equipment"] + nation["prototypes"]]
    errors += [f"duplicate id {i}" for i in sorted({i for i in ids if ids.count(i) > 1})]
    return errors, warnings, (len(nation["divisions"]), sum(len(l["variants"]) for l in nation["equipment"]), sum(len(l["variants"]) for l in nation["prototypes"]))


def main():
    rules = Rules(unwrap(ROOT / "data" / "playset.js"))
    listed = unwrap(ROOT / "data" / "nations.js")
    failures = 0
    for nation_id in listed:
        errors, warnings, (divisions, designs, shelved) = check_nation(rules, nation_id)
        failures += len(errors)
        print(f"{nation_id}: {divisions} divisions, {designs} designs, {shelved} prototypes, {len(errors)} errors")
        for line in errors:
            print(f"  error    {line}")
        if "--game-years" in sys.argv:
            for line in warnings:
                print(f"  game year  {line}")
    unlisted = {p.stem for p in (ROOT / "data" / "nations").glob("*.js")} - set(listed)
    for name in sorted(unlisted):
        failures += 1
        print(f"error: data/nations/{name}.js is not listed in data/nations.js")
    print("All checks passed." if not failures else f"{failures} errors.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
