Archive.addNation({
 "id": "palau",
 "tag": "PAU",
 "name": "Palau",
 "summary": "No army. The United States is responsible for defence and builds radars here.",
 "divisions": [
  {
   "id": "division-of-marine-law-enforcement-2000",
   "type": "Police",
   "era": 2000,
   "name": "Division of Marine Law Enforcement",
   "designation": "Koror",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 7,
   "columns": [
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "A stand-in for the police; there is no army."
  },
  {
   "id": "division-of-marine-law-enforcement-2010",
   "type": "Police",
   "era": 2010,
   "name": "Division of Marine Law Enforcement",
   "designation": "Koror",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 7,
   "columns": [
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "A stand-in for the police; there is no army."
  },
  {
   "id": "division-of-marine-law-enforcement-2020",
   "type": "Police",
   "era": 2020,
   "name": "Division of Marine Law Enforcement",
   "designation": "Koror",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 8,
   "columns": [
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "A stand-in for the police; there is no army."
  },
  {
   "id": "division-of-marine-law-enforcement-2030",
   "type": "Police",
   "era": 2030,
   "name": "Division of Marine Law Enforcement",
   "designation": "Koror",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 8,
   "columns": [
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "A stand-in for the police; there is no army."
  }
 ],
 "equipment": [
  {
   "id": "frigates",
   "name": "Frigates and corvettes",
   "class": "Warship",
   "variants": [
    {
     "name": "PSS Remeliik (Pacific class)",
     "eras": [2000, 2010, 2020],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service 1996–2020",
     "modules": {
      "fixed_ship_battery_slot": "module_chain_gun",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_3",
      "rear_1_custom_slot": "module_light_helipad_2"
     },
     "note": ""
    },
    {
     "name": "PSS Remeliik II (Guardian class)",
     "eras": [2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2020",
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
