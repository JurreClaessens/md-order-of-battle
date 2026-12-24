Archive.addNation({
 "id": "luxembourg",
 "tag": "LUX",
 "name": "Luxembourg",
 "summary": "One battalion that will join a shared force with Belgium.",
 "divisions": [
  {
   "id": "luxembourg-army-battalion-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "Luxembourg Army Battalion",
   "designation": "Diekirch",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 28,
   "columns": [
    {
     "label": "Motorised infantry battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    },
    {
     "label": "Motorised infantry battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "luxembourg-army-battalion-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "Luxembourg Army Battalion",
   "designation": "Diekirch",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 28,
   "columns": [
    {
     "label": "Motorised infantry battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    },
    {
     "label": "Motorised infantry battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "luxembourg-army-battalion-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "Luxembourg Army Battalion",
   "designation": "Diekirch",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 29,
   "columns": [
    {
     "label": "Motorised infantry battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    },
    {
     "label": "Motorised infantry battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "luxembourg-army-battalion-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "Luxembourg Army Battalion",
   "designation": "Diekirch",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 29,
   "columns": [
    {
     "label": "Motorised infantry battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    },
    {
     "label": "Motorised infantry battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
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
     "name": "EBRC Jaguar",
     "eras": [2030],
     "design": "medium_tank_destroyer_chassis_2",
     "basis": "adapted:Spähpanzer 2 Luchs",
     "status": "Contracted",
     "service": "Deliveries from 2028",
     "modules": {
      "main_armament_slot": "big_autocannon_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_4": "tank_battlestation_4",
      "ammunition_load_slot": "mixed_autocannon_ammo_1"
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
     "name": "TOW",
     "eras": [2000, 2010, 2020],
     "design": "Anti_tank_2",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000, retired by 2020",
     "modules": {},
     "note": ""
    },
    {
     "name": "FIM-92 Stinger",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_Air_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000",
     "modules": {},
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
     "name": "E-3 Sentry",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_awacs_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service in 2000",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_awacs_2",
      "engine_type_slot": "engine_jet_quad_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_redundant_2"
     },
     "note": ""
    },
    {
     "name": "A400M Atlas",
     "eras": [2020, 2030],
     "design": "large_plane_air_transport_airframe_2",
     "basis": "adapted:C-17 Globemaster III",
     "status": "In service",
     "service": "In service from 2020",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_jet_quad_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_3": "spec_redundant_2"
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
     "name": "HMMWV (Humvee)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_4",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000",
     "modules": {},
     "note": ""
    },
    {
     "name": "250 GD Wolf",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000",
     "modules": {},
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
     "name": "Dingo 2",
     "eras": [2010, 2020, 2030],
     "design": "heavy_util_vehicle_5",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2010",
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
