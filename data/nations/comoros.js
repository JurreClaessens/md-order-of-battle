Archive.addNation({
 "id": "comoros",
 "tag": "COM",
 "name": "Comoros",
 "summary": "Island state with a tiny army and more than twenty coups or attempts.",
 "divisions": [
  {
   "id": "national-development-army-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "National Development Army",
   "designation": "Moroni",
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
   "id": "presidential-guard-2000",
   "type": "Presidential guard",
   "era": 2000,
   "name": "Presidential guard",
   "designation": "Moroni",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 9,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "national-development-army-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "National Development Army",
   "designation": "Moroni",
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
   "id": "presidential-guard-2010",
   "type": "Presidential guard",
   "era": 2010,
   "name": "Presidential guard",
   "designation": "Moroni",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 9,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "national-development-army-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "National Development Army",
   "designation": "Moroni",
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
   "id": "presidential-guard-2020",
   "type": "Presidential guard",
   "era": 2020,
   "name": "Presidential guard",
   "designation": "Moroni",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 10,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "national-development-army-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "National Development Army",
   "designation": "Moroni",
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
   "id": "presidential-guard-2030",
   "type": "Presidential guard",
   "era": 2030,
   "name": "Presidential guard",
   "designation": "Moroni",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 10,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces"]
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
     "service": "In service from 1995",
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
     "name": "Coast guard boats",
     "eras": [2010, 2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2008",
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
     "name": "Toyota Land Cruiser pickup",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2000",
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
