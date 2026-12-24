Archive.addNation({
 "id": "lesotho",
 "tag": "LES",
 "name": "Lesotho",
 "summary": "A mountain kingdom inside South Africa.",
 "divisions": [
  {
   "id": "lesotho-defence-force-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "Lesotho Defence Force",
   "designation": "Maseru",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 28,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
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
   "id": "special-forces-2000",
   "type": "Special operations",
   "era": 2000,
   "name": "Special Forces",
   "designation": "Makoanyane",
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
   "id": "lesotho-defence-force-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "Lesotho Defence Force",
   "designation": "Maseru",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 28,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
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
   "id": "special-forces-2010",
   "type": "Special operations",
   "era": 2010,
   "name": "Special Forces",
   "designation": "Makoanyane",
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
   "id": "lesotho-defence-force-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "Lesotho Defence Force",
   "designation": "Maseru",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 29,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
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
   "id": "special-forces-2020",
   "type": "Special operations",
   "era": 2020,
   "name": "Special Forces",
   "designation": "Makoanyane",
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
   "id": "lesotho-defence-force-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "Lesotho Defence Force",
   "designation": "Maseru",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 29,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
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
   "id": "special-forces-2030",
   "type": "Special operations",
   "era": 2030,
   "name": "Special Forces",
   "designation": "Makoanyane",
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
   "id": "cavalry",
   "name": "Cavalry and light armour",
   "class": "Reconnaissance vehicle",
   "variants": [
    {
     "name": "RAM V-2",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_destroyer_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1987",
     "modules": {
      "main_armament_slot": "afv_assault_gun",
      "ammunition_load_slot": "anti_armor_main_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "armor_type_slot": "afv_alum_armor_gen1",
      "reload_type_slot": "manual_loading",
      "special_type_slot_2": "smoke_launchers",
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
     "name": "81 mm mortar section",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1985",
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
     "name": "RPG-7",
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
    },
    {
     "name": "Bo 105 CBS",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_chassis_0",
     "basis": "adapted:MBB Bo 105",
     "status": "In service",
     "service": "In service from 1990",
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
   "id": "support",
   "name": "Patrol, early warning and transport aircraft",
   "class": "Support aircraft",
   "variants": [
    {
     "name": "C-212 Aviocar",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1989",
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
     "name": "GA8 / Skyvan",
     "eras": [2000, 2010],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "adapted:Short SC.7 Skyvan",
     "status": "In service",
     "service": "In service 1990–2010",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_double_1",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_straight"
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
