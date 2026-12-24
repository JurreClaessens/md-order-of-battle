Archive.addNation({
 "id": "faroe-islands",
 "tag": "FAO",
 "name": "Faroe Islands",
 "summary": "Denmark handles defence from the island command in Tórshavn.",
 "divisions": [
  {
   "id": "torshavn-garrison-and-patrol-crew-2000",
   "type": "Home guard",
   "era": 2000,
   "name": "Tórshavn garrison and patrol crew",
   "designation": "Tórshavn",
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
   "note": "A stand-in for the small Danish garrison."
  },
  {
   "id": "torshavn-garrison-and-patrol-crew-2010",
   "type": "Home guard",
   "era": 2010,
   "name": "Tórshavn garrison and patrol crew",
   "designation": "Tórshavn",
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
   "note": "A stand-in for the small Danish garrison."
  },
  {
   "id": "torshavn-garrison-and-patrol-crew-2020",
   "type": "Home guard",
   "era": 2020,
   "name": "Tórshavn garrison and patrol crew",
   "designation": "Tórshavn",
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
   "note": "A stand-in for the small Danish garrison."
  },
  {
   "id": "torshavn-garrison-and-patrol-crew-2030",
   "type": "Home guard",
   "era": 2030,
   "name": "Tórshavn garrison and patrol crew",
   "designation": "Tórshavn",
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
   "note": "A stand-in for the small Danish garrison."
  }
 ],
 "equipment": [
  {
   "id": "frigates",
   "name": "Frigates and corvettes",
   "class": "Warship",
   "variants": [
    {
     "name": "Thetis class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "frigate_hull_3",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1991",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot_2": "module_chain_gun",
      "fixed_ship_auxillary_slot_1": "module_chain_gun",
      "fixed_ship_battery_slot": "module_76mm_gun_2",
      "rear_1_custom_slot": "module_light_helipad_1"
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
     "name": "Mercedes-Benz G-Class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_util_vehicle_5",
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
