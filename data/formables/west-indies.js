Archive.addNation({
 "id": "west-indies",
 "tag": "WESTFED",
 "name": "West Indies Federation",
 "summary": "The English-speaking Caribbean, as planned in 1958.",
 "fiction": "A formable from Millennium Dawn. None of these formations exist, and new designs are invented.",
 "eras": [2020, 2030],
 "members": ["jamaica", "trinidad-tobago", "barbados", "antigua", "dominica", "grenada", "saint-kitts-nevis", "saint-lucia", "saint-vincent"],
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
    }
   ]
  }
 ],
 "prototypes": [],
 "sources": []
});
