Archive.addNation({
 "id": "sao-tome",
 "tag": "SAO",
 "name": "Sao Tome and Principe",
 "summary": "A tiny coast guard and army with no heavy weapons.",
 "divisions": [
  {
   "id": "armed-forces-of-sao-tome-and-principe-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "Armed Forces of São Tomé and Príncipe",
   "designation": "São Tomé",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 13,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "presidential-guard-unit-2000",
   "type": "Presidential guard",
   "era": 2000,
   "name": "Presidential Guard Unit",
   "designation": "São Tomé",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 7,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "armed-forces-of-sao-tome-and-principe-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "Armed Forces of São Tomé and Príncipe",
   "designation": "São Tomé",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 13,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "presidential-guard-unit-2010",
   "type": "Presidential guard",
   "era": 2010,
   "name": "Presidential Guard Unit",
   "designation": "São Tomé",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 7,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "armed-forces-of-sao-tome-and-principe-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "Armed Forces of São Tomé and Príncipe",
   "designation": "São Tomé",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 14,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "presidential-guard-unit-2020",
   "type": "Presidential guard",
   "era": 2020,
   "name": "Presidential Guard Unit",
   "designation": "São Tomé",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 8,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "armed-forces-of-sao-tome-and-principe-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "Armed Forces of São Tomé and Príncipe",
   "designation": "São Tomé",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 14,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "presidential-guard-unit-2030",
   "type": "Presidential guard",
   "era": 2030,
   "name": "Presidential Guard Unit",
   "designation": "São Tomé",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 8,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  }
 ],
 "equipment": [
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
     "service": "In service from 1980",
     "modules": {},
     "note": ""
    }
   ]
  },
  {
   "id": "frigates",
   "name": "Frigates and corvettes",
   "class": "Warship",
   "variants": [
    {
     "name": "Coast guard boats (Zaire)",
     "eras": [2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2018",
     "modules": {
      "fixed_ship_battery_slot": "module_chain_gun",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_3",
      "rear_1_custom_slot": "module_light_helipad_2"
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
     "name": "Land Rover Defender",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1995",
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
