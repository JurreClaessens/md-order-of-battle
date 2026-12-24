Archive.addNation({
 "id": "unita",
 "tag": "UNI",
 "name": "UNITA",
 "summary": "The rebel side of the Angolan civil war. It lost its cities in 1999 and its leader in February 2002, and became a political party.",
 "divisions": [
  {
   "id": "unita-brigades-2000",
   "type": "Militia",
   "era": 2000,
   "name": "UNITA brigades",
   "designation": "Moxico and the central highlands",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 41,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Disbanded in 2002. Later years are only for a game where UNITA wins."
  },
  {
   "id": "unita-brigades-2010",
   "type": "Militia",
   "era": 2010,
   "name": "UNITA brigades",
   "designation": "Moxico and the central highlands",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 41,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Disbanded in 2002. Later years are only for a game where UNITA wins."
  },
  {
   "id": "unita-brigades-2020",
   "type": "Militia",
   "era": 2020,
   "name": "UNITA brigades",
   "designation": "Moxico and the central highlands",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 42,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Disbanded in 2002. Later years are only for a game where UNITA wins."
  },
  {
   "id": "unita-brigades-2030",
   "type": "Militia",
   "era": 2030,
   "name": "UNITA brigades",
   "designation": "Moxico and the central highlands",
   "role": "Local defence",
   "status": "Projected",
   "targetWidth": 42,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Disbanded in 2002. Later years are only for a game where UNITA wins."
  }
 ],
 "equipment": [
  {
   "id": "tanks",
   "name": "Main battle tanks",
   "class": "Main battle tank",
   "variants": [
    {
     "name": "Captured T-55",
     "eras": [2000],
     "design": "medium_tank_chassis_0",
     "basis": "adapted:T-55A",
     "status": "In service",
     "service": "In service 1993–2000",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "reload_type_slot": "manual_loading",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "rockets",
   "name": "Rocket artillery",
   "class": "Multiple rocket launcher",
   "variants": [
    {
     "name": "Captured BM-21",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_rocket_chassis_0",
     "basis": "adapted:BM-21 Grad",
     "status": "In service",
     "service": "In service from 1993",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen1",
      "turret_type_slot": "tank_no_turret",
      "reload_type_slot": "thirty_two_missile_pack",
      "ammunition_load_slot": "artillery_light_ammo_1",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "afv_gasoline_engine_gen2",
      "special_type_slot_1": "fire_ammo_1",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "artillery",
   "name": "Towed artillery",
   "class": "Towed howitzer",
   "variants": [
    {
     "name": "Captured D-30",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_1",
     "basis": "adapted:D-30",
     "status": "In service",
     "service": "In service from 1993",
     "modules": {},
     "note": ""
    }
   ]
  },
  {
   "id": "missiles",
   "name": "Infantry missiles",
   "class": "Portable missile",
   "variants": [
    {
     "name": "RPG-7",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_tank_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In use until the peace deal of 2002",
     "modules": {},
     "note": ""
    },
    {
     "name": "9K32 Strela-2",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_Air_0",
     "basis": "fixed",
     "status": "In service",
     "service": "In use until the peace deal of 2002",
     "modules": {},
     "note": ""
    }
   ]
  }
 ],
 "prototypes": [],
 "sources": [
  {
   "title": "Millennium Dawn: starting forces in 2000 (game files)",
   "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2777392649"
  }
 ]
});
