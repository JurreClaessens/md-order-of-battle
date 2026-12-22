Archive.addNation({
 "id": "israel",
 "tag": "ISR",
 "name": "Israel",
 "summary": "Heavily protected armour and infantry brigades grouped under regional divisions.",
 "divisions": [
  {
   "id": "36th-armoured-division-ga-ash-2000",
   "type": "Armoured division",
   "era": 2000,
   "name": "36th Armoured Division Ga’ash",
   "designation": "Northern Command, Golan Heights",
   "role": "Armoured defence",
   "status": "In service",
   "targetWidth": 56,
   "columns": [
    {
     "label": "7th Armoured Brigade",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "188th Barak Brigade",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "1st Golani Brigade",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Heavy_mortar_company"]
    },
    {
     "label": "Divisional Artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "medical_company"],
   "note": "Two regular armoured brigades and Golani infantry holding the Golan."
  },
  {
   "id": "35th-paratroopers-brigade-2000",
   "type": "Paratroop",
   "era": 2000,
   "name": "35th Paratroopers Brigade",
   "designation": "Central Command",
   "role": "Elite infantry assault",
   "status": "In service",
   "targetWidth": 15,
   "columns": [
    {
     "label": "Parachute Battalions 101, 202 and 890",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["AT_company"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "medical_company", "Sniper_company", "pathfinder_company"],
   "note": "Three parachute battalions with an anti-tank company and specialist companies."
  },
  {
   "id": "7th-armoured-brigade-2000",
   "type": "Armoured brigade",
   "era": 2000,
   "name": "7th Armoured Brigade",
   "designation": "Regular tank brigade",
   "role": "Armoured manoeuvre",
   "status": "In service",
   "targetWidth": 21,
   "columns": [
    {
     "label": "Tank Battalions",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Infantry",
     "battalions": ["smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"]
    }
   ],
   "support": ["Armored_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Three tank battalions with Merkava tanks."
  },
  {
   "id": "84th-givati-brigade-2000",
   "type": "Infantry",
   "era": 2000,
   "name": "84th Givati Brigade",
   "designation": "Regular infantry brigade",
   "role": "Infantry assault",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Infantry Battalions",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Heavy_mortar_company"]
    },
    {
     "label": "Reconnaissance",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "Three battalions plus a reconnaissance battalion."
  },
  {
   "id": "98th-paratroopers-division-2000",
   "type": "Paratroop division",
   "era": 2000,
   "name": "98th Paratroopers Division",
   "designation": "Special and airborne division",
   "role": "Deep raid and assault",
   "status": "In service",
   "targetWidth": 36,
   "columns": [
    {
     "label": "35th Brigade",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "55th Reserve Brigade",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "551st Reserve Brigade",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Artillery",
     "battalions": ["SP_Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "pathfinder_company", "medical_company"],
   "note": "Regular and reserve airborne brigades. The Commando Brigade joined in 2015."
  },
  {
   "id": "general-staff-special-units-2000",
   "type": "Special operations",
   "era": 2000,
   "name": "General Staff Special Units",
   "designation": "Special reconnaissance units",
   "role": "Special operations",
   "status": "In service",
   "targetWidth": 15,
   "columns": [
    {
     "label": "Special Units",
     "battalions": ["Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Sayeret Matkal and others, grouped here because they had no common brigade before 2015."
  },
  {
   "id": "252nd-reserve-division-sinai-2000",
   "type": "Reserve armoured",
   "era": 2000,
   "name": "252nd Reserve Division Sinai",
   "designation": "Reserve armoured division",
   "role": "Mobilised armoured offensive",
   "status": "In service",
   "targetWidth": 54,
   "columns": [
    {
     "label": "Reserve Armoured Brigade 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Reserve Armoured Brigade 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Reserve Infantry Brigade",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Reservists with older Merkava and, in 2000, Magach tanks."
  },
  {
   "id": "5th-reserve-infantry-brigade-2000",
   "type": "Reserve infantry",
   "era": 2000,
   "name": "5th Reserve Infantry Brigade",
   "designation": "Reserve infantry brigade",
   "role": "Holding ground",
   "status": "In service",
   "targetWidth": 13,
   "columns": [
    {
     "label": "Infantry Battalions",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "Light infantry reservists."
  },
  {
   "id": "91st-territorial-division-galilee-2000",
   "type": "Territorial",
   "era": 2000,
   "name": "91st Territorial Division Galilee",
   "designation": "Lebanon border command",
   "role": "Border security",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Territorial Brigade 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Territorial Brigade 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Border Reconnaissance",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Battalions rotate through its sectors, so numbers vary."
  },
  {
   "id": "36th-armoured-division-ga-ash-2010",
   "type": "Armoured division",
   "era": 2010,
   "name": "36th Armoured Division Ga’ash",
   "designation": "Northern division",
   "role": "Armoured defence",
   "status": "In service",
   "targetWidth": 58,
   "columns": [
    {
     "label": "7th Armoured Brigade",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "188th Armoured Brigade",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Golani Brigade",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["Mech_Recce_Comp"]
    },
    {
     "label": "Artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["Armored_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Arm_HQ_Comp"],
   "note": "Two tank brigades and the Golani infantry."
  },
  {
   "id": "35th-paratroopers-brigade-2010",
   "type": "Paratroop",
   "era": 2010,
   "name": "35th Paratroopers Brigade",
   "designation": "Regular airborne brigade",
   "role": "Elite infantry assault",
   "status": "In service",
   "targetWidth": 17,
   "columns": [
    {
     "label": "Airborne Battalions",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Reconnaissance",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "pathfinder_company", "Sniper_company"],
   "note": "Battalions 101, 202 and 890."
  },
  {
   "id": "401st-armoured-brigade-2010",
   "type": "Armoured brigade",
   "era": 2010,
   "name": "401st Armoured Brigade",
   "designation": "162nd Division",
   "role": "Armoured manoeuvre",
   "status": "In service",
   "targetWidth": 21,
   "columns": [
    {
     "label": "Tank Battalions 9, 46 and 52",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp", "medical_company"],
   "note": "First brigade equipped with Merkava Mk 4 and Trophy."
  },
  {
   "id": "1st-golani-brigade-2010",
   "type": "Infantry",
   "era": 2010,
   "name": "1st Golani Brigade",
   "designation": "36th Division",
   "role": "Heavy infantry assault",
   "status": "In service",
   "targetWidth": 21,
   "columns": [
    {
     "label": "Battalions 12, 13 and 51",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "communications_company", "Drone_Recce_Comp", "Sniper_company", "medical_company"],
   "note": "Began converting to the Namer from 2008."
  },
  {
   "id": "98th-paratroopers-division-2010",
   "type": "Paratroop division",
   "era": 2010,
   "name": "98th Paratroopers Division",
   "designation": "Special and airborne division",
   "role": "Deep raid and assault",
   "status": "In service",
   "targetWidth": 36,
   "columns": [
    {
     "label": "35th Brigade",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "55th Reserve Brigade",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "551st Reserve Brigade",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Artillery",
     "battalions": ["SP_Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "pathfinder_company", "medical_company"],
   "note": "Regular and reserve airborne brigades. The Commando Brigade joined in 2015."
  },
  {
   "id": "900th-kfir-brigade-2010",
   "type": "Kfir",
   "era": 2010,
   "name": "900th Kfir Brigade",
   "designation": "Regular infantry brigade formed in 2005",
   "role": "Urban and counter-terror operations",
   "status": "In service",
   "targetWidth": 17,
   "columns": [
    {
     "label": "Infantry Battalions",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "Raised for the West Bank and later trained for urban warfare."
  },
  {
   "id": "general-staff-special-units-2010",
   "type": "Special operations",
   "era": 2010,
   "name": "General Staff Special Units",
   "designation": "Special reconnaissance units",
   "role": "Special operations",
   "status": "In service",
   "targetWidth": 15,
   "columns": [
    {
     "label": "Special Units",
     "battalions": ["Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Sayeret Matkal and others, grouped here because they had no common brigade before 2015."
  },
  {
   "id": "252nd-reserve-division-sinai-2010",
   "type": "Reserve armoured",
   "era": 2010,
   "name": "252nd Reserve Division Sinai",
   "designation": "Reserve armoured division",
   "role": "Mobilised armoured offensive",
   "status": "In service",
   "targetWidth": 54,
   "columns": [
    {
     "label": "Reserve Armoured Brigade 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Reserve Armoured Brigade 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Reserve Infantry Brigade",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Reservists with older Merkava and, in 2000, Magach tanks."
  },
  {
   "id": "5th-reserve-infantry-brigade-2010",
   "type": "Reserve infantry",
   "era": 2010,
   "name": "5th Reserve Infantry Brigade",
   "designation": "Reserve infantry brigade",
   "role": "Holding ground",
   "status": "In service",
   "targetWidth": 13,
   "columns": [
    {
     "label": "Infantry Battalions",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "Light infantry reservists."
  },
  {
   "id": "91st-territorial-division-galilee-2010",
   "type": "Territorial",
   "era": 2010,
   "name": "91st Territorial Division Galilee",
   "designation": "Lebanon border command",
   "role": "Border security",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Territorial Brigade 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Territorial Brigade 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Border Reconnaissance",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Battalions rotate through its sectors, so numbers vary."
  },
  {
   "id": "162nd-division-ha-plada-2020",
   "type": "Armoured division",
   "era": 2020,
   "name": "162nd Division Ha-Plada",
   "designation": "Southern Command",
   "role": "Combined arms offensive",
   "status": "In service",
   "targetWidth": 62,
   "columns": [
    {
     "label": "401st Armoured Brigade",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "84th Givati Brigade",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "933rd Nahal Brigade",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "Fire Brigade",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp", "Sniper_company", "medical_company"],
   "note": "One armoured and two infantry brigades. Brigade assignments change between operations."
  },
  {
   "id": "35th-paratroopers-brigade-2020",
   "type": "Paratroop",
   "era": 2020,
   "name": "35th Paratroopers Brigade",
   "designation": "Regular airborne brigade",
   "role": "Elite infantry assault",
   "status": "In service",
   "targetWidth": 17,
   "columns": [
    {
     "label": "Airborne Battalions",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Reconnaissance",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "pathfinder_company", "Sniper_company"],
   "note": "Battalions 101, 202 and 890."
  },
  {
   "id": "7th-armoured-brigade-2020",
   "type": "Armoured brigade",
   "era": 2020,
   "name": "7th Armoured Brigade",
   "designation": "Regular tank brigade",
   "role": "Armoured manoeuvre",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Tank Battalions",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Combat Engineers",
     "battalions": ["Armored_Engi_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp", "armor_maintenance_comp"],
   "note": "Merkava Mk 4 brigade fighting with an attached infantry battalion."
  },
  {
   "id": "84th-givati-brigade-2020",
   "type": "Infantry",
   "era": 2020,
   "name": "84th Givati Brigade",
   "designation": "Regular infantry brigade",
   "role": "Heavy infantry assault",
   "status": "In service",
   "targetWidth": 21,
   "columns": [
    {
     "label": "Infantry Battalions",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Reconnaissance",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["Armored_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company", "Drone_Recce_Comp"],
   "note": "Uses the Namer heavy carrier."
  },
  {
   "id": "98th-paratroopers-division-2020",
   "type": "Paratroop division",
   "era": 2020,
   "name": "98th Paratroopers Division",
   "designation": "Central Command",
   "role": "Deep raid and assault",
   "status": "In service",
   "targetWidth": 43,
   "columns": [
    {
     "label": "35th Paratroopers Brigade",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "89th Commando Brigade",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"],
     "regimental": ["L_Recce_Comp"]
    },
    {
     "label": "551st Reserve Brigade",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Artillery",
     "battalions": ["Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "helicopter_combat_service_support", "communications_company", "medical_company", "Sniper_company", "L_Ranger_Recce_Comp"],
   "note": "Regular paratroopers, the commando brigade formed in 2015 and reserve parachute troops."
  },
  {
   "id": "900th-kfir-brigade-2020",
   "type": "Kfir",
   "era": 2020,
   "name": "900th Kfir Brigade",
   "designation": "Regular infantry brigade formed in 2005",
   "role": "Urban and counter-terror operations",
   "status": "In service",
   "targetWidth": 17,
   "columns": [
    {
     "label": "Infantry Battalions",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "Raised for the West Bank and later trained for urban warfare."
  },
  {
   "id": "89th-commando-brigade-oz-2020",
   "type": "Commando",
   "era": 2020,
   "name": "89th Commando Brigade Oz",
   "designation": "Formed in 2015",
   "role": "Special operations",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Commando Units",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Maglan, Duvdevan and Egoz. Rimon was merged into other units."
  },
  {
   "id": "252nd-reserve-division-sinai-2020",
   "type": "Reserve armoured",
   "era": 2020,
   "name": "252nd Reserve Division Sinai",
   "designation": "Reserve armoured division",
   "role": "Mobilised armoured offensive",
   "status": "In service",
   "targetWidth": 54,
   "columns": [
    {
     "label": "Reserve Armoured Brigade 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Reserve Armoured Brigade 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Reserve Infantry Brigade",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Reservists with older Merkava and, in 2000, Magach tanks."
  },
  {
   "id": "5th-reserve-infantry-brigade-2020",
   "type": "Reserve infantry",
   "era": 2020,
   "name": "5th Reserve Infantry Brigade",
   "designation": "Reserve infantry brigade",
   "role": "Holding ground",
   "status": "In service",
   "targetWidth": 13,
   "columns": [
    {
     "label": "Infantry Battalions",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "Light infantry reservists."
  },
  {
   "id": "91st-territorial-division-galilee-2020",
   "type": "Territorial",
   "era": 2020,
   "name": "91st Territorial Division Galilee",
   "designation": "Lebanon border command",
   "role": "Border security",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Territorial Brigade 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Territorial Brigade 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Border Reconnaissance",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Battalions rotate through its sectors, so numbers vary."
  },
  {
   "id": "36th-division-ga-ash-2030",
   "type": "Armoured division",
   "era": 2030,
   "name": "36th Division Ga’ash",
   "designation": "Northern Command",
   "role": "Armoured offensive",
   "status": "Projected",
   "targetWidth": 64,
   "columns": [
    {
     "label": "7th Armoured Brigade",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "188th Barak Brigade",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "1st Golani Brigade",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "Divisional Artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat"]
    },
    {
     "label": "Air Defence",
     "battalions": ["SP_AA_Bat"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp", "Sniper_company", "medical_company"],
   "note": "Continues the current structure with Merkava Mk 4 Barak, Namer and Ro’em."
  },
  {
   "id": "35th-paratroopers-brigade-2030",
   "type": "Paratroop",
   "era": 2030,
   "name": "35th Paratroopers Brigade",
   "designation": "Regular airborne brigade",
   "role": "Elite infantry assault",
   "status": "Projected",
   "targetWidth": 17,
   "columns": [
    {
     "label": "Airborne Battalions",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Reconnaissance",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "pathfinder_company", "Sniper_company"],
   "note": "Battalions 101, 202 and 890."
  },
  {
   "id": "7th-armoured-brigade-2030",
   "type": "Armoured brigade",
   "era": 2030,
   "name": "7th Armoured Brigade",
   "designation": "Regular tank brigade",
   "role": "Armoured manoeuvre",
   "status": "Projected",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Tank Battalions",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Combat Engineers",
     "battalions": ["Armored_Engi_Bat"]
    }
   ],
   "support": ["combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp", "armor_maintenance_comp"],
   "note": "Merkava Mk 4 brigade fighting with an attached infantry battalion."
  },
  {
   "id": "933rd-nahal-brigade-2030",
   "type": "Infantry",
   "era": 2030,
   "name": "933rd Nahal Brigade",
   "designation": "Eitan-equipped infantry brigade",
   "role": "Mobile infantry assault",
   "status": "Projected",
   "targetWidth": 21,
   "columns": [
    {
     "label": "Battalions 50, 931 and 932",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "communications_company", "Drone_Recce_Comp", "Sniper_company", "medical_company"],
   "note": "First brigade equipped with the wheeled Eitan from 2023."
  },
  {
   "id": "98th-paratroopers-division-2030",
   "type": "Paratroop division",
   "era": 2030,
   "name": "98th Paratroopers Division",
   "designation": "Special and airborne division",
   "role": "Deep raid and assault",
   "status": "Projected",
   "targetWidth": 36,
   "columns": [
    {
     "label": "35th Brigade",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "55th Reserve Brigade",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "551st Reserve Brigade",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Artillery",
     "battalions": ["SP_Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "pathfinder_company", "medical_company"],
   "note": "Regular and reserve airborne brigades. The Commando Brigade joined in 2015."
  },
  {
   "id": "900th-kfir-brigade-2030",
   "type": "Kfir",
   "era": 2030,
   "name": "900th Kfir Brigade",
   "designation": "Regular infantry brigade formed in 2005",
   "role": "Urban and counter-terror operations",
   "status": "Projected",
   "targetWidth": 17,
   "columns": [
    {
     "label": "Infantry Battalions",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "Raised for the West Bank and later trained for urban warfare."
  },
  {
   "id": "89th-commando-brigade-oz-2030",
   "type": "Commando",
   "era": 2030,
   "name": "89th Commando Brigade Oz",
   "designation": "Formed in 2015",
   "role": "Special operations",
   "status": "Projected",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Commando Units",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Maglan, Duvdevan and Egoz. Rimon was merged into other units."
  },
  {
   "id": "252nd-reserve-division-sinai-2030",
   "type": "Reserve armoured",
   "era": 2030,
   "name": "252nd Reserve Division Sinai",
   "designation": "Reserve armoured division",
   "role": "Mobilised armoured offensive",
   "status": "Projected",
   "targetWidth": 54,
   "columns": [
    {
     "label": "Reserve Armoured Brigade 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Reserve Armoured Brigade 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Reserve Infantry Brigade",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Reservists with older Merkava and, in 2000, Magach tanks."
  },
  {
   "id": "5th-reserve-infantry-brigade-2030",
   "type": "Reserve infantry",
   "era": 2030,
   "name": "5th Reserve Infantry Brigade",
   "designation": "Reserve infantry brigade",
   "role": "Holding ground",
   "status": "Projected",
   "targetWidth": 13,
   "columns": [
    {
     "label": "Infantry Battalions",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "Light infantry reservists."
  },
  {
   "id": "91st-territorial-division-galilee-2030",
   "type": "Territorial",
   "era": 2030,
   "name": "91st Territorial Division Galilee",
   "designation": "Lebanon border command",
   "role": "Border security",
   "status": "Projected",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Territorial Brigade 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Territorial Brigade 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Border Reconnaissance",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Battalions rotate through its sectors, so numbers vary."
  },
  {
   "id": "96th-division-gilad-2030",
   "type": "Reserve light infantry",
   "era": 2030,
   "name": "96th Division Gilad",
   "designation": "Light reserve division formed after October 2023",
   "role": "Eastern border security",
   "status": "Projected",
   "targetWidth": 31,
   "columns": [
    {
     "label": "David Brigade 1",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "David Brigade 2",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "David Brigade 3",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "logistics_company"],
   "note": "Volunteer reservist brigades. Battalion totals are an estimate."
  }
 ],
 "equipment": [
  {
   "id": "tanks",
   "name": "Main battle tanks",
   "class": "Main battle tank",
   "variants": [
    {
     "name": "Magach 6B Gal",
     "eras": [2000],
     "design": "medium_tank_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "Upgraded M60 in service from the 1980s",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "anti_armor_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "reactive_armor_gen1"
     },
     "note": ""
    },
    {
     "name": "Magach 6B Gal Batash",
     "eras": [2000, 2010],
     "design": "medium_tank_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "Fielded from the late 1990s",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "anti_armor_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "spaced_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "Magach 7C",
     "eras": [2000, 2010],
     "design": "medium_tank_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the 1990s, withdrawn during the 2000s and 2010s",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "anti_armor_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "spaced_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "Merkava Mk 1",
     "eras": [2000],
     "design": "medium_tank_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1979",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "anti_armor_main_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_5": "front_mounted_engine",
      "special_type_slot_6": "spaced_armor_gen1"
     },
     "note": ""
    },
    {
     "name": "Merkava Mk 2",
     "eras": [2000, 2010],
     "design": "medium_tank_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1983",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "anti_armor_main_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "tank_aux_engine_2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_5": "front_mounted_engine",
      "special_type_slot_6": "spaced_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "Merkava Mk 3 Baz",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Fielded from 1995",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_5": "front_mounted_engine",
      "ammunition_load_slot": "anti_armor_main_ammo_2"
     },
     "note": "120 mm gun, front engine and automatic target tracking."
    },
    {
     "name": "Merkava Mk 4",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "In service 2004",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "revolver_magazine",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_5": "front_mounted_engine",
      "ammunition_load_slot": "anti_armor_main_ammo_3"
     },
     "note": "1,500 hp engine, new modular armour and rotary ammunition magazine."
    },
    {
     "name": "Merkava Mk 4M Windbreaker",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_chassis_3",
     "basis": "built",
     "status": "In service",
     "service": "Operational from 2010",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "reload_type_slot": "revolver_magazine",
      "special_type_slot_1": "hardkill_system_gen1",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_4",
      "special_type_slot_5": "front_mounted_engine",
      "ammunition_load_slot": "anti_armor_main_ammo_3"
     },
     "note": "Trophy active protection as standard."
    },
    {
     "name": "Merkava Mk 4 Barak",
     "eras": [2030],
     "design": "medium_tank_chassis_3",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2023",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_4",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "reload_type_slot": "revolver_magazine",
      "special_type_slot_1": "hardkill_system_gen1",
      "special_type_slot_2": "crows_mg",
      "special_type_slot_3": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_4",
      "special_type_slot_5": "front_mounted_engine",
      "special_type_slot_6": "spaced_armor_gen3",
      "ammunition_load_slot": "mixed_main_ammo_4"
     },
     "note": "Sensor fusion, helmet display and all-round cameras."
    }
   ]
  },
  {
   "id": "ifv",
   "name": "Heavy troop carriers",
   "class": "Heavy armoured personnel carrier",
   "variants": [
    {
     "name": "Achzarit",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from 1988",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_composite_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "afv_reverse_doors",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1",
      "ammunition_load_slot": "machine_gun_ammo_2"
     },
     "note": "Heavy carrier rebuilt from captured T-54 and T-55 hulls."
    },
    {
     "name": "Nagmachon",
     "eras": [2000, 2010],
     "design": "medium_tank_amphibious_chassis_0",
     "basis": "adapted:Nagmasho't",
     "status": "In service",
     "service": "In service from the 1980s and 1990s",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "secondary_armament_slot": "additional_mg",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": "Centurion-based heavy carrier."
    },
    {
     "name": "Puma combat engineer vehicle",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_amphibious_chassis_0",
     "basis": "adapted:Nagmasho't",
     "status": "In service",
     "service": "In service from the early 1990s",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "secondary_armament_slot": "additional_mg",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": "Centurion-based engineer vehicle."
    },
    {
     "name": "Namer",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_amphibious_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2008",
     "modules": {
      "main_armament_slot": "afv_machine_gun_3",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_composite_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "afv_reverse_doors",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "ammunition_load_slot": "machine_gun_ammo_3"
     },
     "note": "Merkava-based heavy carrier with remote weapon station."
    },
    {
     "name": "Eitan",
     "eras": [2030],
     "design": "medium_tank_amphibious_chassis_3",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2023",
     "modules": {
      "main_armament_slot": "afv_machine_gun_4",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "afv_composite_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "hardkill_system_gen1",
      "special_type_slot_2": "afv_reverse_doors",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_3",
      "ammunition_load_slot": "machine_gun_ammo_4"
     },
     "note": "8×8 with Trophy active protection, replacing the M113."
    }
   ]
  },
  {
   "id": "apc",
   "name": "Troop carriers",
   "class": "Armoured personnel carrier",
   "variants": [
    {
     "name": "M113 Zelda",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "secondary_armament_slot": "additional_mg",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_2",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "armor_type_slot": "afv_alum_armor_gen1",
      "special_type_slot_1": "afv_gun_ports",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1",
      "special_type_slot_5": "afv_reverse_doors",
      "special_type_slot_6": "spaced_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "M3 half-track",
     "eras": [2000],
     "design": "medium_tank_amphibious_chassis_0",
     "basis": "adapted:M3 Halftrack",
     "status": "Reserve",
     "service": "Held in reserve until around 2000",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "armor_type_slot": "afv_alum_armor_gen1",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "cavalry",
   "name": "Light patrol vehicles",
   "class": "Reconnaissance vehicle",
   "variants": [
    {
     "name": "RBY Mk 1",
     "eras": [2000],
     "design": "medium_tank_destroyer_chassis_1",
     "basis": "adapted:RBY-1",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "armor_type_slot": "afv_alum_armor_gen1",
      "special_type_slot_2": "smoke_launchers",
      "special_type_slot_3": "afv_atgm_gen1",
      "special_type_slot_4": "tank_battlestation_2"
     },
     "note": ""
    },
    {
     "name": "RAM V-2",
     "eras": [2000],
     "design": "medium_tank_destroyer_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the late 1970s",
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
   "id": "spg",
   "name": "Self-propelled howitzers",
   "class": "Self-propelled howitzer",
   "variants": [
    {
     "name": "M109A2 Rochev",
     "eras": [2000, 2010],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "main_armament_slot": "art_med_gun_gen2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "artillery_medium_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_2": "cluster_ammo_1",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "M109A5 Doher",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Upgraded in the 1990s",
     "modules": {
      "main_armament_slot": "art_med_gun_gen2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "cluster_ammo_1",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "artillery_medium_ammo_2"
     },
     "note": "155 mm L/39 with Israeli navigation and fire control."
    },
    {
     "name": "Ro’em (Sigma)",
     "eras": [2030],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Entering service from 2024–26",
     "modules": {
      "main_armament_slot": "art_med_gun_gen4",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "laser_guided_ammo_3",
      "special_type_slot_4": "tank_battlestation_4",
      "special_type_slot_5": "multiple_rounds_medium_gen2",
      "ammunition_load_slot": "artillery_medium_ammo_4"
     },
     "note": "Automated 155 mm L/52 turret on a 10×10 truck with a crew of three."
    }
   ]
  },
  {
   "id": "rockets",
   "name": "Rocket artillery",
   "class": "Multiple rocket launcher",
   "variants": [
    {
     "name": "M270 Menatetz",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_rocket_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 1995",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen2",
      "turret_type_slot": "tank_base_tank_turret",
      "reload_type_slot": "eight_missile_pack",
      "ammunition_load_slot": "artillery_medium_ammo_2",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "cluster_ammo_1",
      "special_type_slot_2": "mine_ammo_1",
      "special_type_slot_4": "tank_battlestation_3"
     },
     "note": ""
    },
    {
     "name": "PULS (Lahav)",
     "eras": [2030],
     "design": "medium_tank_rocket_chassis_2",
     "basis": "adapted:M142 HIMARS",
     "status": "Limited service",
     "service": "In service from the early 2020s",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen3",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "eight_missile_pack",
      "special_type_slot_1": "laser_guided_ammo_2",
      "special_type_slot_4": "tank_battlestation_4",
      "ammunition_load_slot": "artillery_medium_ammo_3"
     },
     "note": "Truck-mounted launcher by Elbit."
    }
   ]
  },
  {
   "id": "airdefence",
   "name": "Ground-based air defence",
   "class": "Air defence vehicle",
   "variants": [
    {
     "name": "M163 Machbet",
     "eras": [2000, 2010],
     "design": "medium_tank_aa_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "Upgraded with Stinger from the late 1990s",
     "modules": {
      "main_armament_slot": "spaa_autocannon_2",
      "reload_type_slot": "automatic_loading",
      "turret_type_slot": "tank_base_tank_turret",
      "ammunition_load_slot": "proximity_fuze_autocannon_ammo_1",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "special_type_slot_4": "spaa_optical_guidance_gen2"
     },
     "note": ""
    },
    {
     "name": "MIM-104 Patriot (Yahalom)",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_aa_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1991, retired 2024",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "reload_type_slot": "four_missile_pack",
      "ammunition_load_slot": "spaa_long_range_missiles_2",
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
     "name": "Iron Dome",
     "eras": [2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:NASAM 1",
     "status": "In service",
     "service": "Operational March 2011",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "four_missile_pack",
      "special_type_slot_1": "tank_aux_engine",
      "special_type_slot_2": "tank_aux_engine",
      "special_type_slot_4": "spaa_off_vehicle_radar_gen3",
      "ammunition_load_slot": "spaa_short_range_missiles_3"
     },
     "note": "Short-range rocket interceptor, shown on the nearest launcher vehicle."
    },
    {
     "name": "David’s Sling",
     "eras": [2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:MIM-104 Patriot PAC-3",
     "status": "In service",
     "service": "Operational April 2017",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "four_missile_pack",
      "special_type_slot_1": "tank_aux_engine",
      "special_type_slot_2": "tank_aux_engine",
      "special_type_slot_4": "spaa_off_vehicle_radar_gen3",
      "ammunition_load_slot": "spaa_long_range_missiles_3"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "attackhelo",
   "name": "Attack helicopters",
   "class": "Attack helicopter",
   "variants": [
    {
     "name": "AH-1F Tzefa",
     "eras": [2000, 2010],
     "design": "heavy_tank_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the 1980s, retired 2013",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_layout",
      "helicopter_body_mount_1": "helicopter_multiple_atgm_gen1",
      "nose_gun_type_slot": "helicopter_medium_nose_gun_gen2",
      "armor_type_slot": "helicopter_armor_gen1",
      "engine_type_slot": "helicopter_turbine_engine_gen2",
      "defence_type_slot": "flare_launchers",
      "defence_type_slot_2": "em_lock_detection_system_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "helicopter_body_mount_2": "helicopter_rocket_pod_gen2"
     },
     "note": ""
    },
    {
     "name": "MD 500 Lahatut",
     "eras": [2000],
     "design": "heavy_tank_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1979",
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
     "name": "AH-64A Peten",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1990",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_layout",
      "nose_gun_type_slot": "helicopter_heavy_nose_gun_gen2",
      "armor_type_slot": "helicopter_armor_gen2",
      "engine_type_slot": "helicopter_turbine_engine_gen3",
      "defence_type_slot": "flare_launchers",
      "defence_type_slot_2": "em_lock_detection_system_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "helicopter_body_mount_1": "helicopter_rocket_pod_gen2",
      "helicopter_body_mount_2": "helicopter_rocket_pod_gen2",
      "helicopter_wing_mount_1": "helicopter_multiple_atgm_gen2",
      "helicopter_wing_mount_2": "helicopter_multiple_atgm_gen2"
     },
     "note": ""
    },
    {
     "name": "AH-64D Saraf",
     "eras": [2010, 2020, 2030],
     "design": "heavy_tank_chassis_2",
     "basis": "adapted:AH-64D Apache Longbow",
     "status": "In service",
     "service": "Delivered from April 2005",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_layout",
      "top_mount_type_slot": "mast_mounted_radar",
      "nose_gun_type_slot": "helicopter_heavy_nose_gun_gen2",
      "armor_type_slot": "helicopter_armor_gen2",
      "engine_type_slot": "helicopter_turbine_engine_gen3",
      "defence_type_slot": "flare_launchers",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_3",
      "helicopter_body_mount_1": "helicopter_rocket_pod_gen2",
      "helicopter_body_mount_2": "helicopter_rocket_pod_gen2",
      "helicopter_wing_mount_1": "helicopter_multiple_atgm_gen3",
      "helicopter_wing_mount_2": "helicopter_multiple_atgm_gen3",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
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
     "name": "CH-53 Yas’ur",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from 1969",
     "modules": {
      "chassis_type_slot": "helicopter_heavy_chassis",
      "helicopter_body_layout": "heavy_armed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_heavy_machinegun",
      "helicopter_body_mount_2": "defensive_heavy_machinegun",
      "defence_type_slot_2": "em_lock_detection_system_gen1"
     },
     "note": ""
    },
    {
     "name": "UH-60 Yanshuf",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from 1994",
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
    },
    {
     "name": "CH-53K Pere",
     "eras": [2030],
     "design": "heavy_tank_amphibious_chassis_3",
     "basis": "built",
     "status": "Contracted",
     "service": "Twelve ordered in 2021–2022",
     "modules": {
      "chassis_type_slot": "helicopter_heavy_chassis",
      "helicopter_body_layout": "heavy_armed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen4",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_4",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_heavy_machinegun",
      "helicopter_body_mount_2": "defensive_heavy_machinegun",
      "defence_type_slot_2": "em_lock_detection_system_gen3"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "fighters",
   "name": "Fighters and strike aircraft",
   "class": "Fighter",
   "variants": [
    {
     "name": "A-4N Ayit",
     "eras": [2000, 2010],
     "design": "cv_small_plane_strike_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the 1970s, retired December 2015",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_light_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_1",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2"
     },
     "note": ""
    },
    {
     "name": "F-4E Kurnass 2000",
     "eras": [2000],
     "design": "medium_plane_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1989, retired May 2004",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_light_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_jet_double_1",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_1",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_cas_hardpoint_1"
     },
     "note": ""
    },
    {
     "name": "F-15A/B Baz",
     "eras": [2000, 2010, 2020],
     "design": "medium_plane_fighter_airframe_2",
     "basis": "adapted:F-15A Baz",
     "status": "In service",
     "service": "In service from December 1976",
     "modules": {
      "fixed_main_weapon_slot": "weap_a2a_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_3": "spec_redundant_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_1",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2"
     },
     "note": ""
    },
    {
     "name": "F-15C/D Baz Meshupar",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_plane_fighter_airframe_2",
     "basis": "adapted:F-15C Baz Meshupar",
     "status": "In service",
     "service": "Improved from the late 1990s",
     "modules": {
      "fixed_main_weapon_slot": "weap_a2a_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_3": "spec_redundant_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2"
     },
     "note": ""
    },
    {
     "name": "F-15I Ra’am",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_plane_airframe_2",
     "basis": "built",
     "status": "In service",
     "service": "Delivered from 1998",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_2",
      "special_slot_type_3": "spec_tgp_2",
      "sc_cockpit_slot": "sc_cockpit_tandem"
     },
     "note": "Long-range strike aircraft based on the F-15E."
    },
    {
     "name": "F-15IA",
     "eras": [2030],
     "design": "medium_plane_airframe_2",
     "basis": "adapted:F-15EX Eagle II",
     "status": "Contracted",
     "service": "25 ordered November 2024",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_3",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_med_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_redundant_2",
      "special_slot_type_3": "spec_tgp_2"
     },
     "note": ""
    },
    {
     "name": "F-16A/B Netz",
     "eras": [2000, 2010],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:F-16A Netz",
     "status": "In service",
     "service": "In service from 1980, retired December 2016",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_1",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_tgp_1"
     },
     "note": ""
    },
    {
     "name": "F-16C/D Barak",
     "eras": [2000, 2010, 2020, 2030],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:F-16C Barak II",
     "status": "In service",
     "service": "In service from 1987",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_tgp_2"
     },
     "note": ""
    },
    {
     "name": "F-16I Sufa",
     "eras": [2010, 2020, 2030],
     "design": "small_plane_strike_airframe_2",
     "basis": "built",
     "status": "In service",
     "service": "Delivered from 2004",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_2",
      "special_slot_type_3": "spec_tgp_2",
      "sc_cockpit_slot": "sc_cockpit_tandem"
     },
     "note": "Block 52+ with conformal tanks and Israeli electronics."
    },
    {
     "name": "F-35I Adir",
     "eras": [2020, 2030],
     "design": "medium_plane_airframe_3",
     "basis": "built",
     "status": "In service",
     "service": "Operational December 2017",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_int_mp_light_hardpoint_2",
      "engine_type_slot": "engine_jet_single_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_diamond",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_stealthshape_1",
      "special_slot_type_3": "spec_stealthmats_1",
      "special_slot_type_4": "spec_tgp_2",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "Israeli-modified F-35A. Orders have grown toward 100 aircraft."
    }
   ]
  },
  {
   "id": "support",
   "name": "Patrol, early warning and transport aircraft",
   "class": "Support aircraft",
   "variants": [
    {
     "name": "IAI 1124N Sea Scan",
     "eras": [2000, 2010, 2020],
     "design": "medium_plane_maritime_patrol_airframe_1",
     "basis": "adapted:IAI Sea Scan",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "fixed_main_weapon_slot": "weap_as_hardpoint_1",
      "engine_type_slot": "engine_jet_double_1",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_mad_1",
      "fixed_auxiliary_weapon_slot_1": "weap_as_hardpoint_1"
     },
     "note": ""
    },
    {
     "name": "G550 Eitam",
     "eras": [2010, 2020, 2030],
     "design": "large_plane_awacs_airframe_2",
     "basis": "adapted:EMB 145 AEWC",
     "status": "In service",
     "service": "In service from 2008",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_awacs_1",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_2"
     },
     "note": "Gulfstream early warning aircraft."
    },
    {
     "name": "KC-130H Karnaf",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "adapted:C-130 Hercules",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_quad_1",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_1"
     },
     "note": ""
    },
    {
     "name": "C-130J Shimshon",
     "eras": [2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "adapted:C-130J Super Hercules",
     "status": "In service",
     "service": "Delivered from April 2014",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_quad_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_3": "spec_refuel_1"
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
     "name": "Hermes 450",
     "eras": [2000, 2010, 2020, 2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "adapted:IAI Hunter",
     "status": "In service",
     "service": "In service from the late 1990s",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_1",
      "engine_type_slot": "engine_prop_single_1",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_straight"
     },
     "note": ""
    },
    {
     "name": "Heron 1 Shoval",
     "eras": [2010, 2020, 2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "adapted:RQ-1 Predator",
     "status": "In service",
     "service": "In service from the mid-2000s",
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
     "name": "Heron TP Eitan",
     "eras": [2010, 2020, 2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "adapted:RQ-1 Predator",
     "status": "In service",
     "service": "In service from 2010",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_1",
      "fixed_gun_slot": "spec_recon_2",
      "engine_type_slot": "engine_prop_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight"
     },
     "note": ""
    },
    {
     "name": "Harop",
     "eras": [2010, 2020, 2030],
     "design": "small_plane_suicide_airframe_1",
     "basis": "adapted:Grypas",
     "status": "In service",
     "service": "Shown 2009",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_1",
      "engine_type_slot": "engine_prop_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_2": "spec_recon_2"
     },
     "note": "Loitering munition."
    }
   ]
  },
  {
   "id": "ships",
   "name": "Corvettes and missile boats",
   "class": "Corvette",
   "variants": [
    {
     "name": "Sa’ar 4 class",
     "eras": [2000],
     "design": "corvette_hull_1",
     "basis": "mod",
     "status": "In service",
     "service": "From 1973, withdrawn around the 2000s",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_jet_turbine_power",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_battery_slot": "module_76mm_gun_1",
      "front_1_custom_slot": "module_ciws_2",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_anti_ship_2"
     },
     "note": ""
    },
    {
     "name": "Sa’ar 4.5 class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "corvette_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From 1980",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_jet_turbine_power",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_battery_slot": "module_76mm_gun_1",
      "front_1_custom_slot": "module_ciws_2",
      "rear_1_custom_slot": "module_naval_missile_mount_quad",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2"
     },
     "note": ""
    },
    {
     "name": "Sa’ar 5 class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "corvette_hull_3",
     "basis": "built",
     "status": "In service",
     "service": "From 1994",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2",
      "fixed_ship_battery_slot": "module_76mm_gun_1",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_light_surface_jet_turbine_power2",
      "front_1_custom_slot": "module_ciws_2",
      "rear_1_custom_slot": "module_light_helipad_1"
     },
     "note": "1,200-tonne corvettes, later upgraded with Barak 8."
    },
    {
     "name": "Sa’ar 6 class",
     "eras": [2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "Lead ship delivered December 2020",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_4",
      "fixed_ship_battery_slot": "module_76mm_gun_3",
      "fixed_ship_auxillary_slot": "module_naval_vls_cells_32",
      "fixed_ship_radar_slot": "module_radar_5",
      "fixed_ship_fire_control_system_slot": "module_advanced_integrated_missile_radar_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_3",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_light_helipad_1"
     },
     "note": "Built to protect offshore gas fields, with C-Dome and Barak missiles."
    }
   ]
  },
  {
   "id": "subs",
   "name": "Submarines",
   "class": "Submarine",
   "variants": [
    {
     "name": "Dolphin class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "attack_submarine_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From 1999",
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
     "name": "Dolphin 2 class",
     "eras": [2020, 2030],
     "design": "attack_submarine_hull_3",
     "basis": "adapted:Type 212 Class",
     "status": "In service",
     "service": "From 2014",
     "modules": {
      "fixed_ship_engine_slot": "module_sub_diesel_electric_power2",
      "fixed_ship_radar_slot": "module_sonar_4",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_2",
      "fixed_ship_auxillary_slot_2": "module_sub_esm_1",
      "fixed_ship_auxillary_slot_1": "module_minelaying",
      "fixed_ship_auxillary_slot": "module_torpedoes_2",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_2"
     },
     "note": "Lengthened with air-independent propulsion."
    }
   ]
  },
  {
   "id": "missiles",
   "name": "Infantry missiles",
   "class": "Portable missile",
   "variants": [
    {
     "name": "M47 Dragon",
     "eras": [2000],
     "design": "Anti_tank_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the 1970s",
     "modules": {},
     "note": ""
    },
    {
     "name": "Spike-LR",
     "eras": [2010, 2020, 2030],
     "design": "Anti_tank_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the late 1990s",
     "modules": {},
     "note": ""
    },
    {
     "name": "FIM-92 Stinger",
     "eras": [2000, 2010, 2020],
     "design": "Anti_Air_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the 1990s",
     "modules": {},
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
     "name": "Sholef",
     "eras": [2000],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "adapted:M109A5 Doher",
     "status": "Prototype",
     "service": "Two prototypes from the mid-1980s, not adopted",
     "modules": {
      "main_armament_slot": "art_med_gun_gen3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "cluster_ammo_1",
      "special_type_slot_4": "tank_battlestation_3",
      "ammunition_load_slot": "artillery_medium_ammo_3"
     },
     "note": "Automated 155 mm howitzer on a Merkava hull."
    },
    {
     "name": "Sabra Mk I",
     "eras": [2000, 2010],
     "design": "medium_tank_chassis_1",
     "basis": "adapted:M60T Sabra",
     "status": "Export only",
     "service": "Shown in the late 1990s, sold to Turkey as the M60T",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "reactive_armor_gen2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "ammunition_load_slot": "anti_armor_main_ammo_2"
     },
     "note": "M60 upgrade with the Merkava's 120 mm gun."
    },
    {
     "name": "Carmel",
     "eras": [2020, 2030],
     "design": "medium_tank_flame_chassis_3",
     "basis": "adapted:Puma",
     "status": "Prototype",
     "service": "Technology programme shown August 2019",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "secondary_armament_slot": "afv_atgm_gen2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "hardkill_system_gen1",
      "special_type_slot_2": "afv_mine_protection",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_4",
      "ammunition_load_slot": "mixed_autocannon_ammo_1"
     },
     "note": "Two-crew vehicle demonstrator with heavy automation."
    }
   ]
  },
  {
   "id": "proto-air",
   "name": "Aircraft",
   "class": "Cancelled or prototype",
   "variants": [
    {
     "name": "IAI Lavi",
     "eras": [2000],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:F-16C Barak II",
     "status": "Cancelled",
     "service": "First flight December 1986, cancelled August 1987",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta_canard",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_tgp_2"
     },
     "note": "Canard-delta fighter stopped because of cost and American pressure."
    }
   ]
  }
 ],
 "sources": [
  {
   "title": "Israel MOD: Approval of F-35 and F-15IA squadrons",
   "url": "https://mod.gov.il/en/press-releases/press-room/idf-to-receive-two-new-fighter-squadrons-ministerial-procurement-committee-approves-acquisition-of-f-35-and-f-15ia-squadrons"
  }
 ]
});
