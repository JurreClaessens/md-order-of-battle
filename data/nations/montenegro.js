Archive.addNation({
 "id": "montenegro",
 "tag": "MNT",
 "name": "Montenegro",
 "summary": "Independent since 2006 with an army of about 2,000 people. Part of Yugoslavia before that.",
 "divisions": [
  {
   "id": "infantry-battalion-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "Infantry battalion",
   "designation": "Danilovgrad",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "Montenegro was part of Yugoslavia until 2006."
  },
  {
   "id": "infantry-battalion-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "Infantry battalion",
   "designation": "Danilovgrad",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "Montenegro was part of Yugoslavia until 2006."
  },
  {
   "id": "special-forces-company-2010",
   "type": "Special operations",
   "era": 2010,
   "name": "Special Forces Company",
   "designation": "Podgorica",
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
   "id": "infantry-battalion-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "Infantry battalion",
   "designation": "Danilovgrad",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 23,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Montenegro was part of Yugoslavia until 2006."
  },
  {
   "id": "special-forces-company-2020",
   "type": "Special operations",
   "era": 2020,
   "name": "Special Forces Company",
   "designation": "Podgorica",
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
   "id": "infantry-battalion-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "Infantry battalion",
   "designation": "Danilovgrad",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 23,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Montenegro was part of Yugoslavia until 2006."
  },
  {
   "id": "special-forces-company-2030",
   "type": "Special operations",
   "era": 2030,
   "name": "Special Forces Company",
   "designation": "Podgorica",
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
   "id": "apc",
   "name": "Armoured personnel carriers",
   "class": "Armoured personnel carrier",
   "variants": [
    {
     "name": "BOV-VP M-86",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "adapted:BOV",
     "status": "In service",
     "service": "In service from 2006",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_2"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "artillery",
   "name": "Towed artillery",
   "class": "Towed howitzer",
   "variants": [
    {
     "name": "120 mm mortar battery",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2000",
     "modules": {},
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
     "name": "9K111 Fagot",
     "eras": [2010, 2020, 2030],
     "design": "Anti_tank_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 2006",
     "modules": {},
     "note": ""
    },
    {
     "name": "Spike-LR",
     "eras": [2030],
     "design": "Anti_tank_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2023",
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
     "name": "SA 341 Gazelle (transport)",
     "eras": [2010, 2020],
     "design": "heavy_tank_chassis_0",
     "basis": "adapted:SA 341 Gazelle",
     "status": "In service",
     "service": "In service 2006–2020",
     "modules": {
      "chassis_type_slot": "helicopter_light_chassis",
      "helicopter_body_layout": "light_gunship_layout",
      "engine_type_slot": "helicopter_turbine_engine_gen1",
      "defence_type_slot": "flare_launchers",
      "defence_type_slot_2": "em_lock_detection_system_gen1",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_1",
      "helicopter_body_mount_1": "helicopter_rocket_pod_gen2",
      "helicopter_body_mount_2": "helicopter_gun_pod_gen1"
     },
     "note": ""
    },
    {
     "name": "Bell 412",
     "eras": [2020, 2030],
     "design": "heavy_tank_amphibious_chassis_0",
     "basis": "adapted:UH-1N Twin Huey",
     "status": "In service",
     "service": "In service from 2018",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "armed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen1",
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
   "id": "frigates",
   "name": "Frigates and corvettes",
   "class": "Warship",
   "variants": [
    {
     "name": "Kotor class",
     "eras": [2010, 2020, 2030],
     "design": "corvette_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 2006",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_1",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_battery_slot": "module_76mm_gun_1",
      "front_1_custom_slot": "module_ciws_1",
      "rear_1_custom_slot": "module_naval_missile_mount_quad",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_1"
     },
     "note": ""
    },
    {
     "name": "OPV 60 (Kership)",
     "eras": [2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "Contracted",
     "service": "Deliveries from 2027",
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
     "name": "Oshkosh JLTV",
     "eras": [2020, 2030],
     "design": "util_vehicle_6",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2020",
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
