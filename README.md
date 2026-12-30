# Order of Battle: Millennium Dawn 2000–2030

A static catalogue of real divisions and equipment, plus clearly marked fictional timelines, mapped to the units and designer modules in your "MD TESTBED" playset. Open `index.html` in a browser. It needs no server and no internet connection.

## Folders

| Path | Contents |
| --- | --- |
| `data/nations.js` | Lists of nations and formables, in menu order |
| `data/nations/<id>.js` | One real nation: JSON inside `Archive.addNation(...)` |
| `data/alternates/<id>.js` | Alt-history version of that nation, fictional |
| `data/formables/<id>.js` | A nation that can be formed in Millennium Dawn, fictional |
| `data/game.js`, `assets/game/` | Equipment pictures from Millennium Dawn and its submods, used with permission. Optional |
| `data/photos.js`, `assets/photos/` | Free photos with their credits. Optional |
| `data/playset.js` | Units, modules and hulls read from your mods. Generated, do not edit |
| `data/playset-modules.txt` | The same modules as a readable list, for looking up IDs |
| `assets/js/` | Interface code |
| `assets/js/design.js` | Slot order and expected stats of a design |
| `assets/js/silhouettes-*.js` | Vehicle icons: land, air, aircraft, sea and missile |
| `tools/` | Playset reader and data checker (Python 3, no packages needed) |

## Add a nation

1. Copy an existing file in `data/nations/`, for example `poland.js`, to `data/nations/<id>.js`.
2. Set `id` to the same text as the file name, then replace the content. Keep it valid JSON: double quotes, no trailing commas.
3. Add `{"id": "<id>", "tag": "<game tag>", "name": "<name>", "group": "<region>"}` to the first list in `data/nations.js`. The menu groups nations by `group`.
4. Run `python tools/validate.py` and fix any errors.
5. Reload `index.html`.

No interface code changes are needed.

For most nations, the equipment and formations of 2000 come from Millennium Dawn's own starting forces. Retirement years and everything after 2000 were added by hand from public sources, so years can be off by one or two. Later loadouts reuse the closest real design in the catalogue, and the page says which one.

## Fictional timelines

Real history and fiction never share a file.

- **Alt-history:** put the file in `data/alternates/` under the same file name as the nation, set `id` to `<id>-alt`, and add `"alt": true` to the nation's entry in `data/nations.js`. The page then shows the switch.
- **Formables:** put the file in `data/formables/` and add it to the second list in `data/nations.js`. Every formable on the list exists in Millennium Dawn's files. `members` lists the nations it is made of, most important first, taken from the mod's own integrate decisions. The page then adds the equipment and prototypes of those nations by itself, so `equipment` only needs the new designs. These come first in each list and are marked New. `budget` is `very large`, `large`, `medium` or `small`: an estimate of what the members can spend together, which decides how many new designs the state gets and how advanced they are.

Both use the nation schema with two more fields: `fiction`, the warning shown at the top of the page, and `eras`, the years the timeline covers. Every division and design in them has the status `Fictional`. A real design keeps its real name and loadout, and only its user is imagined.

## Nation schema

Every field is required unless marked optional.

```json
{
  "id": "poland",
  "tag": "POL",
  "name": "Poland",
  "summary": "One or two sentences.",
  "divisions": [],
  "equipment": [],
  "prototypes": [],
  "sources": [{ "title": "Page title", "url": "https://example.com" }]
}
```

### Division

```json
{
  "id": "6th-airborne-brigade-2010",
  "type": "Airborne",
  "era": 2010,
  "name": "6th Airborne Brigade",
  "designation": "Kraków",
  "role": "Airborne reaction",
  "status": "In service",
  "targetWidth": 12,
  "columns": [
    {
      "label": "Parachute Battalion 1",
      "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
      "regimental": ["Weapons_company"]
    }
  ],
  "support": ["L_Engi_Comp", "communications_company"],
  "note": "How the real unit maps to the template."
}
```

- `type`: the kind of formation. Each era lists one template for every main kind the nation had. The page uses it in the jump list.
- Infantry battalions follow how the unit normally moves: `L_Inf_Bat` and other light battalions walk, parachute or fly in, `Mot_*` battalions have their own trucks or utility vehicles, `Hvy_Mot_Inf_Bat` rides in IMVs or MRAPs, and `Mech_*` and `Arm_*` battalions ride in armoured carriers or fighting vehicles.
- `era`: 2000, 2010, 2020 or 2030, based on when the real unit had this structure. Each nation needs at least one division per era.
- `columns`: 1 to 5 real battalions. `battalions` lists the real companies in each one, 1 to 5 tiles from a single battalion group.
- `regimental` (optional): up to 2 units. The first needs 2 tiles in that column, the second needs 4.
- `support`: up to 16 different support units.
- `targetWidth`: must equal the summed width of all units. The checker prints the right number if it differs.

