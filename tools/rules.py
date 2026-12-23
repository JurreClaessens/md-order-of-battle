import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAX_COLUMNS, MAX_ROWS, MAX_SUPPORT = 5, 5, 16
REGIMENTAL_REQUIRED = (2, 4)


def unwrap(path):
    text = Path(path).read_text(encoding="utf-8").strip()
    return json.loads(text[text.index("(") + 1:text.rindex(")")])


class Rules:
    def __init__(self, playset):
        self.units, self.modules, self.equipment = playset["units"], playset["modules"], playset["equipment"]

    def split(self, design):
        m = re.fullmatch(r"(.+)_(\d+)", design)
        if not m:
            return None
        role, number = m.groups()
        base = self.equipment.get(role, {}).get("duplicateOf") or role
        hull = f"{base}_{number}"
        if hull not in self.equipment:
            return None
        base = self.equipment[hull].get("archetype") or base
        return (role if role in self.equipment else base, base, hull)

    def slots(self, hull):
        item = self.equipment[hull]
        parent = item.get("parent") or item.get("archetype")
        own = item.get("slots")
        if not isinstance(own, dict):
            return self.slots(parent) if parent else {}
        out = {}
        for slot, body in own.items():
            if body == "inherit":
                archetype = item.get("archetype")
                body = self.slots(parent).get(slot) or (self.slots(archetype).get(slot) if archetype else None)
            if body:
                out[slot] = body
        return out

    def design(self, design, chosen):
        parts = self.split(design)
        if not parts:
            return [f"unknown hull {design}"]
        role, base, hull = parts
        errors = []
        unknown = [m for m in chosen.values() if m not in self.modules]
        if unknown:
            return [f"unknown module {m}" for m in unknown]
        slots = self.slots(hull)
        types = set(self.equipment[role].get("types") or [])
        allowed = {s: set(b["categories"]) for s, b in slots.items()}
        granted = set(self.equipment[base].get("types") or [])
        for m in chosen.values():
            for slot, cats in self.modules[m]["opens"].items():
                if slot in allowed:
                    allowed[slot] |= set(cats)
            granted |= set(self.modules[m]["roles"])
        categories = {self.modules[m]["category"] for m in chosen.values()}
        for slot, m in chosen.items():
            info = self.modules[m]
            if slot not in slots:
                errors.append(f"{m}: hull has no slot {slot}")
            elif info["category"] not in allowed[slot]:
                errors.append(f"{m}: not allowed in {slot}")
            clash = types & set(info["forbid"])
            if clash:
                errors.append(f"{m}: forbidden for {', '.join(sorted(clash))}")
            if types == set(info["forbidExact"]):
                errors.append(f"{m}: forbidden for plain {', '.join(sorted(types))}")
            for other in sorted(categories & set(info["forbidCategories"])):
                errors.append(f"{m}: excludes {other}")
        for slot, body in slots.items():
            if body["required"] and slot not in chosen:
                errors.append(f"required slot {slot} is empty")
        caps = {(k, i): n for h in (base, hull) for k, i, n in self.equipment[h].get("limits", [])}
        for (kind, item), most in caps.items():
            count = sum(1 for m in chosen.values() if item == (m if kind == "module" else self.modules[m]["category"]))
            if count > most:
                errors.append(f"{count} of {item}, limit {most}")
        missing = types - granted
        if missing:
            errors.append(f"no module unlocks the {', '.join(sorted(missing))} role")
        return errors

    def late(self, design, chosen, era):
        _, _, hull = self.split(design)
        out = [(design, self.equipment[hull].get("year"))] + [(m, self.modules[m].get("techYear")) for m in chosen.values()]
        return [(i, y) for i, y in out if y and y > era]

    def width(self, division):
        ids = [u for c in division["columns"] for u in c["battalions"] + c.get("regimental", [])] + division["support"]
        return round(sum(self.units[u]["width"] for u in ids if u in self.units), 1)

    def division(self, d):
        errors = []
        if not 1 <= len(d["columns"]) <= MAX_COLUMNS:
            errors.append(f"{len(d['columns'])} regiment columns, limit {MAX_COLUMNS}")
        if len(d["support"]) > MAX_SUPPORT:
            errors.append(f"{len(d['support'])} support units, limit {MAX_SUPPORT}")
        placed = [(u, "support", None) for u in d["support"]]
        present = set()
        for i, c in enumerate(d["columns"], 1):
            line, regimental = c["battalions"], c.get("regimental", [])
            placed += [(u, "battalion", None) for u in line]
            groups = {self.units[u]["group"] for u in line if u in self.units}
            present |= groups
            if len(groups) > 1:
                errors.append(f"column {i} mixes {', '.join(sorted(groups))}")
            if not 1 <= len(line) <= MAX_ROWS:
                errors.append(f"column {i} has {len(line)} battalions, limit {MAX_ROWS}")
            if len(regimental) > len(REGIMENTAL_REQUIRED):
                errors.append(f"column {i} has too many regimental supports")
            for need, u in zip(REGIMENTAL_REQUIRED, regimental):
                if len(line) < need:
                    errors.append(f"column {i}: {u} needs {need} battalions")
            placed += [(u, "regimental", groups) for u in regimental]
        for u, place, groups in placed:
            info = self.units.get(u)
            if not info:
                errors.append(f"unknown unit {u}")
                continue
            if info["kind"] != place:
                errors.append(f"{u} is a {info['kind']} unit, placed as {place}")
            if info["hqOnly"]:
                errors.append(f"{u} is only allowed in army HQ templates")
            if info.get("missing"):
                errors.append(f"{u} needs missing equipment {', '.join(info['missing'])}")
            if info["groups"] and not set(info["groups"]) & (groups if groups is not None else present or set(info["groups"])):
                errors.append(f"{u} cannot join this formation type")
        dupes = {u for u in d["support"] if d["support"].count(u) > 1}
        if dupes:
            errors.append(f"duplicate support {', '.join(sorted(dupes))}")
        return errors
