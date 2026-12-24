Archive.addNation({
 "id": "costa-rica",
 "tag": "COS",
 "name": "Costa Rica",
 "summary": "Abolished its army in 1948. The police and coast guard keep watch.",
 "divisions": [
  {
   "id": "special-intervention-unit-and-border-police-2000",
   "type": "Police",
   "era": 2000,
   "name": "Special Intervention Unit and Border Police",
   "designation": "San José and Peñas Blancas",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 18,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces"]
    },
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "There is no army."
  },
  {
   "id": "special-intervention-unit-and-border-police-2010",
   "type": "Police",
   "era": 2010,
   "name": "Special Intervention Unit and Border Police",
   "designation": "San José and Peñas Blancas",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 18,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces"]
    },
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "There is no army."
  },
  {
   "id": "special-intervention-unit-and-border-police-2020",
   "type": "Police",
   "era": 2020,
   "name": "Special Intervention Unit and Border Police",
   "designation": "San José and Peñas Blancas",
   "role": "Main force",
   "status": "In service",
   "targetWidth": 19,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces"]
    },
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "There is no army."
  },
  {
   "id": "special-intervention-unit-and-border-police-2030",
   "type": "Police",
   "era": 2030,
   "name": "Special Intervention Unit and Border Police",
   "designation": "San José and Peñas Blancas",
   "role": "Main force",
   "status": "Projected",
   "targetWidth": 19,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces"]
    },
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "There is no army."
  }
 ],
 "equipment": [
  {
   "id": "transporthelo",
   "name": "Transport helicopters",
   "class": "Transport helicopter",
   "variants": [
    {
     "name": "MD 600N (police)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_chassis_0",
     "basis": "adapted:MD 500 Lahatut",
     "status": "In service",
     "service": "In service from 2000",
     "modules": {
      "chassis_type_slot": "helicopter_light_chassis",
      "helicopter_body_layout": "light_gunship_layout",
      "helicopter_body_mount_1": "helicopter_rocket_pod_gen2",
      "nose_gun_type_slot": "helicopter_light_nose_gun_gen1",
      "engine_type_slot": "helicopter_turbine_engine_gen1",
      "defence_type_slot": "flare_launchers",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_1",
      "helicopter_body_mount_2": "helicopter_multiple_atgm_gen1"
     },
     "note": ""
    },
    {
     "name": "UH-1ST Huey II",
     "eras": [2030],
     "design": "heavy_tank_amphibious_chassis_0",
     "basis": "adapted:UH-1H",
     "status": "In service",
     "service": "In service from 2022",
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
   "id": "support",
   "name": "Patrol, early warning and transport aircraft",
   "class": "Support aircraft",
   "variants": [
    {
     "name": "Y-12E (police)",
     "eras": [2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "adapted:Harbin Y-12",
     "status": "In service",
     "service": "In service from 2017",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_double_1",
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
     "name": "Libertad class (Island class)",
     "eras": [2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2018",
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
     "name": "Police pickups",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2000",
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
