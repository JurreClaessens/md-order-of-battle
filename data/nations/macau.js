Archive.addNation({
 "id": "macau",
 "tag": "MAC",
 "name": "Macau",
 "summary": "A Chinese special region with a small Chinese garrison.",
 "divisions": [
  {
   "id": "peoples-liberation-army-macau-garrison-2000",
   "type": "Garrison",
   "era": 2000,
   "name": "People’s Liberation Army Macau Garrison",
   "designation": "Taipa",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 32,
   "columns": [
    {
     "label": "Motorised infantry battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_Recce_Comp"]
    },
    {
     "label": "Motorised infantry battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "special-operations-group-2000",
   "type": "Police",
   "era": 2000,
   "name": "Special Operations Group",
   "designation": "Macau",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 14,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "peoples-liberation-army-macau-garrison-2010",
   "type": "Garrison",
   "era": 2010,
   "name": "People’s Liberation Army Macau Garrison",
   "designation": "Taipa",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 32,
   "columns": [
    {
     "label": "Motorised infantry battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_Recce_Comp"]
    },
    {
     "label": "Motorised infantry battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "special-operations-group-2010",
   "type": "Police",
   "era": 2010,
   "name": "Special Operations Group",
   "designation": "Macau",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 14,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "peoples-liberation-army-macau-garrison-2020",
   "type": "Garrison",
   "era": 2020,
   "name": "People’s Liberation Army Macau Garrison",
   "designation": "Taipa",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 33,
   "columns": [
    {
     "label": "Motorised infantry battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_Recce_Comp"]
    },
    {
     "label": "Motorised infantry battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "special-operations-group-2020",
   "type": "Police",
   "era": 2020,
   "name": "Special Operations Group",
   "designation": "Macau",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 15,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "peoples-liberation-army-macau-garrison-2030",
   "type": "Garrison",
   "era": 2030,
   "name": "People’s Liberation Army Macau Garrison",
   "designation": "Taipa",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 33,
   "columns": [
    {
     "label": "Motorised infantry battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_Recce_Comp"]
    },
    {
     "label": "Motorised infantry battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "special-operations-group-2030",
   "type": "Police",
   "era": 2030,
   "name": "Special Operations Group",
   "designation": "Macau",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 15,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  }
 ],
 "equipment": [
  {
   "id": "apc",
   "name": "Armoured personnel carriers",
   "class": "Armoured personnel carrier",
   "variants": [
    {
     "name": "ZSL-92 (garrison)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "adapted:ZSL-92A",
     "status": "In service",
     "service": "In service from 1999",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "machine_gun_ammo_2",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "special_type_slot_4": "tank_battlestation_1",
      "special_type_slot_2": "afv_reverse_doors",
      "special_type_slot_1": "afv_troop_capacity"
     },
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
     "name": "Police patrol vehicles",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_util_vehicle_5",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2000",
     "modules": {},
     "note": ""
    }
   ]
  },
  {
   "id": "imv",
   "name": "IMVs and MRAPs",
   "class": "IMV / MRAP",
   "variants": [
    {
     "name": "Mengshi CSK-131 (garrison)",
     "eras": [2020, 2030],
     "design": "util_vehicle_4",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2017",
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