### Equipment type

One entry per type of equipment, with every main model inside it. Models that served side by side are all shown for the same era.

```json
{
  "id": "tanks",
  "name": "Main battle tanks",
  "class": "Main battle tank",
  "variants": [
    {
      "name": "Leopard 2A4",
      "eras": [2010, 2020, 2030],
      "design": "medium_tank_chassis_1",
      "basis": "built",
      "status": "In service",
      "service": "Received from 2002",
      "modules": { "main_armament_slot": "tank_medium_cannon_2" },
      "note": "What the real model is."
    }
  ]
}
```

- `eras`: every era in which the model really served. In-game technology years never decide this.
- `design`: a hull or equipment ID with its number.
- `modules`: designer slot ID to module ID. All required slots must be filled. Leave it as `{}` for equipment without a designer, such as towed guns.
- Missile frames (`sc_`) start at the frame closest to the first listed era. Their year is not a limit, because research unlocks newer frames for the same loadout.
- `basis`: where the loadout comes from.
  - `mod`: Millennium Dawn's own design of this vehicle.
  - `adapted:NAME`: based on the design called NAME as the closest match, and changed where a part clearly differs.
  - `built`: put together by hand from the real vehicle's main features.
  - `fixed`: no designer slots.

### Prototypes

`prototypes` uses the same format as `equipment`, with the statuses listed for prototypes below. `eras` are the years in which production would have been a realistic choice. Start each `id` with `proto-` so it stays unique. Never put anything here that was in normal service with the nation.

`data/others/<id>.js` holds the Other tab: `Archive.addOther("id", [lines])`, with lines in the same format as `equipment`. It is for equipment that fits no other tab: retired before 2000, never used by the nation, or in the mods with no real counterpart. Equipment retired before 2000 has `eras` set to `[2000]` and its real years in `service`. Write a decade when the exact year is not confirmed. Give the nation `"other": true` in `data/nations.js`, so the page knows the file exists. It is only loaded when someone opens the tab.

The Suggestions tab opens a filled-in issue on GitHub, using `.github/ISSUE_TEMPLATE/suggestion.yml`. If you copy this site, change `repository` in `assets/js/suggestions.js`.

### Design page

Each vehicle has its own page address, `#nation/year/equipment/<line id>.<vehicle name>`. The page builds itself from the data:

- Slots appear in the order of the game's designer. A slot missing from `modules` shows as "Leave empty".
- "What you should see" adds the hull and module stats from `data/playset.js`. It leaves out national bonuses, upgrades and doctrine.
- "Done" marks are saved in the visitor's own browser.

### Photos

