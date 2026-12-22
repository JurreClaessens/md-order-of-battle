# Playset audit: MD TESTBED

Read from the launcher database, which matches `dlc_load.json`. The Playset page in the app shows the same data.

440 units, 1444 modules and 675 equipment entries across 19 mods.

## Load order

1. Millennium Dawn: A Modern Day Mod (`2777392649`)
2. Outer Limits Division Designer (`3746029266`)
3. +Easybuff (`699587979`)
4. Millennium Dawn More Plane Models (`3562097190`)
5. Millennium Dawn More Tank Models (`3562685596`)
6. Modifier Icons (`2668048070`)
7. Lynx Enhanced (`3791529008`)
8. Millenium Dawn - Military Aircraft Procurement (`3670830426`)
9. Millennium Dawn New Companies Expanded (`3271021304`)
10. MD More Ship Models (`3372689242`)
11. Millennium Dawn: Dynamic National Spirits (`3819615914`)
12. Millenium Dawn: Superevents (`3610270112`)
13. Easybuff MD: Game Master Suite (`3757580490`)
14. MD Command Center - Player Cheat Menu (`3833990848`)
15. MD Missile Silos for Ships & Subs (`3836822655`)
16. MD Missile Designer (`3836830659`)
17. MD N-17 & N-47 Planes (`3837370448`)
18. MD Cockpits & Bomb Bays (`3837384340`)
19. Azulas Realism Pack (`3837791744`)

## Units defined twice

Outer Limits loads after Millennium Dawn, so its version wins.

| Unit | First defined by | Replaced by |
| --- | --- | --- |
| `hq_support_company` | Millennium Dawn: A Modern Day Mod | Outer Limits Division Designer |
| `hq_engineer` | Millennium Dawn: A Modern Day Mod | Outer Limits Division Designer |
| `hq_recon` | Millennium Dawn: A Modern Day Mod | Outer Limits Division Designer |
| `hq_maintenance` | Millennium Dawn: A Modern Day Mod | Outer Limits Division Designer |
| `hq_logistics` | Millennium Dawn: A Modern Day Mod | Outer Limits Division Designer |
| `hq_naval_liaison` | Millennium Dawn: A Modern Day Mod | Outer Limits Division Designer |
| `hq_air_liaison` | Millennium Dawn: A Modern Day Mod | Outer Limits Division Designer |
| `hq_specops` | Millennium Dawn: A Modern Day Mod | Outer Limits Division Designer |
| `hq_infantry` | Millennium Dawn: A Modern Day Mod | Outer Limits Division Designer |

## Whole files replaced

| File | Replaced by |
| --- | --- |
| `common/units/equipment/MD_mtg_ships.txt` | MD Missile Silos for Ships & Subs |
| `common/units/equipment/MD_plane_airframes.txt` | MD Cockpits & Bomb Bays |
| `common/technologies/armor.txt` | Millennium Dawn New Companies Expanded |
| `common/technologies/custom_tech.txt` | Millennium Dawn New Companies Expanded |
| `common/technologies/engineering.txt` | Millennium Dawn New Companies Expanded |
| `common/technologies/helicopter_techs.txt` | Millennium Dawn New Companies Expanded |
| `common/technologies/industry.txt` | Millennium Dawn New Companies Expanded |
| `common/technologies/infantry.txt` | Millennium Dawn New Companies Expanded |
| `common/technologies/land_doctrine.txt` | Millennium Dawn New Companies Expanded |
| `common/technologies/NSB_armor.txt` | Millennium Dawn New Companies Expanded |
| `common/technologies/NSB_artillery.txt` | Millennium Dawn New Companies Expanded |
| `common/technologies/naval.txt` | MD More Ship Models |

## Units that need missing equipment

No mod in the playset defines the equipment these ask for, so they probably cannot be supplied. This comes from reading the files, not from an in-game test. No template in the catalogue uses them.

