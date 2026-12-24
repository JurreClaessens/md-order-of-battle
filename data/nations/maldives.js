Archive.addNation({
 "id": "maldives",
 "tag": "MLD",
 "name": "Maldives",
 "summary": "Island marines and a coast guard, courted by India and China.",
 "divisions": [
  {
   "id": "marine-corps-2000",
   "type": "Marine",
   "era": 2000,
   "name": "Marine Corps",
   "designation": "Laamu and Malé",
   "role": "Amphibious operations",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Marine battalion 1",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"]
    },
    {
     "label": "Marine battalion 2",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "marine-corps-2010",
   "type": "Marine",
   "era": 2010,
   "name": "Marine Corps",
   "designation": "Laamu and Malé",
   "role": "Amphibious operations",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Marine battalion 1",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"]
    },
    {
     "label": "Marine battalion 2",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "special-forces-2010",
   "type": "Special operations",
   "era": 2010,
   "name": "Special Forces",
   "designation": "Malé",
   "role": "Special operations",
   "status": "In service",
   "targetWidth": 14,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["Sniper_company", "communications_company", "L_Ranger_Recce_Comp"],
   "note": ""
  },
  {
   "id": "marine-corps-2020",
   "type": "Marine",
   "era": 2020,
   "name": "Marine Corps",
   "designation": "Laamu and Malé",
   "role": "Amphibious operations",
   "status": "In service",
   "targetWidth": 23,
   "columns": [
    {
     "label": "Marine battalion 1",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"]
    },
    {
     "label": "Marine battalion 2",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "special-forces-2020",
   "type": "Special operations",
   "era": 2020,
   "name": "Special Forces",
   "designation": "Malé",
   "role": "Special operations",
   "status": "In service",
   "targetWidth": 15,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["Sniper_company", "communications_company", "L_Ranger_Recce_Comp", "helicopter_combat_service_support"],
   "note": ""
  },
  {
   "id": "marine-corps-2030",
   "type": "Marine",
   "era": 2030,
   "name": "Marine Corps",
   "designation": "Laamu and Malé",
   "role": "Amphibious operations",
   "status": "Projected",
   "targetWidth": 23,
   "columns": [
    {
     "label": "Marine battalion 1",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"]
    },
    {
     "label": "Marine battalion 2",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "special-forces-2030",
   "type": "Special operations",
   "era": 2030,
   "name": "Special Forces",
   "designation": "Malé",
   "role": "Special operations",
   "status": "Projected",
   "targetWidth": 15,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["Sniper_company", "communications_company", "L_Ranger_Recce_Comp", "helicopter_combat_service_support"],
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
     "name": "LAW80",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_tank_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000",
     "modules": {},
     "note": ""
    },
    {
     "name": "Javelin SAM",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_Air_0",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000",
     "modules": {},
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
     "name": "HAL Dhruv",
     "eras": [2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2010",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "armed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_light_machinegun",
      "helicopter_body_mount_2": "defensive_light_machinegun",
      "defence_type_slot_2": "em_lock_detection_system_gen1"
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
     "name": "Dornier 228",
     "eras": [2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 2020",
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
   "id": "drones",
   "name": "Armed and surveillance drones",
   "class": "Drone",
   "variants": [
    {
     "name": "Bayraktar TB2",
     "eras": [2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "adapted:RQ-1 Predator",
     "status": "In service",
     "service": "In service from 2024",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_1",
      "fixed_gun_slot": "spec_recon_2",
      "engine_type_slot": "engine_prop_single_2",
      "avionics_type_slot": "avionics_manned_3",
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
     "name": "Huravee class",
     "eras": [2010, 2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2006",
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
   "id": "imv",
   "name": "IMVs and MRAPs",
   "class": "IMV / MRAP",
   "variants": [
    {
     "name": "Otokar-type 4x4 (Chinese CSK-181)",
     "eras": [2030],
     "design": "util_vehicle_7",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2024",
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
