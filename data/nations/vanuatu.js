Archive.addNation({
 "id": "vanuatu",
 "tag": "VAN",
 "name": "Vanuatu",
 "summary": "No army, but a paramilitary Mobile Force of about 300.",
 "divisions": [
  {
   "id": "vanuatu-mobile-force-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "Vanuatu Mobile Force",
   "designation": "Port Vila",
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
   "id": "vanuatu-mobile-force-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "Vanuatu Mobile Force",
   "designation": "Port Vila",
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
   "id": "vanuatu-mobile-force-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "Vanuatu Mobile Force",
   "designation": "Port Vila",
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
   "id": "vanuatu-mobile-force-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "Vanuatu Mobile Force",
   "designation": "Port Vila",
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
  }
 ],
 "equipment": [
  {
   "id": "frigates",
   "name": "Frigates and corvettes",
   "class": "Warship",
   "variants": [
    {
     "name": "RVS Tukoro (Pacific class)",
     "eras": [2000, 2010, 2020],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service 1987–2020",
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
     "name": "RVS Takuare (Guardian class)",
     "eras": [2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2021",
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
     "service": "In service from 1990",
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
