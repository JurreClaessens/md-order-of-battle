Archive.addNation({
 "id": "jamaica",
 "tag": "JAM",
 "name": "Jamaica",
 "summary": "Two infantry battalions that mostly support the police.",
 "divisions": [
  {
   "id": "jamaica-regiment-battalions-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "Jamaica Regiment battalions",
   "designation": "Kingston and Montego Bay",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 36,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Protected infantry battalion",
     "battalions": ["Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "jamaica-regiment-battalions-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "Jamaica Regiment battalions",
   "designation": "Kingston and Montego Bay",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 36,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Protected infantry battalion",
     "battalions": ["Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "jamaica-regiment-battalions-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "Jamaica Regiment battalions",
   "designation": "Kingston and Montego Bay",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 37,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Protected infantry battalion",
     "battalions": ["Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "jamaica-regiment-battalions-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "Jamaica Regiment battalions",
   "designation": "Kingston and Montego Bay",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 37,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Protected infantry battalion",
     "battalions": ["Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat"]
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
     "name": "V-150 (upgraded)",
     "eras": [2000, 2010],
     "design": "medium_tank_destroyer_chassis_0",
     "basis": "adapted:V-150",
     "status": "In service",
     "service": "In service 1985–2015",
     "modules": {
      "main_armament_slot": "tank_small_cannon",
      "ammunition_load_slot": "mixed_main_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "armor_type_slot": "afv_alum_armor_gen1",
      "reload_type_slot": "manual_loading",
      "special_type_slot_3": "smoke_launchers",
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
     "name": "FIM-43 Redeye",
     "eras": [2000],
     "design": "Anti_Air_0",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000, retired by 2005",
     "modules": {},
     "note": ""
    },
    {
     "name": "M72 LAW",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_tank_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000, to be retired by 2030",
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
     "name": "Bell 412",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_0",
     "basis": "adapted:UH-1N Twin Huey",
     "status": "In service",
     "service": "In service from 1998",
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
   "id": "support",
   "name": "Patrol, early warning and transport aircraft",
   "class": "Support aircraft",
   "variants": [
    {
     "name": "King Air 350WR",
     "eras": [2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "adapted:DHC-6 Twin Otter",
     "status": "In service",
     "service": "In service from 2018",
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
     "name": "County class (Damen 4207)",
     "eras": [2010, 2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2005",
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
     "name": "Bushmaster",
     "eras": [2020, 2030],
     "design": "heavy_util_vehicle_5",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2015",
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
