Archive.addNation({
 "id": "kosovo",
 "tag": "KOS",
 "name": "Kosovo",
 "summary": "From a disarmed guerrilla army to the Kosovo Security Force, which is becoming an army.",
 "divisions": [
  {
   "id": "protection-corps-regional-groups-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "Protection Corps regional groups",
   "designation": "Pristina",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "A civil protection force formed from the guerrilla army."
  },
  {
   "id": "1st-2nd-and-3rd-infantry-regiments-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "1st, 2nd and 3rd Infantry Regiments",
   "designation": "Istog, Pristina and Gjilan",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 34,
   "columns": [
    {
     "label": "Protected infantry battalion",
     "battalions": ["Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat"],
     "regimental": ["Mot_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": ""
  },
  {
   "id": "1st-2nd-and-3rd-infantry-regiments-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "1st, 2nd and 3rd Infantry Regiments",
   "designation": "Istog, Pristina and Gjilan",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 35,
   "columns": [
    {
     "label": "Protected infantry battalion",
     "battalions": ["Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat"],
     "regimental": ["Mot_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "special-forces-battalion-2020",
   "type": "Special operations",
   "era": 2020,
   "name": "Special forces battalion",
   "designation": "Ferizaj",
   "role": "Special operations",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["Sniper_company", "communications_company", "L_Ranger_Recce_Comp", "helicopter_combat_service_support"],
   "note": ""
  },
  {
   "id": "1st-2nd-and-3rd-infantry-regiments-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "1st, 2nd and 3rd Infantry Regiments",
   "designation": "Istog, Pristina and Gjilan",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 35,
   "columns": [
    {
     "label": "Protected infantry battalion",
     "battalions": ["Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat"],
     "regimental": ["Mot_Recce_Comp"]
    },
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "special-forces-battalion-2030",
   "type": "Special operations",
   "era": 2030,
   "name": "Special forces battalion",
   "designation": "Ferizaj",
   "role": "Special operations",
   "status": "Projected",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["Sniper_company", "communications_company", "L_Ranger_Recce_Comp", "helicopter_combat_service_support"],
   "note": ""
  }
 ],
 "equipment": [
  {
   "id": "missiles",
   "name": "Infantry missiles",
   "class": "Portable missile",
   "variants": [
    {
     "name": "FGM-148 Javelin",
     "eras": [2030],
     "design": "Anti_tank_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2025",
     "modules": {},
     "note": ""
    },
    {
     "name": "OMTAS",
     "eras": [2030],
     "design": "Anti_tank_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2022",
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
     "eras": [2030],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "adapted:UH-60 Black Hawk",
     "status": "Contracted",
     "service": "Deliveries from 2028",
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
   "id": "drones",
   "name": "Armed and surveillance drones",
   "class": "Drone",
   "variants": [
    {
     "name": "Bayraktar TB2",
     "eras": [2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "adapted:RQ-1 Predator",
     "status": "In service",
     "service": "In service from 2023",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_1",
      "fixed_gun_slot": "spec_recon_2",
      "engine_type_slot": "engine_prop_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight"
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
     "name": "Mercedes-Benz Unimog",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000, to be retired by 2030",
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
     "name": "Otokar Cobra",
     "eras": [2020, 2030],
     "design": "heavy_util_vehicle_4",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2014",
     "modules": {},
     "note": ""
    },
    {
     "name": "Vuran",
     "eras": [2030],
     "design": "heavy_util_vehicle_7",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2022",
     "modules": {},
     "note": ""
    },
    {
     "name": "HMMWV M1117",
     "eras": [2030],
     "design": "medium_tank_destroyer_chassis_0",
     "basis": "adapted:V150 Cadillac Commando",
     "status": "In service",
     "service": "In service from 2021",
     "modules": {
      "main_armament_slot": "afv_machine_gun_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "machine_gun_ammo_3"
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
