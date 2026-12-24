Archive.addNation({
 "id": "barbados",
 "tag": "BAR",
 "name": "Barbados",
 "summary": "A regiment of about 500 people, home of the regional defence command.",
 "divisions": [
  {
   "id": "barbados-regiment-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "Barbados Regiment",
   "designation": "St Ann’s Fort",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 21,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "barbados-regiment-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "Barbados Regiment",
   "designation": "St Ann’s Fort",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 21,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "barbados-regiment-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "Barbados Regiment",
   "designation": "St Ann’s Fort",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "barbados-regiment-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "Barbados Regiment",
   "designation": "St Ann’s Fort",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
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
   "id": "frigates",
   "name": "Frigates and corvettes",
   "class": "Warship",
   "variants": [
    {
     "name": "Leonard C. Banfield class (Damen 4207)",
     "eras": [2010, 2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2007",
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
