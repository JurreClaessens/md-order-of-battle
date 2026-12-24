Archive.addNation({
 "id": "bahamas",
 "tag": "BAH",
 "name": "Bahamas",
 "summary": "A maritime defence force without an army.",
 "divisions": [
  {
   "id": "commando-squadron-2000",
   "type": "Marine",
   "era": 2000,
   "name": "Commando Squadron",
   "designation": "Coral Harbour",
   "role": "Amphibious operations",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Marine commando battalion",
     "battalions": ["L_Marine_Cdo_Bat", "L_Marine_Cdo_Bat", "L_Marine_Cdo_Bat"]
    },
    {
     "label": "Marine battalion",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "commando-squadron-2010",
   "type": "Marine",
   "era": 2010,
   "name": "Commando Squadron",
   "designation": "Coral Harbour",
   "role": "Amphibious operations",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Marine commando battalion",
     "battalions": ["L_Marine_Cdo_Bat", "L_Marine_Cdo_Bat", "L_Marine_Cdo_Bat"]
    },
    {
     "label": "Marine battalion",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "commando-squadron-2020",
   "type": "Marine",
   "era": 2020,
   "name": "Commando Squadron",
   "designation": "Coral Harbour",
   "role": "Amphibious operations",
   "status": "In service",
   "targetWidth": 23,
   "columns": [
    {
     "label": "Marine commando battalion",
     "battalions": ["L_Marine_Cdo_Bat", "L_Marine_Cdo_Bat", "L_Marine_Cdo_Bat"]
    },
    {
     "label": "Marine battalion",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "commando-squadron-2030",
   "type": "Marine",
   "era": 2030,
   "name": "Commando Squadron",
   "designation": "Coral Harbour",
   "role": "Amphibious operations",
   "status": "Projected",
   "targetWidth": 23,
   "columns": [
    {
     "label": "Marine commando battalion",
     "battalions": ["L_Marine_Cdo_Bat", "L_Marine_Cdo_Bat", "L_Marine_Cdo_Bat"]
    },
    {
     "label": "Marine battalion",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  }
 ],
 "equipment": [
  {
   "id": "support",
   "name": "Patrol, early warning and transport aircraft",
   "class": "Support aircraft",
   "variants": [
    {
     "name": "C-26 Metroliner",
     "eras": [2000, 2010],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service in 2000, retired by 2010",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_double_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_straight"
     },
     "note": ""
    },
    {
     "name": "King Air 350",
     "eras": [2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "adapted:DHC-6 Twin Otter",
     "status": "In service",
     "service": "In service from 2010",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_double_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_straight"
     },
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
     "name": "Bahamas class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 1999",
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
     "name": "Arthur Dion Hanna class",
     "eras": [2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2014",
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
