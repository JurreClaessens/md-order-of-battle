Archive.addNation({
 "id": "ukraine",
 "tag": "UKR",
 "name": "Ukraine",
 "summary": "A Soviet inheritance cut down to brigades, then rebuilt in combat from 2014 with Western equipment added after 2022.",
 "divisions": [
  {
   "id": "30th-mechanised-division-mechanised-regiment-2000",
   "type": "Mechanised infantry",
   "era": 2000,
   "name": "30th Mechanised Division: Mechanised Regiment",
   "designation": "8th Army Corps, Novohrad-Volynskyi",
   "role": "Mechanised defence",
   "status": "In service",
   "targetWidth": 66,
   "columns": [
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Mechanised battalion 3",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Tank battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "The full division uses two of this template. Soviet-pattern division before its conversion to a brigade in 2004. Regiment numbers are left out because sources for 2000 disagree."
  },
  {
   "id": "30th-mechanised-division-tank-regiment-2000",
   "type": "Mechanised infantry",
   "era": 2000,
   "name": "30th Mechanised Division: Tank Regiment",
   "designation": "8th Army Corps, Novohrad-Volynskyi",
   "role": "Mechanised defence",
   "status": "In service",
   "targetWidth": 66,
   "columns": [
    {
     "label": "Tank battalion 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Tank battalion 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Tank battalion 3",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Soviet-pattern division before its conversion to a brigade in 2004. Regiment numbers are left out because sources for 2000 disagree."
  },
  {
   "id": "30th-mechanised-division-division-troops-2000",
   "type": "Mechanised infantry",
   "era": 2000,
   "name": "30th Mechanised Division: Division troops",
   "designation": "8th Army Corps, Novohrad-Volynskyi",
   "role": "Mechanised defence",
   "status": "In service",
   "targetWidth": 48,
   "columns": [
    {
     "label": "Self-propelled artillery 1",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    },
    {
     "label": "Self-propelled artillery 2",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    },
    {
     "label": "Rocket artillery",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    },
    {
     "label": "Air defence",
     "battalions": ["SP_AA_Bat", "SP_AA_Bat", "SP_AA_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "One of the templates that make up the full division. Soviet-pattern division before its conversion to a brigade in 2004. Regiment numbers are left out because sources for 2000 disagree."
  },
  {
   "id": "1st-airmobile-division-airmobile-brigade-2000",
   "type": "Airmobile",
   "era": 2000,
   "name": "1st Airmobile Division: Airmobile Brigade",
   "designation": "Airmobile Forces, Bolhrad and Zhytomyr",
   "role": "Air assault",
   "status": "In service",
   "targetWidth": 50,
   "columns": [
    {
     "label": "Airborne battalion 1",
     "battalions": ["Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "Airborne battalion 2",
     "battalions": ["Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat"]
    },
    {
     "label": "Airborne battalion 3",
     "battalions": ["Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat"]
    },
    {
     "label": "Towed artillery battalion",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "medical_company"],
   "note": "The full division uses two of this template. The division has one more towed artillery battalion, which you can add to one of its templates as an extra column. Short-lived divisional headquarters over the airmobile brigades, dissolved in the early 2000s."
  },
  {
   "id": "17th-tank-division-tank-regiment-2000",
   "type": "Armoured",
   "era": 2000,
   "name": "17th Tank Division: Tank Regiment",
   "designation": "Tank division at Kryvyi Rih",
   "role": "Armoured counter-attack",
   "status": "In service",
   "targetWidth": 67,
   "columns": [
    {
     "label": "Tank battalion 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Tank battalion 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Tank battalion 3",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Arm_HQ_Comp"],
   "note": "The full division uses two of this template. Soviet-pattern division, reduced to a brigade in the early 2000s."
  },
  {
   "id": "17th-tank-division-mechanised-regiment-2000",
   "type": "Armoured",
   "era": 2000,
   "name": "17th Tank Division: Mechanised Regiment",
   "designation": "Tank division at Kryvyi Rih",
   "role": "Armoured counter-attack",
   "status": "In service",
   "targetWidth": 67,
   "columns": [
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion 3",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"]
    },
    {
     "label": "Tank battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Self-propelled artillery battalion",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Arm_HQ_Comp"],
   "note": "One of the templates that make up the full division. Soviet-pattern division, reduced to a brigade in the early 2000s."
  },
  {
   "id": "17th-tank-division-division-troops-2000",
   "type": "Armoured",
   "era": 2000,
   "name": "17th Tank Division: Division troops",
   "designation": "Tank division at Kryvyi Rih",
   "role": "Armoured counter-attack",
   "status": "In service",
   "targetWidth": 61,
   "columns": [
    {
     "label": "Self-propelled artillery 1",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    },
    {
     "label": "Self-propelled artillery 2",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    },
    {
     "label": "Self-propelled artillery 3",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    },
    {
     "label": "Rocket artillery",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    },
    {
     "label": "Air defence",
     "battalions": ["SP_AA_Bat", "SP_AA_Bat", "SP_AA_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Arm_HQ_Comp"],
   "note": "One of the templates that make up the full division. Soviet-pattern division, reduced to a brigade in the early 2000s."
  },
  {
   "id": "128th-mountain-brigade-2000",
   "type": "Mountain",
   "era": 2000,
   "name": "128th Mountain Brigade",
   "designation": "Transcarpathian mountain unit",
   "role": "Mountain and defensive combat",
   "status": "In service",
   "targetWidth": 74,
   "columns": [
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Mech_Recce_Comp"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion 3",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Tank battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_R_arty_battery"]
    },
    {
     "label": "Artillery and rockets",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "A mechanised formation until it became a mountain brigade in the 2000s and 2010s. It carried the name assault from 2015. There is room for 7 of the 9 artillery and air defence batteries, in the artillery column and in regiment support."
  },
  {
   "id": "25th-airborne-brigade-2000",
   "type": "Airborne",
   "era": 2000,
   "name": "25th Airborne Brigade",
   "designation": "Parachute brigade at Hvardiiske",
   "role": "Rapid reaction",
   "status": "In service",
   "targetWidth": 62,
   "columns": [
    {
     "label": "Airborne battalion 1",
     "battalions": ["Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Airborne battalion 2",
     "battalions": ["Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat"]
    },
    {
     "label": "Parachute battalion",
     "battalions": ["Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    },
    {
     "label": "Towed artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Ukraine’s main parachute formation, using BMD vehicles."
  },
  {
   "id": "1st-naval-infantry-battalion-group-2000",
   "type": "Naval infantry",
   "era": 2000,
   "name": "1st Naval Infantry Battalion Group",
   "designation": "Marines based in Crimea",
   "role": "Coastal defence",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Naval Infantry",
     "battalions": ["Mech_Marine_Bat", "Mech_Marine_Bat", "Mech_Marine_Bat"]
    },
    {
     "label": "Artillery",
     "battalions": ["SP_Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "Special_naval_assault_team_Comp"],
   "note": "The naval infantry was only one or two battalions after 1998."
  },
  {
   "id": "36th-coastal-defence-brigade-2000",
   "type": "Coastal defence",
   "era": 2000,
   "name": "36th Coastal Defence Brigade",
   "designation": "Mechanised brigade in Crimea",
   "role": "Coastal defence",
   "status": "In service",
   "targetWidth": 72,
   "columns": [
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Mechanised battalion 3",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Tank battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_R_arty_battery"]
    },
    {
     "label": "Artillery and air defence",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_AA_Bat"],
     "regimental": ["SP_AA_Battery"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "The unit joined the navy in the 2000s. The 2000 entry shows its army forerunner. There is room for 9 of the 12 artillery and air defence batteries, in the artillery column and in regiment support."
  },
  {
   "id": "interior-troops-brigade-2000",
   "type": "Interior troops",
   "era": 2000,
   "name": "Interior Troops Brigade",
   "designation": "Ministry of Internal Affairs",
   "role": "Internal security",
   "status": "In service",
   "targetWidth": 40,
   "columns": [
    {
     "label": "Rifle Battalion 1",
     "battalions": ["Mot_Militia_Bat", "Mot_Militia_Bat", "Mot_Militia_Bat"]
    },
    {
     "label": "Rifle Battalion 2",
     "battalions": ["Mot_Militia_Bat", "Mot_Militia_Bat", "Mot_Militia_Bat"]
    },
    {
     "label": "Rifle Battalion 3",
     "battalions": ["Mot_Militia_Bat", "Mot_Militia_Bat", "Mot_Militia_Bat"]
    }
   ],
   "support": ["communications_company", "military_police_attachment", "logistics_company"],
   "note": "Light forces disbanded in 2014 when the National Guard was formed."
  },
  {
   "id": "3rd-special-purpose-unit-2000",
   "type": "Special operations",
   "era": 2000,
   "name": "3rd Special Purpose Unit",
   "designation": "Kropyvnytskyi",
   "role": "Special reconnaissance",
   "status": "In service",
   "targetWidth": 35,
   "columns": [
    {
     "label": "Special Purpose Battalion 1",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    },
    {
     "label": "Special Purpose Battalion 2",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Called a brigade or a regiment at different times."
  },
  {
   "id": "44th-artillery-brigade-2000",
   "type": "Artillery",
   "era": 2000,
   "name": "44th Artillery Brigade",
   "designation": "Operational artillery brigade",
   "role": "Heavy fire support",
   "status": "In service",
   "targetWidth": 49,
   "columns": [
    {
     "label": "Anti-Tank Battalion",
     "battalions": ["AT_Inf_Bat", "AT_Inf_Bat", "AT_Inf_Bat"]
    },
    {
     "label": "Towed artillery 1",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Towed artillery 2",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Towed artillery 3",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Self-propelled artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["logistics_company", "combat_maintenance_company", "communications_company"],
   "note": "Formed in 2014. Earlier years show comparable corps artillery brigades."
  },
  {
   "id": "30th-separate-mechanised-brigade-2010",
   "type": "Mechanised infantry",
   "era": 2010,
   "name": "30th Separate Mechanised Brigade",
   "designation": "8th Army Corps",
   "role": "Mechanised defence",
   "status": "In service",
   "targetWidth": 72,
   "columns": [
    {
     "label": "Mechanised Battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Mechanised Battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Mechanised Battalion 3",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Tank Battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_R_arty_battery"]
    },
    {
     "label": "Artillery and air defence",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_AA_Bat"],
     "regimental": ["SP_AA_Battery"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Peacetime brigade with three mechanised battalions and one tank battalion. Actual manning was well below establishment. There is room for 9 of the 12 artillery and air defence batteries, in the artillery column and in regiment support."
  },
  {
   "id": "95th-separate-airmobile-brigade-2010",
   "type": "Airmobile",
   "era": 2010,
   "name": "95th Separate Airmobile Brigade",
   "designation": "Zhytomyr",
   "role": "Rapid reaction",
   "status": "In service",
   "targetWidth": 38,
   "columns": [
    {
     "label": "Airmobile Battalion 1",
     "battalions": ["Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Airmobile Battalion 2",
     "battalions": ["Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat"]
    },
    {
     "label": "Artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "medical_company", "pathfinder_company"],
   "note": "Two manoeuvre battalions on BTR-80 with towed howitzers."
  },
  {
   "id": "1st-separate-tank-brigade-2010",
   "type": "Armoured",
   "era": 2010,
   "name": "1st Separate Tank Brigade",
   "designation": "Tank brigade at Honcharivske",
   "role": "Armoured counter-attack",
   "status": "In service",
   "targetWidth": 72,
   "columns": [
    {
     "label": "Tank battalion 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Tank battalion 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Tank battalion 3",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_R_arty_battery"]
    },
    {
     "label": "Artillery and air defence",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_AA_Bat"],
     "regimental": ["SP_AA_Battery"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Three tank battalions and a mechanised battalion. There is room for 9 of the 12 artillery and air defence batteries, in the artillery column and in regiment support."
  },
  {
   "id": "128th-mountain-brigade-2010",
   "type": "Mountain",
   "era": 2010,
   "name": "128th Mountain Brigade",
   "designation": "Transcarpathian mountain unit",
   "role": "Mountain and defensive combat",
   "status": "In service",
   "targetWidth": 74,
   "columns": [
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Mech_Recce_Comp"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion 3",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Tank battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_R_arty_battery"]
    },
    {
     "label": "Artillery and rockets",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "A mechanised formation until it became a mountain brigade in the 2000s and 2010s. It carried the name assault from 2015. There is room for 7 of the 9 artillery and air defence batteries, in the artillery column and in regiment support."
  },
  {
   "id": "25th-airborne-brigade-2010",
   "type": "Airborne",
   "era": 2010,
   "name": "25th Airborne Brigade",
   "designation": "Parachute brigade at Hvardiiske",
   "role": "Rapid reaction",
   "status": "In service",
   "targetWidth": 62,
   "columns": [
    {
     "label": "Airborne battalion 1",
     "battalions": ["Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Airborne battalion 2",
     "battalions": ["Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat"]
    },
    {
     "label": "Parachute battalion",
     "battalions": ["Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    },
    {
     "label": "Towed artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Ukraine’s main parachute formation, using BMD vehicles."
  },
  {
   "id": "1st-naval-infantry-battalion-group-2010",
   "type": "Naval infantry",
   "era": 2010,
   "name": "1st Naval Infantry Battalion Group",
   "designation": "Marines based in Crimea",
   "role": "Coastal defence",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Naval Infantry",
     "battalions": ["Mech_Marine_Bat", "Mech_Marine_Bat", "Mech_Marine_Bat"]
    },
    {
     "label": "Artillery",
     "battalions": ["SP_Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "Special_naval_assault_team_Comp"],
   "note": "The naval infantry was only one or two battalions after 1998."
  },
  {
   "id": "36th-coastal-defence-brigade-2010",
   "type": "Coastal defence",
   "era": 2010,
   "name": "36th Coastal Defence Brigade",
   "designation": "Mechanised brigade in Crimea",
   "role": "Coastal defence",
   "status": "In service",
   "targetWidth": 72,
   "columns": [
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Mechanised battalion 3",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Tank battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_R_arty_battery"]
    },
    {
     "label": "Artillery and air defence",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_AA_Bat"],
     "regimental": ["SP_AA_Battery"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "The unit joined the navy in the 2000s. The 2000 entry shows its army forerunner. There is room for 9 of the 12 artillery and air defence batteries, in the artillery column and in regiment support."
  },
  {
   "id": "interior-troops-brigade-2010",
   "type": "Interior troops",
   "era": 2010,
   "name": "Interior Troops Brigade",
   "designation": "Ministry of Internal Affairs",
   "role": "Internal security",
   "status": "In service",
   "targetWidth": 40,
   "columns": [
    {
     "label": "Rifle Battalion 1",
     "battalions": ["Mot_Militia_Bat", "Mot_Militia_Bat", "Mot_Militia_Bat"]
    },
    {
     "label": "Rifle Battalion 2",
     "battalions": ["Mot_Militia_Bat", "Mot_Militia_Bat", "Mot_Militia_Bat"]
    },
    {
     "label": "Rifle Battalion 3",
     "battalions": ["Mot_Militia_Bat", "Mot_Militia_Bat", "Mot_Militia_Bat"]
    }
   ],
   "support": ["communications_company", "military_police_attachment", "logistics_company"],
   "note": "Light forces disbanded in 2014 when the National Guard was formed."
  },
  {
   "id": "3rd-special-purpose-unit-2010",
   "type": "Special operations",
   "era": 2010,
   "name": "3rd Special Purpose Unit",
   "designation": "Kropyvnytskyi",
   "role": "Special reconnaissance",
   "status": "In service",
   "targetWidth": 35,
   "columns": [
    {
     "label": "Special Purpose Battalion 1",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    },
    {
     "label": "Special Purpose Battalion 2",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Called a brigade or a regiment at different times."
  },
  {
   "id": "44th-artillery-brigade-2010",
   "type": "Artillery",
   "era": 2010,
   "name": "44th Artillery Brigade",
   "designation": "Operational artillery brigade",
   "role": "Heavy fire support",
   "status": "In service",
   "targetWidth": 49,
   "columns": [
    {
     "label": "Anti-Tank Battalion",
     "battalions": ["AT_Inf_Bat", "AT_Inf_Bat", "AT_Inf_Bat"]
    },
    {
     "label": "Towed artillery 1",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Towed artillery 2",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Towed artillery 3",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Self-propelled artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["logistics_company", "combat_maintenance_company", "communications_company"],
   "note": "Formed in 2014. Earlier years show comparable corps artillery brigades."
  },
  {
   "id": "93rd-mechanised-brigade-kholodnyi-yar-2020",
   "type": "Mechanised infantry",
   "era": 2020,
   "name": "93rd Mechanised Brigade Kholodnyi Yar",
   "designation": "Operational Command East",
   "role": "Mechanised defence",
   "status": "In service",
   "targetWidth": 69,
   "columns": [
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Mechanised battalion 3",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Tank battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Motorised Infantry Battalion",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["SP_R_arty_battery"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp", "Sniper_company", "medical_company"],
   "note": "Post-2014 standard: three mechanised battalions, one tank battalion, a motorised battalion formed from volunteers and a strong artillery group. All five columns hold combat battalions, so the artillery sits in regiment support. It has room for 3 of the 12 artillery and air defence batteries."
  },
  {
   "id": "95th-air-assault-brigade-2020",
   "type": "Air assault",
   "era": 2020,
   "name": "95th Air Assault Brigade",
   "designation": "Air Assault Forces",
   "role": "Elite counter-attack",
   "status": "In service",
   "targetWidth": 66,
   "columns": [
    {
     "label": "Air Assault Battalion 1",
     "battalions": ["Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Air Assault Battalion 2",
     "battalions": ["Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Air Assault Battalion 3",
     "battalions": ["Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat", "Mech_Air_Inf_Bat"]
    },
    {
     "label": "Tank Company",
     "battalions": ["armor_Bat"]
    },
    {
     "label": "Self-propelled artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp", "Sniper_company", "medical_company"],
   "note": "Expanded after 2014 with a third battalion, a tank company and self-propelled guns. The artillery batteries that do not fit in a column sit in regiment support."
  },
  {
   "id": "1st-separate-tank-brigade-2020",
   "type": "Armoured",
   "era": 2020,
   "name": "1st Separate Tank Brigade",
   "designation": "Tank brigade at Honcharivske",
   "role": "Armoured counter-attack",
   "status": "In service",
   "targetWidth": 72,
   "columns": [
    {
     "label": "Tank battalion 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Tank battalion 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Tank battalion 3",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_R_arty_battery"]
    },
    {
     "label": "Artillery and air defence",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_AA_Bat"],
     "regimental": ["SP_AA_Battery"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Three tank battalions and a mechanised battalion. There is room for 9 of the 12 artillery and air defence batteries, in the artillery column and in regiment support."
  },
  {
   "id": "128th-mountain-brigade-2020",
   "type": "Mountain",
   "era": 2020,
   "name": "128th Mountain Brigade",
   "designation": "Transcarpathian mountain unit",
   "role": "Mountain and defensive combat",
   "status": "In service",
   "targetWidth": 74,
   "columns": [
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Mech_Recce_Comp"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion 3",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Tank battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_R_arty_battery"]
    },
    {
     "label": "Artillery and rockets",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "A mechanised formation until it became a mountain brigade in the 2000s and 2010s. It carried the name assault from 2015. There is room for 7 of the 9 artillery and air defence batteries, in the artillery column and in regiment support."
  },
  {
   "id": "56th-motorised-brigade-2020",
   "type": "Motorised infantry",
   "era": 2020,
   "name": "56th Motorised Brigade",
   "designation": "Formed from volunteer battalions",
   "role": "Line holding",
   "status": "In service",
   "targetWidth": 62,
   "columns": [
    {
     "label": "Motorised Infantry Battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Motorised Infantry Battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Motorised Infantry Battalion 3",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    },
    {
     "label": "Tank Company",
     "battalions": ["armor_Bat"]
    },
    {
     "label": "Towed artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "Lighter brigades raised after 2014. The artillery batteries that do not fit in a column sit in regiment support."
  },
  {
   "id": "25th-airborne-brigade-2020",
   "type": "Airborne",
   "era": 2020,
   "name": "25th Airborne Brigade",
   "designation": "Parachute brigade at Hvardiiske",
   "role": "Rapid reaction",
   "status": "In service",
   "targetWidth": 62,
   "columns": [
    {
     "label": "Airborne battalion 1",
     "battalions": ["Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Airborne battalion 2",
     "battalions": ["Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat"]
    },
    {
     "label": "Parachute battalion",
     "battalions": ["Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    },
    {
     "label": "Towed artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Ukraine’s main parachute formation, using BMD vehicles."
  },
  {
   "id": "36th-marine-brigade-2020",
   "type": "Naval infantry",
   "era": 2020,
   "name": "36th Marine Brigade",
   "designation": "Marine Corps brigade",
   "role": "Coastal defence and assault",
   "status": "In service",
   "targetWidth": 75,
   "columns": [
    {
     "label": "Marine Battalion 1",
     "battalions": ["Mech_Marine_Bat", "Mech_Marine_Bat", "Mech_Marine_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "Marine Battalion 2",
     "battalions": ["Mech_Marine_Bat", "Mech_Marine_Bat", "Mech_Marine_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Marine Battalion 3",
     "battalions": ["Mech_Marine_Bat", "Mech_Marine_Bat", "Mech_Marine_Bat"],
     "regimental": ["SP_R_arty_battery"]
    },
    {
     "label": "Tank Battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Artillery and rockets",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp"],
   "note": "Re-formed after the loss of Crimea. It lost heavily at Mariupol in 2022. There is room for 8 of the 9 artillery and air defence batteries, in the artillery column and in regiment support."
  },
  {
   "id": "61st-j-ger-brigade-2020",
   "type": "Jäger",
   "era": 2020,
   "name": "61st Jäger Brigade",
   "designation": "Forest and light terrain infantry",
   "role": "Woodland defence",
   "status": "In service",
   "targetWidth": 55,
   "columns": [
    {
     "label": "Jäger Battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Jäger Battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Jäger Battalion 3",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Tank Company",
     "battalions": ["armor_Bat"]
    },
    {
     "label": "Artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company", "Drone_Recce_Comp"],
   "note": "The first jäger brigade: light infantry for forests and difficult terrain, carried in trucks."
  },
  {
   "id": "territorial-defence-brigade-2020",
   "type": "Territorial defence",
   "era": 2020,
   "name": "Territorial Defence Brigade",
   "designation": "One or more per region",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 49,
   "columns": [
    {
     "label": "Territorial Battalion 1",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Territorial Battalion 2",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Territorial Battalion 3",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Territorial Battalion 4",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Territorial Battalion 5",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "logistics_company", "communications_company"],
   "note": "A reserve cadre in 2020 and a separate branch since January 2022."
  },
  {
   "id": "4th-rapid-reaction-brigade-2020",
   "type": "National Guard",
   "era": 2020,
   "name": "4th Rapid Reaction Brigade",
   "designation": "National Guard operational brigade",
   "role": "Rapid reaction",
   "status": "In service",
   "targetWidth": 53,
   "columns": [
    {
     "label": "Operational Battalion 1",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"]
    },
    {
     "label": "Operational Battalion 2",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"]
    },
    {
     "label": "Tank Battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"]
    },
    {
     "label": "Artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Drone_Recce_Comp"],
   "note": "Created in 2016 to NATO standards."
  },
  {
   "id": "3rd-special-purpose-unit-2020",
   "type": "Special operations",
   "era": 2020,
   "name": "3rd Special Purpose Unit",
   "designation": "Kropyvnytskyi",
   "role": "Special reconnaissance",
   "status": "In service",
   "targetWidth": 35,
   "columns": [
    {
     "label": "Special Purpose Battalion 1",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    },
    {
     "label": "Special Purpose Battalion 2",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Called a brigade or a regiment at different times."
  },
  {
   "id": "44th-artillery-brigade-2020",
   "type": "Artillery",
   "era": 2020,
   "name": "44th Artillery Brigade",
   "designation": "Operational artillery brigade",
   "role": "Heavy fire support",
   "status": "In service",
   "targetWidth": 49,
   "columns": [
    {
     "label": "Anti-Tank Battalion",
     "battalions": ["AT_Inf_Bat", "AT_Inf_Bat", "AT_Inf_Bat"]
    },
    {
     "label": "Towed artillery 1",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Towed artillery 2",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Towed artillery 3",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Self-propelled artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["logistics_company", "combat_maintenance_company", "communications_company"],
   "note": "Formed in 2014. Earlier years show comparable corps artillery brigades."
  },
  {
   "id": "47th-mechanised-brigade-magura-2030",
   "type": "Mechanised infantry",
   "era": 2030,
   "name": "47th Mechanised Brigade Magura",
   "designation": "Western-equipped mechanised brigade",
   "role": "Mechanised counter-attack",
   "status": "Projected",
   "targetWidth": 78,
   "columns": [
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Mechanised battalion 3",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Tank battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Motorised battalions (2)",
     "battalions": ["Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat", "Hvy_Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company", "SP_arty_battery"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp", "Sniper_company", "medical_company"],
   "note": "Projects the wartime structure of a brigade built around M2A2 Bradleys and M109 howitzers. Post-war force structure is undecided. Motorised battalions share one column, with 5 of 6 companies shown. All five columns hold combat battalions, so the artillery sits in regiment support. It has room for 3 of the 9 artillery and air defence batteries. The motorised battalions ride in MRAPs such as the Kozak-2M1 and MaxxPro."
  },
  {
   "id": "80th-air-assault-brigade-2030",
   "type": "Air assault",
   "era": 2030,
   "name": "80th Air Assault Brigade",
   "designation": "Air Assault Forces",
   "role": "Elite counter-attack",
   "status": "Projected",
   "targetWidth": 66,
   "columns": [
    {
     "label": "Air Assault Battalion 1",
     "battalions": ["Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Air Assault Battalion 2",
     "battalions": ["Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Air Assault Battalion 3",
     "battalions": ["Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat"]
    },
    {
     "label": "Tank Company",
     "battalions": ["armor_Bat"]
    },
    {
     "label": "Self-propelled artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp", "Sniper_company"],
   "note": "Fights mostly as wheeled assault infantry. The artillery batteries that do not fit in a column sit in regiment support."
  },
  {
   "id": "3rd-assault-brigade-2030",
   "type": "Assault",
   "era": 2030,
   "name": "3rd Assault Brigade",
   "designation": "3rd Army Corps",
   "role": "Assault infantry",
   "status": "Projected",
   "targetWidth": 78,
   "columns": [
    {
     "label": "Assault Battalion 1",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Assault Battalion 2",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Assault Battalion 3",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Mechanised battalions (2)",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_AA_Battery", "SP_arty_battery"]
    },
    {
     "label": "Tank battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_arty_battery"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp", "Sniper_company", "medical_company"],
   "note": "Became the core of a corps in the 2025 reform. Drone reconnaissance is mapped to the drone support company. Mechanised battalions share one column, with 5 of 6 companies shown. All five columns hold combat battalions, so the artillery sits in regiment support. It has room for 4 of the 6 artillery and air defence batteries."
  },
  {
   "id": "1st-heavy-mechanised-brigade-2030",
   "type": "Heavy mechanised",
   "era": 2030,
   "name": "1st Heavy Mechanised Brigade",
   "designation": "Tank brigade reorganised from 2025",
   "role": "Heavy counter-attack",
   "status": "Projected",
   "targetWidth": 75,
   "columns": [
    {
     "label": "Tank Battalion 1",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["armor_Recce_Comp"]
    },
    {
     "label": "Tank Battalion 2",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Mechanised Battalion 1",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Mechanised Battalion 2",
     "battalions": ["Arm_Inf_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Motorised battalions (2)",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["drone_tactical_company", "SP_R_arty_battery"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp"],
   "note": "Two tank, two mechanised and two rifle battalions. Motorised battalions share one column, with 5 of 6 companies shown. All five columns hold combat battalions, so the artillery sits in regiment support. It has room for 3 of the 12 artillery and air defence batteries."
  },
  {
   "id": "128th-mountain-brigade-2030",
   "type": "Mountain",
   "era": 2030,
   "name": "128th Mountain Brigade",
   "designation": "Transcarpathian mountain unit",
   "role": "Mountain and defensive combat",
   "status": "Projected",
   "targetWidth": 74,
   "columns": [
    {
     "label": "Mechanised battalion 1",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Mech_Recce_Comp"]
    },
    {
     "label": "Mechanised battalion 2",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Mechanised battalion 3",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Tank battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_R_arty_battery"]
    },
    {
     "label": "Artillery and rockets",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company"],
   "note": "A mechanised formation until it became a mountain brigade in the 2000s and 2010s. It carried the name assault from 2015. There is room for 7 of the 9 artillery and air defence batteries, in the artillery column and in regiment support."
  },
  {
   "id": "infantry-brigade-2030",
   "type": "Infantry",
   "era": 2030,
   "name": "Infantry Brigade",
   "designation": "Defensive infantry brigade",
   "role": "Line holding",
   "status": "Projected",
   "targetWidth": 46,
   "columns": [
    {
     "label": "Infantry Battalion 1",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Infantry Battalion 2",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Infantry Battalion 3",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Infantry Battalion 4",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Tank Company",
     "battalions": ["armor_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company", "Drone_Recce_Comp"],
   "note": "Generic layout for brigades raised since 2022. All five columns hold combat battalions, so the artillery sits in regiment support."
  },
  {
   "id": "25th-airborne-brigade-2030",
   "type": "Airborne",
   "era": 2030,
   "name": "25th Airborne Brigade",
   "designation": "Parachute brigade at Hvardiiske",
   "role": "Rapid reaction",
   "status": "Projected",
   "targetWidth": 62,
   "columns": [
    {
     "label": "Airborne battalion 1",
     "battalions": ["Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat"],
     "regimental": ["SP_AA_Battery"]
    },
    {
     "label": "Airborne battalion 2",
     "battalions": ["Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat", "Arm_Air_Inf_Bat"]
    },
    {
     "label": "Parachute battalion",
     "battalions": ["Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat"]
    },
    {
     "label": "Self-propelled artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    },
    {
     "label": "Towed artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Ukraine’s main parachute formation, using BMD vehicles."
  },
  {
   "id": "36th-marine-brigade-2030",
   "type": "Naval infantry",
   "era": 2030,
   "name": "36th Marine Brigade",
   "designation": "Marine Corps brigade",
   "role": "Coastal defence and assault",
   "status": "Projected",
   "targetWidth": 75,
   "columns": [
    {
     "label": "Marine Battalion 1",
     "battalions": ["Mech_Marine_Bat", "Mech_Marine_Bat", "Mech_Marine_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "Marine Battalion 2",
     "battalions": ["Mech_Marine_Bat", "Mech_Marine_Bat", "Mech_Marine_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Marine Battalion 3",
     "battalions": ["Mech_Marine_Bat", "Mech_Marine_Bat", "Mech_Marine_Bat"],
     "regimental": ["SP_R_arty_battery"]
    },
    {
     "label": "Tank Battalion",
     "battalions": ["armor_Bat", "armor_Bat", "armor_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Artillery and rockets",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp"],
   "note": "Re-formed after the loss of Crimea. It lost heavily at Mariupol in 2022. There is room for 8 of the 9 artillery and air defence batteries, in the artillery column and in regiment support."
  },
  {
   "id": "68th-airmobile-brigade-2030",
   "type": "Airmobile",
   "era": 2030,
   "name": "68th Airmobile Brigade",
   "designation": "Air Assault Forces",
   "role": "Woodland defence",
   "status": "Projected",
   "targetWidth": 55,
   "columns": [
    {
     "label": "Airmobile Battalion 1",
     "battalions": ["Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Airmobile Battalion 2",
     "battalions": ["Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Airmobile Battalion 3",
     "battalions": ["Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "Tank Company",
     "battalions": ["armor_Bat"]
    },
    {
     "label": "Artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company", "Drone_Recce_Comp"],
   "note": "A jäger brigade from 2022, transferred to the Air Assault Forces in February 2026. Rides in MaxxPro and Humvee vehicles. The game has no airborne battalion with IMVs, so these stay Motorized Airborne Infantry."
  },
  {
   "id": "territorial-defence-brigade-2030",
   "type": "Territorial defence",
   "era": 2030,
   "name": "Territorial Defence Brigade",
   "designation": "One or more per region",
   "role": "Local defence",
   "status": "Projected",
   "targetWidth": 49,
   "columns": [
    {
     "label": "Territorial Battalion 1",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Territorial Battalion 2",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Territorial Battalion 3",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Territorial Battalion 4",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Territorial Battalion 5",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "logistics_company", "communications_company"],
   "note": "A reserve cadre in 2020 and a separate branch since January 2022."
  },
  {
   "id": "13th-khartiia-brigade-2030",
   "type": "National Guard",
   "era": 2030,
   "name": "13th Khartiia Brigade",
   "designation": "National Guard operational brigade",
   "role": "Assault and defence",
   "status": "Projected",
   "targetWidth": 65,
   "columns": [
    {
     "label": "Operational Battalion 1",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["Mech_Recce_Comp"]
    },
    {
     "label": "Operational Battalion 2",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"],
     "regimental": ["SP_arty_battery"]
    },
    {
     "label": "Operational Battalion 3",
     "battalions": ["Mech_Inf_Bat", "Mech_Inf_Bat", "Mech_Inf_Bat"]
    },
    {
     "label": "Tank Company",
     "battalions": ["armor_Bat"]
    },
    {
     "label": "Self-propelled artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "Sniper_company", "Drone_Recce_Comp", "Armored_Engi_Comp"],
   "note": "Now the core of a National Guard corps. The artillery batteries that do not fit in a column sit in regiment support."
  },
  {
   "id": "3rd-special-purpose-unit-2030",
   "type": "Special operations",
   "era": 2030,
   "name": "3rd Special Purpose Unit",
   "designation": "Kropyvnytskyi",
   "role": "Special reconnaissance",
   "status": "Projected",
   "targetWidth": 35,
   "columns": [
    {
     "label": "Special Purpose Battalion 1",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    },
    {
     "label": "Special Purpose Battalion 2",
     "battalions": ["Special_Forces", "Special_Forces", "Special_Forces"]
    }
   ],
   "support": ["L_Engi_Comp", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Called a brigade or a regiment at different times."
  },
  {
   "id": "44th-artillery-brigade-2030",
   "type": "Artillery",
   "era": 2030,
   "name": "44th Artillery Brigade",
   "designation": "Operational artillery brigade",
   "role": "Heavy fire support",
   "status": "Projected",
   "targetWidth": 49,
   "columns": [
    {
     "label": "Anti-Tank Battalion",
     "battalions": ["AT_Inf_Bat", "AT_Inf_Bat", "AT_Inf_Bat"]
    },
    {
     "label": "Towed artillery 1",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Towed artillery 2",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Towed artillery 3",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Self-propelled artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat"]
    }
   ],
   "support": ["logistics_company", "combat_maintenance_company", "communications_company"],
   "note": "Formed in 2014. Earlier years show comparable corps artillery brigades."
  },
  {
   "id": "414th-unmanned-strike-brigade-birds-of-magyar-2030",
   "type": "Unmanned systems",
   "era": 2030,
   "name": "414th Unmanned Strike Brigade Birds of Magyar",
   "designation": "Unmanned Systems Forces",
   "role": "Drone strike",
   "status": "Projected",
   "targetWidth": 29,
   "columns": [
    {
     "label": "Strike Battalion 1",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Strike Battalion 2",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    }
   ],
   "support": ["logistics_company", "communications_company", "Drone_Recce_Comp", "Sniper_company"],
   "note": "Drone units use motorised companies with FPV and reconnaissance support."
  }
 ],
 "equipment": [
  {
   "id": "tanks",
   "name": "Main battle tanks",
   "class": "Main battle tank",
   "variants": [
    {
     "name": "T-55AM",
     "eras": [2000, 2010],
     "design": "medium_tank_chassis_0",
     "basis": "mod",
     "status": "Reserve",
     "service": "Stored and reserve tank in 2000 and 2010",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen1",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_6": "spaced_armor_gen1"
     },
     "note": ""
    },
    {
     "name": "T-64BV",
     "eras": [2000, 2010],
     "design": "medium_tank_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "In service 1985",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen2",
      "special_type_slot_4": "tank_battlestation_1",
      "special_type_slot_6": "reactive_armor_gen1",
      "ammunition_load_slot": "mixed_main_ammo_2"
     },
     "note": "Kharkiv-built autoloading tank and the backbone of the fleet."
    },
    {
     "name": "T-64BM Bulat",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Fielded from 2005",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen3",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_6": "reactive_armor_gen2",
      "ammunition_load_slot": "mixed_main_ammo_2"
     },
     "note": "Nizh reactive armour and improved fire control. Only a small number were converted."
    },
    {
     "name": "T-64BV (model 2017)",
     "eras": [2020, 2030],
     "design": "medium_tank_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Fielded from 2017",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_3",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen3",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "reactive_armor_gen2",
      "ammunition_load_slot": "mixed_main_ammo_3"
     },
     "note": "Thermal gunner’s sight, satellite navigation, digital radio and Nizh armour."
    },
    {
     "name": "T-72AV",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_chassis_1",
     "basis": "mod",
     "status": "Reserve",
     "service": "In storage until recalled from 2014",
     "modules": {
      "main_armament_slot": "tank_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_6": "reactive_armor_gen1"
     },
     "note": "Mostly held in reserve before 2014."
    },
    {
     "name": "T-72AMT",
     "eras": [2020, 2030],
     "design": "medium_tank_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 2019",
     "modules": {
      "main_armament_slot": "tank_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen2",
      "special_type_slot_6": "reactive_armor_gen3",
      "special_type_slot_4": "tank_battlestation_2_thermal"
     },
     "note": ""
    },
    {
     "name": "T-80BV",
     "eras": [2020, 2030],
     "design": "medium_tank_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Returned to service from 2014–2015",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen2",
      "engine_type_slot": "tank_gas_turbine_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "reactive_armor_gen3"
     },
     "note": ""
    },
    {
     "name": "T-84U Oplot",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_chassis_2",
     "basis": "mod",
     "status": "Limited service",
     "service": "Ten delivered in 2001",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "reactive_armor_gen3"
     },
     "note": "A very small fleet."
    },
    {
     "name": "PT-91 Twardy",
     "eras": [2030],
     "design": "medium_tank_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 2023",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "reactive_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "Leopard 1A5",
     "eras": [2030],
     "design": "medium_tank_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 2023",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "anti_armor_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_3": "smoke_launchers_2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "spaced_armor_gen1"
     },
     "note": ""
    },
    {
     "name": "Leopard 2A4",
     "eras": [2030],
     "design": "medium_tank_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from February 2023",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "anti_armor_main_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_2_thermal"
     },
     "note": ""
    },
    {
     "name": "Leopard 2A6",
     "eras": [2030],
     "design": "medium_tank_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Donated by Germany and Portugal in 2023",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "wet_ammo_storage",
      "special_type_slot_3": "tank_longer_gun",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_6": "spaced_armor_gen2",
      "ammunition_load_slot": "anti_armor_main_ammo_3"
     },
     "note": "Fielded in small numbers, with Ukrainian reactive armour and anti-drone cages often added."
    },
    {
     "name": "Challenger 2",
     "eras": [2030],
     "design": "medium_tank_chassis_2",
     "basis": "mod",
     "status": "Limited service",
     "service": "Delivered March 2023",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_5": "tank_aux_engine_2",
      "special_type_slot_6": "spaced_armor_gen2"
     },
     "note": "Fourteen supplied."
    },
    {
     "name": "M1A1 Abrams",
     "eras": [2030],
     "design": "medium_tank_chassis_1",
     "basis": "adapted:M1A1AIM",
     "status": "In service",
     "service": "Delivered from September 2023",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "ammunition_load_slot": "anti_armor_main_ammo_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_gas_turbine_engine_gen3",
      "reload_type_slot": "manual_loading",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_3": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_5": "tank_aux_engine_2"
     },
     "note": ""
    },
    {
     "name": "T-64B1M",
     "eras": [2020],
     "design": "medium_tank_chassis_1",
     "basis": "adapted:T-64BV",
     "status": "Limited service",
     "service": "Used by the National Guard",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen2",
      "special_type_slot_4": "tank_battlestation_1",
      "special_type_slot_6": "reactive_armor_gen1",
      "ammunition_load_slot": "mixed_main_ammo_2"
     },
     "note": ""
    },
    {
     "name": "T-72B",
     "eras": [2030],
     "design": "medium_tank_chassis_1",
     "basis": "adapted:T-72AV",
     "status": "Limited service",
     "service": "Captured and donated tanks",
     "modules": {
      "main_armament_slot": "tank_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_6": "reactive_armor_gen1"
     },
     "note": ""
    },
    {
     "name": "T-64B1",
     "eras": [2000],
     "design": "medium_tank_chassis_1",
     "basis": "adapted:T-64BV",
     "status": "In service",
     "service": "Inherited 1991",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen2",
      "special_type_slot_4": "tank_battlestation_1",
      "special_type_slot_6": "reactive_armor_gen1",
      "ammunition_load_slot": "mixed_main_ammo_2"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "cavalry",
   "name": "Light armour and reconnaissance",
   "class": "Reconnaissance vehicle",
   "variants": [
    {
     "name": "BRDM-2",
     "eras": [2000, 2010, 2020, 2030],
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
    },
    {
     "name": "BRM-1K",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_destroyer_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "afv_assault_gun",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_4": "tank_battlestation_2"
     },
     "note": ""
    },
    {
     "name": "AMX-10 RC",
     "eras": [2030],
     "design": "medium_tank_destroyer_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from March 2023",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "armor_type_slot": "afv_alum_armor_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_3": "smoke_launchers_2",
      "special_type_slot_4": "tank_battlestation_2_thermal"
     },
     "note": ""
    },
    {
     "name": "FV107 Scimitar",
     "eras": [2030],
     "design": "medium_tank_destroyer_chassis_1",
     "basis": "mod",
     "status": "Limited service",
     "service": "23 supplied, listed August 2023",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "armor_type_slot": "afv_alum_armor_gen1",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_4": "tank_battlestation_2"
     },
     "note": "British light reconnaissance vehicle with a 30 mm gun."
    },
    {
     "name": "M7 Bradley BFIST",
     "eras": [2030],
     "design": "medium_tank_destroyer_chassis_2",
     "basis": "adapted:M3A2 Bradley CFV",
     "status": "Limited service",
     "service": "Four delivered from April 2023",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "secondary_armament_slot": "afv_atgm_gen2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "armor_type_slot": "afv_alum_armor_gen2",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "spaced_armor_gen2"
     },
     "note": "Artillery observation Bradley."
    },
    {
     "name": "M1117 Guardian",
     "eras": [2030],
     "design": "medium_tank_destroyer_chassis_0",
     "basis": "adapted:V150 Cadillac Commando",
     "status": "In service",
     "service": "Around 400 pledged, delivered from 2022–2023",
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
     "note": "American armoured car."
    }
   ]
  },
  {
   "id": "ifv",
   "name": "Infantry and airborne fighting vehicles",
   "class": "Infantry fighting vehicle",
   "variants": [
    {
     "name": "BMP-1",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_flame_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "afv_assault_gun",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_main_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_2": "afv_atgm_gen2",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "BMP-1AK / BMP-1U",
     "eras": [2020, 2030],
     "design": "medium_tank_flame_chassis_0",
     "basis": "adapted:BMP-1U Shkval",
     "status": "In service",
     "service": "BMP-1U used from 2014, BMP-1AK from 2020",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "turret_type_slot": "tank_base_tank_turret",
      "reload_type_slot": "automatic_loading",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "afv_atgm_gen2",
      "special_type_slot_2": "smoke_launchers",
      "special_type_slot_3": "afv_gun_ports",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "mixed_autocannon_ammo_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "special_type_slot_5": "afv_troop_capacity"
     },
     "note": ""
    },
    {
     "name": "BMP-2",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_flame_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Inherited from the USSR",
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
     "note": "30 mm autocannon and Konkurs missile."
    },
    {
     "name": "BMD-1",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_flame_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "afv_assault_gun",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_main_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_2": "afv_atgm_gen2",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "BMD-2",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_flame_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "small_autocannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_2": "afv_atgm_gen2",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "BTR-4E Bucephalus",
     "eras": [2020, 2030],
     "design": "medium_tank_flame_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Fielded from 2012",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_3",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_3": "afv_atgm_gen3",
      "special_type_slot_4": "tank_battlestation_3",
      "ammunition_load_slot": "mixed_autocannon_ammo_2"
     },
     "note": "8×8 with remote 30 mm module and Barrier missiles."
    },
    {
     "name": "BTR-3DA",
     "eras": [2020, 2030],
     "design": "medium_tank_amphibious_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 2017",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "secondary_armament_slot": "crows_mg",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_2",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "special_type_slot_1": "afv_atgm_gen3",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_3": "tank_aux_engine",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_5": "afv_troop_capacity"
     },
     "note": ""
    },
    {
     "name": "M2A2 Bradley ODS-SA",
     "eras": [2030],
     "design": "medium_tank_flame_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Donated from 2023",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_3": "afv_atgm_gen3",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "reactive_armor_gen3",
      "ammunition_load_slot": "mixed_autocannon_ammo_3"
     },
     "note": "TOW missiles and Bradley reactive tiles. Heavily used by the 47th Brigade."
    },
    {
     "name": "Marder 1A3",
     "eras": [2030],
     "design": "medium_tank_flame_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from March 2023",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "afv_troop_capacity",
      "special_type_slot_2": "afv_atgm_gen2",
      "special_type_slot_3": "smoke_launchers_2",
      "special_type_slot_4": "tank_battlestation_2_thermal"
     },
     "note": ""
    },
    {
     "name": "CV9040C",
     "eras": [2030],
     "design": "medium_tank_flame_chassis_2",
     "basis": "adapted:Strf 9040B",
     "status": "In service",
     "service": "Delivered from 2023",
     "modules": {
      "main_armament_slot": "big_autocannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_3": "afv_reverse_doors",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_6": "spaced_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "KF41 Lynx",
     "eras": [2030],
     "design": "medium_tank_flame_chassis_3",
     "basis": "adapted:Puma",
     "status": "Contracted",
     "service": "First five ordered December 2025",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "secondary_armament_slot": "afv_atgm_gen2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "afv_mine_protection",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_4",
      "ammunition_load_slot": "mixed_autocannon_ammo_1"
     },
     "note": "Paid for by Germany, production in Ukraine is planned."
    },
    {
     "name": "BMP-3",
     "eras": [2030],
     "design": "medium_tank_flame_chassis_2",
     "basis": "adapted:BMP-3",
     "status": "Limited service",
     "service": "Captured vehicles",
     "modules": {
      "main_armament_slot": "afv_assault_gun_2",
      "secondary_armament_slot": "afv_coax_autocannon_2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "anti_infantry_main_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "smoothbore_atgm_gen2",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_2"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "apc",
   "name": "Troop carriers",
   "class": "Armoured personnel carrier",
   "variants": [
    {
     "name": "BTR-60PB",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_amphibious_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "afv_gasoline_engine_gen1",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_1": "afv_gun_ports",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "BTR-70",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "afv_gasoline_engine_gen2",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_1": "afv_gun_ports",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "BTR-80",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "afv_gun_ports",
      "special_type_slot_2": "smoke_launchers",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "BTR-D",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "afv_troop_capacity",
      "special_type_slot_2": "smoke_launchers",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "MT-LB",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_amphibious_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_1": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "M113",
     "eras": [2030],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 2022",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "armor_type_slot": "afv_alum_armor_gen1",
      "special_type_slot_1": "afv_gun_ports",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "M1126 Stryker",
     "eras": [2030],
     "design": "medium_tank_amphibious_chassis_2",
     "basis": "adapted:M1126 Stryker Combat Vehicle",
     "status": "In service",
     "service": "Delivered from early 2023",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_3": "tank_aux_engine_2",
      "special_type_slot_4": "tank_battlestation_3"
     },
     "note": ""
    },
    {
     "name": "VAB",
     "eras": [2030],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 2022",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_2": "afv_reverse_doors",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "FV103 Spartan",
     "eras": [2030],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Supplied from 2022",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "afv_troop_capacity",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_3": "afv_reverse_doors",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": "British light tracked carrier."
    },
    {
     "name": "XA-185",
     "eras": [2030],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "adapted:XA-180",
     "status": "Limited service",
     "service": "Supplied from 2022–2023",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": "Finnish six-wheeled carrier."
    },
    {
     "name": "BTR-3E1",
     "eras": [2010, 2020],
     "design": "medium_tank_amphibious_chassis_2",
     "basis": "adapted:BTR-3DA",
     "status": "Limited service",
     "service": "Mostly built for export",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "secondary_armament_slot": "crows_mg",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_2",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "special_type_slot_1": "afv_atgm_gen3",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_3": "tank_aux_engine",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_5": "afv_troop_capacity"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "spg",
   "name": "Self-propelled artillery",
   "class": "Self-propelled howitzer",
   "variants": [
    {
     "name": "2S1 Gvozdika",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_artillery_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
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
     "name": "2S3 Akatsiya",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "art_med_gun_gen1",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "artillery_medium_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_1": "heat_ammo_1",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "2S5 Giatsint-S",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "art_med_gun_gen2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "artillery_medium_ammo_2",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_1": "heat_ammo_1",
      "special_type_slot_2": "cluster_ammo_1",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "2S7 Pion",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Returned from storage after 2014",
     "modules": {
      "main_armament_slot": "art_med_gun_gen2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "artillery_heavy_ammo_2",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_1": "cluster_ammo_1",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "2S9 Nona-S",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "art_med_gun_gen2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "artillery_light_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_1": "heat_ammo_1",
      "special_type_slot_4": "tank_battlestation_1",
      "special_type_slot_5": "mortar_barrel_conversion"
     },
     "note": ""
    },
    {
     "name": "2S19 Msta-S",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Inherited from the USSR",
     "modules": {
      "main_armament_slot": "art_med_gun_gen2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "cluster_ammo_1",
      "special_type_slot_2": "laser_guided_ammo_1",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "artillery_medium_ammo_2"
     },
     "note": "The most modern howitzer inherited in 1991, held in small numbers."
    },
    {
     "name": "2S22 Bohdana",
     "eras": [2030],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "First used in combat 2022",
     "modules": {
      "main_armament_slot": "art_med_gun_gen3",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "laser_guided_ammo_2",
      "special_type_slot_4": "tank_battlestation_3",
      "ammunition_load_slot": "artillery_medium_ammo_3"
     },
     "note": "Ukrainian 155 mm L/52 wheeled howitzer in volume production."
    },
    {
     "name": "M109A3/A5/A6",
     "eras": [2030],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "adapted:M109A5",
     "status": "In service",
     "service": "Delivered from 2022",
     "modules": {
      "main_armament_slot": "art_med_gun_gen2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "artillery_medium_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_2": "cluster_ammo_1",
      "special_type_slot_3": "laser_guided_ammo_1",
      "special_type_slot_4": "tank_battlestation_2"
     },
     "note": ""
    },
    {
     "name": "AHS Krab",
     "eras": [2030],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Delivered from May 2022",
     "modules": {
      "main_armament_slot": "art_med_gun_gen3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "laser_guided_ammo_2",
      "special_type_slot_4": "tank_battlestation_3",
      "ammunition_load_slot": "artillery_medium_ammo_3"
     },
     "note": ""
    },
    {
     "name": "PzH 2000",
     "eras": [2030],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from June 2022",
     "modules": {
      "main_armament_slot": "art_med_gun_gen3",
      "turret_type_slot": "tank_base_tank_turret",
      "reload_type_slot": "manual_loading",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "ammunition_load_slot": "artillery_heavy_ammo_2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "suspension_type_slot": "tank_torsion_bar_suspension_heavy",
      "armor_type_slot": "afv_composite_armor_gen3"
     },
     "note": ""
    },
    {
     "name": "CAESAR",
     "eras": [2030],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from April 2022",
     "modules": {
      "main_armament_slot": "art_med_gun_gen3",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "artillery_medium_ammo_3",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "afv_gasoline_engine_gen3",
      "special_type_slot_1": "cluster_ammo_2",
      "special_type_slot_2": "laser_guided_ammo_2",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_5": "multiple_rounds_medium_gen1"
     },
     "note": ""
    },
    {
     "name": "Archer",
     "eras": [2030],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 2023",
     "modules": {
      "main_armament_slot": "art_med_gun_gen3",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "artillery_medium_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "special_type_slot_3": "laser_guided_ammo_2",
      "special_type_slot_4": "tank_battlestation_2"
     },
     "note": ""
    },
    {
     "name": "AS-90",
     "eras": [2030],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 2023",
     "modules": {
      "main_armament_slot": "art_med_gun_gen3",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "artillery_medium_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "special_type_slot_3": "laser_guided_ammo_2",
      "special_type_slot_4": "tank_battlestation_2"
     },
     "note": ""
    },
    {
     "name": "Zuzana 2",
     "eras": [2030],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from August 2022",
     "modules": {
      "main_armament_slot": "art_med_gun_gen2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "artillery_medium_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_5": "multiple_rounds_medium_gen1"
     },
     "note": ""
    },
    {
     "name": "M1064A3",
     "eras": [2030],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "adapted:2S9 Nona-S",
     "status": "Limited service",
     "service": "Supplied from 2022–2023",
     "modules": {
      "main_armament_slot": "art_med_gun_gen2",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "heat_ammo_1",
      "special_type_slot_4": "tank_battlestation_1",
      "special_type_slot_5": "mortar_barrel_conversion",
      "ammunition_load_slot": "artillery_light_ammo_2"
     },
     "note": "American 120 mm mortar carrier."
    }
   ]
  },
  {
   "id": "towed",
   "name": "Towed artillery",
   "class": "Towed howitzer",
   "variants": [
    {
     "name": "D-30",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {},
     "note": ""
    },
    {
     "name": "D-20",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {},
     "note": ""
    },
    {
     "name": "2A65 Msta-B",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_2",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {},
     "note": ""
    },
    {
     "name": "2A36 Giatsint-B",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_2",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {},
     "note": ""
    },
    {
     "name": "M777",
     "eras": [2030],
     "design": "artillery_3",
     "basis": "fixed",
     "status": "In service",
     "service": "Delivered from April 2022",
     "modules": {},
     "note": ""
    },
    {
     "name": "2P22 Bohdana-BG",
     "eras": [2030],
     "design": "artillery_3",
     "basis": "adapted:M777",
     "status": "In service",
     "service": "Shown late 2024",
     "modules": {},
     "note": "Towed version of the Bohdana gun."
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
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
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
    },
    {
     "name": "BM-27 Uragan",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_rocket_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen2",
      "turret_type_slot": "tank_no_turret",
      "reload_type_slot": "eight_missile_pack",
      "ammunition_load_slot": "artillery_medium_ammo_2",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "afv_gasoline_engine_gen2",
      "special_type_slot_1": "mine_ammo_1",
      "special_type_slot_2": "cluster_ammo_1",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "BM-30 Smerch",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_rocket_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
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
     "name": "Vilkha",
     "eras": [2020, 2030],
     "design": "medium_tank_rocket_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "Fielded from 2018–2019",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen3",
      "turret_type_slot": "tank_no_turret",
      "reload_type_slot": "eight_missile_pack",
      "ammunition_load_slot": "artillery_heavy_ammo_3",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "mine_ammo_1",
      "special_type_slot_2": "cluster_ammo_1",
      "special_type_slot_3": "heat_ammo_1",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_5": "laser_guided_ammo_2"
     },
     "note": ""
    },
    {
     "name": "RM-70",
     "eras": [2030],
     "design": "medium_tank_rocket_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 2022",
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
    },
    {
     "name": "M142 HIMARS",
     "eras": [2030],
     "design": "medium_tank_rocket_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Delivered from June 2022",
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
     "note": ""
    },
    {
     "name": "M270 MLRS",
     "eras": [2030],
     "design": "medium_tank_rocket_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from July 2022",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen3",
      "turret_type_slot": "tank_base_tank_turret",
      "reload_type_slot": "eight_missile_pack",
      "ammunition_load_slot": "artillery_heavy_ammo_3",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "special_type_slot_1": "cluster_ammo_2",
      "special_type_slot_2": "mine_ammo_2",
      "special_type_slot_4": "tank_battlestation_2_thermal"
     },
     "note": ""
    },
    {
     "name": "Bastion-01 / -02",
     "eras": [2010, 2020],
     "design": "medium_tank_rocket_chassis_0",
     "basis": "adapted:BM-21 Grad",
     "status": "Limited service",
     "service": "Grad on a KrAZ truck",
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
    },
    {
     "name": "BM-21UM Berest / Verba",
     "eras": [2020, 2030],
     "design": "medium_tank_rocket_chassis_0",
     "basis": "adapted:BM-21 Grad",
     "status": "Limited service",
     "service": "Grad on a KrAZ truck",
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
    },
    {
     "name": "Bureviy",
     "eras": [2020, 2030],
     "design": "medium_tank_rocket_chassis_1",
     "basis": "adapted:BM-27 Uragan",
     "status": "Limited service",
     "service": "Uragan on a Tatra truck",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen2",
      "turret_type_slot": "tank_no_turret",
      "reload_type_slot": "eight_missile_pack",
      "ammunition_load_slot": "artillery_medium_ammo_2",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "afv_gasoline_engine_gen2",
      "special_type_slot_1": "mine_ammo_1",
      "special_type_slot_2": "cluster_ammo_1",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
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
     "service": "In service from the Soviet era",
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
     "name": "2K22 Tunguska",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:2K22M Tunguska-M",
     "status": "In service",
     "service": "In service from the Soviet era",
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
     "name": "9K33 Osa-AKM",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:9K33M3 Osa-AKM",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "reload_type_slot": "eight_missile_pack",
      "turret_type_slot": "tank_base_tank_turret",
      "ammunition_load_slot": "spaa_short_range_missiles_2",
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
     "service": "In service from the Soviet era",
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
     "name": "9K330 Tor",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "mod",
     "status": "Limited service",
     "service": "Small numbers returned to use after 2014",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "reload_type_slot": "eight_missile_pack",
      "ammunition_load_slot": "spaa_short_range_missiles_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "armor_type_slot": "tank_steel_armor_gen1",
      "special_type_slot_4": "spaa_radar_gen2"
     },
     "note": ""
    },
    {
     "name": "9K37 Buk-M1",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:9K37M Buk-M1",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "reload_type_slot": "four_missile_pack",
      "ammunition_load_slot": "spaa_medium_range_missiles_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "armor_type_slot": "tank_steel_armor_gen1",
      "special_type_slot_4": "spaa_radar_gen2"
     },
     "note": ""
    },
    {
     "name": "S-300V",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_aa_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "reload_type_slot": "four_missile_pack",
      "ammunition_load_slot": "spaa_long_range_missiles_2",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "armor_type_slot": "tank_steel_armor_gen1",
      "special_type_slot_4": "spaa_off_vehicle_radar_gen2"
     },
     "note": ""
    },
    {
     "name": "Flakpanzer Gepard",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_0",
     "basis": "adapted:FlakPz Gepard 1A2",
     "status": "In service",
     "service": "Delivered from July 2022",
     "modules": {
      "main_armament_slot": "spaa_autocannon_2",
      "turret_type_slot": "tank_base_tank_turret",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "proximity_fuze_autocannon_ammo_1",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_4": "spaa_radar_gen2"
     },
     "note": ""
    },
    {
     "name": "AN/TWQ-1 Avenger",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 2023",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "reload_type_slot": "eight_missile_pack",
      "ammunition_load_slot": "spaa_short_range_missiles_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "special_type_slot_4": "spaa_optical_guidance_gen2"
     },
     "note": ""
    },
    {
     "name": "NASAMS",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:NASAM 1",
     "status": "In service",
     "service": "Delivered from November 2022",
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
     "name": "MIM-104 Patriot",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:MIM-104 Patriot PAC-3",
     "status": "In service",
     "service": "Delivered from April 2023",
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
    },
    {
     "name": "S-300PT / S-300PS",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:S-300V",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "four_missile_pack",
      "special_type_slot_4": "spaa_off_vehicle_radar_gen2",
      "ammunition_load_slot": "spaa_long_range_missiles_2"
     },
     "note": "Backbone of Ukrainian air defence, now worn down by losses and missile shortages."
    },
    {
     "name": "IRIS-T SLM",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:NASAM 1",
     "status": "In service",
     "service": "First delivered October 2022",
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
     "note": "German medium-range system."
    },
    {
     "name": "BTR-ZD Skrezhet",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {
      "main_armament_slot": "spaa_autocannon_1",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "proximity_fuze_autocannon_ammo_1",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_4": "spaa_optical_guidance_gen1"
     },
     "note": "Airborne vehicle with a 23 mm twin gun."
    },
    {
     "name": "SAMP/T",
     "eras": [2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:MIM-104 Patriot PAC-3",
     "status": "In service",
     "service": "Delivered from May 2023",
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
     "note": "Franco-Italian system with Aster 30 missiles."
    },
    {
     "name": "MIM-23 HAWK",
     "eras": [2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:NASAM 1",
     "status": "In service",
     "service": "Delivered from December 2022",
     "modules": {
      "main_armament_slot": "missile_launcher_system",
      "reload_type_slot": "four_missile_pack",
      "ammunition_load_slot": "spaa_medium_range_missiles_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "special_type_slot_2": "tank_aux_engine",
      "special_type_slot_3": "tank_aux_engine",
      "special_type_slot_4": "spaa_off_vehicle_radar_gen2"
     },
     "note": "Given by Spain, Sweden and the USA."
    },
    {
     "name": "Skynex",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_3",
     "basis": "built",
     "status": "In service",
     "service": "Delivered from late 2023",
     "modules": {
      "main_armament_slot": "spaa_autocannon_4",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_4": "spaa_radar_gen3",
      "ammunition_load_slot": "proximity_fuze_autocannon_ammo_4"
     },
     "note": "Rheinmetall 35 mm guns against drones and cruise missiles."
    },
    {
     "name": "FrankenSAM Buk",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:NASAMS",
     "status": "Limited service",
     "service": "Buk with RIM-7 missiles, from 2023",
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
     "name": "2K12 Kub",
     "eras": [2000, 2030],
     "design": "medium_tank_aa_chassis_0",
     "basis": "adapted:2K12 Kub",
     "status": "Limited service",
     "service": "In storage, back in use in the 2020s",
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
     "name": "VAMPIRE",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_3",
     "basis": "adapted:Skynex",
     "status": "In service",
     "service": "Delivered from 2023",
     "modules": {
      "main_armament_slot": "spaa_autocannon_4",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_4": "spaa_radar_gen3",
      "ammunition_load_slot": "proximity_fuze_autocannon_ammo_4"
     },
     "note": ""
    },
    {
     "name": "Terrahawk Paladin",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_3",
     "basis": "adapted:Skynex",
     "status": "In service",
     "service": "Delivered from 2023",
     "modules": {
      "main_armament_slot": "spaa_autocannon_4",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_4": "spaa_radar_gen3",
      "ammunition_load_slot": "proximity_fuze_autocannon_ammo_4"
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
     "name": "Mi-24V/P",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_chassis_0",
     "basis": "adapted:Mi-24P",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_layout",
      "nose_gun_type_slot": "helicopter_heavy_nose_gun_gen1",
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
     "name": "Mi-24PU1",
     "eras": [2020, 2030],
     "design": "heavy_tank_chassis_0",
     "basis": "mod",
     "status": "In service",
     "service": "Accepted 2012",
     "modules": {
      "armor_type_slot": "helicopter_armor_gen1",
      "chassis_type_slot": "helicopter_medium_chassis",
      "defence_type_slot": "flare_launchers",
      "defence_type_slot_2": "em_lock_detection_system_gen2",
      "engine_type_slot": "helicopter_turbine_engine_gen4",
      "helicopter_body_layout": "gunship_layout",
      "helicopter_body_mount_1": "helicopter_rocket_pod_gen2",
      "helicopter_body_mount_2": "helicopter_rocket_pod_gen2",
      "helicopter_wing_mount_1": "helicopter_atgm_gen3",
      "helicopter_wing_mount_2": "helicopter_aa_missile_gen1",
      "nose_gun_type_slot": "helicopter_heavy_nose_gun_gen1",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2"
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
     "name": "Mi-8MT",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_0",
     "basis": "built",
     "status": "In service",
     "service": "In service from the Soviet era",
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
     "name": "Mi-26",
     "eras": [2000],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from the Soviet era",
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
     "name": "Mi-14",
     "eras": [2000, 2010, 2020],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Soviet stock",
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
     "name": "Sea King HU5 / Mk 41",
     "eras": [2020, 2030],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Delivered from 2022",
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
     "note": "Given by the UK and Germany."
    }
   ]
  },
  {
   "id": "fighters",
   "name": "Fighters and ground-attack aircraft",
   "class": "Fighter",
   "variants": [
    {
     "name": "MiG-29",
     "eras": [2000, 2010, 2020, 2030],
     "design": "small_plane_strike_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_light_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_1"
     },
     "note": ""
    },
    {
     "name": "MiG-29MU1",
     "eras": [2020, 2030],
     "design": "small_plane_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "Modernised from 2009–2010",
     "modules": {
      "fixed_main_weapon_slot": "weap_a2a_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_light_hardpoint_2",
      "engine_type_slot": "engine_light_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_1"
     },
     "note": ""
    },
    {
     "name": "Su-27S",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_plane_fighter_airframe_2",
     "basis": "built",
     "status": "In service",
     "service": "Inherited from the USSR",
     "modules": {
      "fixed_main_weapon_slot": "weap_a2a_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_refuel_1",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "Main air-superiority fighter with R-27 missiles."
    },
    {
     "name": "Su-27S1M",
     "eras": [2020, 2030],
     "design": "medium_plane_fighter_airframe_2",
     "basis": "built",
     "status": "In service",
     "service": "Upgraded from the mid-2010s",
     "modules": {
      "fixed_main_weapon_slot": "weap_a2a_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_1",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "Improved radar range, satellite navigation and digital recording."
    },
    {
     "name": "Su-24M",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_plane_cas_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_cas_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_cas_hardpoint_1",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_variable",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_refuel_1"
     },
     "note": ""
    },
    {
     "name": "Su-24MR",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_plane_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_heavy_hardpoint_1",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_variable",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_tgp_1"
     },
     "note": ""
    },
    {
     "name": "Su-25",
     "eras": [2000, 2010, 2020, 2030],
     "design": "small_plane_cas_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_cas_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_light_hardpoint_1",
      "engine_type_slot": "engine_light_double_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_protection_1",
      "special_slot_type_3": "spec_redundant_2"
     },
     "note": ""
    },
    {
     "name": "Su-25M1",
     "eras": [2010, 2020, 2030],
     "design": "small_plane_cas_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from 2010",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_cas_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_light_hardpoint_2",
      "engine_type_slot": "engine_light_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_protection_1",
      "special_slot_type_3": "spec_redundant_2"
     },
     "note": ""
    },
    {
     "name": "F-16A MLU",
     "eras": [2030],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:F-16C Blk 40/42",
     "status": "In service",
     "service": "Delivered from August 2024",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_tgp_1"
     },
     "note": "Aircraft from the Netherlands, Denmark, Norway and Belgium."
    },
    {
     "name": "Mirage 2000-5F",
     "eras": [2030],
     "design": "small_plane_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "Delivered from February 2025",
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
     "name": "JAS 39E Gripen",
     "eras": [2030],
     "design": "small_plane_strike_airframe_3",
     "basis": "built",
     "status": "Contracted",
     "service": "16 ordered 30 June 2026, delivery 2029–30",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_3",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_3",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_delta_canard",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_refuel_1",
      "special_slot_type_3": "spec_tgp_2",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "First new-build Western fighter ordered by Ukraine."
    },
    {
     "name": "L-39 Albatros",
     "eras": [2000, 2010, 2020, 2030],
     "design": "small_plane_strike_airframe_1",
     "basis": "adapted:Aero L-39",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_1",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_1"
     },
     "note": "Jet trainer that can carry light weapons."
    },
    {
     "name": "Rafale F4",
     "eras": [2030],
     "design": "medium_plane_airframe_2",
     "basis": "adapted:Rafale F4",
     "status": "Planned",
     "service": "16 agreed July 2026, contract not signed",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_3",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_3",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_3",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_delta_canard",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_redundant_2",
      "special_slot_type_3": "spec_tgp_3",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "Up to 100 named in a declaration from November 2025."
    },
    {
     "name": "MiG-23ML",
     "eras": [2000],
     "design": "medium_plane_airframe_1",
     "basis": "adapted:MiG-23MLD",
     "status": "Retired",
     "service": "Retired in the early 2000s",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_jet_single_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_variable",
      "special_slot_type_1": "spec_countermeasures_1",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_light_hardpoint_1"
     },
     "note": ""
    },
    {
     "name": "Su-25UTG",
     "eras": [2000, 2010],
     "design": "cv_small_plane_cas_airframe_1",
     "basis": "adapted:Su-22M4",
     "status": "Limited service",
     "service": "Naval trainers at Saky",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_cas_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_1",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_variable",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_tgp_1"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "support",
   "name": "Transport aircraft",
   "class": "Support aircraft",
   "variants": [
    {
     "name": "Il-76MD",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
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
     "name": "An-26",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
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
     "name": "An-30B",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_double_1",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_1",
      "special_slot_type_3": "spec_recon_1"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "bombers",
   "name": "Bombers",
   "class": "Strategic bomber",
   "variants": [
    {
     "name": "Tu-22M3",
     "eras": [2000],
     "design": "large_plane_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "Scrapped by 2006",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_strat_1",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_variable",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_1",
      "special_slot_type_3": "spec_nuclear_consent",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_strat_1",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_heavy_hardpoint_1"
     },
     "note": "Being dismantled under an agreement with the United States."
    },
    {
     "name": "Tu-160",
     "eras": [2000],
     "design": "large_plane_airframe_1",
     "basis": "adapted:Tu-22M3",
     "status": "Retired",
     "service": "Inherited 1991, scrapped or returned by 2001",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_strat_1",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_variable",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_1",
      "special_slot_type_3": "spec_nuclear_consent",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_strat_1",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_heavy_hardpoint_1"
     },
     "note": ""
    },
    {
     "name": "Tu-95MS",
     "eras": [2000],
     "design": "large_plane_airframe_1",
     "basis": "adapted:Tu-22M3",
     "status": "Retired",
     "service": "Inherited 1991, scrapped or returned by 2001",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_strat_1",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_variable",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_1",
      "special_slot_type_3": "spec_nuclear_consent",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_strat_1",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_heavy_hardpoint_1"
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
     "name": "Bayraktar TB2",
     "eras": [2020, 2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "adapted:RQ-1 Predator",
     "status": "In service",
     "service": "Delivered from March 2019",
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
   "id": "ships",
   "name": "Warships and submarines",
   "class": "Warship",
   "variants": [
    {
     "name": "Hetman Sahaidachny (Project 11351)",
     "eras": [2000, 2010, 2020],
     "design": "frigate_hull_2",
     "basis": "built",
     "status": "In service",
     "service": "Commissioned 1993, scuttled March 2022",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_1",
      "front_1_custom_slot": "module_torpedoes_1",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_battery_slot": "module_100mm_battery",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_twin",
      "fixed_ship_auxillary_slot_1": "module_ciws_1",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_1"
     },
     "note": "Fleet flagship. Scuttled in Mykolaiv to prevent capture."
    },
    {
     "name": "Grisha class",
     "eras": [2000, 2010, 2020],
     "design": "corvette_hull_1",
     "basis": "adapted:Pr. 1124M 'Albatros'",
     "status": "In service",
     "service": "From the Soviet era",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_sonar_1",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_single",
      "fixed_ship_battery_slot": "module_76mm_gun_2",
      "front_1_custom_slot": "module_ciws_2",
      "rear_1_custom_slot": "module_anti_ship_torpedoes_2",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_1"
     },
     "note": "Most ships were lost with Crimea in 2014. Vinnytsia remained until 2022."
    },
    {
     "name": "Tarantul class",
     "eras": [2000, 2010],
     "design": "corvette_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From the Soviet era",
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
     "name": "Foxtrot class (Zaporizhzhia)",
     "eras": [2000, 2010],
     "design": "attack_submarine_hull_1",
     "basis": "mod",
     "status": "Limited service",
     "service": "In refit for most of its Ukrainian service, lost 2014",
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
     "name": "Hetman Ivan Mazepa (Ada class)",
     "eras": [2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "Contracted",
     "service": "Launched 2022, trials from 2024",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2",
      "fixed_ship_battery_slot": "module_76mm_gun_2",
      "fixed_ship_auxillary_slot": "module_naval_vls_cells_16",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_2",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_light_helipad_1"
     },
     "note": "Turkish-built corvette. No report of it entering service was found, so it is listed as contracted."
    }
   ]
  },
  {
   "id": "missiles",
   "name": "Infantry missiles",
   "class": "Portable missile",
   "variants": [
    {
     "name": "9K111 Fagot",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_tank_2",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {},
     "note": ""
    },
    {
     "name": "Stugna-P",
     "eras": [2020, 2030],
     "design": "Anti_tank_3",
     "basis": "fixed",
     "status": "In service",
     "service": "Adopted 2011",
     "modules": {},
     "note": ""
    },
    {
     "name": "FGM-148 Javelin",
     "eras": [2020, 2030],
     "design": "Anti_tank_3",
     "basis": "fixed",
     "status": "In service",
     "service": "Delivered from April 2018",
     "modules": {},
     "note": ""
    },
    {
     "name": "9K38 Igla",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_Air_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the Soviet era",
     "modules": {},
     "note": ""
    },
    {
     "name": "FIM-92 Stinger",
     "eras": [2030],
     "design": "Anti_Air_1",
     "basis": "fixed",
     "status": "In service",
     "service": "Delivered from early 2022",
     "modules": {},
     "note": ""
    },
    {
     "name": "9P149 Shturm-S",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Heavy_Anti_tank_2",
     "basis": "fixed",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {},
     "note": "MT-LB missile carrier."
    },
    {
     "name": "9P148 Konkurs",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Heavy_Anti_tank_2",
     "basis": "fixed",
     "status": "In service",
     "service": "Inherited in 1991",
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
     "name": "Kozak-2 / Kozak-2M1",
     "eras": [2020, 2030],
     "design": "heavy_util_vehicle_7",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the late 2010s",
     "modules": {},
     "note": "Ukrainian mine-resistant vehicle. The closest match in the game is the “Kozak-2M2” in the IMV / MRAP line."
    },
    {
     "name": "Kozak-7",
     "eras": [2030],
     "design": "heavy_util_vehicle_7",
     "basis": "fixed",
     "status": "In service",
     "service": "Reported with air assault brigades in 2023",
     "modules": {},
     "note": "Larger successor to the Kozak-2. The closest match in the game is the “Kozak-2M2” in the IMV / MRAP line."
    },
    {
     "name": "Novator",
     "eras": [2020, 2030],
     "design": "util_vehicle_7",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from around 2019",
     "modules": {},
     "note": "Ukrainian armoured vehicle on a Ford chassis. The game has it as the “Novator” in the utility vehicle line."
    },
    {
     "name": "Varta",
     "eras": [2020, 2030],
     "design": "heavy_util_vehicle_6",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from the late 2010s",
     "modules": {},
     "note": "Ukrainian armoured vehicle, first used by the National Guard and police. The game has it as the “Varta” in the IMV / MRAP line."
    },
    {
     "name": "MaxxPro",
     "eras": [2030],
     "design": "heavy_util_vehicle_5",
     "basis": "fixed",
     "status": "In service",
     "service": "Supplied from 2022",
     "modules": {},
     "note": "American mine-resistant vehicle. The game has it as the American “MaxxPro” in the IMV / MRAP line."
    },
    {
     "name": "Cougar MRAP",
     "eras": [2030],
     "design": "heavy_util_vehicle_4",
     "basis": "fixed",
     "status": "In service",
     "service": "Supplied from 2022",
     "modules": {},
     "note": "American mine-resistant vehicle. The game has it as the American “Cougar” in the IMV / MRAP line."
    },
    {
     "name": "M-ATV",
     "eras": [2030],
     "design": "heavy_util_vehicle_6",
     "basis": "fixed",
     "status": "In service",
     "service": "Supplied from 2022 to 2023",
     "modules": {},
     "note": "American mine-resistant patrol vehicle. The game has it as the American “M-ATV” in the IMV / MRAP line."
    },
    {
     "name": "Roshel Senator",
     "eras": [2030],
     "design": "heavy_util_vehicle_6",
     "basis": "fixed",
     "status": "In service",
     "service": "Supplied from 2022",
     "modules": {},
     "note": "Canadian armoured vehicle. The closest match in the game is the “Varta” in the IMV / MRAP line."
    },
    {
     "name": "BMC Kirpi",
     "eras": [2030],
     "design": "heavy_util_vehicle_5",
     "basis": "fixed",
     "status": "In service",
     "service": "Supplied from 2022",
     "modules": {},
     "note": "Turkish mine-resistant vehicle, used by the marines and air assault forces. The game has it as the Turkish “BMC Kirpi I” in the IMV / MRAP line."
    },
    {
     "name": "ATF Dingo 2",
     "eras": [2030],
     "design": "heavy_util_vehicle_5",
     "basis": "fixed",
     "status": "In service",
     "service": "Supplied from 2022",
     "modules": {},
     "note": "German mine-resistant vehicle. The game has it as the German “Dingo 2” in the IMV / MRAP line."
    },
    {
     "name": "Bushmaster",
     "eras": [2030],
     "design": "heavy_util_vehicle_5",
     "basis": "fixed",
     "status": "In service",
     "service": "Supplied from 2022",
     "modules": {},
     "note": "Australian protected vehicle. The closest match in the game is the “Kozak-001” in the IMV / MRAP line."
    },
    {
     "name": "Bars-8",
     "eras": [2020, 2030],
     "design": "util_vehicle_7",
     "basis": "adapted:Novator",
     "status": "In service",
     "service": "In service from 2017",
     "modules": {},
     "note": "Built by Bohdan Motors on a Dodge truck."
    },
    {
     "name": "KrAZ Spartan",
     "eras": [2010, 2020],
     "design": "util_vehicle_7",
     "basis": "adapted:Novator",
     "status": "Limited service",
     "service": "Small numbers from 2014",
     "modules": {},
     "note": "Streit armoured car on a Ford truck."
    },
    {
     "name": "Dozor-B",
     "eras": [2020, 2030],
     "design": "util_vehicle_7",
     "basis": "adapted:Novator",
     "status": "Limited service",
     "service": "Ten delivered in 2016",
     "modules": {},
     "note": "Armoured car from the Kharkiv Morozov design bureau."
    },
    {
     "name": "Inguar-3",
     "eras": [2030],
     "design": "heavy_util_vehicle_6",
     "basis": "fixed",
     "status": "Limited service",
     "service": "Small numbers in the 2020s",
     "modules": {},
     "note": ""
    },
    {
     "name": "KrAZ Cougar",
     "eras": [2010, 2020],
     "design": "util_vehicle_5",
     "basis": "fixed",
     "status": "Limited service",
     "service": "National Guard",
     "modules": {},
     "note": ""
    },
    {
     "name": "LuAZ-969M",
     "eras": [2000, 2010],
     "design": "util_vehicle_2",
     "basis": "fixed",
     "status": "In service",
     "service": "Light 4x4",
     "modules": {},
     "note": ""
    },
    {
     "name": "KrAZ-6322",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_util_vehicle_5",
     "basis": "fixed",
     "status": "In service",
     "service": "Heavy truck",
     "modules": {},
     "note": ""
    },
    {
     "name": "Land Rover Defender",
     "eras": [2030],
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "Limited service",
     "service": "Donated",
     "modules": {},
     "note": ""
    },
    {
     "name": "UAZ-452",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_2",
     "basis": "fixed",
     "status": "In service",
     "service": "Van and ambulance",
     "modules": {},
     "note": ""
    },
    {
     "name": "Pickup truck",
     "eras": [2020, 2030],
     "design": "util_vehicle_5",
     "basis": "fixed",
     "status": "In service",
     "service": "Bought and donated",
     "modules": {},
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
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "Small numbers from around 2000, thousands from 2022",
     "modules": {},
     "note": "Main American light vehicle in service. The game has it as the American “M1043A2 Humvee” in the utility vehicle line."
    },
    {
     "name": "UAZ-469 / 3151",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_2",
     "basis": "fixed",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {},
     "note": "Soviet light vehicle. The game has it as the Russian “UAZ-469” in the utility vehicle line."
    },
    {
     "name": "Ural-4320",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_util_vehicle_2",
     "basis": "fixed",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {},
     "note": "Standard six-wheeled truck. The game has it as the Russian “Ural-4320” in the IMV / MRAP line."
    },
    {
     "name": "LMTV and MTV trucks",
     "eras": [2030],
     "design": "heavy_util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "Supplied from 2022",
     "modules": {},
     "note": "American medium trucks. The closest match in the game is the American “M939” in the IMV / MRAP line."
    }
   ]
  },
  {
   "id": "missiles-sam",
   "name": "Surface-to-air missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "5V55R (S-300PT and S-300PS)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_sam_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_single",
      "avionics_type_slot": "sc_sam_gd_tvm",
      "wingform_type_slot": "sc_sam_af_tail"
     },
     "note": ""
    },
    {
     "name": "5V28 (S-200)",
     "eras": [2000, 2010, 2020],
     "design": "sc_sam_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_boost",
      "avionics_type_slot": "sc_sam_gd_sarh",
      "wingform_type_slot": "sc_sam_af_tail"
     },
     "note": "A few were later used against ground and air targets."
    },
    {
     "name": "9M83 (S-300V1)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_sam_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_dir",
      "engine_type_slot": "sc_sam_mo_boost",
      "avionics_type_slot": "sc_sam_gd_sarh",
      "wingform_type_slot": "sc_sam_af_tail"
     },
     "note": ""
    },
    {
     "name": "9M38M1 (Buk-M1)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_sam_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_bsus",
      "avionics_type_slot": "sc_sam_gd_sarh",
      "wingform_type_slot": "sc_sam_af_strake"
     },
     "note": ""
    },
    {
     "name": "9M33 (Osa)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_sam_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_bsus",
      "avionics_type_slot": "sc_sam_gd_cmd",
      "wingform_type_slot": "sc_sam_af_canard"
     },
     "note": ""
    },
    {
     "name": "9M330 (Tor)",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_sam_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_single",
      "avionics_type_slot": "sc_sam_gd_cmd",
      "wingform_type_slot": "sc_sam_af_canard"
     },
     "note": ""
    },
    {
     "name": "5V27 (S-125)",
     "eras": [2020, 2030],
     "design": "sc_sam_missile_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Returned to service with modern electronics",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_boost",
      "avionics_type_slot": "sc_sam_gd_cmd",
      "wingform_type_slot": "sc_sam_af_canard"
     },
     "note": ""
    },
    {
     "name": "9K38 Igla",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_sam_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_bsus",
      "avionics_type_slot": "sc_sam_gd_ir",
      "wingform_type_slot": "sc_sam_af_canard"
     },
     "note": ""
    },
    {
     "name": "PAC-2 GEM-T",
     "eras": [2030],
     "design": "sc_sam_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "Supplied from April 2023",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_single",
      "avionics_type_slot": "sc_sam_gd_tvm",
      "wingform_type_slot": "sc_sam_af_tail"
     },
     "note": ""
    },
    {
     "name": "PAC-3",
     "eras": [2030],
     "design": "sc_sam_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "Supplied from 2023",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_htk",
      "engine_type_slot": "sc_sam_mo_single",
      "avionics_type_slot": "sc_sam_gd_arh",
      "wingform_type_slot": "sc_sam_af_dacs"
     },
     "note": ""
    },
    {
     "name": "IRIS-T SLM",
     "eras": [2030],
     "design": "sc_sam_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "First delivered October 2022",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_single",
      "avionics_type_slot": "sc_sam_gd_iir",
      "wingform_type_slot": "sc_sam_af_tvc"
     },
     "note": ""
    },
    {
     "name": "AIM-120 (NASAMS)",
     "eras": [2030],
     "design": "sc_sam_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "First delivered November 2022",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_bsus",
      "avionics_type_slot": "sc_sam_gd_arh",
      "wingform_type_slot": "sc_sam_af_tail"
     },
     "note": ""
    },
    {
     "name": "MIM-23 HAWK",
     "eras": [2030],
     "design": "sc_sam_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "Supplied from late 2022",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_bsus",
      "avionics_type_slot": "sc_sam_gd_sarh",
      "wingform_type_slot": "sc_sam_af_tail"
     },
     "note": ""
    },
    {
     "name": "Aster 30 (SAMP/T)",
     "eras": [2030],
     "design": "sc_sam_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "Supplied from 2023",
     "modules": {
      "fixed_main_weapon_slot": "sc_sam_wh_frag",
      "engine_type_slot": "sc_sam_mo_boost",
      "avionics_type_slot": "sc_sam_gd_arh",
      "wingform_type_slot": "sc_sam_af_dacs"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "missiles-cm",
   "name": "Cruise and anti-ship missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "Kh-59",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_cruise_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_blast",
      "engine_type_slot": "sc_cm_pr_turbojet",
      "avionics_type_slot": "sc_cm_gd_link",
      "wingform_type_slot": "sc_cm_af_compact"
     },
     "note": ""
    },
    {
     "name": "R-360 Neptune",
     "eras": [2020, 2030],
     "design": "sc_cruise_missile_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Accepted August 2020",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_sap",
      "engine_type_slot": "sc_cm_pr_turbofan",
      "avionics_type_slot": "sc_cm_gd_radar",
      "wingform_type_slot": "sc_cm_af_skim"
     },
     "note": ""
    },
    {
     "name": "Long Neptune",
     "eras": [2030],
     "design": "sc_cruise_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "First used in the mid-2020s",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_blast",
      "engine_type_slot": "sc_cm_pr_turbofan",
      "avionics_type_slot": "sc_cm_gd_iir",
      "wingform_type_slot": "sc_cm_af_std",
      "special_slot_type_2": "sc_mis_sp_fuel"
     },
     "note": "Land-attack version with longer range."
    },
    {
     "name": "Storm Shadow / SCALP-EG",
     "eras": [2030],
     "design": "sc_cruise_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "Supplied from May 2023",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_pen",
      "engine_type_slot": "sc_cm_pr_turbojet",
      "avionics_type_slot": "sc_cm_gd_iir",
      "wingform_type_slot": "sc_cm_af_lo"
     },
     "note": ""
    },
    {
     "name": "AGM-84 Harpoon",
     "eras": [2030],
     "design": "sc_cruise_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "Supplied from 2022",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_sap",
      "engine_type_slot": "sc_cm_pr_turbojet",
      "avionics_type_slot": "sc_cm_gd_radar",
      "wingform_type_slot": "sc_cm_af_skim"
     },
     "note": ""
    },
    {
     "name": "AGM-88 HARM",
     "eras": [2030],
     "design": "sc_cruise_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "In use from August 2022",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_blast",
      "engine_type_slot": "sc_cm_pr_rocket",
      "avionics_type_slot": "sc_cm_gd_arh",
      "wingform_type_slot": "sc_cm_af_super"
     },
     "note": ""
    },
    {
     "name": "FP-5 Flamingo",
     "eras": [2030],
     "design": "sc_cruise_missile_frame_4",
     "basis": "built",
     "status": "Limited service",
     "service": "Shown August 2025",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_blast",
      "engine_type_slot": "sc_cm_pr_turbofan",
      "avionics_type_slot": "sc_cm_gd_ins",
      "wingform_type_slot": "sc_cm_af_std",
      "special_slot_type_2": "sc_mis_sp_fuel"
     },
     "note": "Large ground-launched missile with a claimed range of 3,000 km."
    },
    {
     "name": "ERAM",
     "eras": [2030],
     "design": "sc_cruise_missile_frame_4",
     "basis": "built",
     "status": "Contracted",
     "service": "Sale approved August 2025",
     "modules": {
      "fixed_main_weapon_slot": "sc_cm_wh_blast",
      "engine_type_slot": "sc_cm_pr_turbojet",
      "avionics_type_slot": "sc_cm_gd_ins",
      "wingform_type_slot": "sc_cm_af_compact",
      "special_slot_type_2": "sc_mis_sp_cheap"
     },
     "note": "Low-cost US missile with a range of up to 450 km."
    }
   ]
  },
  {
   "id": "missiles-bm",
   "name": "Ballistic missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "OTR-21 Tochka-U",
     "eras": [2000, 2010, 2020, 2030],
     "design": "sc_ballistic_missile_frame_1",
     "basis": "built",
     "status": "In service",
     "service": "Inherited in 1991",
     "modules": {
      "fixed_main_weapon_slot": "sc_bm_wh_cluster",
      "engine_type_slot": "sc_bm_mo_single",
      "avionics_type_slot": "sc_bm_gd_ins",
      "wingform_type_slot": "sc_bm_re_quasi"
     },
     "note": ""
    },
    {
     "name": "R-17 Elbrus (Scud-B)",
     "eras": [2000],
     "design": "sc_ballistic_missile_frame_1",
     "basis": "built",
     "status": "Reserve",
     "service": "Inherited in 1991, scrapped by 2011",
     "modules": {
      "fixed_main_weapon_slot": "sc_bm_wh_he",
      "engine_type_slot": "sc_bm_mo_liquid",
      "avionics_type_slot": "sc_bm_gd_ins",
      "wingform_type_slot": "sc_bm_re_std"
     },
     "note": ""
    },
    {
     "name": "MGM-140 ATACMS",
     "eras": [2030],
     "design": "sc_ballistic_missile_frame_4",
     "basis": "built",
     "status": "In service",
     "service": "First used October 2023",
     "modules": {
      "fixed_main_weapon_slot": "sc_bm_wh_cluster",
      "engine_type_slot": "sc_bm_mo_single",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_bm_re_quasi"
     },
     "note": ""
    },
    {
     "name": "Hrim-2 / Sapsan",
     "eras": [2030],
     "design": "sc_ballistic_missile_frame_4",
     "basis": "built",
     "status": "Limited service",
     "service": "Reported in use around 2025",
     "modules": {
      "fixed_main_weapon_slot": "sc_bm_wh_he",
      "engine_type_slot": "sc_bm_mo_single",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_bm_re_quasi"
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
     "name": "Switchblade 300",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Supplied from 2022",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_electric",
      "avionics_type_slot": "sc_sd_gd_eo",
      "wingform_type_slot": "sc_sd_af_tube"
     },
     "note": ""
    },
    {
     "name": "Phoenix Ghost",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Supplied from 2022",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_electric",
      "avionics_type_slot": "sc_sd_gd_eo",
      "wingform_type_slot": "sc_sd_af_tube"
     },
     "note": ""
    },
    {
     "name": "Warmate",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Bought from Poland",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_electric",
      "avionics_type_slot": "sc_sd_gd_eo",
      "wingform_type_slot": "sc_sd_af_xwing"
     },
     "note": ""
    },
    {
     "name": "RAM II",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Used from 2022",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_electric",
      "avionics_type_slot": "sc_sd_gd_eo",
      "wingform_type_slot": "sc_sd_af_xwing"
     },
     "note": ""
    },
    {
     "name": "FPV drones",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Used in large numbers from 2023",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_heat",
      "engine_type_slot": "sc_sd_pr_quad",
      "avionics_type_slot": "sc_sd_gd_fpv",
      "wingform_type_slot": "sc_sd_af_multi"
     },
     "note": ""
    },
    {
     "name": "UJ-26 Bober",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Used from 2023",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_twostroke",
      "avionics_type_slot": "sc_sd_gd_gps",
      "wingform_type_slot": "sc_sd_af_canard"
     },
     "note": ""
    },
    {
     "name": "An-196 Liutyi",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Used from 2023–2024",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_twostroke",
      "avionics_type_slot": "sc_sd_gd_gps",
      "wingform_type_slot": "sc_sd_af_foam"
     },
     "note": ""
    },
    {
     "name": "FP-1",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Used from 2024–2025",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_twostroke",
      "avionics_type_slot": "sc_sd_gd_crpa",
      "wingform_type_slot": "sc_sd_af_foam"
     },
     "note": ""
    },
    {
     "name": "Palianytsia",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Announced August 2024",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_microjet",
      "avionics_type_slot": "sc_sd_gd_crpa",
      "wingform_type_slot": "sc_sd_af_jet"
     },
     "note": ""
    },
    {
     "name": "Peklo",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Shown December 2024",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_frag",
      "engine_type_slot": "sc_sd_pr_microjet",
      "avionics_type_slot": "sc_sd_gd_gps",
      "wingform_type_slot": "sc_sd_af_jet"
     },
     "note": ""
    },
    {
     "name": "HX-2",
     "eras": [2030],
     "design": "sc_suicide_drone_frame_3",
     "basis": "built",
     "status": "In service",
     "service": "Supplied by Germany from 2025",
     "modules": {
      "fixed_main_weapon_slot": "sc_sd_wh_tandem",
      "engine_type_slot": "sc_sd_pr_electric",
      "avionics_type_slot": "sc_sd_gd_ai",
      "wingform_type_slot": "sc_sd_af_xwing"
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
     "name": "T-84-120 Yatagan",
     "eras": [2000, 2010],
     "design": "medium_tank_chassis_2",
     "basis": "adapted:T-84-120 Yatahan",
     "status": "Cancelled",
     "service": "Shown 2000 for a Turkish tender it did not win",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "reload_type_slot": "revolver_magazine",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "reactive_armor_gen3"
     },
     "note": "T-84 with a 120 mm gun and bustle autoloader."
    },
    {
     "name": "T-84BM Oplot",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_chassis_2",
     "basis": "mod",
     "status": "Export only",
     "service": "Accepted 2009, built mainly for Thailand",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_5": "tank_aux_engine",
      "special_type_slot_6": "reactive_armor_gen4"
     },
     "note": "Ukraine itself never bought a full batch."
    },
    {
     "name": "Object 477A1 Nota",
     "eras": [2000, 2010],
     "design": "medium_tank_chassis_3",
     "basis": "adapted:Obj. 477A1 Nota",
     "status": "Cancelled",
     "service": "Development ended in the early 2000s",
     "modules": {
      "main_armament_slot": "tank_large_cannon",
      "secondary_armament_slot": "crows_mg",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_heavy",
      "armor_type_slot": "nera_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen6",
      "reload_type_slot": "revolver_magazine",
      "special_type_slot_3": "smoke_launchers",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_6": "reactive_armor_gen2"
     },
     "note": "Successor to the Soviet Molot tank with a 152 mm gun."
    },
    {
     "name": "BMPT-64",
     "eras": [2010, 2020],
     "design": "medium_tank_flame_chassis_1",
     "basis": "mod",
     "status": "Prototype",
     "service": "Shown 2005",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "turret_type_slot": "tank_unmanned_turret",
      "reload_type_slot": "automatic_loading",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_composite_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "special_type_slot_1": "front_mounted_engine",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_3": "afv_atgm_gen3",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "mixed_autocannon_ammo_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "special_type_slot_5": "afv_troop_capacity",
      "special_type_slot_6": "reactive_armor_gen4"
     },
     "note": "Heavy infantry fighting vehicle conversion of the T-64."
    },
    {
     "name": "BMPT Strazh",
     "eras": [2020, 2030],
     "design": "medium_tank_destroyer_chassis_1",
     "basis": "mod",
     "status": "Prototype",
     "service": "Shown 2017",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "secondary_armament_slot": "afv_coax_autocannon_3",
      "ammunition_load_slot": "mixed_autocannon_ammo_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_composite_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "afv_atgm_gen3",
      "special_type_slot_2": "crows_mg",
      "special_type_slot_3": "smoke_launchers_2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "reactive_armor_gen3"
     },
     "note": "Tank support vehicle on a T-64 hull."
    },
    {
     "name": "Azovets",
     "eras": [2020],
     "design": "medium_tank_flame_chassis_1",
     "basis": "adapted:BMPT-64",
     "status": "Prototype",
     "service": "Shown 2015",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "turret_type_slot": "tank_unmanned_turret",
      "reload_type_slot": "automatic_loading",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_composite_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "special_type_slot_1": "front_mounted_engine",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_3": "afv_atgm_gen3",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "mixed_autocannon_ammo_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "special_type_slot_5": "afv_troop_capacity",
      "special_type_slot_6": "reactive_armor_gen4"
     },
     "note": "Urban combat vehicle on a T-64 hull with four 23 mm barrels."
    },
    {
     "name": "Kevlar-E",
     "eras": [2020],
     "design": "medium_tank_flame_chassis_0",
     "basis": "adapted:BMP-1U Shkval",
     "status": "Prototype",
     "service": "Shown October 2018",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "turret_type_slot": "tank_base_tank_turret",
      "reload_type_slot": "automatic_loading",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "afv_atgm_gen2",
      "special_type_slot_2": "smoke_launchers",
      "special_type_slot_3": "afv_gun_ports",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "mixed_autocannon_ammo_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "special_type_slot_5": "afv_troop_capacity"
     },
     "note": "Infantry fighting vehicle on a 2S1 hull."
    },
    {
     "name": "BMP-1M Shkval",
     "eras": [2000, 2010],
     "design": "medium_tank_flame_chassis_0",
     "basis": "adapted:BMP-1",
     "status": "Prototype",
     "service": "Shkval turret upgrade, early 2000s",
     "modules": {
      "main_armament_slot": "afv_assault_gun",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_main_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_2": "afv_atgm_gen2",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "BMP-64 / BMPV-64",
     "eras": [2010],
     "design": "medium_tank_flame_chassis_1",
     "basis": "adapted:BMPT-64",
     "status": "Prototype",
     "service": "Shown 2005",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "turret_type_slot": "tank_unmanned_turret",
      "reload_type_slot": "automatic_loading",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_composite_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "special_type_slot_1": "front_mounted_engine",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_3": "afv_atgm_gen3",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "mixed_autocannon_ammo_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "special_type_slot_5": "afv_troop_capacity",
      "special_type_slot_6": "reactive_armor_gen4"
     },
     "note": ""
    },
    {
     "name": "BMT-72",
     "eras": [2010],
     "design": "medium_tank_destroyer_chassis_2",
     "basis": "adapted:M7 Bradley BFIST",
     "status": "Prototype",
     "service": "Shown 2002",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "secondary_armament_slot": "afv_atgm_gen2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "armor_type_slot": "afv_alum_armor_gen2",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "spaced_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "BTR-4MV1",
     "eras": [2020],
     "design": "medium_tank_amphibious_chassis_2",
     "basis": "adapted:BTR-4MV-N",
     "status": "Prototype",
     "service": "Better protected version, late 2010s",
     "modules": {
      "main_armament_slot": "afv_machine_gun_4",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "afv_composite_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "afv_reverse_doors",
      "special_type_slot_3": "afv_mine_protection",
      "special_type_slot_4": "tank_battlestation_4",
      "special_type_slot_5": "afv_troop_capacity"
     },
     "note": ""
    },
    {
     "name": "Khorunzhyi",
     "eras": [2020],
     "design": "medium_tank_amphibious_chassis_0",
     "basis": "adapted:BTR-60PB",
     "status": "Prototype",
     "service": "Rebuilt BTR-60, shown in the 2010s",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "afv_gasoline_engine_gen1",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_1": "afv_gun_ports",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "BTR-7",
     "eras": [2010],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "adapted:BTR-70",
     "status": "Prototype",
     "service": "Rebuilt BTR-70",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "afv_gasoline_engine_gen2",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_1": "afv_gun_ports",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "BTR-94",
     "eras": [2000],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "adapted:BTR-D",
     "status": "Export only",
     "service": "Built for Jordan",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "afv_troop_capacity",
      "special_type_slot_2": "smoke_launchers",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "Otaman 6x6",
     "eras": [2020],
     "design": "medium_tank_amphibious_chassis_0",
     "basis": "adapted:BTR-60PB",
     "status": "Prototype",
     "service": "Shown in the late 2010s",
     "modules": {
      "main_armament_slot": "afv_machine_gun_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "afv_gasoline_engine_gen1",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_1": "afv_gun_ports",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "Otaman 8x8",
     "eras": [2030],
     "design": "medium_tank_amphibious_chassis_0",
     "basis": "adapted:MT-LB",
     "status": "Prototype",
     "service": "Shown in the 2020s",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "manual_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_1": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "Varan",
     "eras": [2020],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "adapted:FV103 Spartan",
     "status": "Prototype",
     "service": "Shown in the late 2010s",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "afv_troop_capacity",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_3": "afv_reverse_doors",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "Object 477 Molot",
     "eras": [2000],
     "design": "medium_tank_chassis_3",
     "basis": "adapted:Object 477A1 Nota",
     "status": "Cancelled",
     "service": "Soviet-era tank project in Kharkiv",
     "modules": {
      "main_armament_slot": "tank_large_cannon",
      "secondary_armament_slot": "crows_mg",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_heavy",
      "armor_type_slot": "nera_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen6",
      "reload_type_slot": "revolver_magazine",
      "special_type_slot_3": "smoke_launchers",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_6": "reactive_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "Object 490 Buntar",
     "eras": [2000],
     "design": "medium_tank_chassis_3",
     "basis": "adapted:Object 477A1 Nota",
     "status": "Cancelled",
     "service": "Soviet-era tank project in Kharkiv",
     "modules": {
      "main_armament_slot": "tank_large_cannon",
      "secondary_armament_slot": "crows_mg",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_heavy",
      "armor_type_slot": "nera_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen6",
      "reload_type_slot": "revolver_magazine",
      "special_type_slot_3": "smoke_launchers",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_6": "reactive_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "T-55-64",
     "eras": [2000],
     "design": "medium_tank_chassis_0",
     "basis": "adapted:T-55AM",
     "status": "Prototype",
     "service": "Kharkiv upgrade of the T-55",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen1",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_6": "spaced_armor_gen1"
     },
     "note": ""
    },
    {
     "name": "T-55AGM",
     "eras": [2010],
     "design": "medium_tank_chassis_0",
     "basis": "adapted:T-55AM",
     "status": "Export only",
     "service": "Upgrade offered for export",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen1",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_6": "spaced_armor_gen1"
     },
     "note": ""
    },
    {
     "name": "T-62AG",
     "eras": [2010],
     "design": "medium_tank_chassis_0",
     "basis": "adapted:T-55AM",
     "status": "Export only",
     "service": "Upgrade offered for export",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_steel_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen1",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_6": "spaced_armor_gen1"
     },
     "note": ""
    },
    {
     "name": "T-64E",
     "eras": [2010],
     "design": "medium_tank_chassis_1",
     "basis": "adapted:T-64BV",
     "status": "Prototype",
     "service": "Shown 2010",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen2",
      "special_type_slot_4": "tank_battlestation_1",
      "special_type_slot_6": "reactive_armor_gen1",
      "ammunition_load_slot": "mixed_main_ammo_2"
     },
     "note": ""
    },
    {
     "name": "T-Rex",
     "eras": [2020],
     "design": "medium_tank_chassis_1",
     "basis": "adapted:PT-91 Twardy",
     "status": "Concept",
     "service": "Concept, 2016",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "reactive_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "T-72-120",
     "eras": [2000],
     "design": "medium_tank_chassis_1",
     "basis": "adapted:T-72AV",
     "status": "Prototype",
     "service": "120 mm gun upgrade, around 1999",
     "modules": {
      "main_armament_slot": "tank_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_6": "reactive_armor_gen1"
     },
     "note": ""
    },
    {
     "name": "T-72AG",
     "eras": [2000],
     "design": "medium_tank_chassis_1",
     "basis": "adapted:T-72AV",
     "status": "Export only",
     "service": "Upgrade offered for export",
     "modules": {
      "main_armament_slot": "tank_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_4": "tank_battlestation_2",
      "special_type_slot_6": "reactive_armor_gen1"
     },
     "note": ""
    },
    {
     "name": "T-72MP",
     "eras": [2000],
     "design": "medium_tank_chassis_1",
     "basis": "adapted:T-72AMT",
     "status": "Prototype",
     "service": "Shown in the 1990s",
     "modules": {
      "main_armament_slot": "tank_medium_cannon",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "ammunition_load_slot": "mixed_main_ammo_2",
      "turret_type_slot": "tank_soviet_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "additional_mg",
      "special_type_slot_3": "smoothbore_atgm_gen2",
      "special_type_slot_6": "reactive_armor_gen3",
      "special_type_slot_4": "tank_battlestation_2_thermal"
     },
     "note": ""
    },
    {
     "name": "Bastion-03",
     "eras": [2010],
     "design": "medium_tank_rocket_chassis_1",
     "basis": "adapted:BM-27 Uragan",
     "status": "Prototype",
     "service": "Uragan on a KrAZ truck, shown 2010",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen2",
      "turret_type_slot": "tank_no_turret",
      "reload_type_slot": "eight_missile_pack",
      "ammunition_load_slot": "artillery_medium_ammo_2",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "afv_gasoline_engine_gen2",
      "special_type_slot_1": "mine_ammo_1",
      "special_type_slot_2": "cluster_ammo_1",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": ""
    },
    {
     "name": "BTR-3E 90",
     "eras": [2010],
     "design": "medium_tank_destroyer_chassis_2",
     "basis": "adapted:M7 Bradley BFIST",
     "status": "Export only",
     "service": "Fire support version with 90 mm gun",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "secondary_armament_slot": "afv_atgm_gen2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "armor_type_slot": "afv_alum_armor_gen2",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "spaced_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "BTR-4 fire support vehicle",
     "eras": [2020],
     "design": "medium_tank_destroyer_chassis_3",
     "basis": "adapted:M7 Bradley BFIST",
     "status": "Concept",
     "service": "Never entered service",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "secondary_armament_slot": "afv_atgm_gen2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "armor_type_slot": "afv_alum_armor_gen2",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "spaced_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "ZRAK Donets",
     "eras": [2000],
     "design": "medium_tank_aa_chassis_0",
     "basis": "adapted:Flakpanzer Gepard",
     "status": "Prototype",
     "service": "Shown 1999",
     "modules": {
      "main_armament_slot": "spaa_autocannon_2",
      "turret_type_slot": "tank_base_tank_turret",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "proximity_fuze_autocannon_ammo_1",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "special_type_slot_1": "smoke_launchers",
      "special_type_slot_4": "spaa_radar_gen2"
     },
     "note": ""
    },
    {
     "name": "2S27 Ryf",
     "eras": [2020],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "adapted:2S22 Bohdana",
     "status": "Prototype",
     "service": "Never entered service",
     "modules": {
      "main_armament_slot": "art_med_gun_gen3",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "laser_guided_ammo_2",
      "special_type_slot_4": "tank_battlestation_3",
      "ammunition_load_slot": "artillery_medium_ammo_3"
     },
     "note": ""
    },
    {
     "name": "KrAZ-01-1-11",
     "eras": [2010],
     "design": "heavy_util_vehicle_5",
     "basis": "fixed",
     "status": "Prototype",
     "service": "Prototype",
     "modules": {},
     "note": ""
    },
    {
     "name": "Dozor-A",
     "eras": [2000],
     "design": "util_vehicle_5",
     "basis": "fixed",
     "status": "Prototype",
     "service": "Prototype from the 2000s",
     "modules": {},
     "note": ""
    },
    {
     "name": "LuAZ-1901 Geolog",
     "eras": [2000],
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "Prototype",
     "service": "Amphibious prototype",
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
     "name": "An-70",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_2",
     "basis": "mod",
     "status": "Prototype",
     "service": "First flight December 1994, never in series production",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_prop_quad_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_2": "spec_redundant_3",
      "special_slot_type_1": "spec_countermeasures_1"
     },
     "note": "Propfan transport able to use short unpaved runways."
    },
    {
     "name": "Sokil-300",
     "eras": [2020],
     "design": "small_plane_suicide_airframe_2",
     "basis": "built",
     "status": "Prototype",
     "service": "Shown November 2020",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_2",
      "fixed_gun_slot": "spec_recon_2",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_cas_hardpoint_2",
      "engine_type_slot": "engine_prop_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2"
     },
     "note": "Armed drone by the Luch design bureau."
    },
    {
     "name": "ACE ONE",
     "eras": [2020],
     "design": "small_plane_suicide_airframe_2",
     "basis": "built",
     "status": "Prototype",
     "service": "Shown 2021",
     "modules": {
      "fixed_main_weapon_slot": "avionics_drone_2",
      "fixed_gun_slot": "spec_recon_2",
      "fixed_auxiliary_weapon_slot_1": "weap_int_ag_cas_hardpoint_2",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_flyingwing",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_stealthshape_1",
      "special_slot_type_3": "spec_stealthmats_1"
     },
     "note": "Stealth combat drone concept."
    },
    {
     "name": "An-178",
     "eras": [2020],
     "design": "large_plane_air_transport_airframe_2",
     "basis": "adapted:Airbus C-295",
     "status": "Prototype",
     "service": "First flight May 2015",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_redundant_2"
     },
     "note": "Twin-jet transport."
    }
   ]
  },
  {
   "id": "proto-sea",
   "name": "Warships",
   "class": "Cancelled or prototype",
   "variants": [
    {
     "name": "Volodymyr Velykyi class (Project 58250)",
     "eras": [2010, 2020],
     "design": "corvette_hull_4",
     "basis": "mod",
     "status": "Cancelled",
     "service": "Laid down May 2011, stopped by 2014",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_2",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_auxillary_slot": "module_torpedoes_3",
      "fixed_ship_battery_slot": "module_76mm_gun_3",
      "front_1_custom_slot": "module_naval_missile_mount_twin",
      "rear_1_custom_slot": "module_light_helipad_2",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_4"
     },
     "note": "Ukrainian-designed corvette. The lead ship was never finished."
    },
    {
     "name": "Ukraina (Slava class cruiser)",
     "eras": [2000, 2010],
     "design": "cruiser_hull_2",
     "basis": "adapted:Project 1164U Class",
     "status": "Cancelled",
     "service": "Launched August 1990, never commissioned",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power2",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_battery_slot_4": "module_torpedoes_2",
      "fixed_ship_battery_slot_3": "module_naval_missile_mount_quad",
      "fixed_ship_battery_slot_2": "module_esm_2",
      "fixed_ship_battery_slot": "module_127mm_guns_2",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "front_2_custom_slot": "module_ciws_2",
      "mid_1_custom_slot": "module_anti_submarine_mortar",
      "mid_2_custom_slot": "module_ciws_2",
      "rear_1_custom_slot": "module_naval_missile_mount_quad",
      "rear_2_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_4"
     },
     "note": "About 95 percent complete and left in Mykolaiv for lack of money."
    },
    {
     "name": "Haiduk (Project 58200)",
     "eras": [2010],
     "design": "corvette_hull_3",
     "basis": "adapted:Khareef class",
     "status": "Cancelled",
     "service": "Early corvette project, not built",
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
    }
   ]
  },
  {
   "id": "proto-missiles-bm",
   "name": "Ballistic missiles",
   "class": "Missile",
   "variants": [
    {
     "name": "Hrim-2 prototype",
     "eras": [2010, 2020],
     "design": "sc_ballistic_missile_frame_2",
     "basis": "built",
     "status": "Prototype",
     "service": "Developed in the 2010s",
     "modules": {
      "fixed_main_weapon_slot": "sc_bm_wh_he",
      "engine_type_slot": "sc_bm_mo_single",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_bm_re_quasi"
     },
     "note": "Early version of the Sapsan, slowed by lack of money."
    },
    {
     "name": "FP-7",
     "eras": [2030],
     "design": "sc_ballistic_missile_frame_4",
     "basis": "built",
     "status": "Prototype",
     "service": "First test reported early 2026",
     "modules": {
      "fixed_main_weapon_slot": "sc_bm_wh_he",
      "engine_type_slot": "sc_bm_mo_single",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_bm_re_std",
      "special_slot_type_2": "sc_mis_sp_cheap"
     },
     "note": "Ballistic missile by Fire Point with a range of about 200 km."
    },
    {
     "name": "FP-9",
     "eras": [2030],
     "design": "sc_ballistic_missile_frame_4",
     "basis": "built",
     "status": "Prototype",
     "service": "In development",
     "modules": {
      "fixed_main_weapon_slot": "sc_bm_wh_he",
      "engine_type_slot": "sc_bm_mo_two",
      "avionics_type_slot": "sc_bm_gd_gps",
      "wingform_type_slot": "sc_bm_re_std",
      "special_slot_type_2": "sc_mis_sp_cheap"
     },
     "note": "Larger Fire Point ballistic missile with a planned range of about 850 km."
    }
   ]
  }
 ],
 "sources": [
  {
   "title": "Saab: Contract for Gripen E for Ukraine",
   "url": "https://www.saab.com/newsroom/press-releases/2026/saab-signs-contract-for-gripen-e-for-ukraine"
  },
  {
   "title": "Militaryland: 68th Airmobile Brigade",
   "url": "https://militaryland.net/ukraine/air-assault-forces/68th-airmobile-brigade/"
  },
  {
   "title": "Oryx: heavy weaponry supplied to Ukraine",
   "url": "https://www.oryxspioenkop.com/2022/04/answering-call-heavy-weaponry-supplied.html"
  },
  {
   "title": "Militarnyi: Magura brigade receives MaxxPro",
   "url": "https://militarnyi.com/uk/news/brygada-magura-otrymala-bronemashyny-maxxpro/"
  }
 ]
});
