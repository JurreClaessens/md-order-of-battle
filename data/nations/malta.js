Archive.addNation({
 "id": "malta",
 "tag": "MLT",
 "name": "Malta",
 "summary": "Small armed forces that mostly guard the sea and the airport.",
 "divisions": [
  {
   "id": "1st-regiment-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "1st Regiment",
   "designation": "Luqa",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 25,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "1st-regiment-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "1st Regiment",
   "designation": "Luqa",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 25,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "maritime-squadron-boarding-team-and-c-company-2010",
   "type": "Coastal defence",
   "era": 2010,
   "name": "Maritime Squadron boarding team and C Company",
   "designation": "Hay Wharf",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 12,
   "columns": [
    {
     "label": "Marine commando battalion",
     "battalions": ["L_Marine_Cdo_Bat", "L_Marine_Cdo_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "1st-regiment-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "1st Regiment",
   "designation": "Luqa",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 26,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "maritime-squadron-boarding-team-and-c-company-2020",
   "type": "Coastal defence",
   "era": 2020,
   "name": "Maritime Squadron boarding team and C Company",
   "designation": "Hay Wharf",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 13,
   "columns": [
    {
     "label": "Marine commando battalion",
     "battalions": ["L_Marine_Cdo_Bat", "L_Marine_Cdo_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "1st-regiment-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "1st Regiment",
   "designation": "Luqa",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 26,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "maritime-squadron-boarding-team-and-c-company-2030",
   "type": "Coastal defence",
   "era": 2030,
   "name": "Maritime Squadron boarding team and C Company",
   "designation": "Hay Wharf",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 13,
   "columns": [
    {
     "label": "Marine commando battalion",
     "battalions": ["L_Marine_Cdo_Bat", "L_Marine_Cdo_Bat"]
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
     "name": "Bofors L70",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_Air_0",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000, to be retired by 2030",
     "modules": {},
     "note": ""
    },
    {
     "name": "ZPU-4",
     "eras": [2000, 2010],
     "design": "Anti_Air_0",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000, retired by 2010",
     "modules": {},
     "note": ""
    },
    {
     "name": "Carl Gustaf",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_tank_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1990",
     "modules": {},
     "note": ""
    }
   ]
  },
  {
   "id": "attackhelo",
   "name": "Attack helicopters",
   "class": "Attack helicopter",
   "variants": [
    {
     "name": "AW109",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_chassis_0",
     "basis": "adapted:MBB Bo 105",
     "status": "In service",
     "service": "In service in 2000",
     "modules": {
      "chassis_type_slot": "helicopter_light_chassis",
      "helicopter_body_layout": "light_gunship_layout",
      "helicopter_body_mount_1": "helicopter_multiple_atgm_gen1",
      "engine_type_slot": "helicopter_turbine_engine_gen1",
      "defence_type_slot": "flare_launchers",
      "defence_type_slot_2": "em_lock_detection_system_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "transporthelo",
   "name": "Transport helicopters",
   "class": "Transport helicopter",
   "variants": [
    {
     "name": "Aérospatiale SA-319 Alouette III",
     "eras": [2000, 2010],
     "design": "transport_helicopter_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service in 2000, retired by 2015",
     "modules": {},
     "note": ""
    },
    {
     "name": "AW139",
     "eras": [2020, 2030],
     "design": "heavy_tank_amphibious_chassis_2",
     "basis": "adapted:AW149",
     "status": "In service",
     "service": "In service from 2014",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "armed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen3",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_3",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_light_machinegun",
      "helicopter_body_mount_2": "defensive_light_machinegun",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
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
     "name": "King Air B200",
     "eras": [2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "adapted:DHC-6 Twin Otter",
     "status": "In service",
     "service": "In service from 2011",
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
     "name": "Protector class",
     "eras": [2010, 2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2002",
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
     "name": "P71 class",
     "eras": [2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2023",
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
     "name": "Land Rover 90",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000",
     "modules": {},
     "note": ""
    },
    {
     "name": "VM 90T Torpedo",
     "eras": [2000, 2010],
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000, retired by 2015",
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