| Unit | From | Missing |
| --- | --- | --- |
| `hq_support_company` | Outer Limits Division Designer | `infantry_equipment` |
| `hq_engineer` | Outer Limits Division Designer | `infantry_equipment`, `support_equipment` |
| `hq_recon` | Outer Limits Division Designer | `infantry_equipment`, `support_equipment` |
| `hq_maintenance` | Outer Limits Division Designer | `support_equipment` |
| `hq_logistics` | Outer Limits Division Designer | `support_equipment` |
| `hq_naval_liaison` | Outer Limits Division Designer | `support_equipment` |
| `hq_air_liaison` | Outer Limits Division Designer | `support_equipment` |
| `hq_specops` | Outer Limits Division Designer | `support_equipment` |
| `hq_infantry` | Outer Limits Division Designer | `infantry_equipment` |
| `fire_support` | Outer Limits Division Designer | `infantry_equipment`, `support_equipment` |
| `mot_fire_support` | Outer Limits Division Designer | `infantry_equipment`, `motorized_equipment`, `support_equipment` |
| `rocket_battery` | Outer Limits Division Designer | `rocket_artillery_equipment` |
| `anti_air_battery` | Outer Limits Division Designer | `anti_air_equipment` |
| `anti_tank_battery` | Outer Limits Division Designer | `anti_tank_equipment` |
| `hq_military_police` | Outer Limits Division Designer | `support_equipment` |
| `hq_field_hospital` | Outer Limits Division Designer | `support_equipment` |
| `hq_signal` | Outer Limits Division Designer | `support_equipment` |
| `hq_motorized` | Outer Limits Division Designer | `infantry_equipment`, `motorized_equipment` |
| `hq_mechanized` | Outer Limits Division Designer | `infantry_equipment`, `mechanized_equipment` |
| `hq_armored_car` | Outer Limits Division Designer | `armored_car_equipment`, `infantry_equipment` |
| `hq_paratrooper` | Outer Limits Division Designer | `infantry_equipment` |
| `hq_light_armor` | Outer Limits Division Designer | `infantry_equipment`, `light_tank_chassis` |
| `hq_medium_armor` | Outer Limits Division Designer | `infantry_equipment` |
| `hq_heavy_armor` | Outer Limits Division Designer | `infantry_equipment` |
| `light_sp_anti_air_brigade` | Outer Limits Division Designer | `light_tank_aa_chassis` |
| `heavy_sp_anti_air_brigade` | Outer Limits Division Designer | `heavy_tank_aa_chassis` |
| `super_heavy_sp_anti_air_brigade` | Outer Limits Division Designer | `super_heavy_tank_aa_chassis` |
| `modern_sp_anti_air_brigade` | Outer Limits Division Designer | `modern_tank_aa_chassis` |
| `light_sp_anti_air_support` | Outer Limits Division Designer | `light_tank_aa_chassis` |
| `heavy_sp_anti_air_support` | Outer Limits Division Designer | `heavy_tank_aa_chassis` |
| `modern_sp_anti_air_support` | Outer Limits Division Designer | `modern_tank_aa_chassis` |
| `light_tank_destroyer_brigade` | Outer Limits Division Designer | `light_tank_destroyer_chassis` |
| `heavy_tank_destroyer_brigade` | Outer Limits Division Designer | `heavy_tank_destroyer_chassis` |
| `modern_tank_destroyer_brigade` | Outer Limits Division Designer | `modern_tank_destroyer_chassis` |
| `light_tank_destroyer_support` | Outer Limits Division Designer | `light_tank_destroyer_chassis` |
| `heavy_tank_destroyer_support` | Outer Limits Division Designer | `heavy_tank_destroyer_chassis` |
| `modern_tank_destroyer_support` | Outer Limits Division Designer | `modern_tank_destroyer_chassis` |

## Correction

An earlier version said none of the Outer Limits artillery, tank destroyer and air defence units work. Some do: `field_guns`, `medium_sp_anti_air_brigade`, `medium_sp_anti_air_support`, `medium_tank_destroyer_brigade`, `medium_tank_destroyer_support` and `super_heavy_tank_destroyer_brigade` all resolve to equipment that exists.
