Archive.addNation({
 "id": "haiti",
 "tag": "HAI",
 "name": "Haiti",
 "summary": "No army from 1995 to 2017. Armed gangs control most of the capital, and a UN-backed force fights them.",
 "divisions": [
  {
   "id": "national-police-units-2000",
   "type": "Police",
   "era": 2000,
   "name": "National Police units",
   "designation": "Port-au-Prince",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 19,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "There was no army until 2017."
  },
  {
   "id": "national-police-units-2010",
   "type": "Police",
   "era": 2010,
   "name": "National Police units",
   "designation": "Port-au-Prince",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 19,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "There was no army until 2017."
  },
  {
   "id": "national-police-units-2020",
   "type": "Police",
   "era": 2020,
   "name": "National Police units",
   "designation": "Port-au-Prince",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "There was no army until 2017."
  },
  {
   "id": "armed-forces-of-haiti-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "Armed Forces of Haiti",
   "designation": "Port-au-Prince",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 17,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "national-police-units-2030",
   "type": "Police",
   "era": 2030,
   "name": "National Police units",
   "designation": "Port-au-Prince",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "There was no army until 2017."
  },
  {
   "id": "armed-forces-of-haiti-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "Armed Forces of Haiti",
   "designation": "Port-au-Prince",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 17,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "multinational-and-gang-suppression-force-2030",
   "type": "Peacekeeping",
   "era": 2030,
   "name": "Multinational and Gang Suppression Force",
   "designation": "Port-au-Prince",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 33,
   "columns": [
    {
     "label": "Protected infantry battalion",
     "battalions": ["Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat"]
    },
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Led by Kenya at first."
  }
 ],
 "equipment": [
  {
   "id": "frigates",
   "name": "Frigates and corvettes",
   "class": "Warship",
   "variants": [
    {
     "name": "Coast guard boats",
     "eras": [2000, 2010],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service 1996–2012",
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
     "name": "Toyota Land Cruiser (police)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1996",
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
     "name": "MaxxPro (security mission)",
     "eras": [2030],
     "design": "heavy_util_vehicle_5",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2024",
     "modules": {},
     "note": ""
    },
    {
     "name": "Senator (police)",
     "eras": [2030],
     "design": "heavy_util_vehicle_6",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2022",
     "modules": {},
     "note": ""
    }
   ]
  },
  {
   "id": "missiles-sd",
   "name": "Suicide drones",
   "class": "Missile",
   "variants": [
    {
     "name": "Police FPV drones",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "adapted:FPV drones",
     "status": "In service",
     "service": "In service from 2025",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_heat",
      "engine_type_slot": "sc_sd_pr_quad",
      "avionics_type_slot": "sc_sd_gd_fpv",
      "wingform_type_slot": "sc_sd_af_multi"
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
