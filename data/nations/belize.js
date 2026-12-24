Archive.addNation({
 "id": "belize",
 "tag": "BLZ",
 "name": "Belize",
 "summary": "A light infantry force, helped by a British training unit in the jungle.",
 "divisions": [
  {
   "id": "belize-defence-force-battalions-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "Belize Defence Force battalions",
   "designation": "Ladyville and the western border",
   "role": "Main infantry force",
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
   "id": "belize-defence-force-battalions-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "Belize Defence Force battalions",
   "designation": "Ladyville and the western border",
   "role": "Main infantry force",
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
   "id": "belize-defence-force-battalions-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "Belize Defence Force battalions",
   "designation": "Ladyville and the western border",
   "role": "Main infantry force",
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
   "id": "belize-defence-force-battalions-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "Belize Defence Force battalions",
   "designation": "Ladyville and the western border",
   "role": "Main infantry force",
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
  }
 ],
 "equipment": [
  {
   "id": "artillery",
   "name": "Towed artillery",
   "class": "Towed howitzer",
   "variants": [
    {
     "name": "81 mm mortar platoon",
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
   "id": "transporthelo",
   "name": "Transport helicopters",
   "class": "Transport helicopter",
   "variants": [
    {
     "name": "UH-1H Huey",
     "eras": [2020, 2030],
     "design": "heavy_tank_amphibious_chassis_0",
     "basis": "adapted:UH-1H",
     "status": "In service",
     "service": "In service from 2016",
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
     "name": "BN-2 Defender",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_plane_maritime_patrol_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service in 2000, to be retired by 2030",
     "modules": {
      "fixed_main_weapon_slot": "weap_as_hardpoint_1",
      "engine_type_slot": "engine_jet_double_1",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_mad_1",
      "fixed_auxiliary_weapon_slot_1": "weap_as_hardpoint_1"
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
     "name": "Coast guard boats",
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
   "id": "vehicles",
   "name": "Utility vehicles and trucks",
   "class": "Utility vehicle",
   "variants": [
    {
     "name": "Land Rover Defender",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1990",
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
