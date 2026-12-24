Archive.addNation({
 "id": "panama",
 "tag": "PAN",
 "name": "Panama",
 "summary": "No army since 1990. Police-like security forces guard the canal and the Darién jungle.",
 "divisions": [
  {
   "id": "national-police-and-maritime-service-units-2000",
   "type": "Police",
   "era": 2000,
   "name": "National Police and maritime service units",
   "designation": "Panama City",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 28,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Motorised infantry battalion",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "special-forces-units-2000",
   "type": "Special operations",
   "era": 2000,
   "name": "Special forces units",
   "designation": "Panama City",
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
   "id": "senafront-border-battalions-2010",
   "type": "Border guard",
   "era": 2010,
   "name": "SENAFRONT border battalions",
   "designation": "Meteti, Darién",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 28,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "special-forces-units-2010",
   "type": "Special operations",
   "era": 2010,
   "name": "Special forces units",
   "designation": "Panama City",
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
   "id": "senafront-border-battalions-2020",
   "type": "Border guard",
   "era": 2020,
   "name": "SENAFRONT border battalions",
   "designation": "Meteti, Darién",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 29,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "special-forces-units-2020",
   "type": "Special operations",
   "era": 2020,
   "name": "Special forces units",
   "designation": "Panama City",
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
   "id": "senafront-border-battalions-2030",
   "type": "Border guard",
   "era": 2030,
   "name": "SENAFRONT border battalions",
   "designation": "Meteti, Darién",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 29,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "special-forces-units-2030",
   "type": "Special operations",
   "era": 2030,
   "name": "Special forces units",
   "designation": "Panama City",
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
   "id": "transporthelo",
   "name": "Transport helicopters",
   "class": "Transport helicopter",
   "variants": [
    {
     "name": "AW139",
     "eras": [2020, 2030],
     "design": "heavy_tank_amphibious_chassis_2",
     "basis": "adapted:AW149",
     "status": "In service",
     "service": "In service from 2011",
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
    },
    {
     "name": "UH-1H Huey",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_0",
     "basis": "adapted:UH-1H",
     "status": "In service",
     "service": "In service from 1990",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "armed_transport_layout",
      "engine_type_slot": "helicopter_turbine_engine_gen1",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_1",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_light_machinegun",
      "helicopter_body_mount_2": "defensive_light_machinegun"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "fighters",
   "name": "Fighters",
   "class": "Fighter",
   "variants": [
    {
     "name": "A-29 Super Tucano",
     "eras": [2030],
     "design": "small_plane_cas_airframe_2",
     "basis": "built",
     "status": "Contracted",
     "service": "Deliveries from 2027",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_cas_hardpoint_2",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_light_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_prop_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_tgp_2",
      "sc_cockpit_slot": "sc_cockpit_tandem"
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
     "name": "CASA/IPTN CN-235",
     "eras": [2000, 2010],
     "design": "large_plane_air_transport_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service in 2000, retired by 2010",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_quad_1",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_2": "spec_redundant_1"
     },
     "note": ""
    },
    {
     "name": "C-212 Aviocar",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service in 2000, to be retired by 2030",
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
     "name": "C-295M",
     "eras": [2030],
     "design": "large_plane_air_transport_airframe_2",
     "basis": "adapted:Airbus C-295",
     "status": "In service",
     "service": "In service from 2025",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_2"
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
     "name": "Coast guard patrol ships",
     "eras": [2000, 2010, 2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 1998",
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
     "name": "Border service armoured vehicles",
     "eras": [2020, 2030],
     "design": "util_vehicle_5",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2014",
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