Each design shows the first picture it has: your own, the game picture, the photo, then the drawing. `data/game.js` holds `Archive.setGame({"names": {...}, "files": [...]})`, where `names` maps `name|design ID`, or `nation/name|design ID` for one nation, to a position in `files`. The game pictures belong to the [Millennium Dawn](https://github.com/MillenniumDawn/Millennium-Dawn) team ([website](https://millenniumdawn.github.io/Millennium-Dawn/)) and the submod makers, who gave permission for this site. Ask them before you reuse the pictures.

`data/photos.js` holds `Archive.setPhotos({"names": {...}, "files": [...]})`. `names` maps a design name to a position in `files`. Each file has `file`, `author`, `page`, `licence`, `terms` and, when the picture is not exactly that model, `shows`. Use only public domain or Creative Commons pictures that allow changes and reuse, and never a picture of a different vehicle. When two different vehicles share a name, add a `name|design ID` key for one of them, with `-1` for no photo. A `nation/name|design ID` key gives one nation its own photo and wins over both. A design without a photo gets its icon as a blueprint, labelled as a drawing.

### Your own pictures

`assets/js/pictures.js` lets a visitor paste, drop or choose a picture for any design. It is shrunk to 1,000 pixels, stored in that browser with IndexedDB and shown instead of the site's photo or drawing. Nothing is uploaded or added to this repository. Each nation keeps its own picture of a design. Each address has its own storage, so a local copy and the online site do not share pictures. The backup file on each design page moves them.

### Icons

Icons are simplified drawings made in code, picked by vehicle name. Close relatives share one. To give a vehicle its own icon, add a row above the general ones in the matching `silhouettes-*.js` file: a name pattern, then a drawing with its measurements. A vehicle without its own row gets the icon of the design it is adapted from, or a general one that follows its hull and modules.

### Not covered

Small arms, engineering and recovery vehicles, minehunters, support ships and unarmed trainers are left out. Formations without a matching unit in the game, such as ground-robot battalions, are left out too. Minor models built in very small numbers may be missing.

| Design prefix | Vehicle |
| --- | --- |
| `medium_tank_chassis_` | Main battle tank |
| `medium_tank_flame_chassis_` | Infantry fighting vehicle |
| `medium_tank_amphibious_chassis_` | Armoured personnel carrier |
| `medium_tank_destroyer_chassis_` | Light tank |
| `medium_tank_artillery_chassis_` | Self-propelled artillery |
| `medium_tank_rocket_chassis_` | Rocket artillery |
| `medium_tank_aa_chassis_` | Mobile air defence |
| `medium_plane_airframe_`, `medium_plane_fighter_airframe_` | Medium multirole and fighter aircraft |
| `small_plane_airframe_`, `small_plane_strike_airframe_` | Light fighter and multirole aircraft |
| `heavy_tank_chassis_` | Attack helicopter |
| `heavy_tank_amphibious_chassis_` | Transport helicopter |
| `large_plane_airframe_`, `large_plane_*_airframe_` | Bomber, transport, patrol and early warning aircraft |
| `cv_small_plane_*`, `cv_medium_plane_*` | Carrier aircraft |
| `util_vehicle_`, `heavy_util_vehicle_` | Light vehicles and trucks, and mine-resistant vehicles |
| `Heavy_Anti_tank_` | Missile carriers |
| `land_drone_equipment_` | Armed ground robots |
| `sc_sam_missile_frame_` | Surface-to-air missile |
| `sc_cruise_missile_frame_` | Cruise and anti-ship missile |
| `sc_ballistic_missile_frame_`, `sc_hypersonic_missile_frame_` | Ballistic and hypersonic missile |
| `sc_nirbm_missile_frame_`, `sc_nuclear_missile_frame_` | Nuclear theatre and strategic missile |
| `sc_suicide_drone_frame_` | Suicide drone |
| `carrier_hull_`, `helicopter_operator_hull_`, `cruiser_hull_` | Large warships |
| `attack_submarine_hull_`, `missile_submarine_hull_` | Submarines |
| `destroyer_hull_`, `frigate_hull_`, `corvette_hull_` | Warships, also with a `stealth_` prefix |

### Status

| Value | Meaning |
| --- | --- |
| `In service` | Fielded |
| `Limited service` | Fielded in small or unconfirmed numbers |
| `Reserve` | Held in storage or reserve units |
| `Retired` | Only for `equipment`: left service before 2000, listed for 2000 as an option for the player |
| `Contracted` | Ordered or being delivered, not yet fully in service |
| `Planned` | Announced programme without a confirmed production order |
| `Projected` | Forecast of a real formation's future structure |
| `Cancelled`, `Prototype`, `Export only`, `Concept`, `Lost contest` | Only for `prototypes`. `Planned` may be used there too |
| `Retired before 2000`, `Not in service` | Only for `data/others/` |
| `Fictional` | The only value in `data/alternates/` and `data/formables/`. Also used in `data/others/` |
| `Experimental`, `Cancelled`, `Planned` | The only values for divisions with the type `Experimental` |

## Mapping rules

- One template is one brigade or regiment. A real division is split into its different brigades, and each note says how many copies the full division uses.
- One column is one real battalion, or one regiment in armies whose regiments are battalion-sized (France, India).
- One tile is one real company, squadron or battery, using the full-size unit. The game calls these units battalions, but gives them only 120 to 200 men, the size of a company.
- Company counts follow each army. A tank battalion has 4 tiles in the United States, Poland and France, and 3 in most other armies. A Russian tank battalion has 3 in a tank regiment and 4 in a motor rifle regiment.
- Artillery that does not fit in a column is attached as regiment support, one battery per slot.
- The game has no airborne or marine battalion with IMVs or MRAPs, so those units stay `Mot_Air_Inf_Bat` or `Mot_Marine_Bat`.
- `Hvy_Mot_Inf_Bat` is used only where the country's own research tree has an IMV or MRAP at that level. China's line is mostly trucks and its IMVs are utility vehicles, so its light brigades use `Mot_Inf_Bat`.
- Each IMV, MRAP, utility vehicle and truck uses the level where the mod names it, or the closest one. Its note gives the name shown in the game.
- Counters carry echelon marks: `I` for companies, `II` for support battalions.
- The game allows five columns, so some units are merged or left out. The note on each template says so where it matters.

## Check the data

```
python tools/validate.py
```

Errors are things the playset files do not allow. Add `--game-years` to also list parts the game dates later than the real equipment. That list is for information only: the real date stands, and the page does not show it.

## After changing mods

```
python tools/extract_playset.py
python tools/validate.py
```

The first command reads the active launcher playset again, and the slot names from Hearts of Iron IV itself. If the game is not in the default Steam folder, add `--game-dir "<folder>"`. The second shows which templates the change broke.

## Restyle

`assets/app.css` is compiled Tailwind CSS. Rebuild it only if you add new classes in `index.html` or `assets/js/`:

```
npm install --no-save tailwindcss@4 @tailwindcss/cli@4
npx @tailwindcss/cli -i assets/app.src.css -o assets/app.css --minify
```
