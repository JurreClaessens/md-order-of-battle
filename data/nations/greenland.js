Archive.addNation({
 "id": "greenland",
 "tag": "GRN",
 "name": "Greenland",
 "summary": "Denmark’s Arctic Command guards the island, with the Sirius dog sled patrol in the north-east.",
 "divisions": [
  {
   "id": "sirius-dog-sled-patrol-2000",
   "type": "Arctic patrol",
   "era": 2000,
   "name": "Sirius Dog Sled Patrol",
   "designation": "Daneborg",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 7,
   "columns": [
    {
     "label": "Ranger battalion",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "About 14 people patrol the empty north-east."
  },
  {
   "id": "sirius-dog-sled-patrol-2010",
   "type": "Arctic patrol",
   "era": 2010,
   "name": "Sirius Dog Sled Patrol",
   "designation": "Daneborg",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 7,
   "columns": [
    {
     "label": "Ranger battalion",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "About 14 people patrol the empty north-east."
  },
  {
   "id": "sirius-dog-sled-patrol-2020",
   "type": "Arctic patrol",
   "era": 2020,
   "name": "Sirius Dog Sled Patrol",
   "designation": "Daneborg",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 8,
   "columns": [
    {
     "label": "Ranger battalion",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "About 14 people patrol the empty north-east."
  },
  {
   "id": "sirius-dog-sled-patrol-2030",
   "type": "Arctic patrol",
   "era": 2030,
   "name": "Sirius Dog Sled Patrol",
   "designation": "Daneborg",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 8,
   "columns": [
    {
     "label": "Ranger battalion",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "About 14 people patrol the empty north-east."
  },
  {
   "id": "arctic-basic-training-company-2030",
   "type": "Arctic patrol",
   "era": 2030,
   "name": "Arctic basic training company",
   "designation": "Kangerlussuaq",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 11,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"]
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
     "name": "Challenger CL-604",
     "eras": [2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "adapted:DHC-6 Twin Otter",
     "status": "In service",
     "service": "In service from 2001",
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
     "name": "Long-range Arctic drone",
     "eras": [2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "adapted:MQ-9B SkyGuardian / SeaGuardian",
     "status": "Contracted",
     "service": "Deliveries from 2029",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_1",
      "fixed_gun_slot": "spec_recon_2",
      "engine_type_slot": "engine_prop_single_2",
      "avionics_type_slot": "avionics_manned_4",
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
    },
    {
     "name": "Knud Rasmussen class",
     "eras": [2010, 2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2008",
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
     "name": "Arctic patrol ship",
     "eras": [2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "Planned",
     "service": "Planned for 2030",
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
     "name": "Bv 206 (snow vehicle)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "adapted:Bv 206",
     "status": "In service",
     "service": "In service from 1990",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "manual_loading",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_4": "tank_battlestation_1",
      "special_type_slot_5": "afv_troop_capacity",
      "ammunition_load_slot": "machine_gun_ammo_1"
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
