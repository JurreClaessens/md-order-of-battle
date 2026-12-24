Archive.addNation({
 "id": "somali-national-alliance",
 "tag": "SNA",
 "name": "Somali National Alliance",
 "summary": "The militia of the Aidid clan, which fought the Americans in the battle of Mogadishu in 1993.",
 "divisions": [
  {
   "id": "habar-gidir-militia-2000",
   "type": "Militia",
   "era": 2000,
   "name": "Habar Gidir militia",
   "designation": "South Mogadishu and Galguduud",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 41,
   "columns": [
    {
     "label": "Militia battalion 1",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Militia battalion 2",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Militia battalion 3",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Faded away as the transitional government was formed in 2004. Later years are only for a game where it wins."
  },
  {
   "id": "habar-gidir-militia-2010",
   "type": "Militia",
   "era": 2010,
   "name": "Habar Gidir militia",
   "designation": "South Mogadishu and Galguduud",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 41,
   "columns": [
    {
     "label": "Militia battalion 1",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Militia battalion 2",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Militia battalion 3",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Faded away as the transitional government was formed in 2004. Later years are only for a game where it wins."
  },
  {
   "id": "habar-gidir-militia-2020",
   "type": "Militia",
   "era": 2020,
   "name": "Habar Gidir militia",
   "designation": "South Mogadishu and Galguduud",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 42,
   "columns": [
    {
     "label": "Militia battalion 1",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Militia battalion 2",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Militia battalion 3",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment", "medical_company"],
   "note": "Faded away as the transitional government was formed in 2004. Later years are only for a game where it wins."
  },
  {
   "id": "habar-gidir-militia-2030",
   "type": "Militia",
   "era": 2030,
   "name": "Habar Gidir militia",
   "designation": "South Mogadishu and Galguduud",
   "role": "Local defence",
   "status": "Projected",
   "targetWidth": 42,
   "columns": [
    {
     "label": "Militia battalion 1",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Militia battalion 2",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Militia battalion 3",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment", "medical_company"],
   "note": "Faded away as the transitional government was formed in 2004. Later years are only for a game where it wins."
  }
 ],
 "equipment": [
  {
   "id": "tanks",
   "name": "Main battle tanks",
   "class": "Main battle tank",
   "variants": [
    {
     "name": "M47 and T-54 (few running)",
     "eras": [2000],
     "design": "medium_tank_chassis_0",
     "basis": "adapted:T-55A",
     "status": "In service",
     "service": "In service 1991–2004",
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
   "id": "artillery",
   "name": "Towed artillery",
   "class": "Towed howitzer",
   "variants": [
    {
     "name": "Mortars and captured guns",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1991",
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
     "service": "In use until about 2004",
     "modules": {},
     "note": ""
    },
    {
     "name": "9K32 Strela-2",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_Air_0",
     "basis": "fixed",
     "status": "In service",
     "service": "In use until about 2004",
     "modules": {},
     "note": ""
    }
   ]
  },
  {
   "id": "vehicles",
   "name": "Utility vehicles and trucks",
   "class": "Utility vehicle",
   "variants": [
    {
     "name": "Technicals",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1992",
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
