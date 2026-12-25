Archive.addNation({
 "id": "west-indies",
 "tag": "WESTFED",
 "name": "West Indies Federation",
 "summary": "The English-speaking Caribbean, as planned in 1958.",
 "fiction": "A formable from Millennium Dawn. None of these formations exist, and new designs are invented.",
 "eras": [2020, 2030],
 "members": ["jamaica", "trinidad-tobago", "barbados", "antigua", "dominica", "grenada", "saint-kitts-nevis", "saint-lucia", "saint-vincent"],
 "budget": "small",
 "divisions": [
  {
   "id": "west-india-regiment-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "West India Regiment",
   "designation": "Kingston",
   "role": "Main force",
   "status": "Fictional",
   "targetWidth": 59,
   "columns": [
    {
     "label": "Light Infantry Regiment",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Motorised Infantry Regiment 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    },
    {
     "label": "Motorised Infantry Regiment 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    },
    {
     "label": "Artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["Drone_Recce_Comp", "L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Named after the regiment of 1795."
  },
  {
   "id": "west-india-regiment-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "West India Regiment",
   "designation": "Kingston",
   "role": "Main force",
   "status": "Fictional",
   "targetWidth": 59,
   "columns": [
    {
     "label": "Light Infantry Regiment",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Motorised Infantry Regiment 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Motorised Infantry Regiment 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    },
    {
     "label": "Artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["Drone_Recce_Comp", "L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Named after the regiment of 1795."
  },
  {
   "id": "federal-marine-battalion-group-2020",
   "type": "Marine",
   "era": 2020,
   "name": "Federal Marine Battalion Group",
   "designation": "Port of Spain",
   "role": "Island defence",
   "status": "Fictional",
   "targetWidth": 34,
   "columns": [
    {
     "label": "Marine Regiment",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Motorised Marine Regiment",
     "battalions": ["Mot_Marine_Bat", "Mot_Marine_Bat", "Mot_Marine_Bat", "Mot_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Moves between the islands by fast craft."
  },
  {
   "id": "federal-marine-battalion-group-2030",
   "type": "Marine",
   "era": 2030,
   "name": "Federal Marine Battalion Group",
   "designation": "Port of Spain",
   "role": "Island defence",
   "status": "Fictional",
   "targetWidth": 34,
   "columns": [
    {
     "label": "Marine Regiment",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Motorised Marine Regiment",
     "battalions": ["Mot_Marine_Bat", "Mot_Marine_Bat", "Mot_Marine_Bat", "Mot_Marine_Bat"],
     "regimental": ["drone_tactical_company"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Moves between the islands by fast craft."
  },
  {
   "id": "federal-special-forces-2020",
   "type": "Special operations",
   "era": 2020,
   "name": "Federal Special Forces",
   "designation": "Kingston",
   "role": "Special operations",
   "status": "Fictional",
   "targetWidth": 21,
   "columns": [
    {
     "label": "Special Forces Regiment",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["Sniper_company", "communications_company", "L_Ranger_Recce_Comp", "helicopter_combat_service_support", "medical_company"],
   "note": "Small, against drugs and piracy."
  },
  {
   "id": "federal-special-forces-2030",
   "type": "Special operations",
   "era": 2030,
   "name": "Federal Special Forces",
   "designation": "Kingston",
   "role": "Special operations",
   "status": "Fictional",
   "targetWidth": 21,
   "columns": [
    {
     "label": "Special Forces Regiment",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"],
     "regimental": ["drone_tactical_company"]
    }
   ],
   "support": ["Sniper_company", "communications_company", "L_Ranger_Recce_Comp", "helicopter_combat_service_support", "medical_company"],
   "note": "Small, against drugs and piracy."
  }
 ],
 "equipment": [
  {
   "id": "imv",
   "name": "IMVs and MRAPs",
   "class": "IMV / MRAP",
   "variants": [
    {
     "name": "Bushmaster",
     "eras": [2020, 2030],
     "design": "heavy_util_vehicle_5",
     "basis": "fixed",
     "status": "Fictional",
     "service": "Real design, imagined user",
     "modules": {},
     "note": ""
    },
    {
     "name": "Mongoose",
     "eras": [2030],
     "design": "heavy_util_vehicle_7",
     "basis": "fixed",
     "status": "Fictional",
     "service": "Imagined for the 2030s",
     "modules": {},
     "note": "Light protected truck."
    }
   ]
  },
  {
   "id": "transporthelo",
   "name": "Transport helicopters",
   "class": "Transport helicopter",
   "variants": [
    {
     "name": "UH-60 Black Hawk",
     "eras": [2020, 2030],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "Fictional",
     "service": "Real design, imagined user",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "armed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_minigun",
      "helicopter_body_mount_2": "defensive_minigun",
      "defence_type_slot_2": "em_lock_detection_system_gen1"
     },
     "note": ""
    },
    {
     "name": "Pelican",
     "eras": [2030],
     "design": "heavy_tank_amphibious_chassis_3",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for the 2030s",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "armed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen4",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_4",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_minigun",
      "helicopter_body_mount_2": "defensive_minigun",
      "defence_type_slot_2": "em_lock_detection_system_gen3"
     },
     "note": "Transport helicopter for rescue and patrols."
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
     "status": "Fictional",
     "service": "Imagined for the 2030s",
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
     "note": "Turboprop attack aircraft."
    }
   ]
  },
  {
   "id": "drones",
   "name": "Armed and surveillance drones",
   "class": "Drone",
   "variants": [
    {
     "name": "Hummingbird",
     "eras": [2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for the 2030s",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_2",
      "fixed_gun_slot": "spec_recon_2",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_cas_hardpoint_2",
      "engine_type_slot": "engine_prop_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2"
     },
     "note": "Surveillance drone."
    },
    {
     "name": "Barbet",
     "eras": [2020, 2030],
     "design": "small_plane_suicide_airframe_3",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for 2020 onwards",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_3",
      "fixed_gun_slot": "spec_recon_3",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_cas_hardpoint_3",
      "engine_type_slot": "engine_prop_double_2",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_redundant_2"
     },
     "note": "Long-range patrol drone."
    }
   ]
  },
  {
   "id": "frigates",
   "name": "Frigates and corvettes",
   "class": "Warship",
   "variants": [
    {
     "name": "Hurricane class",
     "eras": [2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for 2020 onwards",
     "modules": {
      "fixed_ship_battery_slot": "module_chain_gun",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_3",
      "rear_1_custom_slot": "module_light_helipad_2"
     },
     "note": "Patrol ship."
    },
    {
     "name": "Buccaneer class",
     "eras": [2030],
     "design": "corvette_hull_5",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for the 2030s",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_4",
      "fixed_ship_battery_slot": "module_76mm_gun_3",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_radar_slot": "module_radar_5",
      "fixed_ship_fire_control_system_slot": "module_advanced_integrated_missile_radar_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_3",
      "front_1_custom_slot": "module_ram_4",
      "rear_1_custom_slot": "module_light_helipad_2"
     },
     "note": "Corvette for larger threats."
    },
    {
     "name": "Spice Isle class",
     "eras": [2030],
     "design": "corvette_hull_5",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for the 2030s",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_4",
      "fixed_ship_battery_slot": "module_76mm_gun_3",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_radar_slot": "module_radar_5",
      "fixed_ship_fire_control_system_slot": "module_advanced_integrated_missile_radar_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_3",
      "front_1_custom_slot": "module_ram_4",
      "rear_1_custom_slot": "module_light_helipad_2"
     },
     "note": "Missile corvette."
    }
   ]
  },
  {
   "id": "cavalry",
   "name": "Cavalry and light armour",
   "class": "Reconnaissance vehicle",
   "variants": [
    {
     "name": "Ackee",
     "eras": [2030],
     "design": "medium_tank_destroyer_chassis_3",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for the 2030s",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_4",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "afv_composite_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen6",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "hardkill_system_gen1",
      "special_type_slot_2": "wet_ammo_storage",
      "special_type_slot_3": "tank_drones",
      "special_type_slot_4": "tank_battlestation_4",
      "ammunition_load_slot": "mixed_autocannon_ammo_4"
     },
     "note": "Wheeled scout for the islands."
    }
   ]
  },
  {
   "id": "airdefence",
   "name": "Ground-based air defence",
   "class": "Air defence vehicle",
   "variants": [
    {
     "name": "Barrier Reef AA",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_3",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for the 2030s",
     "modules": {
      "main_armament_slot": "spaa_autocannon_4",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_4": "spaa_radar_gen3",
      "ammunition_load_slot": "proximity_fuze_autocannon_ammo_4"
     },
     "note": "Gun vehicle that protects ports."
    }
   ]
  },
  {
   "id": "attackhelo",
   "name": "Attack helicopters",
   "class": "Attack helicopter",
   "variants": [
    {
     "name": "Frigatebird",
     "eras": [2020, 2030],
     "design": "heavy_tank_chassis_3",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for 2020 onwards",
     "modules": {
      "chassis_type_slot": "helicopter_light_chassis",
      "helicopter_body_layout": "light_gunship_layout",
      "engine_type_slot": "helicopter_turbine_engine_gen4",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_4",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "helicopter_atgm_gen4",
      "helicopter_body_mount_2": "helicopter_rocket_pod_gen4"
     },
     "note": "Light attack helicopter."
    }
   ]
  },
  {
   "id": "support",
   "name": "Patrol, early warning and transport aircraft",
   "class": "Support aircraft",
   "variants": [
    {
     "name": "Trade Wind",
     "eras": [2030],
     "design": "large_plane_maritime_patrol_airframe_3",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for the 2030s",
     "modules": {
      "fixed_main_weapon_slot": "weap_as_hardpoint_3",
      "fixed_auxiliary_weapon_slot_1": "weap_as_hardpoint_3",
      "avionics_type_slot": "avionics_manned_4",
      "engine_type_slot": "engine_jet_double_3",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_mad_3",
      "special_slot_type_3": "spec_recon_3"
     },
     "note": "Patrol aircraft for the whole chain."
    },
    {
     "name": "Calypso",
     "eras": [2030],
     "design": "large_plane_air_transport_airframe_3",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for the 2030s",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_redundant_2",
      "special_slot_type_3": "spec_refuel_2",
      "engine_type_slot": "engine_jet_double_3"
     },
     "note": "Airlifter for hurricane relief."
    }
   ]
  },
  {
   "id": "carriers",
   "name": "Carriers and amphibious ships",
   "class": "Warship",
   "variants": [
    {
     "name": "Port Royal class",
     "eras": [2030],
     "design": "helicopter_operator_hull_3",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for the 2030s",
     "modules": {
      "front_1_custom_slot": "module_fuel_tank",
      "mid_1_custom_slot": "module_fuel_tank",
      "rear_1_custom_slot": "module_helipads_1",
      "fixed_ship_battery_slot": "module_light_flight_deck_1",
      "fixed_ship_auxillary_slot": "module_chain_gun",
      "fixed_ship_auxillary_slot_2": "module_chain_gun",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_surface_diesel_power_3"
     },
     "note": "Landing ship for troops and relief supplies."
    }
   ]
  },
  {
   "id": "support-ships",
   "name": "Supply and repair ships",
   "class": "Warship",
   "variants": [
    {
     "name": "Kingston class",
     "eras": [2020, 2030],
     "design": "support_ship_mtg_2",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for 2020 onwards",
     "modules": {
      "fixed_ship_auxillary_slot": "module_ciws_3",
      "fixed_ship_auxillary_slot_2": "module_fuel_tank",
      "fixed_ship_auxillary_slot_3": "module_fuel_tank",
      "fixed_ship_battery_slot": "module_ciws_3",
      "fixed_ship_engine_slot": "module_surface_diesel_power_3",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_5",
      "mid_1_custom_slot": "module_fuel_tank",
      "rear_1_custom_slot": "module_light_helipad_2"
     },
     "note": "Supply ship."
    }
   ]
  },
  {
   "id": "missiles-cm",
   "name": "Cruise and anti-ship missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "Barracuda WI",
     "eras": [2030],
     "design": "sc_cruise_missile_frame_5",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for the 2030s",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_blast",
      "engine_type_slot": "sc_cm_pr_turbofan",
      "avionics_type_slot": "sc_cm_gd_multi",
      "wingform_type_slot": "sc_cm_af_lo"
     },
     "note": "Coastal ship killer."
    }
   ]
  },
  {
   "id": "missiles-sd",
   "name": "Suicide drones",
   "class": "Missile",
   "variants": [
    {
     "name": "Sandfly",
     "eras": [2020, 2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "Fictional",
     "service": "Imagined for 2020 onwards",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_electric",
      "avionics_type_slot": "sc_sd_gd_ai",
      "wingform_type_slot": "sc_sd_af_xwing"
     },
     "note": "Small attack drone."
    }
   ]
  },
  {
   "id": "missiles",
   "name": "Infantry missiles",
   "class": "Portable missile",
   "variants": [
    {
     "name": "Spike WI",
     "eras": [2030],
     "design": "Anti_tank_4",
     "basis": "fixed",
     "status": "Fictional",
     "service": "Imagined for the 2030s",
     "modules": {},
     "note": "Anti-tank missile."
    }
   ]
  }
 ],
 "prototypes": [],
 "sources": []
});
