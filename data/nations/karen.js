Archive.addNation({
 "id": "karen",
 "tag": "KAR",
 "name": "Karen State",
 "summary": "The Karen National Liberation Army has fought for autonomy since 1949.",
 "divisions": [
  {
   "id": "knla-brigades-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "KNLA brigades",
   "designation": "Kayin State",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 41,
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
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Seven brigades."
  },
  {
   "id": "knla-brigades-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "KNLA brigades",
   "designation": "Kayin State",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 41,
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
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Seven brigades."
  },
  {
   "id": "knla-brigades-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "KNLA brigades",
   "designation": "Kayin State",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 42,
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
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Seven brigades."
  },
  {
   "id": "knla-brigades-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "KNLA brigades",
   "designation": "Kayin State",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 42,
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
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Seven brigades."
  },
  {
   "id": "special-battalions-cobra-column-2030",
   "type": "Rangers",
   "era": 2030,
   "name": "Special battalions (Cobra Column)",
   "designation": "Myawaddy",
   "role": "Light raiding force",
   "status": "Projected",
   "targetWidth": 25,
   "columns": [
    {
     "label": "Ranger battalion",
     "battalions": ["L_Ranger_Bat", "L_Ranger_Bat", "L_Ranger_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Special forces battalion",
     "battalions": ["Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["Sniper_company", "communications_company", "L_Ranger_Recce_Comp", "helicopter_combat_service_support", "medical_company"],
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
     "name": "Mortar batteries",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1990",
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
     "service": "In service from 2022",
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
