Archive.addNation({
 "id": "solomon-islands",
 "tag": "SOL",
 "name": "Solomon Islands",
 "summary": "No army. Militias fought around 2000 until Australian-led peacekeepers arrived in 2003.",
 "divisions": [
  {
   "id": "isatabu-and-malaita-militias-2000",
   "type": "Militia",
   "era": 2000,
   "name": "Isatabu and Malaita militias",
   "designation": "Guadalcanal",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 25,
   "columns": [
    {
     "label": "Militia battalion 1",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Militia battalion 2",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "police-response-team-2010",
   "type": "Police",
   "era": 2010,
   "name": "Police Response Team",
   "designation": "Honiara",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 10,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "police-response-team-2020",
   "type": "Police",
   "era": 2020,
   "name": "Police Response Team",
   "designation": "Honiara",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 11,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "police-response-team-2030",
   "type": "Police",
   "era": 2030,
   "name": "Police Response Team",
   "designation": "Honiara",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 11,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  }
 ],
 "equipment": [
  {
   "id": "frigates",
   "name": "Frigates and corvettes",
   "class": "Warship",
   "variants": [
    {
     "name": "Lata class (Pacific class)",
     "eras": [2000, 2010],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service 1988–2019",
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
     "name": "Gizo class (Guardian class)",
     "eras": [2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2019",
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
