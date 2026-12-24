Archive.addNation({
 "id": "kachin",
 "tag": "KAC",
 "name": "Kachin State",
 "summary": "The Kachin Independence Army took most of the northern border and its rare earth mines in 2024.",
 "divisions": [
  {
   "id": "kia-brigades-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "KIA brigades",
   "designation": "Laiza and Hpakant",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 38,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Three brigades in 2000, more than ten in 2025."
  },
  {
   "id": "kia-brigades-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "KIA brigades",
   "designation": "Laiza and Hpakant",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 38,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Three brigades in 2000, more than ten in 2025."
  },
  {
   "id": "kia-brigades-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "KIA brigades",
   "designation": "Laiza and Hpakant",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 39,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Three brigades in 2000, more than ten in 2025."
  },
  {
   "id": "kia-brigades-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "KIA brigades",
   "designation": "Laiza and Hpakant",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 39,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Three brigades in 2000, more than ten in 2025."
  }
 ],
 "equipment": [
  {
   "id": "rockets",
   "name": "Rocket artillery",
   "class": "Multiple rocket launcher",
   "variants": [
    {
     "name": "Type 63 MRL",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_rocket_chassis_0",
     "basis": "adapted:BM-21 Grad",
     "status": "In service",
     "service": "In service from 2010",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen1",
      "turret_type_slot": "tank_no_turret",
      "reload_type_slot": "thirty_two_missile_pack",
      "ammunition_load_slot": "artillery_light_ammo_1",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "afv_gasoline_engine_gen2",
      "special_type_slot_1": "fire_ammo_1",
      "special_type_slot_4": "tank_battlestation_1"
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
     "name": "107 and 120 mm batteries",
     "eras": [2010, 2020, 2030],
     "design": "artillery_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2005",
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
     "service": "In service from 1995",
     "modules": {},
     "note": ""
    },
    {
     "name": "HN-5",
     "eras": [2010, 2020, 2030],
     "design": "Anti_Air_0",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2010",
     "modules": {},
     "note": ""
    },
    {
     "name": "FN-6",
     "eras": [2030],
     "design": "Anti_Air_2",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2021",
     "modules": {},
     "note": ""
    }
   ]
  },
  {
   "id": "missiles-sd",
   "name": "Suicide drones",
   "class": "Missile",
   "variants": [
    {
     "name": "FPV drones",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2023",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_heat",
      "engine_type_slot": "sc_sd_pr_quad",
      "avionics_type_slot": "sc_sd_gd_fpv",
      "wingform_type_slot": "sc_sd_af_multi"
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
