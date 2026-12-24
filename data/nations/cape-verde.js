Archive.addNation({
 "id": "cape-verde",
 "tag": "VER",
 "name": "Cape Verde",
 "summary": "An Atlantic island state that patrols for drug traffickers.",
 "divisions": [
  {
   "id": "national-guard-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "National Guard",
   "designation": "Praia, Mindelo and Sal",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 16,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Marine battalion",
     "battalions": ["L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "national-guard-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "National Guard",
   "designation": "Praia, Mindelo and Sal",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 16,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Marine battalion",
     "battalions": ["L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "national-guard-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "National Guard",
   "designation": "Praia, Mindelo and Sal",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 17,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Marine battalion",
     "battalions": ["L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "national-guard-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "National Guard",
   "designation": "Praia, Mindelo and Sal",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 17,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Marine battalion",
     "battalions": ["L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  }
 ],
 "equipment": [
  {
   "id": "cavalry",
   "name": "Cavalry and light armour",
   "class": "Reconnaissance vehicle",
   "variants": [
    {
     "name": "BRDM-2",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_destroyer_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service in 2000, retired by 2020",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "afv_gasoline_engine_gen1",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "missiles",
   "name": "Infantry missiles",
   "class": "Portable missile",
   "variants": [
    {
     "name": "9K32 Strela-2",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_Air_0",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000",
     "modules": {},
     "note": ""
    },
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
   "id": "support",
   "name": "Patrol, early warning and transport aircraft",
   "class": "Support aircraft",
   "variants": [
    {
     "name": "An-26",
     "eras": [2000],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service in 2000, retired by 2008",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_double_1",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_2": "spec_redundant_2"
     },
     "note": ""
    },
    {
     "name": "Dornier 228",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1991",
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
     "name": "Guardião (Damen 5009)",
     "eras": [2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2012",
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
     "name": "Kondor I class",
     "eras": [2000, 2010],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service 1998–2015",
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
