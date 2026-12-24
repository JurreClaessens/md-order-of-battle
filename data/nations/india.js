Archive.addNation({
 "id": "india",
 "tag": "RAJ",
 "name": "India",
 "summary": "Large strike corps for the western plains alongside mountain divisions, now adding all-arms brigades.",
 "divisions": [
  {
   "id": "1st-armoured-division-armoured-brigade-2000",
   "type": "Armoured",
   "era": 2000,
   "name": "1st Armoured Division: Armoured Brigade",
   "designation": "II Corps, Patiala",
   "role": "Strike corps breakthrough",
   "status": "In service",
   "targetWidth": 71,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Armoured regiment 3",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "The full division uses two of this template. An Indian armoured or artillery regiment is the size of a battalion. Brigade numbers are omitted because the detailed 2000 order of battle is not confirmed."
  },
  {
   "id": "1st-armoured-division-armoured-brigade-3-2000",
   "type": "Armoured",
   "era": 2000,
   "name": "1st Armoured Division: Armoured Brigade 3",
   "designation": "II Corps, Patiala",
   "role": "Strike corps breakthrough",
   "status": "In service",
   "targetWidth": 72,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "One of the templates that make up the full division. An Indian armoured or artillery regiment is the size of a battalion. Brigade numbers are omitted because the detailed 2000 order of battle is not confirmed."
  },
  {
   "id": "8th-mountain-division-56th-mountain-brigade-121st-infantry-brigade-and-192nd-mountain-brigade-2000",
   "type": "Mountain",
   "era": 2000,
   "name": "8th Mountain Division: 56th Mountain Brigade, 121st Infantry Brigade and 192nd Mountain Brigade",
   "designation": "XV Corps, Dras and Kargil",
   "role": "Mountain defence",
   "status": "In service",
   "targetWidth": 51,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "medical_company", "Sniper_company"],
   "note": "The full division uses three of this template. The division has one more towed artillery battalion, which you can add to one of its templates as an extra column. Moved to the Kargil sector after the 1999 war. The mod has no separate mountain battalion, so light infantry is used."
  },
  {
   "id": "24th-infantry-division-rapid-infantry-brigade-2000",
   "type": "RAPID",
   "era": 2000,
   "name": "24th Infantry Division (RAPID): Infantry Brigade",
   "designation": "Reorganised Army Plains Infantry Division",
   "role": "Combined strike and holding",
   "status": "In service",
   "targetWidth": 63,
   "columns": [
    {
     "label": "Motorised battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company", "SP_AA_Battery"]
    },
    {
     "label": "Motorised battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Motorised battalion 3",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "The full division uses two of this template. The division has one more towed artillery battalion, which you can add to one of its templates as an extra column. One mechanised brigade and two truck-borne infantry brigades."
  },
  {
   "id": "24th-infantry-division-rapid-mechanised-brigade-2000",
   "type": "RAPID",
   "era": 2000,
   "name": "24th Infantry Division (RAPID): Mechanised Brigade",
   "designation": "Reorganised Army Plains Infantry Division",
   "role": "Combined strike and holding",
   "status": "In service",
   "targetWidth": 58,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. The division has one more towed artillery battalion, which you can add to one of its templates as an extra column. One mechanised brigade and two truck-borne infantry brigades."
  },
  {
   "id": "15th-infantry-division-1st-2nd-and-3rd-brigades-2000",
   "type": "Infantry",
   "era": 2000,
   "name": "15th Infantry Division: 1st, 2nd and 3rd Brigades",
   "designation": "Holding corps in Punjab",
   "role": "Border defence",
   "status": "In service",
   "targetWidth": 51,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Sniper_company"],
   "note": "The full division uses three of this template. Standard division with three infantry brigades and one tank regiment."
  },
  {
   "id": "15th-infantry-division-division-troops-2000",
   "type": "Infantry",
   "era": 2000,
   "name": "15th Infantry Division: Division troops",
   "designation": "Holding corps in Punjab",
   "role": "Border defence",
   "status": "In service",
   "targetWidth": 27,
   "columns": [
    {
     "label": "Armoured regiment",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Towed artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Sniper_company"],
   "note": "One of the templates that make up the full division. Standard division with three infantry brigades and one tank regiment."
  },
  {
   "id": "40th-artillery-division-medium-regiments-2000",
   "type": "Artillery",
   "era": 2000,
   "name": "40th Artillery Division: Medium Regiments",
   "designation": "Strike corps artillery",
   "role": "Heavy fire support",
   "status": "In service",
   "targetWidth": 40,
   "columns": [
    {
     "label": "Medium Regiment 1",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment 2",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment 3",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment 4",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Bofors, 130 mm guns, Grad and Pinaka. Regiment counts are an estimate."
  },
  {
   "id": "40th-artillery-division-medium-regiments-reserve-2000",
   "type": "Artillery",
   "era": 2000,
   "name": "40th Artillery Division: Medium Regiments (reserve)",
   "designation": "Strike corps artillery",
   "role": "Heavy fire support",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Medium Regiment (reserve) 1",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment (reserve) 2",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Bofors, 130 mm guns, Grad and Pinaka. Regiment counts are an estimate."
  },
  {
   "id": "40th-artillery-division-rocket-regiments-2000",
   "type": "Artillery",
   "era": 2000,
   "name": "40th Artillery Division: Rocket Regiments",
   "designation": "Strike corps artillery",
   "role": "Heavy fire support",
   "status": "In service",
   "targetWidth": 28,
   "columns": [
    {
     "label": "Rocket Regiment 1",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    },
    {
     "label": "Rocket Regiment 2",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Bofors, 130 mm guns, Grad and Pinaka. Regiment counts are an estimate."
  },
  {
   "id": "independent-armoured-brigade-2000",
   "type": "Armoured brigade",
   "era": 2000,
   "name": "Independent Armoured Brigade",
   "designation": "Holding corps reserve",
   "role": "Armoured counter-attack",
   "status": "In service",
   "targetWidth": 68,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Armoured regiment 3",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Artillery and air defence",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_AA_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Three tank regiments and a mechanised battalion."
  },
  {
   "id": "independent-infantry-brigade-2000",
   "type": "Infantry brigade",
   "era": 2000,
   "name": "Independent Infantry Brigade",
   "designation": "Border sector brigade",
   "role": "Sector defence",
   "status": "In service",
   "targetWidth": 62,
   "columns": [
    {
     "label": "Infantry Battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company", "Arty_Battery"]
    },
    {
     "label": "Infantry Battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry Battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry Battalion 4",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "Larger than an ordinary divisional brigade."
  },
  {
   "id": "50th-parachute-brigade-2000",
   "type": "Airborne",
   "era": 2000,
   "name": "50th Parachute Brigade",
   "designation": "The only parachute brigade",
   "role": "Airborne assault",
   "status": "In service",
   "targetWidth": 50,
   "columns": [
    {
     "label": "Parachute Battalion 1",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Parachute Battalion 2",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Parachute Battalion 3",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Field Regiment",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "pathfinder_company", "medical_company"],
   "note": "Two or three parachute battalions at a time, with a parachute field regiment."
  },
  {
   "id": "parachute-special-forces-battalions-2000",
   "type": "Special operations",
   "era": 2000,
   "name": "Parachute (Special Forces) Battalions",
   "designation": "Army special forces",
   "role": "Raids and special reconnaissance",
   "status": "In service",
   "targetWidth": 65,
   "columns": [
    {
     "label": "Special Forces Battalion 1",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces", "Special_Forces"]
    },
    {
     "label": "Special Forces Battalion 2",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces", "Special_Forces"]
    },
    {
     "label": "Special Forces Battalion 3",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Battalions work alone under regional commands. This groups three of them."
  },
  {
   "id": "rashtriya-rifles-force-hq-sector-2000",
   "type": "Counter-insurgency",
   "era": 2000,
   "name": "Rashtriya Rifles Force HQ: Sector",
   "designation": "Counter-insurgency division in Kashmir",
   "role": "Counter-insurgency",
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
     "label": "Infantry battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "military_police_attachment", "communications_company", "medical_company", "Sniper_company"],
   "note": "The full division uses three of this template. Force headquarters such as Victor and Kilo, each with several sectors of three battalions."
  },
  {
   "id": "31st-armoured-division-white-tiger-armoured-brigade-2010",
   "type": "Armoured",
   "era": 2010,
   "name": "31st Armoured Division White Tiger: Armoured Brigade",
   "designation": "XXI Corps, Jhansi",
   "role": "Strike corps breakthrough",
   "status": "In service",
   "targetWidth": 71,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Armoured regiment 3",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "The full division uses two of this template. One of three Indian armoured divisions, equipped with T-72 tanks."
  },
  {
   "id": "31st-armoured-division-white-tiger-armoured-brigade-3-2010",
   "type": "Armoured",
   "era": 2010,
   "name": "31st Armoured Division White Tiger: Armoured Brigade 3",
   "designation": "XXI Corps, Jhansi",
   "role": "Strike corps breakthrough",
   "status": "In service",
   "targetWidth": 72,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "One of the templates that make up the full division. One of three Indian armoured divisions, equipped with T-72 tanks."
  },
  {
   "id": "31st-armoured-division-white-tiger-division-troops-2010",
   "type": "Armoured",
   "era": 2010,
   "name": "31st Armoured Division White Tiger: Division troops",
   "designation": "XXI Corps, Jhansi",
   "role": "Strike corps breakthrough",
   "status": "In service",
   "targetWidth": 16,
   "columns": [
    {
     "label": "Towed artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "One of the templates that make up the full division. One of three Indian armoured divisions, equipped with T-72 tanks."
  },
  {
   "id": "17th-mountain-division-mountain-brigade-2010",
   "type": "Mountain",
   "era": 2010,
   "name": "17th Mountain Division: Mountain Brigade",
   "designation": "Eastern Himalaya",
   "role": "High-altitude defence",
   "status": "In service",
   "targetWidth": 51,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company", "air_recon_Comp"],
   "note": "The full division uses three of this template. Faces China in Sikkim."
  },
  {
   "id": "36th-infantry-division-rapid-mechanised-brigade-2010",
   "type": "RAPID",
   "era": 2010,
   "name": "36th Infantry Division (RAPID): Mechanised Brigade",
   "designation": "XXI Corps, Sagar",
   "role": "Combined strike and holding",
   "status": "In service",
   "targetWidth": 72,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "One of the templates that make up the full division. Reorganised Army Plains Infantry Division: one mechanised brigade and two infantry brigades."
  },
  {
   "id": "36th-infantry-division-rapid-infantry-brigade-2010",
   "type": "RAPID",
   "era": 2010,
   "name": "36th Infantry Division (RAPID): Infantry Brigade",
   "designation": "XXI Corps, Sagar",
   "role": "Combined strike and holding",
   "status": "In service",
   "targetWidth": 64,
   "columns": [
    {
     "label": "Motorised battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_Recce_Comp"]
    },
    {
     "label": "Motorised battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    },
    {
     "label": "Motorised battalion 3",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "The full division uses two of this template. The division has one more towed artillery battalion, which you can add to one of its templates as an extra column. Reorganised Army Plains Infantry Division: one mechanised brigade and two infantry brigades."
  },
  {
   "id": "15th-infantry-division-1st-2nd-and-3rd-brigades-2010",
   "type": "Infantry",
   "era": 2010,
   "name": "15th Infantry Division: 1st, 2nd and 3rd Brigades",
   "designation": "Holding corps in Punjab",
   "role": "Border defence",
   "status": "In service",
   "targetWidth": 51,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Sniper_company"],
   "note": "The full division uses three of this template. Standard division with three infantry brigades and one tank regiment."
  },
  {
   "id": "15th-infantry-division-division-troops-2010",
   "type": "Infantry",
   "era": 2010,
   "name": "15th Infantry Division: Division troops",
   "designation": "Holding corps in Punjab",
   "role": "Border defence",
   "status": "In service",
   "targetWidth": 27,
   "columns": [
    {
     "label": "Armoured regiment",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Towed artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Sniper_company"],
   "note": "One of the templates that make up the full division. Standard division with three infantry brigades and one tank regiment."
  },
  {
   "id": "40th-artillery-division-medium-regiments-2010",
   "type": "Artillery",
   "era": 2010,
   "name": "40th Artillery Division: Medium Regiments",
   "designation": "Strike corps artillery",
   "role": "Heavy fire support",
   "status": "In service",
   "targetWidth": 40,
   "columns": [
    {
     "label": "Medium Regiment 1",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment 2",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment 3",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment 4",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Bofors, 130 mm guns, Grad and Pinaka. Regiment counts are an estimate."
  },
  {
   "id": "40th-artillery-division-medium-regiments-reserve-2010",
   "type": "Artillery",
   "era": 2010,
   "name": "40th Artillery Division: Medium Regiments (reserve)",
   "designation": "Strike corps artillery",
   "role": "Heavy fire support",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Medium Regiment (reserve) 1",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment (reserve) 2",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Bofors, 130 mm guns, Grad and Pinaka. Regiment counts are an estimate."
  },
  {
   "id": "40th-artillery-division-rocket-regiments-2010",
   "type": "Artillery",
   "era": 2010,
   "name": "40th Artillery Division: Rocket Regiments",
   "designation": "Strike corps artillery",
   "role": "Heavy fire support",
   "status": "In service",
   "targetWidth": 28,
   "columns": [
    {
     "label": "Rocket Regiment 1",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    },
    {
     "label": "Rocket Regiment 2",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Bofors, 130 mm guns, Grad and Pinaka. Regiment counts are an estimate."
  },
  {
   "id": "independent-armoured-brigade-2010",
   "type": "Armoured brigade",
   "era": 2010,
   "name": "Independent Armoured Brigade",
   "designation": "Holding corps reserve",
   "role": "Armoured counter-attack",
   "status": "In service",
   "targetWidth": 68,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Armoured regiment 3",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Artillery and air defence",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_AA_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Three tank regiments and a mechanised battalion."
  },
  {
   "id": "independent-infantry-brigade-2010",
   "type": "Infantry brigade",
   "era": 2010,
   "name": "Independent Infantry Brigade",
   "designation": "Border sector brigade",
   "role": "Sector defence",
   "status": "In service",
   "targetWidth": 62,
   "columns": [
    {
     "label": "Infantry Battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company", "Arty_Battery"]
    },
    {
     "label": "Infantry Battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry Battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry Battalion 4",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "Larger than an ordinary divisional brigade."
  },
  {
   "id": "50th-parachute-brigade-2010",
   "type": "Airborne",
   "era": 2010,
   "name": "50th Parachute Brigade",
   "designation": "The only parachute brigade",
   "role": "Airborne assault",
   "status": "In service",
   "targetWidth": 50,
   "columns": [
    {
     "label": "Parachute Battalion 1",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Parachute Battalion 2",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Parachute Battalion 3",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Field Regiment",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "pathfinder_company", "medical_company"],
   "note": "Two or three parachute battalions at a time, with a parachute field regiment."
  },
  {
   "id": "parachute-special-forces-battalions-2010",
   "type": "Special operations",
   "era": 2010,
   "name": "Parachute (Special Forces) Battalions",
   "designation": "Army special forces",
   "role": "Raids and special reconnaissance",
   "status": "In service",
   "targetWidth": 65,
   "columns": [
    {
     "label": "Special Forces Battalion 1",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces", "Special_Forces"]
    },
    {
     "label": "Special Forces Battalion 2",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces", "Special_Forces"]
    },
    {
     "label": "Special Forces Battalion 3",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Battalions work alone under regional commands. This groups three of them."
  },
  {
   "id": "rashtriya-rifles-force-hq-sector-2010",
   "type": "Counter-insurgency",
   "era": 2010,
   "name": "Rashtriya Rifles Force HQ: Sector",
   "designation": "Counter-insurgency division in Kashmir",
   "role": "Counter-insurgency",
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
     "label": "Infantry battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "military_police_attachment", "communications_company", "medical_company", "Sniper_company"],
   "note": "The full division uses three of this template. Force headquarters such as Victor and Kilo, each with several sectors of three battalions."
  },
  {
   "id": "91st-infantry-brigade-2010",
   "type": "Amphibious",
   "era": 2010,
   "name": "91st Infantry Brigade",
   "designation": "Amphibious brigade at Thiruvananthapuram",
   "role": "Amphibious landing",
   "status": "In service",
   "targetWidth": 41,
   "columns": [
    {
     "label": "Infantry Battalion 1",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Infantry Battalion 2",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"]
    },
    {
     "label": "Infantry Battalion 3",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Special_naval_assault_team_Comp"],
   "note": "Trained for landings from navy ships."
  },
  {
   "id": "1st-armoured-division-armoured-brigade-2020",
   "type": "Armoured",
   "era": 2020,
   "name": "1st Armoured Division: Armoured Brigade",
   "designation": "II Corps, Patiala",
   "role": "Strike corps breakthrough",
   "status": "In service",
   "targetWidth": 72,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Armoured regiment 3",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Drone_Recce_Comp"],
   "note": "The full division uses two of this template. T-90S armour with K9 Vajra artillery beginning to replace older guns."
  },
  {
   "id": "1st-armoured-division-armoured-brigade-3-2020",
   "type": "Armoured",
   "era": 2020,
   "name": "1st Armoured Division: Armoured Brigade 3",
   "designation": "II Corps, Patiala",
   "role": "Strike corps breakthrough",
   "status": "In service",
   "targetWidth": 76,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Drone_Recce_Comp"],
   "note": "One of the templates that make up the full division. T-90S armour with K9 Vajra artillery beginning to replace older guns."
  },
  {
   "id": "1st-armoured-division-division-troops-2020",
   "type": "Armoured",
   "era": 2020,
   "name": "1st Armoured Division: Division troops",
   "designation": "II Corps, Patiala",
   "role": "Strike corps breakthrough",
   "status": "In service",
   "targetWidth": 16,
   "columns": [
    {
     "label": "Towed artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "One of the templates that make up the full division. T-90S armour with K9 Vajra artillery beginning to replace older guns."
  },
  {
   "id": "59th-mountain-division-mountain-brigade-2020",
   "type": "Mountain",
   "era": 2020,
   "name": "59th Mountain Division: Mountain Brigade",
   "designation": "XVII Mountain Strike Corps, Panagarh",
   "role": "Mountain offensive",
   "status": "In service",
   "targetWidth": 51,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Infantry battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "medical_company", "Sniper_company"],
   "note": "The full division uses three of this template. The division has one more towed artillery battalion, which you can add to one of its templates as an extra column. Raised for offensive action on the Chinese border with airlift support."
  },
  {
   "id": "18th-infantry-division-rapid-infantry-brigade-2020",
   "type": "RAPID",
   "era": 2020,
   "name": "18th Infantry Division (RAPID): Infantry Brigade",
   "designation": "Reorganised Army Plains Infantry Division",
   "role": "Combined strike and holding",
   "status": "In service",
   "targetWidth": 64,
   "columns": [
    {
     "label": "Motorised battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company", "SP_AA_Battery"]
    },
    {
     "label": "Motorised battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Motorised battalion 3",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp"],
   "note": "The full division uses two of this template. The division has one more towed artillery battalion, which you can add to one of its templates as an extra column. One of four divisions of this kind, with one mechanised brigade and two truck-borne infantry brigades."
  },
  {
   "id": "18th-infantry-division-rapid-mechanised-brigade-2020",
   "type": "RAPID",
   "era": 2020,
   "name": "18th Infantry Division (RAPID): Mechanised Brigade",
   "designation": "Reorganised Army Plains Infantry Division",
   "role": "Combined strike and holding",
   "status": "In service",
   "targetWidth": 59,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp"],
   "note": "One of the templates that make up the full division. The division has one more towed artillery battalion, which you can add to one of its templates as an extra column. One of four divisions of this kind, with one mechanised brigade and two truck-borne infantry brigades."
  },
  {
   "id": "15th-infantry-division-1st-2nd-and-3rd-brigades-2020",
   "type": "Infantry",
   "era": 2020,
   "name": "15th Infantry Division: 1st, 2nd and 3rd Brigades",
   "designation": "Holding corps in Punjab",
   "role": "Border defence",
   "status": "In service",
   "targetWidth": 51,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Sniper_company"],
   "note": "The full division uses three of this template. Standard division with three infantry brigades and one tank regiment."
  },
  {
   "id": "15th-infantry-division-division-troops-2020",
   "type": "Infantry",
   "era": 2020,
   "name": "15th Infantry Division: Division troops",
   "designation": "Holding corps in Punjab",
   "role": "Border defence",
   "status": "In service",
   "targetWidth": 27,
   "columns": [
    {
     "label": "Armoured regiment",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Towed artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Sniper_company"],
   "note": "One of the templates that make up the full division. Standard division with three infantry brigades and one tank regiment."
  },
  {
   "id": "40th-artillery-division-medium-regiments-2020",
   "type": "Artillery",
   "era": 2020,
   "name": "40th Artillery Division: Medium Regiments",
   "designation": "Strike corps artillery",
   "role": "Heavy fire support",
   "status": "In service",
   "targetWidth": 40,
   "columns": [
    {
     "label": "Medium Regiment 1",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment 2",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment 3",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment 4",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Bofors, 130 mm guns, Grad and Pinaka. Regiment counts are an estimate."
  },
  {
   "id": "40th-artillery-division-medium-regiments-reserve-2020",
   "type": "Artillery",
   "era": 2020,
   "name": "40th Artillery Division: Medium Regiments (reserve)",
   "designation": "Strike corps artillery",
   "role": "Heavy fire support",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Medium Regiment (reserve) 1",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment (reserve) 2",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Bofors, 130 mm guns, Grad and Pinaka. Regiment counts are an estimate."
  },
  {
   "id": "40th-artillery-division-rocket-regiments-2020",
   "type": "Artillery",
   "era": 2020,
   "name": "40th Artillery Division: Rocket Regiments",
   "designation": "Strike corps artillery",
   "role": "Heavy fire support",
   "status": "In service",
   "targetWidth": 28,
   "columns": [
    {
     "label": "Rocket Regiment 1",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    },
    {
     "label": "Rocket Regiment 2",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Bofors, 130 mm guns, Grad and Pinaka. Regiment counts are an estimate."
  },
  {
   "id": "independent-armoured-brigade-2020",
   "type": "Armoured brigade",
   "era": 2020,
   "name": "Independent Armoured Brigade",
   "designation": "Holding corps reserve",
   "role": "Armoured counter-attack",
   "status": "In service",
   "targetWidth": 68,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Armoured regiment 3",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Artillery and air defence",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_AA_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Three tank regiments and a mechanised battalion."
  },
  {
   "id": "independent-infantry-brigade-2020",
   "type": "Infantry brigade",
   "era": 2020,
   "name": "Independent Infantry Brigade",
   "designation": "Border sector brigade",
   "role": "Sector defence",
   "status": "In service",
   "targetWidth": 62,
   "columns": [
    {
     "label": "Infantry Battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company", "Arty_Battery"]
    },
    {
     "label": "Infantry Battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry Battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry Battalion 4",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "Larger than an ordinary divisional brigade."
  },
  {
   "id": "50th-parachute-brigade-2020",
   "type": "Airborne",
   "era": 2020,
   "name": "50th Parachute Brigade",
   "designation": "The only parachute brigade",
   "role": "Airborne assault",
   "status": "In service",
   "targetWidth": 50,
   "columns": [
    {
     "label": "Parachute Battalion 1",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Parachute Battalion 2",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Parachute Battalion 3",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Field Regiment",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "pathfinder_company", "medical_company"],
   "note": "Two or three parachute battalions at a time, with a parachute field regiment."
  },
  {
   "id": "parachute-special-forces-battalions-2020",
   "type": "Special operations",
   "era": 2020,
   "name": "Parachute (Special Forces) Battalions",
   "designation": "Army special forces",
   "role": "Raids and special reconnaissance",
   "status": "In service",
   "targetWidth": 65,
   "columns": [
    {
     "label": "Special Forces Battalion 1",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces", "Special_Forces"]
    },
    {
     "label": "Special Forces Battalion 2",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces", "Special_Forces"]
    },
    {
     "label": "Special Forces Battalion 3",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Battalions work alone under regional commands. This groups three of them."
  },
  {
   "id": "rashtriya-rifles-force-hq-sector-2020",
   "type": "Counter-insurgency",
   "era": 2020,
   "name": "Rashtriya Rifles Force HQ: Sector",
   "designation": "Counter-insurgency division in Kashmir",
   "role": "Counter-insurgency",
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
     "label": "Infantry battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "military_police_attachment", "communications_company", "medical_company", "Sniper_company"],
   "note": "The full division uses three of this template. Force headquarters such as Victor and Kilo, each with several sectors of three battalions."
  },
  {
   "id": "91st-infantry-brigade-2020",
   "type": "Amphibious",
   "era": 2020,
   "name": "91st Infantry Brigade",
   "designation": "Amphibious brigade at Thiruvananthapuram",
   "role": "Amphibious landing",
   "status": "In service",
   "targetWidth": 41,
   "columns": [
    {
     "label": "Infantry Battalion 1",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Infantry Battalion 2",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"]
    },
    {
     "label": "Infantry Battalion 3",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Special_naval_assault_team_Comp"],
   "note": "Trained for landings from navy ships."
  },
  {
   "id": "integrated-battle-group-2020",
   "type": "Experimental",
   "era": 2020,
   "name": "Integrated Battle Group",
   "designation": "Trial formation, larger than a brigade",
   "role": "Rapid border offensive",
   "status": "Experimental",
   "targetWidth": 83,
   "columns": [
    {
     "label": "Infantry Battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["SP_arty_battery", "SP_AA_Battery"]
    },
    {
     "label": "Infantry Battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["SP_arty_battery", "SP_AA_Battery"]
    },
    {
     "label": "Infantry Battalion 3",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["SP_AA_Battery", "SP_arty_battery"]
    },
    {
     "label": "Armoured regiment",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp"],
   "note": "Tested in exercises from 2019. Each group was to be tailored to its sector, so this mix is an example. All five columns hold combat battalions, so the artillery sits in regiment support. It has room for 8 of the 9 artillery and air defence batteries."
  },
  {
   "id": "31st-armoured-division-white-tiger-armoured-brigade-2030",
   "type": "Armoured",
   "era": 2030,
   "name": "31st Armoured Division White Tiger: Armoured Brigade",
   "designation": "XXI Corps, Jhansi",
   "role": "Strike corps breakthrough",
   "status": "Projected",
   "targetWidth": 73,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Armoured regiment 3",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Drone_Recce_Comp"],
   "note": "The full division uses two of this template. Assumes the division survives the shift toward smaller all-arms brigades."
  },
  {
   "id": "31st-armoured-division-white-tiger-armoured-brigade-3-2030",
   "type": "Armoured",
   "era": 2030,
   "name": "31st Armoured Division White Tiger: Armoured Brigade 3",
   "designation": "XXI Corps, Jhansi",
   "role": "Strike corps breakthrough",
   "status": "Projected",
   "targetWidth": 77,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Drone_Recce_Comp"],
   "note": "One of the templates that make up the full division. Assumes the division survives the shift toward smaller all-arms brigades."
  },
  {
   "id": "31st-armoured-division-white-tiger-division-troops-2030",
   "type": "Armoured",
   "era": 2030,
   "name": "31st Armoured Division White Tiger: Division troops",
   "designation": "XXI Corps, Jhansi",
   "role": "Strike corps breakthrough",
   "status": "Projected",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Rocket artillery",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "One of the templates that make up the full division. Assumes the division survives the shift toward smaller all-arms brigades."
  },
  {
   "id": "17th-mountain-division-mountain-brigade-2030",
   "type": "Mountain",
   "era": 2030,
   "name": "17th Mountain Division: Mountain Brigade",
   "designation": "Eastern Himalaya",
   "role": "High-altitude defence",
   "status": "Projected",
   "targetWidth": 51,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company", "air_recon_Comp"],
   "note": "The full division uses three of this template. Faces China in Sikkim."
  },
  {
   "id": "18th-infantry-division-rapid-infantry-brigade-2030",
   "type": "RAPID",
   "era": 2030,
   "name": "18th Infantry Division (RAPID): Infantry Brigade",
   "designation": "Reorganised Army Plains Infantry Division",
   "role": "Combined strike and holding",
   "status": "Projected",
   "targetWidth": 64,
   "columns": [
    {
     "label": "Motorised battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company", "SP_AA_Battery"]
    },
    {
     "label": "Motorised battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Motorised battalion 3",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp"],
   "note": "The full division uses two of this template. The division has one more towed artillery battalion, which you can add to one of its templates as an extra column. One of four divisions of this kind, with one mechanised brigade and two truck-borne infantry brigades."
  },
  {
   "id": "18th-infantry-division-rapid-mechanised-brigade-2030",
   "type": "RAPID",
   "era": 2030,
   "name": "18th Infantry Division (RAPID): Mechanised Brigade",
   "designation": "Reorganised Army Plains Infantry Division",
   "role": "Combined strike and holding",
   "status": "Projected",
   "targetWidth": 59,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp"],
   "note": "One of the templates that make up the full division. The division has one more towed artillery battalion, which you can add to one of its templates as an extra column. One of four divisions of this kind, with one mechanised brigade and two truck-borne infantry brigades."
  },
  {
   "id": "rudra-brigade-2030",
   "type": "Integrated battle group",
   "era": 2030,
   "name": "Rudra Brigade",
   "designation": "All-arms brigade, announced July 2025",
   "role": "Integrated rapid strike",
   "status": "Projected",
   "targetWidth": 70,
   "columns": [
    {
     "label": "Armoured Element",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Mechanised Infantry",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Infantry and Special Forces",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    },
    {
     "label": "Air defence",
     "battalions": ["SP_AA_Bat", "SP_AA_Bat", "SP_AA_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "logistics_company", "communications_company", "Drone_Recce_Comp", "Sniper_company", "medical_company"],
   "note": "The Army Chief described infantry, mechanised infantry, armour, artillery, special forces and drones under one brigade. The exact battalion mix is not public, so one of each is shown."
  },
  {
   "id": "strike-corps-battle-group-2030",
   "type": "Integrated battle group",
   "era": 2030,
   "name": "Strike Corps Battle Group",
   "designation": "XVII Corps, re-formed 2026",
   "role": "Mountain offensive",
   "status": "Projected",
   "targetWidth": 63,
   "columns": [
    {
     "label": "Infantry Battalion 1",
     "battalions": ["L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat"],
     "regimental": ["air_assault_arty_battery"]
    },
    {
     "label": "Infantry Battalion 2",
     "battalions": ["L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat"]
    },
    {
     "label": "Infantry Battalion 3",
     "battalions": ["L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat"]
    },
    {
     "label": "Light Tanks",
     "battalions": ["L_arm_Bat", "L_arm_Bat", "L_arm_Bat"]
    },
    {
     "label": "Artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Drone_Recce_Comp", "air_recon_Comp"],
   "note": "XVII Corps changed to four battle groups and a fire support group in July 2026. The internal mix shown is an estimate."
  },
  {
   "id": "15th-infantry-division-1st-2nd-and-3rd-brigades-2030",
   "type": "Infantry",
   "era": 2030,
   "name": "15th Infantry Division: 1st, 2nd and 3rd Brigades",
   "designation": "Holding corps in Punjab",
   "role": "Border defence",
   "status": "Projected",
   "targetWidth": 51,
   "columns": [
    {
     "label": "Infantry battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Sniper_company"],
   "note": "The full division uses three of this template. Standard division with three infantry brigades and one tank regiment."
  },
  {
   "id": "15th-infantry-division-division-troops-2030",
   "type": "Infantry",
   "era": 2030,
   "name": "15th Infantry Division: Division troops",
   "designation": "Holding corps in Punjab",
   "role": "Border defence",
   "status": "Projected",
   "targetWidth": 27,
   "columns": [
    {
     "label": "Armoured regiment",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Towed artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Sniper_company"],
   "note": "One of the templates that make up the full division. Standard division with three infantry brigades and one tank regiment."
  },
  {
   "id": "40th-artillery-division-medium-regiments-2030",
   "type": "Artillery",
   "era": 2030,
   "name": "40th Artillery Division: Medium Regiments",
   "designation": "Strike corps artillery",
   "role": "Heavy fire support",
   "status": "Projected",
   "targetWidth": 40,
   "columns": [
    {
     "label": "Medium Regiment 1",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment 2",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment 3",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment 4",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Bofors, 130 mm guns, Grad and Pinaka. Regiment counts are an estimate."
  },
  {
   "id": "40th-artillery-division-medium-regiments-reserve-2030",
   "type": "Artillery",
   "era": 2030,
   "name": "40th Artillery Division: Medium Regiments (reserve)",
   "designation": "Strike corps artillery",
   "role": "Heavy fire support",
   "status": "Projected",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Medium Regiment (reserve) 1",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Medium Regiment (reserve) 2",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Bofors, 130 mm guns, Grad and Pinaka. Regiment counts are an estimate."
  },
  {
   "id": "40th-artillery-division-rocket-regiments-2030",
   "type": "Artillery",
   "era": 2030,
   "name": "40th Artillery Division: Rocket Regiments",
   "designation": "Strike corps artillery",
   "role": "Heavy fire support",
   "status": "Projected",
   "targetWidth": 28,
   "columns": [
    {
     "label": "Rocket Regiment 1",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    },
    {
     "label": "Rocket Regiment 2",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Bofors, 130 mm guns, Grad and Pinaka. Regiment counts are an estimate."
  },
  {
   "id": "independent-armoured-brigade-2030",
   "type": "Armoured brigade",
   "era": 2030,
   "name": "Independent Armoured Brigade",
   "designation": "Holding corps reserve",
   "role": "Armoured counter-attack",
   "status": "Projected",
   "targetWidth": 68,
   "columns": [
    {
     "label": "Armoured regiment 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Armoured regiment 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Armoured regiment 3",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Artillery and air defence",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_AA_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Three tank regiments and a mechanised battalion."
  },
  {
   "id": "independent-infantry-brigade-2030",
   "type": "Infantry brigade",
   "era": 2030,
   "name": "Independent Infantry Brigade",
   "designation": "Border sector brigade",
   "role": "Sector defence",
   "status": "Projected",
   "targetWidth": 62,
   "columns": [
    {
     "label": "Infantry Battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company", "Arty_Battery"]
    },
    {
     "label": "Infantry Battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry Battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry Battalion 4",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "Larger than an ordinary divisional brigade."
  },
  {
   "id": "50th-parachute-brigade-2030",
   "type": "Airborne",
   "era": 2030,
   "name": "50th Parachute Brigade",
   "designation": "The only parachute brigade",
   "role": "Airborne assault",
   "status": "Projected",
   "targetWidth": 50,
   "columns": [
    {
     "label": "Parachute Battalion 1",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Parachute Battalion 2",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Parachute Battalion 3",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Field Regiment",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "pathfinder_company", "medical_company"],
   "note": "Two or three parachute battalions at a time, with a parachute field regiment."
  },
  {
   "id": "parachute-special-forces-battalions-2030",
   "type": "Special operations",
   "era": 2030,
   "name": "Parachute (Special Forces) Battalions",
   "designation": "Army special forces",
   "role": "Raids and special reconnaissance",
   "status": "Projected",
   "targetWidth": 65,
   "columns": [
    {
     "label": "Special Forces Battalion 1",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces", "Special_Forces"]
    },
    {
     "label": "Special Forces Battalion 2",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces", "Special_Forces"]
    },
    {
     "label": "Special Forces Battalion 3",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Battalions work alone under regional commands. This groups three of them."
  },
  {
   "id": "rashtriya-rifles-force-hq-sector-2030",
   "type": "Counter-insurgency",
   "era": 2030,
   "name": "Rashtriya Rifles Force HQ: Sector",
   "designation": "Counter-insurgency division in Kashmir",
   "role": "Counter-insurgency",
   "status": "Projected",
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
     "label": "Infantry battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "military_police_attachment", "communications_company", "medical_company", "Sniper_company"],
   "note": "The full division uses three of this template. Force headquarters such as Victor and Kilo, each with several sectors of three battalions."
  },
  {
   "id": "91st-infantry-brigade-2030",
   "type": "Amphibious",
   "era": 2030,
   "name": "91st Infantry Brigade",
   "designation": "Amphibious brigade at Thiruvananthapuram",
   "role": "Amphibious landing",
   "status": "Projected",
   "targetWidth": 41,
   "columns": [
    {
     "label": "Infantry Battalion 1",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Infantry Battalion 2",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"]
    },
    {
     "label": "Infantry Battalion 3",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Special_naval_assault_team_Comp"],
   "note": "Trained for landings from navy ships."
  },
  {
   "id": "bhairav-light-commando-battalions-2030",
   "type": "Bhairav",
   "era": 2030,
   "name": "Bhairav Light Commando Battalions",
   "designation": "Raised from 2025",
   "role": "Border raids",
   "status": "Projected",
   "targetWidth": 40,
   "columns": [
    {
     "label": "Bhairav Battalion 1",
     "battalions": ["L_Ranger_Bat", "L_Ranger_Bat", "L_Ranger_Bat", "L_Ranger_Bat"]
    },
    {
     "label": "Bhairav Battalion 2",
     "battalions": ["L_Ranger_Bat", "L_Ranger_Bat", "L_Ranger_Bat", "L_Ranger_Bat"]
    },
    {
     "label": "Bhairav Battalion 3",
     "battalions": ["L_Ranger_Bat", "L_Ranger_Bat", "L_Ranger_Bat", "L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp"],
   "note": "Small battalions of about 250 soldiers. Three are grouped here."
  }
 ],
 "equipment": [
  {
   "id": "tanks",
   "name": "Main battle tanks",
   "class": "Main battle tank",
   "variants": [
    {
     "name": "T-55",
     "eras": [2000, 2010],
     "design": "medium_tank_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the 1960s, retired by 2011",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "reload_type_slot": "manual_loading",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "Vijayanta",
     "eras": [2000],
     "design": "medium_tank_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1965, retired by 2008",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun",
      "ammunition_load_slot": "mixed_main_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "reload_type_slot": "manual_loading",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "T-72M1 Ajeya",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Licence-built at Avadi",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "reactive_armor_gen1",
      "special_type_slot_4": "tank_battlestation_1",
      "ammunition_load_slot": "mixed_main_ammo_2"
     },
     "note": "Mainstay of the Indian armoured corps."
    },
    {
     "name": "T-90S Bhishma",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Inducted from 2001",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen3",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "reactive_armor_gen2",
      "ammunition_load_slot": "mixed_main_ammo_2"
     },
     "note": "Licence-built with Catherine thermal sights and Refleks missiles."
    },
    {
     "name": "Arjun Mk 1",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 2004",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "armor_type_slot": "nera_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "reactive_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "Arjun Mk 1A",
     "eras": [2030],
     "design": "medium_tank_chassis_2",
     "basis": "built",
     "status": "Contracted",
     "service": "118 ordered September 2021",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "crows_mg",
      "special_type_slot_3": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_6": "reactive_armor_gen3",
      "ammunition_load_slot": "anti_armor_main_ammo_3"
     },
     "note": "Indigenous 120 mm tank with more than 70 changes over the Mk 1."
    }
   ]
  },
  {
   "id": "cavalry",
   "name": "Reconnaissance vehicles",
   "class": "Reconnaissance vehicle",
   "variants": [
    {
     "name": "BRDM-2",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_destroyer_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "afv_gasoline_engine_gen1",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "ifv",
   "name": "Infantry fighting vehicles",
   "class": "Infantry fighting vehicle",
   "variants": [
    {
     "name": "BMP-1",
     "eras": [2000],
     "design": "medium_tank_flame_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "main_armament_slot": "afv_assault_gun",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_main_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "BMP-2 Sarath",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_flame_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Licence-built from 1987",
     "modules": {
      "main_armament_slot": "small_autocannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_3": "afv_atgm_gen2",
      "special_type_slot_4": "tank_battlestation_1",
      "ammunition_load_slot": "mixed_autocannon_ammo_2"
     },
     "note": "Still the standard mechanised infantry vehicle. No contracted replacement was found."
    },
    {
     "name": "TATA Kestrel (WhAP)",
     "eras": [2020, 2030],
     "design": "medium_tank_flame_chassis_2",
     "basis": "built",
     "status": "Limited service",
     "service": "Small numbers from 2022",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_3",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "afv_reverse_doors",
      "special_type_slot_3": "afv_mine_protection",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_5": "afv_troop_capacity"
     },
     "note": "Eight-wheel carrier built by Tata and DRDO."
    }
   ]
  },
  {
   "id": "spg",
   "name": "Self-propelled howitzers",
   "class": "Self-propelled howitzer",
   "variants": [
    {
     "name": "M-46 Catapult",
     "eras": [2000, 2010],
     "design": "medium_tank_artillery_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the 1980s",
     "modules": {
      "main_armament_slot": "art_med_gun_gen1",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "artillery_medium_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "2S1 Gvozdika",
     "eras": [2000, 2010],
     "design": "medium_tank_artillery_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the 1980s",
     "modules": {
      "main_armament_slot": "art_med_gun_gen1",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "artillery_light_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "K9 Vajra-T",
     "eras": [2020, 2030],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "adapted:K9 Thunder",
     "status": "In service",
     "service": "Inducted November 2018",
     "modules": {
      "main_armament_slot": "art_med_gun_gen2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "artillery_medium_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "special_type_slot_3": "laser_guided_ammo_1",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_5": "multiple_rounds_medium_gen1"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "towed",
   "name": "Towed artillery",
   "class": "Towed howitzer",
   "variants": [
    {
     "name": "FH-77B Bofors",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_2",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1987",
     "modules": {},
     "note": "155 mm howitzer."
    },
    {
     "name": "M-46 / Metamorphosis",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the late 1960s",
     "modules": {},
     "note": "130 mm gun, some rebuilt to 155 mm."
    },
    {
     "name": "Indian Field Gun 105 mm",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the 1980s",
     "modules": {},
     "note": ""
    },
    {
     "name": "M777",
     "eras": [2020, 2030],
     "design": "artillery_3",
     "basis": "fixed",
     "status": "In service",
     "service": "Inducted November 2018",
     "modules": {},
     "note": ""
    },
    {
     "name": "Dhanush",
     "eras": [2020, 2030],
     "design": "artillery_3",
     "basis": "fixed",
     "status": "In service",
     "service": "First handed over April 2019",
     "modules": {},
     "note": ""
    },
    {
     "name": "ATAGS",
     "eras": [2030],
     "design": "artillery_4",
     "basis": "fixed",
     "status": "Contracted",
     "service": "Ordered March 2025",
     "modules": {},
     "note": "155 mm 52-calibre gun."
    }
   ]
  },
  {
   "id": "rockets",
   "name": "Rocket artillery",
   "class": "Multiple rocket launcher",
   "variants": [
    {
     "name": "BM-21 Grad",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_rocket_chassis_0",
     "basis": "built",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen1",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "thirty_two_missile_pack",
      "special_type_slot_4": "tank_battlestation_1",
      "ammunition_load_slot": "artillery_light_ammo_1"
     },
     "note": "122 mm 40-tube launcher."
    },
    {
     "name": "BM-30 Smerch",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_rocket_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Inducted around 2007",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen2",
      "turret_type_slot": "tank_no_turret",
      "reload_type_slot": "eight_missile_pack",
      "ammunition_load_slot": "artillery_heavy_ammo_2",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "mine_ammo_1",
      "special_type_slot_2": "cluster_ammo_1",
      "special_type_slot_3": "fire_ammo_1",
      "special_type_slot_4": "tank_battlestation_2"
     },
     "note": ""
    },
    {
     "name": "Pinaka Mk I",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_rocket_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "First regiment raised 2000",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen2",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "eight_missile_pack",
      "special_type_slot_1": "cluster_ammo_1",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "artillery_medium_ammo_2"
     },
     "note": "214 mm 12-tube Indian launcher."
    },
    {
     "name": "Enhanced Pinaka",
     "eras": [2030],
     "design": "medium_tank_rocket_chassis_2",
     "basis": "built",
     "status": "Contracted",
     "service": "Rocket contracts signed February 2025",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen3",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "eight_missile_pack",
      "special_type_slot_1": "cluster_ammo_2",
      "special_type_slot_4": "tank_battlestation_3",
      "ammunition_load_slot": "artillery_medium_ammo_3"
     },
     "note": "Longer-range rockets from upgraded launchers. Guided rockets have been tested, but a production contract for them was not confirmed."
    }
   ]
  },
  {
   "id": "airdefence",
   "name": "Ground-based air defence",
   "class": "Air defence vehicle",
   "variants": [
    {
     "name": "ZSU-23-4 Shilka",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "main_armament_slot": "spaa_autocannon_2",
      "reload_type_slot": "automatic_loading",
      "turret_type_slot": "tank_base_tank_turret",
      "ammunition_load_slot": "proximity_fuze_autocannon_ammo_1",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "armor_type_slot": "tank_steel_armor_gen1",
      "special_type_slot_4": "spaa_radar_gen1"
     },
     "note": ""
    },
    {
     "name": "2K12 Kvadrat",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_aa_chassis_0",
     "basis": "adapted:2K12 Kub",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "reload_type_slot": "four_missile_pack",
      "turret_type_slot": "tank_no_turret",
      "ammunition_load_slot": "spaa_medium_range_missiles_2",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "armor_type_slot": "tank_steel_armor_gen1",
      "special_type_slot_4": "spaa_off_vehicle_radar_gen1"
     },
     "note": ""
    },
    {
     "name": "9K33 Osa-AK",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:9K33M2 Osa-AK",
     "status": "In service",
     "service": "In service from the 1980s",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "reload_type_slot": "eight_missile_pack",
      "turret_type_slot": "tank_base_tank_turret",
      "ammunition_load_slot": "spaa_short_range_missiles_1",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_4": "spaa_radar_gen2"
     },
     "note": ""
    },
    {
     "name": "9K35 Strela-10M",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:9K35M Strela-10M",
     "status": "In service",
     "service": "In service from the 1990s",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "reload_type_slot": "four_missile_pack",
      "ammunition_load_slot": "spaa_short_range_missiles_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "armor_type_slot": "tank_steel_armor_gen1",
      "special_type_slot_4": "spaa_optical_guidance_gen2"
     },
     "note": ""
    },
    {
     "name": "2K22M Tunguska",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the 1990s",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "secondary_armament_slot": "spaa_light_autocannon2",
      "reload_type_slot": "eight_missile_pack",
      "ammunition_load_slot": "spaa_short_range_missiles_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "armor_type_slot": "tank_steel_armor_gen1",
      "special_type_slot_4": "spaa_radar_gen2"
     },
     "note": ""
    },
    {
     "name": "S-125 Pechora",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_0",
     "basis": "adapted:S-125 Neva",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "reload_type_slot": "two_missile_pack",
      "turret_type_slot": "tank_no_turret",
      "ammunition_load_slot": "spaa_medium_range_missiles_1",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_4": "spaa_off_vehicle_radar_gen1"
     },
     "note": ""
    },
    {
     "name": "Akash",
     "eras": [2020, 2030],
     "design": "medium_tank_aa_chassis_0",
     "basis": "adapted:2K12 Kub",
     "status": "In service",
     "service": "Inducted by the army May 2015",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "reload_type_slot": "four_missile_pack",
      "special_type_slot_4": "spaa_off_vehicle_radar_gen1",
      "ammunition_load_slot": "spaa_medium_range_missiles_3"
     },
     "note": ""
    },
    {
     "name": "MRSAM (Barak 8)",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:NASAM 1",
     "status": "In service",
     "service": "Inducted September 2021",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "reload_type_slot": "four_missile_pack",
      "ammunition_load_slot": "spaa_medium_range_missiles_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "special_type_slot_2": "tank_aux_engine",
      "special_type_slot_3": "tank_aux_engine",
      "special_type_slot_4": "spaa_off_vehicle_radar_gen3"
     },
     "note": ""
    },
    {
     "name": "S-400 Triumf",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Delivered from December 2021",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "four_missile_pack",
      "special_type_slot_4": "spaa_off_vehicle_radar_gen2",
      "ammunition_load_slot": "spaa_long_range_missiles_3"
     },
     "note": ""
    },
    {
     "name": "QRSAM",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_3",
     "basis": "built",
     "status": "Contracted",
     "service": "Approved July 2025",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "reload_type_slot": "eight_missile_pack",
      "special_type_slot_1": "tank_aux_engine_2",
      "special_type_slot_4": "spaa_off_vehicle_radar_gen4",
      "ammunition_load_slot": "spaa_medium_range_missiles_4"
     },
     "note": "Fast-moving short-range system for armoured units."
    },
    {
     "name": "Project Kusha (XRSAM)",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_3",
     "basis": "built",
     "status": "Planned",
     "service": "Service planned from 2028 to 2030",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "reload_type_slot": "eight_missile_pack",
      "special_type_slot_1": "tank_aux_engine_2",
      "special_type_slot_4": "spaa_off_vehicle_radar_gen4",
      "ammunition_load_slot": "spaa_long_range_missiles_4"
     },
     "note": "Long-range system similar to the S-400."
    }
   ]
  },
  {
   "id": "attackhelo",
   "name": "Attack helicopters",
   "class": "Attack helicopter",
   "variants": [
    {
     "name": "Mi-25 / Mi-35",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the 1980s",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_layout",
      "nose_gun_type_slot": "helicopter_light_nose_gun_gen1",
      "armor_type_slot": "helicopter_armor_gen2",
      "engine_type_slot": "helicopter_turbine_engine_gen2",
      "defence_type_slot": "flare_launchers",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_1",
      "helicopter_body_mount_1": "helicopter_rocket_pod_gen2",
      "helicopter_body_mount_2": "helicopter_rocket_pod_gen2",
      "helicopter_wing_mount_1": "helicopter_atgm_gen2",
      "helicopter_wing_mount_2": "helicopter_atgm_gen2",
      "defence_type_slot_2": "em_lock_detection_system_gen1"
     },
     "note": ""
    },
    {
     "name": "AH-64E Apache",
     "eras": [2020, 2030],
     "design": "heavy_tank_chassis_3",
     "basis": "mod",
     "status": "In service",
     "service": "Inducted September 2019",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_mount_1": "helicopter_multiple_atgm_gen4",
      "helicopter_body_layout": "gunship_layout",
      "nose_gun_type_slot": "helicopter_heavy_nose_gun_gen3",
      "armor_type_slot": "helicopter_armor_gen3",
      "engine_type_slot": "helicopter_turbine_engine_gen4",
      "defence_type_slot": "flare_launchers",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_4",
      "helicopter_body_mount_2": "helicopter_rocket_pod_gen4",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
     "note": ""
    },
    {
     "name": "HAL Rudra",
     "eras": [2020, 2030],
     "design": "heavy_tank_chassis_2",
     "basis": "adapted:OH-58D Kiowa Warrior",
     "status": "In service",
     "service": "Delivered from 2013",
     "modules": {
      "nose_gun_type_slot": "helicopter_medium_nose_gun_gen1",
      "helicopter_body_layout": "light_gunship_layout",
      "chassis_type_slot": "helicopter_medium_chassis",
      "engine_type_slot": "helicopter_turbine_engine_gen1",
      "armor_type_slot": "helicopter_armor_gen1",
      "helicopter_body_mount_1": "helicopter_rocket_pod_gen2",
      "helicopter_body_mount_2": "helicopter_multiple_atgm_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "defence_type_slot": "flare_launchers",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
     "note": "Armed version of the Dhruv."
    },
    {
     "name": "HAL Prachand",
     "eras": [2030],
     "design": "heavy_tank_chassis_1",
     "basis": "adapted:A-129 Mangusta",
     "status": "In service",
     "service": "Inducted October 2022",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_layout",
      "helicopter_body_mount_1": "helicopter_multiple_atgm_gen2",
      "nose_gun_type_slot": "helicopter_medium_nose_gun_gen1",
      "armor_type_slot": "helicopter_armor_gen1",
      "engine_type_slot": "helicopter_turbine_engine_gen2",
      "defence_type_slot": "flare_launchers",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "helicopter_body_mount_2": "helicopter_rocket_pod_gen2",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
     "note": "Light combat helicopter for high altitude."
    }
   ]
  },
  {
   "id": "transporthelo",
   "name": "Transport helicopters",
   "class": "Transport helicopter",
   "variants": [
    {
     "name": "Mi-8",
     "eras": [2000, 2010],
     "design": "heavy_tank_amphibious_chassis_0",
     "basis": "built",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "unarmed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen1",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_1",
      "defence_type_slot": "flare_launchers"
     },
     "note": ""
    },
    {
     "name": "Mi-17 / Mi-17V-5",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Mi-17V-5 delivered from 2011",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "unarmed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "defence_type_slot": "flare_launchers",
      "defence_type_slot_2": "em_lock_detection_system_gen1"
     },
     "note": ""
    },
    {
     "name": "Mi-26",
     "eras": [2000, 2010],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from the mid-1980s",
     "modules": {
      "chassis_type_slot": "helicopter_heavy_chassis",
      "helicopter_body_layout": "heavy_unarmed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "defence_type_slot": "flare_launchers",
      "defence_type_slot_2": "em_lock_detection_system_gen1"
     },
     "note": ""
    },
    {
     "name": "HAL Dhruv",
     "eras": [2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2002",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "armed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_light_machinegun",
      "helicopter_body_mount_2": "defensive_light_machinegun",
      "defence_type_slot_2": "em_lock_detection_system_gen1"
     },
     "note": ""
    },
    {
     "name": "CH-47F(I) Chinook",
     "eras": [2020, 2030],
     "design": "heavy_tank_amphibious_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Inducted March 2019",
     "modules": {
      "chassis_type_slot": "helicopter_heavy_chassis",
      "helicopter_body_layout": "heavy_unarmed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen3",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_3",
      "defence_type_slot": "flare_launchers",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
     "note": ""
    },
    {
     "name": "HAL Chetak / Cheetah",
     "eras": [2000, 2010, 2020],
     "design": "heavy_tank_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from the 1960s and 1970s",
     "modules": {
      "chassis_type_slot": "helicopter_light_chassis",
      "helicopter_body_layout": "light_gunship_layout",
      "engine_type_slot": "helicopter_turbine_engine_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_1",
      "defence_type_slot": "flare_launchers"
     },
     "note": "Light helicopters for mountain posts and ships."
    },
    {
     "name": "HAL Light Utility Helicopter",
     "eras": [2030],
     "design": "heavy_tank_chassis_3",
     "basis": "built",
     "status": "Contracted",
     "service": "First flight September 2016, orders planned",
     "modules": {
      "chassis_type_slot": "helicopter_light_chassis",
      "helicopter_body_layout": "light_gunship_layout",
      "engine_type_slot": "helicopter_turbine_engine_gen4",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_4",
      "defence_type_slot": "flare_launchers"
     },
     "note": "Replaces the Chetak and Cheetah."
    },
    {
     "name": "Sea King Mk 42B",
     "eras": [2000, 2010, 2020],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from 1988",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_transport_layout",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_heavy_machinegun",
      "helicopter_body_mount_2": "defensive_heavy_machinegun",
      "helicopter_wing_mount_1": "helicopter_heavy_atgm_gen2",
      "engine_type_slot": "helicopter_twin_engine_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2"
     },
     "note": "Navy anti-submarine helicopter."
    },
    {
     "name": "Ka-28",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "adapted:Ka-27",
     "status": "In service",
     "service": "In service from the 1980s",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_transport_layout",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_heavy_machinegun",
      "helicopter_body_mount_2": "defensive_heavy_machinegun",
      "helicopter_wing_mount_1": "helicopter_heavy_atgm_gen2",
      "engine_type_slot": "helicopter_coaxial_engine_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2"
     },
     "note": "Navy anti-submarine helicopter."
    },
    {
     "name": "MH-60R Seahawk",
     "eras": [2020, 2030],
     "design": "heavy_tank_amphibious_chassis_2",
     "basis": "adapted:MH-60R Seahawk",
     "status": "In service",
     "service": "Delivered from 2021",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_transport_layout",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_heavy_machinegun",
      "helicopter_body_mount_2": "defensive_heavy_machinegun",
      "helicopter_wing_mount_1": "helicopter_heavy_atgm_gen3",
      "helicopter_wing_mount_2": "helicopter_atgm_gen3",
      "engine_type_slot": "helicopter_twin_engine_gen3",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_3",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
     "note": "24 ordered for the navy."
    }
   ]
  },
  {
   "id": "fighters",
   "name": "Fighters",
   "class": "Fighter",
   "variants": [
    {
     "name": "MiG-21bis",
     "eras": [2000, 2010],
     "design": "small_plane_strike_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the late 1970s",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_light_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_1"
     },
     "note": ""
    },
    {
     "name": "MiG-21 Bison",
     "eras": [2010, 2020],
     "design": "small_plane_strike_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "Upgraded from the early 2000s, retired September 2025",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_light_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_1"
     },
     "note": ""
    },
    {
     "name": "MiG-29",
     "eras": [2000, 2010, 2020],
     "design": "small_plane_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1987",
     "modules": {
      "fixed_main_weapon_slot": "weap_a2a_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_light_hardpoint_2",
      "engine_type_slot": "engine_light_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_1"
     },
     "note": ""
    },
    {
     "name": "MiG-29UPG",
     "eras": [2020, 2030],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:MiG-29M Fulcrum",
     "status": "In service",
     "service": "Upgraded from 2012",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_light_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_double_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_2"
     },
     "note": ""
    },
    {
     "name": "Mirage 2000H",
     "eras": [2000, 2010, 2020],
     "design": "small_plane_strike_airframe_2",
     "basis": "built",
     "status": "In service",
     "service": "In service 1985",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_refuel_1",
      "special_slot_type_3": "spec_tgp_1",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "Delivered laser-guided bombs during the 1999 Kargil war."
    },
    {
     "name": "Mirage 2000I/TI",
     "eras": [2020, 2030],
     "design": "small_plane_airframe_2",
     "basis": "adapted:Mirage 2000-5F",
     "status": "In service",
     "service": "Upgraded from 2015",
     "modules": {
      "fixed_main_weapon_slot": "weap_a2a_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_1",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_light_hardpoint_2",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2"
     },
     "note": ""
    },
    {
     "name": "Su-30K",
     "eras": [2000],
     "design": "medium_plane_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 1997",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_delta_canard",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_refuel_1"
     },
     "note": "Eighteen early aircraft, later returned to Russia."
    },
    {
     "name": "Su-30MKI",
     "eras": [2010, 2020, 2030],
     "design": "medium_plane_airframe_2",
     "basis": "built",
     "status": "In service",
     "service": "Inducted from 2002",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_1",
      "special_slot_type_3": "spec_thrust_vector_2",
      "sc_cockpit_slot": "sc_cockpit_tandem"
     },
     "note": "Thrust-vectoring two-seater built by HAL and later armed with BrahMos."
    },
    {
     "name": "Tejas Mk 1",
     "eras": [2020, 2030],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:JAS 39 Gripen A/B",
     "status": "In service",
     "service": "First squadron July 2016",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_1",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_1",
      "special_slot_type_3": "spec_tgp_2"
     },
     "note": ""
    },
    {
     "name": "Tejas Mk 1A",
     "eras": [2030],
     "design": "small_plane_strike_airframe_2",
     "basis": "built",
     "status": "Contracted",
     "service": "180 on order, first squadron due by March 2027",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_3",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_1",
      "special_slot_type_3": "spec_tgp_2",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "Active-array radar and improved electronic warfare suite."
    },
    {
     "name": "Rafale EH/DH",
     "eras": [2020, 2030],
     "design": "medium_plane_airframe_2",
     "basis": "adapted:Rafale F3-R",
     "status": "In service",
     "service": "First five arrived July 2020",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_3",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_3",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta_canard",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_redundant_2",
      "special_slot_type_3": "spec_tgp_2",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": ""
    },
    {
     "name": "Tejas Mk 2",
     "eras": [2030],
     "design": "small_plane_strike_airframe_3",
     "basis": "adapted:Tejas Mk 1A",
     "status": "Planned",
     "service": "First flight expected 2027, service planned from about 2030",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_3",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_3",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_delta_canard",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_refuel_2",
      "special_slot_type_3": "spec_tgp_3",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "Larger Tejas with canards and the F414 engine."
    },
    {
     "name": "AMCA",
     "eras": [2030],
     "design": "medium_plane_airframe_3",
     "basis": "built",
     "status": "Planned",
     "service": "Prototype builder chosen December 2026, service planned for the mid-2030s",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_a2a_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_int_mp_med_hardpoint_3",
      "engine_type_slot": "engine_jet_double_4",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_diamond",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_stealthshape_2",
      "special_slot_type_3": "spec_stealthmats_2",
      "special_slot_type_4": "spec_recon_3",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "Twin-engine stealth fighter."
    },
    {
     "name": "HAL HJT-16 Kiran",
     "eras": [2000, 2010],
     "design": "small_plane_strike_airframe_1",
     "basis": "adapted:MiG-21 Bison",
     "status": "In service",
     "service": "Jet trainer from 1968",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_light_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_1"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "strike",
   "name": "Ground-attack aircraft",
   "class": "Ground-attack aircraft",
   "variants": [
    {
     "name": "MiG-23BN",
     "eras": [2000],
     "design": "medium_plane_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the early 1980s, retired March 2009",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_jet_single_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_variable",
      "special_slot_type_1": "spec_countermeasures_1",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_light_hardpoint_1"
     },
     "note": ""
    },
    {
     "name": "MiG-27ML",
     "eras": [2000, 2010],
     "design": "medium_plane_cas_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the mid-1980s, retired December 2019",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_cas_hardpoint_1",
      "fixed_gun_slot": "weap_multi_at_2",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_med_hardpoint_1",
      "engine_type_slot": "engine_jet_single_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_variable",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_tgp_1"
     },
     "note": ""
    },
    {
     "name": "SEPECAT Jaguar IS",
     "eras": [2000, 2010, 2020, 2030],
     "design": "small_plane_cas_airframe_1",
     "basis": "adapted:Jaguar GR",
     "status": "In service",
     "service": "In service from 1979",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_cas_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_1",
      "engine_type_slot": "engine_light_double_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_tgp_1"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "naval",
   "name": "Carrier aircraft",
   "class": "Carrier fighter",
   "variants": [
    {
     "name": "Sea Harrier FRS.51",
     "eras": [2000, 2010],
     "design": "cv_small_plane_strike_airframe_2",
     "basis": "adapted:Sea Harrier F(A).2",
     "status": "In service",
     "service": "In service from 1983, retired May 2016",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_thrust_vector_1",
      "special_slot_type_3": "spec_tgp_1"
     },
     "note": ""
    },
    {
     "name": "MiG-29K",
     "eras": [2010, 2020, 2030],
     "design": "cv_small_plane_strike_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "Inducted February 2010",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_light_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_double_3",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_1"
     },
     "note": ""
    },
    {
     "name": "Rafale M",
     "eras": [2030],
     "design": "cv_medium_plane_airframe_2",
     "basis": "mod",
     "status": "Contracted",
     "service": "26 ordered April 2025",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_3",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta_canard",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_3": "spec_redundant_2",
      "special_slot_type_4": "spec_tgp_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2"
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
     "name": "Il-38 / Il-38SD",
     "eras": [2000, 2010, 2020],
     "design": "large_plane_maritime_patrol_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1977",
     "modules": {
      "fixed_main_weapon_slot": "weap_as_hardpoint_1",
      "fixed_auxiliary_weapon_slot_1": "weap_as_hardpoint_1",
      "engine_type_slot": "engine_prop_quad_1",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_mad_1",
      "special_slot_type_3": "spec_refuel_1"
     },
     "note": ""
    },
    {
     "name": "Tu-142M",
     "eras": [2000, 2010],
     "design": "large_plane_maritime_patrol_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1988, retired March 2017",
     "modules": {
      "fixed_main_weapon_slot": "weap_as_hardpoint_2",
      "engine_type_slot": "engine_prop_quad_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_mad_2",
      "special_slot_type_3": "spec_refuel_1",
      "fixed_auxiliary_weapon_slot_1": "weap_as_hardpoint_1",
      "fixed_auxiliary_weapon_slot_2": "weap_ag_strat_1"
     },
     "note": ""
    },
    {
     "name": "P-8I Neptune",
     "eras": [2020, 2030],
     "design": "large_plane_maritime_patrol_airframe_1",
     "basis": "adapted:P-1",
     "status": "In service",
     "service": "Delivered from May 2013",
     "modules": {
      "fixed_main_weapon_slot": "weap_as_hardpoint_2",
      "engine_type_slot": "engine_prop_quad_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_mad_2",
      "special_slot_type_3": "spec_refuel_2",
      "fixed_auxiliary_weapon_slot_1": "weap_as_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_as_hardpoint_2"
     },
     "note": ""
    },
    {
     "name": "A-50EI Phalcon",
     "eras": [2010, 2020, 2030],
     "design": "large_plane_awacs_airframe_2",
     "basis": "adapted:Beriev A-50",
     "status": "In service",
     "service": "Delivered from May 2009",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_awacs_1",
      "engine_type_slot": "engine_jet_quad_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_1"
     },
     "note": ""
    },
    {
     "name": "Netra AEW&C",
     "eras": [2020, 2030],
     "design": "large_plane_awacs_airframe_2",
     "basis": "adapted:EMB 145 AEWC",
     "status": "In service",
     "service": "Handed over February 2017",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_awacs_1",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_2"
     },
     "note": ""
    },
    {
     "name": "Il-76MD",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1985",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_jet_quad_3",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_2",
      "special_slot_type_3": "spec_refuel_2"
     },
     "note": ""
    },
    {
     "name": "An-32",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1984",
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
     "name": "C-130J-30 Super Hercules",
     "eras": [2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "adapted:C-130J Super Hercules",
     "status": "In service",
     "service": "Inducted February 2011",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_quad_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_3": "spec_refuel_1"
     },
     "note": ""
    },
    {
     "name": "C-17A Globemaster III",
     "eras": [2020, 2030],
     "design": "large_plane_air_transport_airframe_2",
     "basis": "adapted:C-17 Globemaster III",
     "status": "In service",
     "service": "Inducted September 2013",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_jet_quad_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_3": "spec_redundant_2"
     },
     "note": ""
    },
    {
     "name": "C-295MW",
     "eras": [2030],
     "design": "large_plane_air_transport_airframe_2",
     "basis": "adapted:Airbus C-295",
     "status": "In service",
     "service": "First delivered September 2023",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_2"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "drones",
   "name": "Drones",
   "class": "Unmanned aircraft",
   "variants": [
    {
     "name": "Heron",
     "eras": [2010, 2020, 2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "adapted:RQ-1 Predator",
     "status": "In service",
     "service": "In service from the 2000s",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_1",
      "engine_type_slot": "engine_prop_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_2": "spec_recon_2"
     },
     "note": ""
    },
    {
     "name": "MQ-9B SkyGuardian / SeaGuardian",
     "eras": [2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "adapted:RQ-1 Predator",
     "status": "Contracted",
     "service": "31 ordered October 2024",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_1",
      "fixed_gun_slot": "spec_recon_2",
      "engine_type_slot": "engine_prop_single_2",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_straight"
     },
     "note": ""
    },
    {
     "name": "Hermes 900 Drishti-10",
     "eras": [2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "built",
     "status": "In service",
     "service": "Delivered from January 2024",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_2",
      "fixed_gun_slot": "spec_recon_2",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_cas_hardpoint_2",
      "engine_type_slot": "engine_prop_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2"
     },
     "note": "Built by Adani with Elbit for the navy and army."
    }
   ]
  },
  {
   "id": "carriers",
   "name": "Carriers and amphibious ships",
   "class": "Aircraft carrier",
   "variants": [
    {
     "name": "INS Viraat",
     "eras": [2000, 2010],
     "design": "carrier_hull_1",
     "basis": "adapted:Centaur Class",
     "status": "In service",
     "service": "From 1987, retired March 2017",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_oil_power",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot_2": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot_1": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot": "module_esm_1",
      "fixed_ship_flight_deck": "module_flight_deck_2",
      "front_1_custom_slot": "module_chain_gun",
      "front_2_custom_slot": "module_chain_gun",
      "mid_1_custom_slot": "module_helipads_1",
      "mid_2_custom_slot": "module_helipads_1",
      "mid_3_custom_slot": "module_chain_gun",
      "rear_1_custom_slot": "module_chain_gun",
      "rear_2_custom_slot": "module_chain_gun",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_1"
     },
     "note": ""
    },
    {
     "name": "INS Vikramaditya",
     "eras": [2020, 2030],
     "design": "carrier_hull_1",
     "basis": "adapted:Kiev Class",
     "status": "In service",
     "service": "From November 2013",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_oil_power",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot_1": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_flight_deck": "module_flight_deck_2",
      "front_1_custom_slot": "module_ciws_2",
      "front_2_custom_slot": "module_naval_missile_mount_quad",
      "mid_1_custom_slot": "module_helipads_1",
      "mid_2_custom_slot": "module_naval_missile_mount_quad",
      "mid_3_custom_slot": "module_helipads_1",
      "rear_2_custom_slot": "module_ciws_2",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_1"
     },
     "note": ""
    },
    {
     "name": "INS Vikrant",
     "eras": [2030],
     "design": "carrier_hull_2",
     "basis": "adapted:Kuznetsov Class",
     "status": "In service",
     "service": "From September 2022",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2",
      "front_1_custom_slot": "module_helipads_2",
      "front_2_custom_slot": "module_helipads_2",
      "mid_1_custom_slot": "module_ram_2",
      "mid_2_custom_slot": "module_naval_vls_cells_64",
      "mid_3_custom_slot": "module_ciws_2",
      "rear_1_custom_slot": "module_ciws_2",
      "rear_2_custom_slot": "module_ram_2",
      "fixed_ship_flight_deck": "module_flight_deck_3",
      "fixed_ship_auxillary_slot": "module_esm_1",
      "fixed_ship_auxillary_slot_1": "module_naval_vls_cells_64",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_surface_oil_power"
     },
     "note": ""
    },
    {
     "name": "INS Jalashwa",
     "eras": [2010, 2020, 2030],
     "design": "helicopter_operator_hull_1",
     "basis": "adapted:Austin Class",
     "status": "In service",
     "service": "From June 2007",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_1",
      "fixed_ship_auxillary_slot_3": "module_fuel_tank",
      "fixed_ship_auxillary_slot_2": "module_ciws_1",
      "fixed_ship_auxillary_slot": "module_ciws_1",
      "fixed_ship_battery_slot": "module_light_flight_deck_1",
      "front_1_custom_slot": "module_helipads_1",
      "mid_1_custom_slot": "module_fuel_tank",
      "rear_1_custom_slot": "module_helipads_1"
     },
     "note": ""
    },
    {
     "name": "Magar and Shardul classes",
     "eras": [2000, 2010, 2020, 2030],
     "design": "helicopter_operator_hull_1",
     "basis": "adapted:Ropucha I Class",
     "status": "In service",
     "service": "From 1987",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot_3": "module_esm_1",
      "fixed_ship_auxillary_slot_2": "module_naval_missile_mount_twin",
      "fixed_ship_auxillary_slot": "module_76mm_gun_1",
      "fixed_ship_battery_slot": "module_light_flight_deck_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_1"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "destroyers",
   "name": "Destroyers",
   "class": "Destroyer",
   "variants": [
    {
     "name": "Rajput class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "destroyer_hull_1",
     "basis": "mod",
     "status": "In service",
     "service": "From 1980",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power",
      "fixed_ship_fire_control_system_slot": "module_capital_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot_3": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot_2": "module_ciws_2",
      "fixed_ship_auxillary_slot": "module_ciws_2",
      "fixed_ship_battery_slot": "module_76mm_gun_2",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "mid_1_custom_slot": "module_naval_missile_mount_quad",
      "mid_2_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2"
     },
     "note": ""
    },
    {
     "name": "Delhi class (Project 15)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "destroyer_hull_2",
     "basis": "built",
     "status": "In service",
     "service": "From November 1997",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2",
      "front_1_custom_slot": "module_torpedoes_2",
      "mid_1_custom_slot": "module_naval_missile_mount_quad",
      "mid_2_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_battery_slot": "module_100mm_battery",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot_2": "module_ciws_1",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_fire_control_system_slot": "module_capital_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power"
     },
     "note": "16 Uran missiles and Shtil air defence."
    },
    {
     "name": "Kolkata class (Project 15A)",
     "eras": [2020, 2030],
     "design": "destroyer_hull_3",
     "basis": "built",
     "status": "In service",
     "service": "From August 2014",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_3",
      "front_1_custom_slot": "module_torpedoes_2",
      "mid_1_custom_slot": "module_naval_vls_cells_32",
      "mid_2_custom_slot": "module_naval_vls_cells_16",
      "rear_1_custom_slot": "module_light_helipad_2",
      "fixed_ship_battery_slot": "module_76mm_gun_2",
      "fixed_ship_auxillary_slot": "module_ciws_2",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_fire_control_system_slot": "module_capital_advanced_integrated_missile_radar_control",
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power"
     },
     "note": "MF-STAR radar, Barak 8 and BrahMos in vertical launchers."
    },
    {
     "name": "Visakhapatnam class (Project 15B)",
     "eras": [2030],
     "design": "destroyer_hull_3",
     "basis": "built",
     "status": "In service",
     "service": "From November 2021",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_4",
      "front_1_custom_slot": "module_torpedoes_3",
      "mid_1_custom_slot": "module_naval_vls_cells_32",
      "mid_2_custom_slot": "module_naval_vls_cells_16",
      "rear_1_custom_slot": "module_light_helipad_2",
      "fixed_ship_battery_slot": "module_76mm_gun_3",
      "fixed_ship_auxillary_slot": "module_ciws_3",
      "fixed_ship_radar_slot": "module_radar_5",
      "fixed_ship_fire_control_system_slot": "module_capital_advanced_integrated_missile_radar_control",
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power2"
     },
     "note": "Refined Kolkata with a stealthier layout. The fourth ship, INS Surat, was commissioned in January 2025."
    },
    {
     "name": "Next Generation Destroyer (Project 18)",
     "eras": [2030],
     "design": "stealth_destroyer_hull_2",
     "basis": "built",
     "status": "Planned",
     "service": "In-principle approval October 2026, service expected from about 2035",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_5",
      "front_1_custom_slot": "module_naval_vls_cells_64",
      "mid_1_custom_slot": "module_naval_vls_cells_32",
      "mid_2_custom_slot": "module_naval_vls_cells_32",
      "rear_1_custom_slot": "module_light_helipad_2",
      "fixed_ship_battery_slot": "module_127mm_guns_3",
      "fixed_ship_auxillary_slot": "module_esm_2",
      "fixed_ship_auxillary_slot_2": "module_ciws_4",
      "fixed_ship_radar_slot": "module_radar_6",
      "fixed_ship_fire_control_system_slot": "module_advanced_integrated_missile_radar_control",
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power3"
     },
     "note": "Around 13,000 tonnes with up to 144 missile cells."
    }
   ]
  },
  {
   "id": "frigates",
   "name": "Frigates",
   "class": "Frigate",
   "variants": [
    {
     "name": "Nilgiri class (1972)",
     "eras": [2000, 2010],
     "design": "frigate_hull_1",
     "basis": "mod",
     "status": "In service",
     "service": "From 1972, last ship retired by 2013",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot_2": "module_chain_gun",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_1",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_battery_slot": "module_76mm_gun_1",
      "front_1_custom_slot": "module_chain_gun",
      "rear_1_custom_slot": "module_fuel_tank",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_anti_ship_1"
     },
     "note": ""
    },
    {
     "name": "Godavari class",
     "eras": [2000, 2010],
     "design": "frigate_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From 1983",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_jet_turbine_power",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot_2": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_1",
      "fixed_ship_auxillary_slot": "module_chain_gun",
      "fixed_ship_battery_slot": "module_76mm_gun_2",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2"
     },
     "note": ""
    },
    {
     "name": "Brahmaputra class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "frigate_hull_3",
     "basis": "mod",
     "status": "In service",
     "service": "From April 2000",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_jet_turbine_power",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_auxillary_slot_2": "module_naval_vls_cells_16",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_2",
      "fixed_ship_auxillary_slot": "module_chain_gun",
      "fixed_ship_battery_slot": "module_76mm_gun_2",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2"
     },
     "note": ""
    },
    {
     "name": "Talwar class",
     "eras": [2010, 2020, 2030],
     "design": "frigate_hull_3",
     "basis": "mod",
     "status": "In service",
     "service": "From June 2003",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_jet_turbine_power",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_auxillary_slot_2": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot_1": "module_naval_vls_cells_16",
      "fixed_ship_auxillary_slot": "module_ciws_2",
      "fixed_ship_battery_slot": "module_76mm_gun_2",
      "front_1_custom_slot": "module_torpedoes_2",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2"
     },
     "note": ""
    },
    {
     "name": "Shivalik class (Project 17)",
     "eras": [2010, 2020, 2030],
     "design": "frigate_hull_3",
     "basis": "adapted:Talwar Class - Batch III",
     "status": "In service",
     "service": "From April 2010",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_jet_turbine_power",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_auxillary_slot_2": "module_naval_vls_cells_16",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_3",
      "fixed_ship_auxillary_slot": "module_ciws_3",
      "fixed_ship_battery_slot": "module_127mm_guns_3",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2"
     },
     "note": ""
    },
    {
     "name": "Nilgiri class (Project 17A)",
     "eras": [2030],
     "design": "frigate_hull_4",
     "basis": "adapted:Admiral Gorshkov class (Project 22350)",
     "status": "In service",
     "service": "From January 2025",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_anti_ship_4",
      "front_1_custom_slot": "module_torpedoes_3",
      "rear_1_custom_slot": "module_light_helipad_2",
      "fixed_ship_battery_slot": "module_127mm_guns_2",
      "fixed_ship_auxillary_slot": "module_naval_vls_cells_32",
      "fixed_ship_auxillary_slot_1": "module_naval_vls_cells_16",
      "fixed_ship_auxillary_slot_2": "module_ciws_3",
      "fixed_ship_radar_slot": "module_radar_5",
      "fixed_ship_fire_control_system_slot": "module_advanced_integrated_missile_radar_control",
      "fixed_ship_engine_slot": "module_light_surface_jet_turbine_power3"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "corvettes",
   "name": "Corvettes and missile boats",
   "class": "Corvette",
   "variants": [
    {
     "name": "Khukri class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "corvette_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From 1989",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_battery_slot": "module_76mm_gun_2",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2"
     },
     "note": ""
    },
    {
     "name": "Kora class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "corvette_hull_2",
     "basis": "adapted:Khukri Class",
     "status": "In service",
     "service": "From 1998",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_battery_slot": "module_76mm_gun_2",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2"
     },
     "note": ""
    },
    {
     "name": "Kamorta class",
     "eras": [2020, 2030],
     "design": "corvette_hull_3",
     "basis": "adapted:Braunschweig Class",
     "status": "In service",
     "service": "From August 2014",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_jet_turbine_power2",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_sonar_4",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_battery_slot": "module_76mm_gun_3",
      "front_1_custom_slot": "module_ram_3",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_anti_ship_2"
     },
     "note": ""
    },
    {
     "name": "Veer class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "corvette_hull_2",
     "basis": "adapted:Tarantul Class",
     "status": "In service",
     "service": "From 1987",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_battery_slot": "module_76mm_gun_2",
      "front_1_custom_slot": "module_ciws_2",
      "rear_1_custom_slot": "module_naval_missile_mount_quad",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_anti_ship_2"
     },
     "note": ""
    },
    {
     "name": "Abhay class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "corvette_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From 1989",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot": "module_torpedoes_1",
      "fixed_ship_battery_slot": "module_76mm_gun_1",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_ciws_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_1"
     },
     "note": ""
    },
    {
     "name": "Arnala class (2025)",
     "eras": [2030],
     "design": "corvette_hull_3",
     "basis": "adapted:Abhay Class",
     "status": "In service",
     "service": "From June 2025",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_1",
      "fixed_ship_battery_slot": "module_76mm_gun_1",
      "fixed_ship_auxillary_slot": "module_torpedoes_1",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_1",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_ciws_1"
     },
     "note": ""
    },
    {
     "name": "Next Generation Missile Vessel",
     "eras": [2030],
     "design": "corvette_hull_5",
     "basis": "built",
     "status": "Contracted",
     "service": "Six ordered March 2023, delivery from 2027",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_anti_ship_4",
      "fixed_ship_battery_slot": "module_76mm_gun_3",
      "fixed_ship_auxillary_slot": "module_naval_vls_cells_8",
      "fixed_ship_radar_slot": "module_radar_5",
      "fixed_ship_fire_control_system_slot": "module_advanced_integrated_missile_radar_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_3",
      "front_1_custom_slot": "module_ram_4"
     },
     "note": "Fast missile ship with BrahMos."
    },
    {
     "name": "Next Generation Corvette",
     "eras": [2030],
     "design": "corvette_hull_5",
     "basis": "built",
     "status": "Contracted",
     "service": "Orders planned to follow the Kora and Khukri classes",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_4",
      "fixed_ship_battery_slot": "module_76mm_gun_3",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_radar_slot": "module_radar_5",
      "fixed_ship_fire_control_system_slot": "module_advanced_integrated_missile_radar_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_3",
      "front_1_custom_slot": "module_ram_4",
      "rear_1_custom_slot": "module_light_helipad_2"
     },
     "note": "Multi-role corvette."
    }
   ]
  },
  {
   "id": "subs",
   "name": "Submarines",
   "class": "Submarine",
   "variants": [
    {
     "name": "Foxtrot class (Vela)",
     "eras": [2000, 2010],
     "design": "attack_submarine_hull_1",
     "basis": "mod",
     "status": "In service",
     "service": "From the 1970s, last boat retired December 2010",
     "modules": {
      "fixed_ship_engine_slot": "module_sub_diesel_electric_power",
      "fixed_ship_radar_slot": "module_sonar_1",
      "fixed_ship_auxillary_slot_2": "module_torpedoes_1",
      "fixed_ship_auxillary_slot_1": "module_fuel_tank",
      "fixed_ship_auxillary_slot": "module_torpedoes_1",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_1"
     },
     "note": ""
    },
    {
     "name": "Sindhughosh class (Kilo)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "attack_submarine_hull_2",
     "basis": "adapted:Sindhughosh Class - Torpedo Variant",
     "status": "In service",
     "service": "From 1986",
     "modules": {
      "fixed_ship_engine_slot": "module_sub_diesel_electric_power",
      "fixed_ship_radar_slot": "module_sonar_2",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_2",
      "fixed_ship_auxillary_slot_2": "module_sub_esm_1",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_2",
      "fixed_ship_auxillary_slot": "module_naval_sub_vls_cells_8",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_2",
      "fixed_ship_missile_ammo_slot": "module_naval_sub_ammo_anti_ship_1"
     },
     "note": ""
    },
    {
     "name": "Shishumar class (Type 209)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "attack_submarine_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From 1986",
     "modules": {
      "fixed_ship_engine_slot": "module_sub_diesel_electric_power",
      "fixed_ship_radar_slot": "module_sonar_2",
      "fixed_ship_auxillary_slot_2": "module_fuel_tank",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_2",
      "fixed_ship_auxillary_slot": "module_naval_sub_vls_cells_8",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_2",
      "fixed_ship_missile_ammo_slot": "module_naval_sub_ammo_anti_ship_1"
     },
     "note": ""
    },
    {
     "name": "Kalvari class (Scorpène)",
     "eras": [2020, 2030],
     "design": "attack_submarine_hull_3",
     "basis": "adapted:Type 212 Class",
     "status": "In service",
     "service": "From December 2017",
     "modules": {
      "fixed_ship_engine_slot": "module_sub_diesel_electric_power2",
      "fixed_ship_radar_slot": "module_sonar_4",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_2",
      "fixed_ship_auxillary_slot_2": "module_sub_esm_1",
      "fixed_ship_auxillary_slot_1": "module_minelaying",
      "fixed_ship_auxillary_slot": "module_torpedoes_2",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_2"
     },
     "note": ""
    },
    {
     "name": "Arihant class",
     "eras": [2020, 2030],
     "design": "missile_submarine_hull_2",
     "basis": "adapted:Redoutable Class",
     "status": "In service",
     "service": "From August 2016",
     "modules": {
      "fixed_ship_engine_slot": "module_sub_early_reactor_power",
      "fixed_ship_radar_slot": "module_sonar_1",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_1",
      "fixed_ship_auxillary_slot_2": "module_sub_esm_1",
      "fixed_ship_auxillary_slot_1": "module_naval_sub_vls_cells_8",
      "fixed_ship_auxillary_slot": "module_naval_sub_vls_cells_8",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_1",
      "fixed_ship_missile_ammo_slot": "module_naval_sub_ammo_land_attack_1"
     },
     "note": ""
    },
    {
     "name": "INS Chakra (Akula)",
     "eras": [2020],
     "design": "attack_submarine_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "Leased 2012–2021",
     "modules": {
      "fixed_ship_engine_slot": "module_sub_early_reactor_power",
      "fixed_ship_radar_slot": "module_sonar_2",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_2",
      "fixed_ship_auxillary_slot_2": "module_sub_esm_1",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_2",
      "fixed_ship_auxillary_slot": "module_naval_sub_vls_cells_8",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_2",
      "fixed_ship_missile_ammo_slot": "module_naval_sub_ammo_land_attack_2"
     },
     "note": ""
    },
    {
     "name": "P-75I class",
     "eras": [2030],
     "design": "attack_submarine_hull_5",
     "basis": "built",
     "status": "Planned",
     "service": "Six boats, contract awaiting approval",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_sub_ammo_anti_ship_4",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_4",
      "fixed_ship_auxillary_slot": "module_naval_sub_vls_cells_8",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_4",
      "fixed_ship_auxillary_slot_2": "module_sub_esm_2",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_4",
      "fixed_ship_radar_slot": "module_sonar_5",
      "fixed_ship_engine_slot": "module_sub_diesel_electric_power4"
     },
     "note": "TKMS design with air-independent propulsion, built at Mazagon Dock."
    },
    {
     "name": "S5 class",
     "eras": [2030],
     "design": "missile_submarine_hull_5",
     "basis": "built",
     "status": "Planned",
     "service": "Service planned for the mid-2030s",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_sub_ammo_land_attack_3",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_4",
      "front_1_custom_slot": "module_torpedoes_4",
      "fixed_ship_auxillary_slot": "module_naval_sub_vls_cells_8",
      "fixed_ship_auxillary_slot_1": "module_naval_sub_vls_cells_8",
      "fixed_ship_auxillary_slot_2": "module_sub_esm_2",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_4",
      "fixed_ship_radar_slot": "module_sonar_5",
      "fixed_ship_engine_slot": "module_sub_mod_reactor_power"
     },
     "note": "Large ballistic missile submarine to follow the Arihant."
    },
    {
     "name": "Project 77 class",
     "eras": [2030],
     "design": "attack_submarine_hull_5",
     "basis": "built",
     "status": "Planned",
     "service": "First two approved October 2024, service planned for 2036",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_sub_ammo_land_attack_3",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_4",
      "fixed_ship_auxillary_slot": "module_naval_sub_vls_cells_16",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_4",
      "fixed_ship_auxillary_slot_2": "module_sub_esm_2",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_4",
      "fixed_ship_radar_slot": "module_sonar_5",
      "fixed_ship_engine_slot": "module_sub_mod_reactor_power"
     },
     "note": "Nuclear attack submarine."
    }
   ]
  },
  {
   "id": "support-ships",
   "name": "Supply and repair ships",
   "class": "Warship",
   "variants": [
    {
     "name": "INS Jyoti",
     "eras": [2000, 2010, 2020, 2030],
     "design": "support_ship_mtg_1",
     "basis": "built",
     "status": "In service",
     "service": "In service in 2000",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_diesel_power_2",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_auxillary_slot_3": "module_fuel_tank",
      "fixed_ship_auxillary_slot_2": "module_fuel_tank",
      "fixed_ship_battery_slot": "module_chain_gun",
      "mid_1_custom_slot": "module_fuel_tank",
      "rear_1_custom_slot": "module_light_helipad_1"
     },
     "note": ""
    },
    {
     "name": "INS Aditya",
     "eras": [2000, 2010, 2020, 2030],
     "design": "support_ship_mtg_1",
     "basis": "built",
     "status": "In service",
     "service": "In service in 2000",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_diesel_power_2",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_auxillary_slot_3": "module_fuel_tank",
      "fixed_ship_auxillary_slot_2": "module_fuel_tank",
      "fixed_ship_battery_slot": "module_chain_gun",
      "mid_1_custom_slot": "module_fuel_tank",
      "rear_1_custom_slot": "module_light_helipad_1"
     },
     "note": ""
    },
    {
     "name": "Deepak class",
     "eras": [2020, 2030],
     "design": "support_ship_mtg_2",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2011",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_diesel_power_2",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_auxillary_slot_3": "module_fuel_tank",
      "fixed_ship_auxillary_slot_2": "module_fuel_tank",
      "fixed_ship_battery_slot": "module_chain_gun",
      "mid_1_custom_slot": "module_fuel_tank",
      "rear_1_custom_slot": "module_light_helipad_2"
     },
     "note": "Built in Italy."
    },
    {
     "name": "Fleet Support Ship",
     "eras": [2030],
     "design": "support_ship_mtg_2",
     "basis": "built",
     "status": "Contracted",
     "service": "Deliveries planned from the late 2020s",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_diesel_power_3",
      "fixed_ship_radar_slot": "module_radar_5",
      "fixed_ship_auxillary_slot_3": "module_fuel_tank",
      "fixed_ship_auxillary_slot_2": "module_fuel_tank",
      "fixed_ship_auxillary_slot": "module_ciws_2",
      "fixed_ship_battery_slot": "module_chain_gun",
      "mid_1_custom_slot": "module_fuel_tank",
      "rear_1_custom_slot": "module_light_helipad_2"
     },
     "note": "Five ships ordered from Hindustan Shipyard in 2023."
    }
   ]
  },
  {
   "id": "missiles",
   "name": "Infantry missiles",
   "class": "Portable missile",
   "variants": [
    {
     "name": "MILAN 2T",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_tank_2",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the 1980s",
     "modules": {},
     "note": ""
    },
    {
     "name": "9M113 Konkurs",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_tank_2",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the 1990s",
     "modules": {},
     "note": ""
    },
    {
     "name": "Spike-LR",
     "eras": [2020, 2030],
     "design": "Anti_tank_3",
     "basis": "fixed",
     "status": "Limited service",
     "service": "Bought in small numbers 2019",
     "modules": {},
     "note": ""
    },
    {
     "name": "9K38 Igla",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_Air_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the 1990s",
     "modules": {},
     "note": ""
    },
    {
     "name": "9P148 Konkurs",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Heavy_Anti_tank_2",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the 1980s",
     "modules": {},
     "note": "BRDM-2 missile carrier."
    }
   ]
  },
  {
   "id": "imv",
   "name": "IMVs and MRAPs",
   "class": "IMV or MRAP",
   "variants": [
    {
     "name": "Casspir",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "Bought around 2000",
     "modules": {},
     "note": "South African mine-protected vehicle used on counter-insurgency duty. The game has no named vehicle for this level, only a generic one in the IMV / MRAP line."
    },
    {
     "name": "Kalyani M4",
     "eras": [2030],
     "design": "heavy_util_vehicle_6",
     "basis": "fixed",
     "status": "In service",
     "service": "Bought after the 2020 border clash",
     "modules": {},
     "note": "Mine-protected vehicle used by Northern Command in Ladakh. The game has no named vehicle for this level, only a generic one in the IMV / MRAP line."
    },
    {
     "name": "Tata QRFV Medium",
     "eras": [2030],
     "design": "heavy_util_vehicle_6",
     "basis": "fixed",
     "status": "In service",
     "service": "Inducted April 2022",
     "modules": {},
     "note": "Four-wheeled quick reaction vehicle. The game has no named vehicle for this level, only a generic one in the IMV / MRAP line."
    },
    {
     "name": "Mahindra Armado",
     "eras": [2030],
     "design": "heavy_util_vehicle_7",
     "basis": "fixed",
     "status": "In service",
     "service": "Deliveries began in 2023",
     "modules": {},
     "note": "Light armoured vehicle for reconnaissance and light units. The game has no named vehicle for this level, only a generic one in the IMV / MRAP line."
    }
   ]
  },
  {
   "id": "vehicles",
   "name": "Utility vehicles and trucks",
   "class": "Utility vehicle",
   "variants": [
    {
     "name": "Maruti Gypsy",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_2",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the 1990s",
     "modules": {},
     "note": "Standard light vehicle for three decades. The game has it as the “Maruti Gypsy” in the utility vehicle line."
    },
    {
     "name": "Tata Safari Storme GS800",
     "eras": [2020, 2030],
     "design": "util_vehicle_5",
     "basis": "fixed",
     "status": "In service",
     "service": "Delivered from the late 2010s",
     "modules": {},
     "note": "Hard-top light vehicle. The closest match in the game is the “TATA LAMV” in the utility vehicle line."
    },
    {
     "name": "Ashok Leyland Stallion",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the late 1990s",
     "modules": {},
     "note": "Standard army truck. The game has it as the “Ashok Stallion” in the utility vehicle line."
    }
   ]
  },
  {
   "id": "missiles-sam",
   "name": "Surface-to-air missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "5V27 (S-125 Pechora)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_sam_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_boost",
      "avionics_type_slot": "sc_sam_gd_cmd",
      "wingform_type_slot": "sc_sam_af_canard"
     },
     "note": ""
    },
    {
     "name": "3M9 (Kvadrat)",
     "eras": [2000, 2010, 2020],
     "design": "sc_sam_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_ramjet",
      "avionics_type_slot": "sc_sam_gd_sarh",
      "wingform_type_slot": "sc_sam_af_tail"
     },
     "note": ""
    },
    {
     "name": "9M33 (Osa-AK)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_sam_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from the 1980s",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_bsus",
      "avionics_type_slot": "sc_sam_gd_cmd",
      "wingform_type_slot": "sc_sam_af_canard"
     },
     "note": ""
    },
    {
     "name": "Barak 1",
     "eras": [2010, 2020, 2030],
     "design": "sc_sam_missile_frame_2",
     "basis": "built",
     "status": "In service",
     "service": "In service from around 2001",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_single",
      "avionics_type_slot": "sc_sam_gd_cmd",
      "wingform_type_slot": "sc_sam_af_tail"
     },
     "note": ""
    },
    {
     "name": "9M38M1 / 9M317 (Shtil)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_sam_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from the late 1990s",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_bsus",
      "avionics_type_slot": "sc_sam_gd_sarh",
      "wingform_type_slot": "sc_sam_af_strake"
     },
     "note": ""
    },
    {
     "name": "Akash",
     "eras": [2020, 2030],
     "design": "sc_sam_missile_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "In service from the mid-2010s",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_ramjet",
      "avionics_type_slot": "sc_sam_gd_cmd",
      "wingform_type_slot": "sc_sam_af_tail"
     },
     "note": ""
    },
    {
     "name": "Barak 8 / MRSAM",
     "eras": [2020, 2030],
     "design": "sc_sam_missile_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "In service from around 2016–2021",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_dual",
      "avionics_type_slot": "sc_sam_gd_arh",
      "wingform_type_slot": "sc_sam_af_tvc",
      "special_slot_type_2": "sc_mis_sp_cold"
     },
     "note": ""
    },
    {
     "name": "48N6E3 (S-400)",
     "eras": [2030],
     "design": "sc_sam_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "Delivered from December 2021",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_single",
      "avionics_type_slot": "sc_sam_gd_tvm",
      "wingform_type_slot": "sc_sam_af_tail"
     },
     "note": ""
    },
    {
     "name": "QRSAM",
     "eras": [2030],
     "design": "sc_sam_missile_frame_4",
     "basis": "built",
     "status": "Planned",
     "service": "Procurement cleared in 2025",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_single",
      "avionics_type_slot": "sc_sam_gd_arh",
      "wingform_type_slot": "sc_sam_af_tail"
     },
     "note": ""
    },
    {
     "name": "VL-SRSAM",
     "eras": [2030],
     "design": "sc_sam_missile_frame_4",
     "basis": "built",
     "status": "Planned",
     "service": "In trials for the Navy",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_single",
      "avionics_type_slot": "sc_sam_gd_arh",
      "wingform_type_slot": "sc_sam_af_tvc",
      "special_slot_type_2": "sc_mis_sp_cold"
     },
     "note": ""
    },
    {
     "name": "Akash-NG",
     "eras": [2030],
     "design": "sc_sam_missile_frame_4",
     "basis": "built",
     "status": "Contracted",
     "service": "User trials finished December 2025",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_dual",
      "avionics_type_slot": "sc_sam_gd_arh",
      "wingform_type_slot": "sc_sam_af_tail"
     },
     "note": "Lighter, longer-range Akash."
    },
    {
     "name": "VSHORADS",
     "eras": [2030],
     "design": "sc_sam_missile_frame_4",
     "basis": "built",
     "status": "Planned",
     "service": "Tested from 2022",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_dual",
      "avionics_type_slot": "sc_sam_gd_ir",
      "wingform_type_slot": "sc_sam_af_canard"
     },
     "note": "Shoulder-launched missile to replace the Igla."
    }
   ]
  },
  {
   "id": "missiles-cm",
   "name": "Cruise and anti-ship missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "P-15 Termit",
     "eras": [2000],
     "design": "sc_cruise_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_sap",
      "engine_type_slot": "sc_cm_pr_rocket",
      "avionics_type_slot": "sc_cm_gd_radar",
      "wingform_type_slot": "sc_cm_af_skim"
     },
     "note": ""
    },
    {
     "name": "Kh-35 Uran",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_cruise_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from the late 1990s",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_sap",
      "engine_type_slot": "sc_cm_pr_turbofan",
      "avionics_type_slot": "sc_cm_gd_radar",
      "wingform_type_slot": "sc_cm_af_skim"
     },
     "note": ""
    },
    {
     "name": "3M54E / 3M14E Klub",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_cruise_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from around 2000",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_sap",
      "engine_type_slot": "sc_cm_pr_turbojet",
      "avionics_type_slot": "sc_cm_gd_radar",
      "wingform_type_slot": "sc_cm_af_skim"
     },
     "note": ""
    },
    {
     "name": "BrahMos",
     "eras": [2010, 2020, 2030],
     "design": "sc_cruise_missile_frame_2",
     "basis": "built",
     "status": "In service",
     "service": "In service from around 2005–2007",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_pen",
      "engine_type_slot": "sc_cm_pr_ramjet",
      "avionics_type_slot": "sc_cm_gd_radar",
      "wingform_type_slot": "sc_cm_af_super"
     },
     "note": ""
    },
    {
     "name": "BrahMos-A",
     "eras": [2020, 2030],
     "design": "sc_cruise_missile_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Squadron formed January 2020",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_pen",
      "engine_type_slot": "sc_cm_pr_ramjet",
      "avionics_type_slot": "sc_cm_gd_radar",
      "wingform_type_slot": "sc_cm_af_super"
     },
     "note": "Air-launched from the Su-30MKI."
    },
    {
     "name": "Kh-59M",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_cruise_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from around 2000",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_blast",
      "engine_type_slot": "sc_cm_pr_turbojet",
      "avionics_type_slot": "sc_cm_gd_link",
      "wingform_type_slot": "sc_cm_af_compact"
     },
     "note": ""
    },
    {
     "name": "Kh-31",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_cruise_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from around 2000",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_blast",
      "engine_type_slot": "sc_cm_pr_ramjet",
      "avionics_type_slot": "sc_cm_gd_arh",
      "wingform_type_slot": "sc_cm_af_super"
     },
     "note": ""
    },
    {
     "name": "Sea Eagle",
     "eras": [2000, 2010],
     "design": "sc_cruise_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from the 1980s",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_sap",
      "engine_type_slot": "sc_cm_pr_turbojet",
      "avionics_type_slot": "sc_cm_gd_radar",
      "wingform_type_slot": "sc_cm_af_skim"
     },
     "note": ""
    },
    {
     "name": "AGM-84 Harpoon",
     "eras": [2020, 2030],
     "design": "sc_cruise_missile_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Delivered from around 2012",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_sap",
      "engine_type_slot": "sc_cm_pr_turbojet",
      "avionics_type_slot": "sc_cm_gd_radar",
      "wingform_type_slot": "sc_cm_af_skim"
     },
     "note": ""
    },
    {
     "name": "SCALP-EG",
     "eras": [2020, 2030],
     "design": "sc_cruise_missile_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Delivered with the Rafale",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_tandem",
      "engine_type_slot": "sc_cm_pr_turbojet",
      "avionics_type_slot": "sc_cm_gd_iir",
      "wingform_type_slot": "sc_cm_af_lo"
     },
     "note": ""
    },
    {
     "name": "BrahMos-NG",
     "eras": [2030],
     "design": "sc_cruise_missile_frame_5",
     "basis": "built",
     "status": "Planned",
     "service": "First test expected 2026 or later",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_sap",
      "engine_type_slot": "sc_cm_pr_ramjet",
      "avionics_type_slot": "sc_cm_gd_radar",
      "wingform_type_slot": "sc_cm_af_super"
     },
     "note": "Smaller BrahMos for the Tejas and submarines."
    }
   ]
  },
  {
   "id": "missiles-bm",
   "name": "Ballistic missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "Prithvi I / II",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_ballistic_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from 1994",
     "modules": {
      "fixed_main_weapon_slot": "sc_bm_wh_he",
      "engine_type_slot": "sc_bm_mo_liquid",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_bm_re_std"
     },
     "note": "Prithvi II is also a nuclear missile."
    },
    {
     "name": "Pralay",
     "eras": [2030],
     "design": "sc_ballistic_missile_frame_4",
     "basis": "built",
     "status": "Planned",
     "service": "In late trials, order approved",
     "modules": {
      "fixed_main_weapon_slot": "sc_bm_wh_he",
      "engine_type_slot": "sc_bm_mo_two",
      "avionics_type_slot": "sc_bm_gd_radar",
      "wingform_type_slot": "sc_bm_re_quasi"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "missiles-nt",
   "name": "Nuclear theatre missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "Agni-I",
     "eras": [2010, 2020, 2030],
     "design": "sc_nirbm_missile_frame_2",
     "basis": "built",
     "status": "In service",
     "service": "In service from the mid-2000s",
     "modules": {
      "fixed_main_weapon_slot": "sc_nm_wh_single",
      "engine_type_slot": "sc_bm_mo_single",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_bm_re_marv"
     },
     "note": ""
    },
    {
     "name": "Agni-II",
     "eras": [2010, 2020, 2030],
     "design": "sc_nirbm_missile_frame_2",
     "basis": "built",
     "status": "In service",
     "service": "First deliveries in the early 2000s",
     "modules": {
      "fixed_main_weapon_slot": "sc_nm_wh_single",
      "engine_type_slot": "sc_bm_mo_mobile",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_bm_re_marv"
     },
     "note": ""
    },
    {
     "name": "Agni-III",
     "eras": [2020, 2030],
     "design": "sc_nirbm_missile_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "In service from around 2011",
     "modules": {
      "fixed_main_weapon_slot": "sc_nm_wh_single",
      "engine_type_slot": "sc_bm_mo_mobile",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_bm_re_std"
     },
     "note": ""
    },
    {
     "name": "Agni-P",
     "eras": [2030],
     "design": "sc_nirbm_missile_frame_4",
     "basis": "built",
     "status": "Limited service",
     "service": "In late trials and first deliveries",
     "modules": {
      "fixed_main_weapon_slot": "sc_nm_wh_single",
      "engine_type_slot": "sc_bm_mo_mobile",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_bm_re_marv"
     },
     "note": ""
    },
    {
     "name": "K-15 Sagarika",
     "eras": [2020, 2030],
     "design": "sc_nirbm_missile_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Carried by INS Arihant",
     "modules": {
      "fixed_main_weapon_slot": "sc_nm_wh_single",
      "engine_type_slot": "sc_bm_mo_two",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_bm_re_std"
     },
     "note": ""
    },
    {
     "name": "K-4",
     "eras": [2030],
     "design": "sc_nirbm_missile_frame_4",
     "basis": "built",
     "status": "Limited service",
     "service": "Tested from INS Arighaat, November 2024",
     "modules": {
      "fixed_main_weapon_slot": "sc_nm_wh_single",
      "engine_type_slot": "sc_bm_mo_two",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_bm_re_std"
     },
     "note": ""
    },
    {
     "name": "K-5",
     "eras": [2030],
     "design": "sc_nirbm_missile_frame_5",
     "basis": "built",
     "status": "Planned",
     "service": "In development",
     "modules": {
      "fixed_main_weapon_slot": "sc_nm_wh_mirv3",
      "engine_type_slot": "sc_bm_mo_three",
      "avionics_type_slot": "sc_nm_gd_stellar",
      "wingform_type_slot": "sc_nm_re_penaid"
     },
     "note": "Submarine missile with a range of about 5,000 km."
    }
   ]
  },
  {
   "id": "missiles-nm",
   "name": "Strategic nuclear missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "Agni-IV",
     "eras": [2020, 2030],
     "design": "sc_nuclear_missile_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "In service from the 2010s",
     "modules": {
      "fixed_main_weapon_slot": "sc_nm_wh_single",
      "engine_type_slot": "sc_nm_bo_road",
      "avionics_type_slot": "sc_nm_gd_stellar",
      "wingform_type_slot": "sc_nm_re_std"
     },
     "note": ""
    },
    {
     "name": "Agni-V",
     "eras": [2030],
     "design": "sc_nuclear_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "Tested with several warheads, March 2024",
     "modules": {
      "fixed_main_weapon_slot": "sc_nm_wh_mirv3",
      "engine_type_slot": "sc_nm_bo_road",
      "avionics_type_slot": "sc_nm_gd_stellar",
      "wingform_type_slot": "sc_nm_re_std"
     },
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
     "name": "IAI Harpy",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_suicide_drone_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "Bought in the 1990s or 2000s",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_wankel",
      "avionics_type_slot": "sc_sd_gd_arm",
      "wingform_type_slot": "sc_sd_af_delta",
      "special_slot_type_2": "sc_sd_sp_rack"
     },
     "note": ""
    },
    {
     "name": "IAI Harop",
     "eras": [2010, 2020, 2030],
     "design": "sc_suicide_drone_frame_2",
     "basis": "built",
     "status": "In service",
     "service": "Bought from around 2009",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_wankel",
      "avionics_type_slot": "sc_sd_gd_eo",
      "wingform_type_slot": "sc_sd_af_delta",
      "special_slot_type_2": "sc_sd_sp_rack"
     },
     "note": ""
    },
    {
     "name": "Nagastra-1",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Delivered from June 2024",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_electric",
      "avionics_type_slot": "sc_sd_gd_eo",
      "wingform_type_slot": "sc_sd_af_xwing"
     },
     "note": ""
    },
    {
     "name": "SkyStriker",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Used in May 2025",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_electric",
      "avionics_type_slot": "sc_sd_gd_eo",
      "wingform_type_slot": "sc_sd_af_xwing",
      "special_slot_type_2": "sc_sd_sp_cat"
     },
     "note": ""
    }
   ]
  }
 ],
 "prototypes": [
  {
   "id": "proto-land",
   "name": "Land vehicles",
   "class": "Cancelled or prototype",
   "variants": [
    {
     "name": "Tank EX",
     "eras": [2010],
     "design": "medium_tank_chassis_1",
     "basis": "adapted:T-72M1 Ajeya",
     "status": "Prototype",
     "service": "Prototype around 2002, rejected",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen3",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_6": "reactive_armor_gen1",
      "ammunition_load_slot": "mixed_main_ammo_2"
     },
     "note": "Arjun turret on a T-72 hull."
    },
    {
     "name": "Arjun Mk 2",
     "eras": [2020],
     "design": "medium_tank_chassis_2",
     "basis": "adapted:Arjun Mk 1A",
     "status": "Prototype",
     "service": "Trials from 2012, not ordered",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "crows_mg",
      "special_type_slot_3": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_6": "reactive_armor_gen3",
      "ammunition_load_slot": "anti_armor_main_ammo_3"
     },
     "note": "Heavier version with many upgrades. Its lessons went into the Mk 1A."
    },
    {
     "name": "Zorawar light tank",
     "eras": [2030],
     "design": "medium_tank_destroyer_chassis_0",
     "basis": "adapted:Type-63A",
     "status": "Prototype",
     "service": "Shown July 2024, in trials",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_4",
      "ammunition_load_slot": "anti_armor_main_ammo_3"
     },
     "note": "25-tonne mountain tank by DRDO and L&T."
    },
    {
     "name": "Abhay IFV",
     "eras": [2010],
     "design": "medium_tank_flame_chassis_2",
     "basis": "adapted:BMP-2 Sarath",
     "status": "Prototype",
     "service": "Technology demonstrator from the 2000s",
     "modules": {
      "main_armament_slot": "big_autocannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_2": "afv_atgm_gen2",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_3",
      "ammunition_load_slot": "mixed_autocannon_ammo_2"
     },
     "note": "Test vehicle with a 40 mm gun."
    },
    {
     "name": "FRCV (Project Ranjeet)",
     "eras": [2030],
     "design": "medium_tank_chassis_3",
     "basis": "built",
     "status": "Planned",
     "service": "Approved September 2024, prototype still to come",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_4",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen6",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "hardkill_system_gen1",
      "special_type_slot_2": "crows_mg",
      "special_type_slot_3": "tank_drones",
      "special_type_slot_4": "tank_battlestation_4",
      "special_type_slot_5": "wet_ammo_storage",
      "special_type_slot_6": "reactive_armor_gen4",
      "ammunition_load_slot": "anti_armor_main_ammo_4"
     },
     "note": "Future tank to replace the T-72 from the 2030s."
    },
    {
     "name": "FICV",
     "eras": [2030],
     "design": "medium_tank_flame_chassis_3",
     "basis": "built",
     "status": "Planned",
     "service": "Company prototypes shown April 2026",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_4",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_composite_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen6",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "hardkill_system_gen1",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_3": "afv_atgm_gen4",
      "special_type_slot_4": "tank_battlestation_4",
      "special_type_slot_6": "spaced_armor_gen3",
      "ammunition_load_slot": "mixed_autocannon_ammo_4"
     },
     "note": "Tracked infantry fighting vehicle to replace the BMP-2."
    },
    {
     "name": "Bhim",
     "eras": [2000, 2010],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "adapted:PzH 2000",
     "status": "Cancelled",
     "service": "Tested from 1999, stopped after 2005",
     "modules": {
      "main_armament_slot": "art_med_gun_gen3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "cluster_ammo_2",
      "special_type_slot_2": "laser_guided_ammo_2",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "artillery_medium_ammo_3"
     },
     "note": "Arjun hull with a South African 155 mm T6 turret."
    },
    {
     "name": "2S19 Msta-S on T-72 hull",
     "eras": [2010],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "adapted:2S19 Msta-S",
     "status": "Lost contest",
     "service": "Tested 2013 to 2014",
     "modules": {
      "main_armament_slot": "art_med_gun_gen2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "cluster_ammo_1",
      "special_type_slot_2": "laser_guided_ammo_1",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "artillery_medium_ammo_2"
     },
     "note": "Lost the tracked howitzer contest to the K9 Vajra-T."
    },
    {
     "name": "K30 Biho (Hanwha)",
     "eras": [2010, 2020],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:2K22M Tunguska-M",
     "status": "Cancelled",
     "service": "Chosen 2018, contest cancelled 2020",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "secondary_armament_slot": "spaa_light_autocannon2",
      "reload_type_slot": "eight_missile_pack",
      "ammunition_load_slot": "spaa_short_range_missiles_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "armor_type_slot": "tank_steel_armor_gen1",
      "special_type_slot_4": "spaa_radar_gen2"
     },
     "note": "Korean gun and missile vehicle that beat the Pantsir and Tunguska."
    },
    {
     "name": "ATHOS 2052 (Elbit)",
     "eras": [2020],
     "design": "artillery_4",
     "basis": "adapted:ATAGS",
     "status": "Lost contest",
     "service": "Lowest bidder 2019, not bought",
     "modules": {},
     "note": "Israeli towed 155 mm gun dropped in favour of the ATAGS."
    },
    {
     "name": "Tata LAMV",
     "eras": [2010],
     "design": "util_vehicle_5",
     "basis": "fixed",
     "status": "Prototype",
     "service": "Shown in the 2010s",
     "modules": {},
     "note": ""
    }
   ]
  },
  {
   "id": "proto-air",
   "name": "Aircraft",
   "class": "Cancelled or prototype",
   "variants": [
    {
     "name": "Naval Tejas (LCA Navy)",
     "eras": [2020, 2030],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:JAS 39 Gripen A/B",
     "status": "Prototype",
     "service": "First flight April 2012, deck landing January 2020",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_1",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_1",
      "special_slot_type_3": "spec_tgp_2"
     },
     "note": "Carrier demonstrator, not chosen for production."
    },
    {
     "name": "HAL HJT-36 Sitara",
     "eras": [2010, 2020, 2030],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:Hongdu JL-8",
     "status": "Prototype",
     "service": "First flight March 2003, not in service",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_1"
     },
     "note": "Jet trainer delayed by spin problems."
    },
    {
     "name": "TEDBF",
     "eras": [2030],
     "design": "cv_medium_plane_airframe_3",
     "basis": "adapted:Rafale M",
     "status": "Planned",
     "service": "Design frozen, waiting for approval",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_3",
      "fixed_gun_slot": "weap_multi_gun_3",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta_canard",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_3": "spec_redundant_2",
      "special_slot_type_4": "spec_tgp_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2"
     },
     "note": "Twin-engine carrier fighter to replace the MiG-29K."
    },
    {
     "name": "FGFA",
     "eras": [2010, 2020],
     "design": "medium_plane_airframe_3",
     "basis": "adapted:Su-57",
     "status": "Cancelled",
     "service": "Joint programme with Russia from 2010, left in 2018",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_int_a2a_hardpoint_1",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_diamond",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_stealthshape_1",
      "special_slot_type_3": "spec_stealthmats_1",
      "special_slot_type_4": "spec_thrust_vector_2",
      "sc_cockpit_slot": "sc_cockpit_tandem"
     },
     "note": "Two-seat Indian version of the Su-57."
    },
    {
     "name": "Su-57MKI offer",
     "eras": [2030],
     "design": "medium_plane_airframe_3",
     "basis": "adapted:Su-57",
     "status": "Concept",
     "service": "Offered by Russia, no order",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_mp_med_hardpoint_3",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_int_a2a_hardpoint_1",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_diamond",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_stealthshape_1",
      "special_slot_type_3": "spec_stealthmats_1",
      "special_slot_type_4": "spec_thrust_vector_2",
      "sc_cockpit_slot": "sc_cockpit_tandem"
     },
     "note": "Two-seat Su-57 for production in India."
    },
    {
     "name": "Ghatak",
     "eras": [2030],
     "design": "small_plane_suicide_airframe_3",
     "basis": "built",
     "status": "Planned",
     "service": "Approved March 2026, 60 planned",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_3",
      "fixed_gun_slot": "spec_recon_3",
      "fixed_auxiliary_weapon_slot_1": "weap_int_ag_cas_hardpoint_3",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_flyingwing",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_stealthshape_2",
      "special_slot_type_3": "spec_stealthmats_2"
     },
     "note": "Stealth flying-wing combat drone, tested as a small demonstrator from 2022."
    },
    {
     "name": "CATS Warrior",
     "eras": [2030],
     "design": "small_plane_suicide_airframe_3",
     "basis": "built",
     "status": "Prototype",
     "service": "Engine ground run January 2025",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_3",
      "fixed_gun_slot": "spec_recon_3",
      "fixed_auxiliary_weapon_slot_1": "weap_int_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "fully_autonomous_computer_system_light",
      "special_slot_type_3": "spec_stealthshape_1"
     },
     "note": "HAL wingman drone for the Tejas."
    },
    {
     "name": "TAPAS-BH-201",
     "eras": [2020, 2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "built",
     "status": "Cancelled",
     "service": "First flight November 2016, dropped as a formal programme January 2024",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_2",
      "fixed_gun_slot": "spec_recon_2",
      "engine_type_slot": "engine_prop_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2"
     },
     "note": "Drone that missed its altitude and endurance goals."
    },
    {
     "name": "IMRH",
     "eras": [2030],
     "design": "heavy_tank_amphibious_chassis_3",
     "basis": "built",
     "status": "Planned",
     "service": "In design, first flight expected around 2028",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "armed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen4",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_4",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_minigun",
      "helicopter_body_mount_2": "defensive_minigun",
      "defence_type_slot_2": "em_lock_detection_system_gen3"
     },
     "note": "HAL 13-tonne helicopter to replace the Mi-17."
    },
    {
     "name": "Eurofighter Typhoon (MMRCA)",
     "eras": [2010],
     "design": "medium_plane_airframe_2",
     "basis": "adapted:Eurofighter Tranche 3A",
     "status": "Lost contest",
     "service": "Tested 2009 to 2010, lost January 2012",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_3",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta_canard",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_redundant_2",
      "special_slot_type_3": "spec_tgp_2",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "Made the shortlist with the Rafale in April 2011. India chose the Rafale."
    },
    {
     "name": "F/A-18IN Super Hornet",
     "eras": [2010],
     "design": "cv_medium_plane_airframe_2",
     "basis": "adapted:F/A-18F Super Hornet",
     "status": "Lost contest",
     "service": "Tested 2009 to 2010, lost January 2012",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_tgp_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2"
     },
     "note": "Dropped April 2011. India chose the Rafale."
    },
    {
     "name": "F-16IN Super Viper",
     "eras": [2010],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:F-16C Blk 50/52",
     "status": "Lost contest",
     "service": "Tested 2009 to 2010, lost January 2012",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_tgp_2"
     },
     "note": "Dropped April 2011. India chose the Rafale."
    },
    {
     "name": "MiG-35 (MMRCA)",
     "eras": [2010],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:MiG-29M Fulcrum",
     "status": "Lost contest",
     "service": "Tested 2009 to 2010, lost January 2012",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_light_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_double_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_2"
     },
     "note": "Dropped April 2011. India chose the Rafale."
    },
    {
     "name": "Gripen IN",
     "eras": [2010],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:JAS 39E Gripen",
     "status": "Lost contest",
     "service": "Tested 2009 to 2010, lost January 2012",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta_canard",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_1",
      "special_slot_type_3": "spec_tgp_2",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "Dropped April 2011. India chose the Rafale."
    },
    {
     "name": "F/A-18E Super Hornet (navy)",
     "eras": [2020],
     "design": "cv_medium_plane_fighter_airframe_2",
     "basis": "adapted:F/A-18E Super Hornet",
     "status": "Lost contest",
     "service": "Tested in Goa 2022",
     "modules": {
      "fixed_main_weapon_slot": "weap_a2a_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_med_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2"
     },
     "note": "Lost the carrier fighter contest to the Rafale M."
    },
    {
     "name": "Mi-28NE (India)",
     "eras": [2010],
     "design": "heavy_tank_chassis_1",
     "basis": "adapted:Mi-28NE",
     "status": "Lost contest",
     "service": "Tested 2010 to 2011",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_layout",
      "nose_gun_type_slot": "helicopter_medium_nose_gun_gen2",
      "armor_type_slot": "helicopter_armor_gen2",
      "engine_type_slot": "helicopter_turbine_engine_gen2",
      "defence_type_slot": "flare_launchers",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "helicopter_body_mount_1": "helicopter_rocket_pod_gen2",
      "helicopter_body_mount_2": "helicopter_rocket_pod_gen2",
      "helicopter_wing_mount_1": "helicopter_multiple_atgm_gen2",
      "helicopter_wing_mount_2": "helicopter_multiple_atgm_gen2",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
     "note": "Lost the attack helicopter contest to the AH-64E."
    },
    {
     "name": "Mi-26T2 (India)",
     "eras": [2010],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "adapted:Mi-26",
     "status": "Lost contest",
     "service": "Lost 2012",
     "modules": {
      "chassis_type_slot": "helicopter_heavy_chassis",
      "helicopter_body_layout": "heavy_unarmed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "defence_type_slot": "flare_launchers",
      "defence_type_slot_2": "em_lock_detection_system_gen1"
     },
     "note": "Lost the heavy lift contest to the CH-47F."
    },
    {
     "name": "Ka-226T",
     "eras": [2020],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "adapted:Ka-226",
     "status": "Cancelled",
     "service": "Agreed 2015, never contracted",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "armed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_light_machinegun",
      "helicopter_body_mount_2": "defensive_light_machinegun",
      "defence_type_slot_2": "em_lock_detection_system_gen1"
     },
     "note": "Light helicopter planned for production in India."
    }
   ]
  },
  {
   "id": "proto-missiles-cm",
   "name": "Cruise and anti-ship missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "Nirbhay / LRLACM",
     "eras": [2010, 2020, 2030],
     "design": "sc_cruise_missile_frame_2",
     "basis": "built",
     "status": "Prototype",
     "service": "Tested from 2013",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_blast",
      "engine_type_slot": "sc_cm_pr_turbofan",
      "avionics_type_slot": "sc_cm_gd_tercom",
      "wingform_type_slot": "sc_cm_af_std"
     },
     "note": "Several failed tests, now followed by a longer-range version."
    }
   ]
  },
  {
   "id": "proto-missiles-hm",
   "name": "Hypersonic missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "LRAShM",
     "eras": [2030],
     "design": "sc_hypersonic_missile_frame_4",
     "basis": "built",
     "status": "Prototype",
     "service": "Tested November 2024",
     "modules": {
      "fixed_main_weapon_slot": "sc_hm_wh_ship",
      "engine_type_slot": "sc_hm_pr_glide",
      "avionics_type_slot": "sc_bm_gd_seek",
      "wingform_type_slot": "sc_hm_af_wave"
     },
     "note": "Anti-ship glide missile."
    },
    {
     "name": "HSTDV",
     "eras": [2020],
     "design": "sc_hypersonic_missile_frame_3",
     "basis": "built",
     "status": "Prototype",
     "service": "Flown September 2020",
     "modules": {
      "fixed_main_weapon_slot": "sc_hm_wh_kinetic",
      "engine_type_slot": "sc_hm_pr_scram",
      "avionics_type_slot": "sc_bm_gd_ins",
      "wingform_type_slot": "sc_hm_af_wave"
     },
     "note": "Scramjet demonstrator."
    },
    {
     "name": "ET-LDHCM",
     "eras": [2030],
     "design": "sc_hypersonic_missile_frame_4",
     "basis": "built",
     "status": "Prototype",
     "service": "Scramjet ground test January 2025",
     "modules": {
      "fixed_main_weapon_slot": "sc_hm_wh_kinetic",
      "engine_type_slot": "sc_hm_pr_scram",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_hm_af_cool"
     },
     "note": "Hypersonic cruise missile under Project Vishnu."
    },
    {
     "name": "BrahMos-II",
     "eras": [2030],
     "design": "sc_hypersonic_missile_frame_5",
     "basis": "built",
     "status": "Concept",
     "service": "Discussed with Russia since 2008",
     "modules": {
      "fixed_main_weapon_slot": "sc_hm_wh_ship",
      "engine_type_slot": "sc_hm_pr_scram",
      "avionics_type_slot": "sc_cm_gd_radar",
      "wingform_type_slot": "sc_hm_af_wave"
     },
     "note": "Hypersonic follow-on to the BrahMos."
    }
   ]
  },
  {
   "id": "proto-sea",
   "name": "Warships",
   "class": "Cancelled or prototype",
   "variants": [
    {
     "name": "INS Vishal (IAC-2)",
     "eras": [2030],
     "design": "carrier_hull_4",
     "basis": "adapted:Kuznetsov Class",
     "status": "Concept",
     "service": "Studied since 2012, no approval",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_4",
      "front_1_custom_slot": "module_ram_4",
      "front_2_custom_slot": "module_helipads_2",
      "mid_1_custom_slot": "module_ciws_4",
      "mid_2_custom_slot": "module_naval_vls_cells_64",
      "mid_3_custom_slot": "module_ciws_4",
      "rear_1_custom_slot": "module_ciws_4",
      "rear_2_custom_slot": "module_ram_4",
      "fixed_ship_flight_deck": "module_flight_deck_4",
      "fixed_ship_auxillary_slot": "module_esm_2",
      "fixed_ship_auxillary_slot_1": "module_naval_vls_cells_64",
      "fixed_ship_radar_slot": "module_radar_5",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power3"
     },
     "note": "Second home-built carrier."
    }
   ]
  },
  {
   "id": "proto-missiles-nm",
   "name": "Strategic nuclear missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "Agni-VI",
     "eras": [2030],
     "design": "sc_nuclear_missile_frame_5",
     "basis": "built",
     "status": "Concept",
     "service": "Not officially approved",
     "modules": {
      "fixed_main_weapon_slot": "sc_nm_wh_mirv8",
      "engine_type_slot": "sc_nm_bo_road",
      "avionics_type_slot": "sc_nm_gd_astro",
      "wingform_type_slot": "sc_nm_re_marv"
     },
     "note": "Intercontinental missile with several warheads."
    }
   ]
  }
 ],
 "sources": [
  {
   "title": "Shephard: India commissions Nilgiri, Surat and Vagsheer",
   "url": "https://www.shephardmedia.com/news/naval-warfare/india-commissions-three-new-crucial-vessels-nilgiri-surat-and-vagsheer/"
  },
  {
   "title": "ThePrint: First Tejas Mk1A squadron",
   "url": "https://theprint.in/defence/first-tejas-mk1a-squadron-to-be-formed-by-end-of-march-2027-says-iaf-chief-dixit/3099856/"
  },
  {
   "title": "Tribune: Rudra brigades explained",
   "url": "https://www.tribuneindia.com/news/defence/explainer-high-on-mobility-and-firepower-rudra-brigades-align-with-post-op-sindoor-strategy"
  },
  {
   "title": "ThePrint: Northern Command adds the Kalyani M4",
   "url": "https://theprint.in/india/armys-northern-command-adds-kalyani-m4-to-its-fleet-of-armoured-vehicles/1157274"
  }
 ]
});
