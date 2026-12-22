Archive.addNation({
 "id": "usa",
 "tag": "USA",
 "name": "United States",
 "summary": "Division-centred in 2000, brigade-centred from 2004 to the mid-2020s, now moving toward lighter mobile brigades alongside the armoured force.",
 "divisions": [
  {
   "id": "1st-cavalry-division-2000",
   "type": "Armoured",
   "era": 2000,
   "name": "1st Cavalry Division",
   "designation": "Heavy division, Army of Excellence structure",
   "role": "Armoured breakthrough",
   "status": "In service",
   "targetWidth": 66,
   "columns": [
    {
     "label": "1st Brigade",
     "battalions": ["armor_Bat", "armor_Bat", "Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "2nd Brigade",
     "battalions": ["armor_Bat", "armor_Bat", "Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "3rd Brigade",
     "battalions": ["armor_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "Division Artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_AA_Bat"]
    },
    {
     "label": "Aviation Brigade",
     "battalions": ["attack_helo_bat", "attack_helo_bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Arm_HQ_Comp"],
   "note": "Three ground brigades of three manoeuvre battalions each. One slot is one real battalion. The divisional cavalry squadron is folded into the brigades because the grid allows only five columns."
  },
  {
   "id": "82nd-airborne-division-2000",
   "type": "Airborne",
   "era": 2000,
   "name": "82nd Airborne Division",
   "designation": "Airborne division",
   "role": "Strategic airborne assault",
   "status": "In service",
   "targetWidth": 44,
   "columns": [
    {
     "label": "504th Infantry",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "505th Infantry",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "325th Infantry",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Division Artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Aviation Brigade",
     "battalions": ["attack_helo_bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "Three parachute infantry regiments of three battalions, supported by three battalions of 105 mm towed howitzers."
  },
  {
   "id": "101st-airborne-division-air-assault-2000",
   "type": "Air assault",
   "era": 2000,
   "name": "101st Airborne Division (Air Assault)",
   "designation": "The only air assault division",
   "role": "Deep air assault",
   "status": "In service",
   "targetWidth": 49,
   "columns": [
    {
     "label": "327th Infantry",
     "battalions": ["L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat"],
     "regimental": ["air_assault_arty_battery"]
    },
    {
     "label": "502nd Infantry",
     "battalions": ["L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat"],
     "regimental": ["air_assault_arty_battery"]
    },
    {
     "label": "187th Infantry",
     "battalions": ["L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat"],
     "regimental": ["air_assault_arty_battery"]
    },
    {
     "label": "Division Artillery",
     "battalions": ["air_assault_arty_Bat", "air_assault_arty_Bat", "air_assault_arty_Bat"]
    },
    {
     "label": "Aviation Brigades",
     "battalions": ["attack_helo_bat", "attack_helo_bat", "attack_helo_bat"]
    }
   ],
   "support": ["L_Engi_Comp", "helicopter_combat_service_support", "helicopter_logistics_company", "communications_company", "military_police_attachment", "air_recon_Comp"],
   "note": "Three infantry regiments moved by Black Hawk and Chinook, with three Apache battalions."
  },
  {
   "id": "10th-mountain-division-light-infantry-2000",
   "type": "Light infantry",
   "era": 2000,
   "name": "10th Mountain Division (Light Infantry)",
   "designation": "Light division, two active brigades",
   "role": "Light infantry combat",
   "status": "In service",
   "targetWidth": 37,
   "columns": [
    {
     "label": "1st Brigade",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "2nd Brigade",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Division Artillery",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat"]
    },
    {
     "label": "Air Defence",
     "battalions": ["AA_Inf_Bat"]
    },
    {
     "label": "Aviation Brigade",
     "battalions": ["attack_helo_bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "Foot infantry with towed 105 mm guns. Despite the name it was not trained as a mountain division at this time."
  },
  {
   "id": "3rd-infantry-division-mechanized-2000",
   "type": "Mechanised infantry",
   "era": 2000,
   "name": "3rd Infantry Division (Mechanized)",
   "designation": "Heavy division with more Bradley than Abrams battalions",
   "role": "Mechanised manoeuvre",
   "status": "In service",
   "targetWidth": 66,
   "columns": [
    {
     "label": "1st Brigade",
     "battalions": ["armor_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "2nd Brigade",
     "battalions": ["armor_Bat", "armor_Bat", "Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "3rd Brigade",
     "battalions": ["armor_Bat", "Arm_Inf_Bat", "Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "Division Artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_AA_Bat"]
    },
    {
     "label": "Aviation Brigade",
     "battalions": ["attack_helo_bat", "attack_helo_bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Mech_HQ_Comp"],
   "note": "Three brigades, with rifle battalions in Bradleys outnumbering the tank battalions."
  },
  {
   "id": "2nd-infantry-division-korea-2000",
   "type": "Combined forward division",
   "era": 2000,
   "name": "2nd Infantry Division (Korea)",
   "designation": "Forward division in South Korea",
   "role": "Forward defence",
   "status": "In service",
   "targetWidth": 45,
   "columns": [
    {
     "label": "1st Brigade",
     "battalions": ["armor_Bat", "armor_Bat", "Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "2nd Brigade",
     "battalions": ["Arm_Inf_Bat"]
    },
    {
     "label": "2nd Brigade Air Assault",
     "battalions": ["L_Air_assault_Bat", "L_Air_assault_Bat"],
     "regimental": ["air_assault_arty_battery"]
    },
    {
     "label": "Division Artillery",
     "battalions": ["SP_Arty_Bat", "SP_Arty_Bat", "SP_R_arty_Bat", "SP_AA_Bat"]
    },
    {
     "label": "Aviation Brigade",
     "battalions": ["attack_helo_bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "An unusual mix of tank, mechanised and air assault battalions. Battalion totals are approximate."
  },
  {
   "id": "3rd-armored-cavalry-regiment-2000",
   "type": "Armoured cavalry",
   "era": 2000,
   "name": "3rd Armored Cavalry Regiment",
   "designation": "Heavy cavalry regiment",
   "role": "Screening and covering force",
   "status": "In service",
   "targetWidth": 44,
   "columns": [
    {
     "label": "1st Squadron",
     "battalions": ["smol_armor_Bat", "smol_armor_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "2nd Squadron",
     "battalions": ["smol_armor_Bat", "smol_armor_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "3rd Squadron",
     "battalions": ["smol_armor_Bat", "smol_armor_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "Howitzer Batteries",
     "battalions": ["smol_SP_Arty_Bat", "smol_SP_Arty_Bat", "smol_SP_Arty_Bat"]
    },
    {
     "label": "4th Aviation Squadron",
     "battalions": ["attack_helo_bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Each ground squadron had three cavalry troops, a tank company and its own howitzer battery."
  },
  {
   "id": "2nd-armored-cavalry-regiment-light-2000",
   "type": "Light cavalry",
   "era": 2000,
   "name": "2nd Armored Cavalry Regiment (Light)",
   "designation": "Light cavalry regiment",
   "role": "Fast reconnaissance",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Cavalry Squadrons",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"],
     "regimental": ["Mot_Recce_Comp"]
    },
    {
     "label": "Artillery",
     "battalions": ["Arty_Bat"]
    },
    {
     "label": "Aviation Squadron",
     "battalions": ["attack_helo_bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Humvee-mounted cavalry with TOW missiles."
  },
  {
   "id": "1st-marine-division-2000",
   "type": "Marine",
   "era": 2000,
   "name": "1st Marine Division",
   "designation": "Marine ground combat element",
   "role": "Amphibious and expeditionary warfare",
   "status": "In service",
   "targetWidth": 54,
   "columns": [
    {
     "label": "1st Marines",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "5th Marines",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "7th Marines",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Tanks and Light Armour",
     "battalions": ["armor_Bat", "L_arm_Bat"]
    },
    {
     "label": "11th Marines",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "Three infantry regiments, a tank battalion, light armoured reconnaissance and an artillery regiment."
  },
  {
   "id": "75th-ranger-regiment-2000",
   "type": "Special operations",
   "era": 2000,
   "name": "75th Ranger Regiment",
   "designation": "Special operations light infantry",
   "role": "Raids and airfield seizure",
   "status": "In service",
   "targetWidth": 15,
   "columns": [
    {
     "label": "1st Battalion",
     "battalions": ["L_Ranger_Bat"]
    },
    {
     "label": "2nd Battalion",
     "battalions": ["L_Ranger_Bat"]
    },
    {
     "label": "3rd Battalion",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Three Ranger battalions. A special troops battalion was added in 2007."
  },
  {
   "id": "5th-special-forces-group-2000",
   "type": "Special operations",
   "era": 2000,
   "name": "5th Special Forces Group",
   "designation": "Army Special Forces group",
   "role": "Unconventional warfare",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "1st Battalion",
     "battalions": ["Special_Forces"]
    },
    {
     "label": "2nd Battalion",
     "battalions": ["Special_Forces"]
    },
    {
     "label": "3rd Battalion",
     "battalions": ["Special_Forces"]
    }
   ],
   "support": ["combat_service_support_company", "communications_company", "medical_company", "L_Ranger_Recce_Comp"],
   "note": "Three battalions of Green Berets. A fourth battalion existed from about 2008 until the mid-2010s."
  },
  {
   "id": "heavy-brigade-combat-team-2010",
   "type": "Armoured",
   "era": 2010,
   "name": "Heavy Brigade Combat Team",
   "designation": "1st HBCT, 3rd Infantry Division",
   "role": "Armoured manoeuvre",
   "status": "In service",
   "targetWidth": 34,
   "columns": [
    {
     "label": "1st CAB",
     "battalions": ["smol_armor_Bat", "smol_armor_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "2nd CAB",
     "battalions": ["smol_armor_Bat", "smol_armor_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "Cavalry Squadron",
     "battalions": ["smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["smol_SP_Arty_Bat", "smol_SP_Arty_Bat"]
    }
   ],
   "support": ["Armored_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Drone_Recce_Comp", "Arm_HQ_Comp"],
   "note": "Modular brigade with two combined arms battalions, each of two tank and two rifle companies. New Companies Expanded company units reproduce that mix. The type was renamed Armored BCT in 2012."
  },
  {
   "id": "infantry-brigade-combat-team-airborne-2010",
   "type": "Airborne",
   "era": 2010,
   "name": "Infantry Brigade Combat Team (Airborne)",
   "designation": "1st Brigade, 82nd Airborne Division",
   "role": "Airborne assault",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Parachute Infantry",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Cavalry Squadron",
     "battalions": ["Mot_Inf_Bat"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "pathfinder_company"],
   "note": "Parachute infantry held at short notice. In 2010 the brigade had two infantry battalions and gained a third after 2013."
  },
  {
   "id": "stryker-brigade-combat-team-2010",
   "type": "Stryker",
   "era": 2010,
   "name": "Stryker Brigade Combat Team",
   "designation": "3rd SBCT, 2nd Infantry Division",
   "role": "Medium-weight infantry",
   "status": "In service",
   "targetWidth": 35,
   "columns": [
    {
     "label": "1st Infantry Battalion",
     "battalions": ["smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat"],
     "regimental": ["Heavy_mortar_company"]
    },
    {
     "label": "2nd Infantry Battalion",
     "battalions": ["smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat"],
     "regimental": ["Heavy_mortar_company"]
    },
    {
     "label": "3rd Infantry Battalion",
     "battalions": ["smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat"],
     "regimental": ["Heavy_mortar_company"]
    },
    {
     "label": "Cavalry Squadron",
     "battalions": ["smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat"],
     "regimental": ["Mech_Recce_Comp"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Drone_Recce_Comp"],
   "note": "Three Stryker infantry battalions of three rifle companies, a reconnaissance squadron and one battalion of towed M777 howitzers."
  },
  {
   "id": "infantry-brigade-combat-team-air-assault-2010",
   "type": "Air assault",
   "era": 2010,
   "name": "Infantry Brigade Combat Team (Air Assault)",
   "designation": "1st Brigade, 101st Airborne Division",
   "role": "Air assault",
   "status": "In service",
   "targetWidth": 19,
   "columns": [
    {
     "label": "Infantry Battalions",
     "battalions": ["L_Air_assault_Bat", "L_Air_assault_Bat"],
     "regimental": ["air_assault_arty_battery"]
    },
    {
     "label": "Cavalry Squadron",
     "battalions": ["Mot_Inf_Bat"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["air_assault_arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "helicopter_combat_service_support", "communications_company", "military_police_attachment", "air_recon_Comp"],
   "note": "Two air assault infantry battalions under the modular structure."
  },
  {
   "id": "infantry-brigade-combat-team-2010",
   "type": "Light infantry",
   "era": 2010,
   "name": "Infantry Brigade Combat Team",
   "designation": "3rd Brigade, 10th Mountain Division",
   "role": "Light infantry combat",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "1st Infantry Battalion",
     "battalions": ["L_Inf_Bat"]
    },
    {
     "label": "2nd Infantry Battalion",
     "battalions": ["L_Inf_Bat"]
    },
    {
     "label": "Cavalry Squadron",
     "battalions": ["Mot_Inf_Bat"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Modular brigade with two infantry battalions, a cavalry squadron and 105 mm guns."
  },
  {
   "id": "3rd-armored-cavalry-regiment-2010",
   "type": "Armoured cavalry",
   "era": 2010,
   "name": "3rd Armored Cavalry Regiment",
   "designation": "Heavy cavalry regiment",
   "role": "Screening and covering force",
   "status": "In service",
   "targetWidth": 44,
   "columns": [
    {
     "label": "1st Squadron",
     "battalions": ["smol_armor_Bat", "smol_armor_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "2nd Squadron",
     "battalions": ["smol_armor_Bat", "smol_armor_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "3rd Squadron",
     "battalions": ["smol_armor_Bat", "smol_armor_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "Howitzer Batteries",
     "battalions": ["smol_SP_Arty_Bat", "smol_SP_Arty_Bat", "smol_SP_Arty_Bat"]
    },
    {
     "label": "4th Aviation Squadron",
     "battalions": ["attack_helo_bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company"],
   "note": "Each ground squadron had three cavalry troops, a tank company and its own howitzer battery."
  },
  {
   "id": "1st-marine-division-2010",
   "type": "Marine",
   "era": 2010,
   "name": "1st Marine Division",
   "designation": "Marine ground combat element",
   "role": "Amphibious and expeditionary warfare",
   "status": "In service",
   "targetWidth": 54,
   "columns": [
    {
     "label": "1st Marines",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "5th Marines",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "7th Marines",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Tanks and Light Armour",
     "battalions": ["armor_Bat", "L_arm_Bat"]
    },
    {
     "label": "11th Marines",
     "battalions": ["Arty_Bat", "Arty_Bat", "Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment"],
   "note": "Three infantry regiments, a tank battalion, light armoured reconnaissance and an artillery regiment."
  },
  {
   "id": "75th-ranger-regiment-2010",
   "type": "Special operations",
   "era": 2010,
   "name": "75th Ranger Regiment",
   "designation": "Special operations light infantry",
   "role": "Raids and airfield seizure",
   "status": "In service",
   "targetWidth": 15,
   "columns": [
    {
     "label": "1st Battalion",
     "battalions": ["L_Ranger_Bat"]
    },
    {
     "label": "2nd Battalion",
     "battalions": ["L_Ranger_Bat"]
    },
    {
     "label": "3rd Battalion",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Three Ranger battalions. A special troops battalion was added in 2007."
  },
  {
   "id": "5th-special-forces-group-2010",
   "type": "Special operations",
   "era": 2010,
   "name": "5th Special Forces Group",
   "designation": "Army Special Forces group",
   "role": "Unconventional warfare",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "1st Battalion",
     "battalions": ["Special_Forces"]
    },
    {
     "label": "2nd Battalion",
     "battalions": ["Special_Forces"]
    },
    {
     "label": "3rd Battalion",
     "battalions": ["Special_Forces"]
    }
   ],
   "support": ["combat_service_support_company", "communications_company", "medical_company", "L_Ranger_Recce_Comp"],
   "note": "Three battalions of Green Berets. A fourth battalion existed from about 2008 until the mid-2010s."
  },
  {
   "id": "combat-aviation-brigade-2010",
   "type": "Aviation",
   "era": 2010,
   "name": "Combat Aviation Brigade",
   "designation": "Division aviation brigade",
   "role": "Air manoeuvre and attack",
   "status": "In service",
   "targetWidth": 12,
   "columns": [
    {
     "label": "Attack Battalions",
     "battalions": ["attack_helo_bat", "attack_helo_bat"]
    },
    {
     "label": "Assault and Lift Battalions",
     "battalions": ["Air_Transport_Bat", "Air_Transport_Bat"]
    }
   ],
   "support": ["helicopter_combat_service_support", "helicopter_logistics_company", "airmobile_maintenance_company", "communications_company", "air_recon_Comp"],
   "note": "Apache, Black Hawk and Chinook battalions supporting a division."
  },
  {
   "id": "214th-fires-brigade-2010",
   "type": "Artillery",
   "era": 2010,
   "name": "214th Fires Brigade",
   "designation": "Long-range artillery brigade",
   "role": "Deep fires",
   "status": "In service",
   "targetWidth": 16,
   "columns": [
    {
     "label": "Rocket Artillery",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["logistics_company", "combat_maintenance_company", "communications_company"],
   "note": "MLRS and HIMARS battalions."
  },
  {
   "id": "armored-brigade-combat-team-2020",
   "type": "Armoured",
   "era": 2020,
   "name": "Armored Brigade Combat Team",
   "designation": "ABCT, 1st Cavalry Division",
   "role": "Armoured breakthrough",
   "status": "In service",
   "targetWidth": 42,
   "columns": [
    {
     "label": "1st CAB",
     "battalions": ["smol_armor_Bat", "smol_armor_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "2nd CAB",
     "battalions": ["smol_armor_Bat", "smol_armor_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "3rd CAB",
     "battalions": ["smol_armor_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "Cavalry Squadron",
     "battalions": ["smol_armor_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["smol_SP_Arty_Bat", "smol_SP_Arty_Bat", "smol_SP_Arty_Bat"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Drone_Recce_Comp", "Arm_HQ_Comp"],
   "note": "The post-2013 design has three combined arms battalions, a cavalry squadron with its own tank company and a three-battery Paladin battalion. The Congressional Research Service counts 87 Abrams per brigade."
  },
  {
   "id": "infantry-brigade-combat-team-airborne-2020",
   "type": "Airborne",
   "era": 2020,
   "name": "Infantry Brigade Combat Team (Airborne)",
   "designation": "1st Brigade, 82nd Airborne Division",
   "role": "Airborne assault",
   "status": "In service",
   "targetWidth": 22,
   "columns": [
    {
     "label": "Parachute Infantry",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Cavalry Squadron",
     "battalions": ["Mot_Inf_Bat"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "pathfinder_company"],
   "note": "Parachute infantry held at short notice. In 2010 the brigade had two infantry battalions and gained a third after 2013."
  },
  {
   "id": "stryker-brigade-combat-team-2020",
   "type": "Stryker",
   "era": 2020,
   "name": "Stryker Brigade Combat Team",
   "designation": "2nd Cavalry Regiment",
   "role": "Medium-weight infantry",
   "status": "In service",
   "targetWidth": 35,
   "columns": [
    {
     "label": "1st Infantry Battalion",
     "battalions": ["smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat"],
     "regimental": ["Heavy_mortar_company"]
    },
    {
     "label": "2nd Infantry Battalion",
     "battalions": ["smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat"],
     "regimental": ["Heavy_mortar_company"]
    },
    {
     "label": "3rd Infantry Battalion",
     "battalions": ["smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat"],
     "regimental": ["Heavy_mortar_company"]
    },
    {
     "label": "Cavalry Squadron",
     "battalions": ["smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat"],
     "regimental": ["Mech_Recce_Comp"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Drone_Recce_Comp"],
   "note": "Three Stryker infantry squadrons, some with 30 mm Dragoon vehicles."
  },
  {
   "id": "infantry-brigade-combat-team-air-assault-2020",
   "type": "Air assault",
   "era": 2020,
   "name": "Infantry Brigade Combat Team (Air Assault)",
   "designation": "2nd Brigade, 101st Airborne Division",
   "role": "Air assault",
   "status": "In service",
   "targetWidth": 39,
   "columns": [
    {
     "label": "1-502 Infantry",
     "battalions": ["L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat"],
     "regimental": ["air_assault_arty_battery"]
    },
    {
     "label": "2-502 Infantry",
     "battalions": ["L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat"],
     "regimental": ["air_assault_arty_battery"]
    },
    {
     "label": "1-26 Infantry",
     "battalions": ["L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat"],
     "regimental": ["air_assault_arty_battery"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["air_assault_arty_Bat", "air_assault_arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "helicopter_combat_service_support", "communications_company", "military_police_attachment", "air_recon_Comp"],
   "note": "Three air assault battalions with towed light artillery. Lift comes from the division combat aviation brigade."
  },
  {
   "id": "infantry-brigade-combat-team-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "Infantry Brigade Combat Team",
   "designation": "2nd Brigade, 10th Mountain Division",
   "role": "Light infantry combat",
   "status": "In service",
   "targetWidth": 24,
   "columns": [
    {
     "label": "Infantry Battalions",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["AT_company"]
    },
    {
     "label": "Cavalry Squadron",
     "battalions": ["Mot_Inf_Bat"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Sniper_company", "Drone_Recce_Comp"],
   "note": "A third infantry battalion was added after 2013."
  },
  {
   "id": "2nd-marine-division-2020",
   "type": "Marine",
   "era": 2020,
   "name": "2nd Marine Division",
   "designation": "Marine ground combat element",
   "role": "Amphibious and expeditionary warfare",
   "status": "In service",
   "targetWidth": 46,
   "columns": [
    {
     "label": "2nd Marines",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "6th Marines",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "8th Marines",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Tanks and Light Armour",
     "battalions": ["armor_Bat", "L_arm_Bat"]
    },
    {
     "label": "10th Marines",
     "battalions": ["Arty_Bat", "Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Drone_Recce_Comp"],
   "note": "The tank battalions were disbanded during 2020 and 2021."
  },
  {
   "id": "75th-ranger-regiment-2020",
   "type": "Special operations",
   "era": 2020,
   "name": "75th Ranger Regiment",
   "designation": "Special operations light infantry",
   "role": "Raids and airfield seizure",
   "status": "In service",
   "targetWidth": 15,
   "columns": [
    {
     "label": "1st Battalion",
     "battalions": ["L_Ranger_Bat"]
    },
    {
     "label": "2nd Battalion",
     "battalions": ["L_Ranger_Bat"]
    },
    {
     "label": "3rd Battalion",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Three Ranger battalions. A special troops battalion was added in 2007."
  },
  {
   "id": "5th-special-forces-group-2020",
   "type": "Special operations",
   "era": 2020,
   "name": "5th Special Forces Group",
   "designation": "Army Special Forces group",
   "role": "Unconventional warfare",
   "status": "In service",
   "targetWidth": 20,
   "columns": [
    {
     "label": "1st Battalion",
     "battalions": ["Special_Forces"]
    },
    {
     "label": "2nd Battalion",
     "battalions": ["Special_Forces"]
    },
    {
     "label": "3rd Battalion",
     "battalions": ["Special_Forces"]
    }
   ],
   "support": ["combat_service_support_company", "communications_company", "medical_company", "L_Ranger_Recce_Comp"],
   "note": "Three battalions of Green Berets. A fourth battalion existed from about 2008 until the mid-2010s."
  },
  {
   "id": "combat-aviation-brigade-2020",
   "type": "Aviation",
   "era": 2020,
   "name": "Combat Aviation Brigade",
   "designation": "Division aviation brigade",
   "role": "Air manoeuvre and attack",
   "status": "In service",
   "targetWidth": 12,
   "columns": [
    {
     "label": "Attack Battalions",
     "battalions": ["attack_helo_bat", "attack_helo_bat"]
    },
    {
     "label": "Assault and Lift Battalions",
     "battalions": ["Air_Transport_Bat", "Air_Transport_Bat"]
    }
   ],
   "support": ["helicopter_combat_service_support", "helicopter_logistics_company", "airmobile_maintenance_company", "communications_company", "air_recon_Comp"],
   "note": "Apache, Black Hawk and Chinook battalions supporting a division."
  },
  {
   "id": "17th-field-artillery-brigade-2020",
   "type": "Artillery",
   "era": 2020,
   "name": "17th Field Artillery Brigade",
   "designation": "Long-range artillery brigade",
   "role": "Deep fires",
   "status": "In service",
   "targetWidth": 12,
   "columns": [
    {
     "label": "HIMARS Battalions",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["logistics_company", "combat_maintenance_company", "communications_company"],
   "note": "HIMARS brigade working for a corps."
  },
  {
   "id": "armored-brigade-combat-team-m1e3-2030",
   "type": "Armoured",
   "era": 2030,
   "name": "Armored Brigade Combat Team (M1E3)",
   "designation": "Lead ABCT, 1st Cavalry Division",
   "role": "Armoured breakthrough",
   "status": "Planned",
   "targetWidth": 40,
   "columns": [
    {
     "label": "1st CAB",
     "battalions": ["smol_armor_Bat", "smol_armor_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "2nd CAB",
     "battalions": ["smol_armor_Bat", "smol_armor_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "3rd CAB",
     "battalions": ["smol_armor_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Combat_engineer_company"]
    },
    {
     "label": "Cavalry Squadron",
     "battalions": ["smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat", "smol_Arm_Inf_Bat"],
     "regimental": ["Arm_Recce_Comp"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["smol_SP_Arty_Bat", "smol_SP_Arty_Bat", "smol_SP_Arty_Bat"],
     "regimental": ["drone_tactical_company"]
    }
   ],
   "support": ["Armored_Engi_Comp", "H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Drone_Recce_Comp", "Arm_HQ_Comp"],
   "note": "Assumes the 2020 battalion structure continues, with M1E3 in the lead brigade and organic drones added. The Army has not said how many brigades will convert."
  },
  {
   "id": "mobile-brigade-combat-team-airborne-2030",
   "type": "Airborne",
   "era": 2030,
   "name": "Mobile Brigade Combat Team (Airborne)",
   "designation": "82nd Airborne Division",
   "role": "Airborne assault",
   "status": "Projected",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Parachute Infantry",
     "battalions": ["Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat", "Mot_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "pathfinder_company"],
   "note": "Parachute brigade using light Infantry Squad Vehicles."
  },
  {
   "id": "stryker-brigade-combat-team-2030",
   "type": "Stryker",
   "era": 2030,
   "name": "Stryker Brigade Combat Team",
   "designation": "2nd Cavalry Regiment",
   "role": "Medium-weight infantry",
   "status": "Projected",
   "targetWidth": 36,
   "columns": [
    {
     "label": "1st Infantry Battalion",
     "battalions": ["smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat"],
     "regimental": ["Heavy_mortar_company"]
    },
    {
     "label": "2nd Infantry Battalion",
     "battalions": ["smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat"],
     "regimental": ["Heavy_mortar_company"]
    },
    {
     "label": "3rd Infantry Battalion",
     "battalions": ["smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat"],
     "regimental": ["Heavy_mortar_company"]
    },
    {
     "label": "Cavalry Squadron",
     "battalions": ["smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat", "smol_Mech_Inf_Bat"],
     "regimental": ["Mech_Recce_Comp"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["Arty_Bat"]
    }
   ],
   "support": ["H_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "military_police_attachment", "Drone_Recce_Comp", "Sniper_company"],
   "note": "Fewer Stryker brigades remain as others convert to mobile brigades."
  },
  {
   "id": "mobile-brigade-combat-team-air-assault-2030",
   "type": "Air assault",
   "era": 2030,
   "name": "Mobile Brigade Combat Team (Air Assault)",
   "designation": "101st Airborne Division",
   "role": "Air assault",
   "status": "Projected",
   "targetWidth": 18,
   "columns": [
    {
     "label": "Infantry Battalions",
     "battalions": ["L_Air_assault_Bat", "L_Air_assault_Bat", "L_Air_assault_Bat"],
     "regimental": ["air_assault_arty_battery"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["air_assault_arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "helicopter_combat_service_support", "helicopter_logistics_company", "communications_company", "air_recon_Comp"],
   "note": "Air assault brigade with Infantry Squad Vehicles and drones."
  },
  {
   "id": "mobile-brigade-combat-team-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "Mobile Brigade Combat Team",
   "designation": "2nd Mobile Brigade, 101st Airborne Division",
   "role": "Dispersed light manoeuvre",
   "status": "Projected",
   "targetWidth": 30,
   "columns": [
    {
     "label": "1st Battalion",
     "battalions": ["Mot_Inf_Bat", "smol_Mot_Inf_Bat", "smol_Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "2nd Battalion",
     "battalions": ["Mot_Inf_Bat", "smol_Mot_Inf_Bat", "smol_Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    },
    {
     "label": "3rd Battalion",
     "battalions": ["Mot_Inf_Bat", "smol_Mot_Inf_Bat", "smol_Mot_Inf_Bat"],
     "regimental": ["Mot_AT_company"]
    }
   ],
   "support": ["L_Engi_Comp", "logistics_company", "communications_company", "Drone_Recce_Comp", "Sniper_company"],
   "note": "About 1,900 soldiers in three infantry battalions riding Infantry Squad Vehicles, each with a multi-purpose company, plus a brigade reconnaissance company. The Army plans 25 of these brigades."
  },
  {
   "id": "1st-marine-division-force-design-2030",
   "type": "Marine",
   "era": 2030,
   "name": "1st Marine Division (Force Design)",
   "designation": "Marine division without tanks",
   "role": "Expeditionary warfare",
   "status": "Projected",
   "targetWidth": 41,
   "columns": [
    {
     "label": "1st Marines",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "5th Marines",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "7th Marines",
     "battalions": ["L_Marine_Bat", "L_Marine_Bat"],
     "regimental": ["Arty_Battery"]
    },
    {
     "label": "Light Armour",
     "battalions": ["L_arm_Bat"]
    },
    {
     "label": "11th Marines",
     "battalions": ["Arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp"],
   "note": "Infantry regiments kept for general crisis response, with HIMARS and no tanks."
  },
  {
   "id": "3rd-marine-littoral-regiment-2030",
   "type": "Marine littoral",
   "era": 2030,
   "name": "3rd Marine Littoral Regiment",
   "designation": "Island-based sea denial regiment",
   "role": "Sea denial",
   "status": "Projected",
   "targetWidth": 12,
   "columns": [
    {
     "label": "Littoral Combat Team",
     "battalions": ["L_Marine_Bat"]
    },
    {
     "label": "Anti-Ship Missile Battery",
     "battalions": ["smol_SP_R_Arty_Bat"]
    },
    {
     "label": "Littoral Anti-Air Battalion",
     "battalions": ["SP_AA_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "logistics_company", "communications_company", "Sniper_company"],
   "note": "One infantry battalion, an NMESIS anti-ship missile battery and an air-defence battalion."
  },
  {
   "id": "2nd-brigade-11th-airborne-division-2030",
   "type": "Arctic airborne",
   "era": 2030,
   "name": "2nd Brigade, 11th Airborne Division",
   "designation": "Arctic parachute brigade in Alaska",
   "role": "Arctic operations",
   "status": "Projected",
   "targetWidth": 20,
   "columns": [
    {
     "label": "Parachute Infantry",
     "battalions": ["L_Air_Inf_Bat", "L_Air_Inf_Bat"],
     "regimental": ["Weapons_company"]
    },
    {
     "label": "Cavalry Squadron",
     "battalions": ["Mot_Inf_Bat"]
    },
    {
     "label": "Fires Battalion",
     "battalions": ["Arty_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "combat_maintenance_company", "communications_company", "Drone_Recce_Comp", "Sniper_company"],
   "note": "The division was formed in June 2022 from the two Army brigades in Alaska."
  },
  {
   "id": "75th-ranger-regiment-2030",
   "type": "Special operations",
   "era": 2030,
   "name": "75th Ranger Regiment",
   "designation": "Special operations light infantry",
   "role": "Raids and airfield seizure",
   "status": "Projected",
   "targetWidth": 15,
   "columns": [
    {
     "label": "1st Battalion",
     "battalions": ["L_Ranger_Bat"]
    },
    {
     "label": "2nd Battalion",
     "battalions": ["L_Ranger_Bat"]
    },
    {
     "label": "3rd Battalion",
     "battalions": ["L_Ranger_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "L_Ranger_Recce_Comp", "Sniper_company"],
   "note": "Three Ranger battalions. A special troops battalion was added in 2007."
  },
  {
   "id": "5th-special-forces-group-2030",
   "type": "Special operations",
   "era": 2030,
   "name": "5th Special Forces Group",
   "designation": "Army Special Forces group",
   "role": "Unconventional warfare",
   "status": "Projected",
   "targetWidth": 20,
   "columns": [
    {
     "label": "1st Battalion",
     "battalions": ["Special_Forces"]
    },
    {
     "label": "2nd Battalion",
     "battalions": ["Special_Forces"]
    },
    {
     "label": "3rd Battalion",
     "battalions": ["Special_Forces"]
    }
   ],
   "support": ["combat_service_support_company", "communications_company", "medical_company", "L_Ranger_Recce_Comp"],
   "note": "Three battalions of Green Berets. A fourth battalion existed from about 2008 until the mid-2010s."
  },
  {
   "id": "combat-aviation-brigade-2030",
   "type": "Aviation",
   "era": 2030,
   "name": "Combat Aviation Brigade",
   "designation": "Division aviation brigade",
   "role": "Air manoeuvre and attack",
   "status": "Projected",
   "targetWidth": 12,
   "columns": [
    {
     "label": "Attack Battalions",
     "battalions": ["attack_helo_bat", "attack_helo_bat"]
    },
    {
     "label": "Assault and Lift Battalions",
     "battalions": ["Air_Transport_Bat", "Air_Transport_Bat"]
    }
   ],
   "support": ["helicopter_combat_service_support", "helicopter_logistics_company", "airmobile_maintenance_company", "communications_company", "air_recon_Comp"],
   "note": "Apache, Black Hawk and Chinook battalions supporting a division."
  },
  {
   "id": "17th-field-artillery-brigade-2030",
   "type": "Artillery",
   "era": 2030,
   "name": "17th Field Artillery Brigade",
   "designation": "Long-range artillery brigade",
   "role": "Deep fires",
   "status": "Projected",
   "targetWidth": 12,
   "columns": [
    {
     "label": "HIMARS Battalions",
     "battalions": ["SP_R_arty_Bat", "SP_R_arty_Bat"]
    }
   ],
   "support": ["logistics_company", "combat_maintenance_company", "communications_company"],
   "note": "HIMARS brigade working for a corps."
  }
 ],
 "equipment": [
  {
   "id": "tanks",
   "name": "Main battle tanks",
   "class": "Main battle tank",
   "variants": [
    {
     "name": "M1A1 Abrams",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_chassis_1",
     "basis": "adapted:M1A1HA Abrams",
     "status": "In service",
     "service": "Fielded from 1985",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "ammunition_load_slot": "anti_armor_main_ammo_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_gas_turbine_engine_gen3",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "tank_aux_engine",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_3": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_2_thermal"
     },
     "note": "Army, Marine Corps and National Guard tank, improved by the AIM and SA rebuilds."
    },
    {
     "name": "M1A2 Abrams",
     "eras": [2000],
     "design": "medium_tank_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Fielded 1992",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen2",
      "engine_type_slot": "tank_gas_turbine_engine_gen3",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "crows_mg",
      "special_type_slot_3": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_3",
      "ammunition_load_slot": "anti_armor_main_ammo_2"
     },
     "note": "120 mm M256, commander’s independent thermal viewer and depleted-uranium armour."
    },
    {
     "name": "M1A2 SEP Abrams",
     "eras": [2010],
     "design": "medium_tank_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "Fielded from 1999",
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
     "name": "M1A2 SEP v2 Abrams",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Fielded from 2008",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "tank_composite_armor_gen3",
      "engine_type_slot": "tank_gas_turbine_engine_gen4",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_2": "crows_mg",
      "special_type_slot_3": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_5": "tank_aux_engine_2",
      "ammunition_load_slot": "anti_armor_main_ammo_3"
     },
     "note": "Second-generation thermal sights, colour displays, remote .50 calibre station and auxiliary power."
    },
    {
     "name": "M1A2 SEP v3 Abrams",
     "eras": [2020, 2030],
     "design": "medium_tank_chassis_3",
     "basis": "built",
     "status": "In service",
     "service": "First brigade equipped 2020",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_4",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "nera_armor_gen2",
      "engine_type_slot": "tank_gas_turbine_engine_gen5",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "hardkill_system_gen1",
      "special_type_slot_2": "crows_mg",
      "special_type_slot_3": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_4",
      "special_type_slot_5": "tank_aux_engine_2",
      "ammunition_load_slot": "anti_armor_main_ammo_3"
     },
     "note": "Ammunition datalink, improved armour package and Trophy active protection on selected brigades."
    },
    {
     "name": "M1E3 Abrams",
     "eras": [2030],
     "design": "medium_tank_chassis_3",
     "basis": "built",
     "status": "Planned",
     "service": "First prototype delivered December 2025, platoon trials planned for 2026",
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
      "special_type_slot_3": "wet_ammo_storage",
      "special_type_slot_4": "tank_battlestation_4",
      "special_type_slot_6": "reactive_armor_gen4",
      "ammunition_load_slot": "anti_armor_main_ammo_4"
     },
     "note": "Reduced crew, autoloader and a diesel-based powerpack replace the turbine layout. Production was expected to start around 2027."
    }
   ]
  },
  {
   "id": "cavalry",
   "name": "Cavalry and light armour",
   "class": "Reconnaissance vehicle",
   "variants": [
    {
     "name": "M3A2 Bradley CFV",
     "eras": [2000],
     "design": "medium_tank_destroyer_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "Fielded from 1988",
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
     "name": "M3A3 Bradley CFV",
     "eras": [2010, 2020],
     "design": "medium_tank_destroyer_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "Fielded from 2000",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "secondary_armament_slot": "afv_atgm_gen2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "armor_type_slot": "afv_alum_armor_gen2",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_6": "spaced_armor_gen2"
     },
     "note": ""
    },
    {
     "name": "M1128 Stryker MGS",
     "eras": [2010, 2020],
     "design": "medium_tank_destroyer_chassis_2",
     "basis": "adapted:B1 Centauro",
     "status": "In service",
     "service": "Fielded from 2006, retired 2022",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_4": "tank_battlestation_3",
      "ammunition_load_slot": "mixed_main_ammo_2"
     },
     "note": "Wheeled 105 mm gun system in an unmanned mount."
    }
   ]
  },
  {
   "id": "ifv",
   "name": "Infantry fighting vehicles",
   "class": "Infantry fighting vehicle",
   "variants": [
    {
     "name": "M2A2 ODS Bradley",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_flame_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Fielded from 1996",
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
      "special_type_slot_3": "afv_atgm_gen2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "special_type_slot_6": "spaced_armor_gen2",
      "ammunition_load_slot": "mixed_autocannon_ammo_2"
     },
     "note": "Laser rangefinder, GPS and TOW-2B added after Desert Storm."
    },
    {
     "name": "M2A3 Bradley",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_flame_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Fielded from 2000",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "secondary_armament_slot": "afv_coax_machine_gun_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_3": "afv_atgm_gen3",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_6": "reactive_armor_gen3",
      "ammunition_load_slot": "mixed_autocannon_ammo_3"
     },
     "note": "Digital fire control and independent commander’s viewer, with reactive armour tiles from the urban survivability kit."
    },
    {
     "name": "M2A4E1 Bradley",
     "eras": [2030],
     "design": "medium_tank_flame_chassis_3",
     "basis": "built",
     "status": "In service",
     "service": "Fielding from 2025",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_4",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "hardkill_system_gen1",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_3": "afv_atgm_gen4",
      "special_type_slot_4": "tank_battlestation_4",
      "special_type_slot_6": "reactive_armor_gen4",
      "ammunition_load_slot": "mixed_autocannon_ammo_4"
     },
     "note": "675 hp powertrain and Iron Fist active protection. Holds the line until the XM30 is ready."
    },
    {
     "name": "LAV-25",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_flame_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "Marine Corps service from 1983",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "mixed_autocannon_ammo_3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_3": "afv_reverse_doors",
      "special_type_slot_4": "tank_battlestation_2_thermal"
     },
     "note": "Eight-wheeled Marine reconnaissance vehicle, updated to LAV-25A2."
    },
    {
     "name": "M1296 Stryker Dragoon",
     "eras": [2020, 2030],
     "design": "medium_tank_flame_chassis_2",
     "basis": "adapted:LAV-25",
     "status": "In service",
     "service": "Fielded from 2017",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_4",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_3": "afv_reverse_doors",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "ammunition_load_slot": "mixed_autocannon_ammo_4"
     },
     "note": "Stryker with a 30 mm unmanned turret."
    },
    {
     "name": "XM30",
     "eras": [2030],
     "design": "medium_tank_flame_chassis_3",
     "basis": "adapted:M2A4E1 Bradley",
     "status": "Planned",
     "service": "Prototype phase, production not yet decided",
     "modules": {
      "main_armament_slot": "small_autocannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_4",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "hardkill_system_gen1",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_3": "afv_atgm_gen4",
      "special_type_slot_4": "tank_battlestation_4",
      "special_type_slot_6": "reactive_armor_gen4",
      "ammunition_load_slot": "mixed_autocannon_ammo_4"
     },
     "note": "Intended Bradley replacement."
    }
   ]
  },
  {
   "id": "apc",
   "name": "Troop carriers",
   "class": "Armoured personnel carrier",
   "variants": [
    {
     "name": "M113A3",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Fielded from 1987",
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
     "name": "AAVP-7A1",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Rebuilt from the 1980s",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "reload_type_slot": "automatic_loading",
      "ammunition_load_slot": "machine_gun_ammo_1",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen1",
      "special_type_slot_1": "afv_troop_capacity",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_3": "afv_reverse_doors",
      "special_type_slot_4": "tank_battlestation_1"
     },
     "note": "Marine amphibious assault vehicle."
    },
    {
     "name": "M1126 Stryker",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_amphibious_chassis_2",
     "basis": "adapted:M1126 Stryker Combat Vehicle",
     "status": "In service",
     "service": "Fielded from 2002",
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
     "name": "M-ATV",
     "eras": [2010, 2020],
     "design": "medium_tank_amphibious_chassis_2",
     "basis": "adapted:M1126 Stryker Combat Vehicle",
     "status": "In service",
     "service": "Fielded from late 2009",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "afv_troop_capacity",
      "special_type_slot_3": "afv_mine_protection",
      "special_type_slot_4": "tank_battlestation_3",
      "ammunition_load_slot": "machine_gun_ammo_1"
     },
     "note": "Mine-resistant patrol vehicle for Afghanistan."
    },
    {
     "name": "Amphibious Combat Vehicle",
     "eras": [2020, 2030],
     "design": "medium_tank_amphibious_chassis_2",
     "basis": "adapted:M1126 Stryker Combat Vehicle",
     "status": "In service",
     "service": "Initial capability November 2020",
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
     "note": "Marine eight-wheeled replacement for the AAV."
    },
    {
     "name": "M1283 AMPV",
     "eras": [2030],
     "design": "medium_tank_amphibious_chassis_1",
     "basis": "adapted:M113A3",
     "status": "In service",
     "service": "First brigade equipped 2023",
     "modules": {
      "main_armament_slot": "afv_machine_gun",
      "turret_type_slot": "tank_no_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen1",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "afv_gun_ports",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_1",
      "ammunition_load_slot": "machine_gun_ammo_1"
     },
     "note": "Bradley-based replacement for the M113."
    }
   ]
  },
  {
   "id": "spg",
   "name": "Self-propelled howitzers",
   "class": "Self-propelled howitzer",
   "variants": [
    {
     "name": "M109A5",
     "eras": [2000],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Reserve and National Guard service in 2000",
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
     "name": "M109A6 Paladin",
     "eras": [2000, 2010, 2020],
     "design": "medium_tank_artillery_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "Fielded 1992",
     "modules": {
      "main_armament_slot": "art_med_gun_gen2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen2",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "cluster_ammo_1",
      "special_type_slot_2": "laser_guided_ammo_1",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "artillery_medium_ammo_2"
     },
     "note": "155 mm L/39 with onboard position and ballistic computing."
    },
    {
     "name": "M109A7 Paladin",
     "eras": [2020, 2030],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Fielded from 2015",
     "modules": {
      "main_armament_slot": "art_med_gun_gen3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "laser_guided_ammo_2",
      "special_type_slot_4": "tank_battlestation_4",
      "ammunition_load_slot": "artillery_medium_ammo_3"
     },
     "note": "Bradley-based chassis and electric gun drives around the same 39-calibre gun, firing Excalibur."
    }
   ]
  },
  {
   "id": "towed",
   "name": "Towed artillery",
   "class": "Towed howitzer",
   "variants": [
    {
     "name": "M119",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_2",
     "basis": "fixed",
     "status": "In service",
     "service": "Fielded from 1989",
     "modules": {},
     "note": "105 mm howitzer for light brigades."
    },
    {
     "name": "M198",
     "eras": [2000],
     "design": "artillery_1",
     "basis": "fixed",
     "status": "In service",
     "service": "Fielded from 1979",
     "modules": {},
     "note": "155 mm howitzer replaced by the M777."
    },
    {
     "name": "M777",
     "eras": [2010, 2020, 2030],
     "design": "artillery_3",
     "basis": "fixed",
     "status": "In service",
     "service": "Fielded from 2005",
     "modules": {},
     "note": "Lightweight titanium 155 mm howitzer."
    }
   ]
  },
  {
   "id": "rockets",
   "name": "Rocket artillery",
   "class": "Multiple rocket launcher",
   "variants": [
    {
     "name": "M270 MLRS",
     "eras": [2000],
     "design": "medium_tank_rocket_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Fielded from 1983",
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
     "name": "M270A1 MLRS",
     "eras": [2010, 2020],
     "design": "medium_tank_rocket_chassis_2",
     "basis": "adapted:M270",
     "status": "In service",
     "service": "Fielded from 2002",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "eight_missile_pack",
      "special_type_slot_1": "cluster_ammo_2",
      "special_type_slot_2": "mine_ammo_2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "ammunition_load_slot": "artillery_heavy_ammo_3"
     },
     "note": ""
    },
    {
     "name": "M270A2 MLRS",
     "eras": [2030],
     "design": "medium_tank_rocket_chassis_2",
     "basis": "adapted:M270",
     "status": "In service",
     "service": "Fielded from 2022",
     "modules": {
      "main_armament_slot": "art_med_rocket_gen4",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "eight_missile_pack",
      "special_type_slot_1": "cluster_ammo_2",
      "special_type_slot_2": "mine_ammo_2",
      "special_type_slot_4": "tank_battlestation_2_thermal",
      "ammunition_load_slot": "artillery_heavy_ammo_3"
     },
     "note": ""
    },
    {
     "name": "M142 HIMARS",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_rocket_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Fielded from 2005",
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
     "note": "Wheeled launcher carrying one six-rocket pod."
    }
   ]
  },
  {
   "id": "airdefence",
   "name": "Ground-based air defence",
   "class": "Air defence vehicle",
   "variants": [
    {
     "name": "M6 Linebacker",
     "eras": [2000],
     "design": "medium_tank_aa_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Fielded from 1997",
     "modules": {
      "main_armament_slot": "spaa_autocannon_2",
      "reload_type_slot": "automatic_loading",
      "turret_type_slot": "tank_base_tank_turret",
      "ammunition_load_slot": "proximity_fuze_autocannon_ammo_1",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "secondary_armament_slot": "spaa_short_range_missiles_2",
      "special_type_slot_1": "spaced_armor_gen2",
      "special_type_slot_2": "smoke_launchers_2",
      "special_type_slot_4": "spaa_optical_guidance_gen2"
     },
     "note": ""
    },
    {
     "name": "AN/TWQ-1 Avenger",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Fielded from 1990",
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
     "name": "MIM-104 Patriot PAC-2",
     "eras": [2000],
     "design": "medium_tank_aa_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Used in the 1991 Gulf War",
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
     "name": "MIM-104 Patriot PAC-3",
     "eras": [2010, 2020, 2030],
     "design": "medium_tank_aa_chassis_1",
     "basis": "adapted:MIM-104 Patriot",
     "status": "In service",
     "service": "Fielded from 2001",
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
     "note": "Hit-to-kill interceptor added to the Patriot system."
    },
    {
     "name": "Stryker M-SHORAD (Sgt Stout)",
     "eras": [2030],
     "design": "medium_tank_aa_chassis_3",
     "basis": "adapted:Kentavr",
     "status": "In service",
     "service": "First platoon fielded 2021",
     "modules": {
      "main_armament_slot": "spaa_autocannon_3",
      "secondary_armament_slot": "spaa_short_range_missiles_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_wheeled_suspension_medium",
      "armor_type_slot": "afv_composite_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "eight_missile_pack",
      "special_type_slot_1": "spaced_armor_gen1",
      "special_type_slot_4": "spaa_radar_gen2",
      "ammunition_load_slot": "proximity_fuze_autocannon_ammo_3"
     },
     "note": "Stinger missiles and a 30 mm gun on a Stryker."
    }
   ]
  },
  {
   "id": "attackhelo",
   "name": "Attack helicopters",
   "class": "Attack helicopter",
   "variants": [
    {
     "name": "AH-64A Apache",
     "eras": [2000],
     "design": "heavy_tank_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1986",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_layout",
      "nose_gun_type_slot": "helicopter_heavy_nose_gun_gen2",
      "armor_type_slot": "helicopter_armor_gen2",
      "engine_type_slot": "helicopter_turbine_engine_gen3",
      "defence_type_slot": "flare_launchers",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "helicopter_body_mount_1": "helicopter_rocket_pod_gen2",
      "helicopter_body_mount_2": "helicopter_rocket_pod_gen2",
      "helicopter_wing_mount_1": "helicopter_multiple_atgm_gen2",
      "helicopter_wing_mount_2": "helicopter_multiple_atgm_gen2",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
     "note": ""
    },
    {
     "name": "AH-64D Apache Longbow",
     "eras": [2000, 2010, 2020],
     "design": "heavy_tank_chassis_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1997",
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
    },
    {
     "name": "AH-64E Apache Guardian",
     "eras": [2020, 2030],
     "design": "heavy_tank_chassis_3",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 2013",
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
     "name": "OH-58D Kiowa Warrior",
     "eras": [2000, 2010],
     "design": "heavy_tank_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "Armed version fielded from 1991, retired 2017",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "light_gunship_layout",
      "top_mount_type_slot": "mast_mounted_camera",
      "helicopter_body_mount_1": "helicopter_rocket_pod_gen2",
      "armor_type_slot": "helicopter_armor_gen1",
      "engine_type_slot": "helicopter_turbine_engine_gen1",
      "defence_type_slot": "flare_launchers",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "helicopter_body_mount_2": "helicopter_multiple_atgm_gen2",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
     "note": ""
    },
    {
     "name": "AH-1W SuperCobra",
     "eras": [2000, 2010, 2020],
     "design": "heavy_tank_chassis_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1986, retired October 2020",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_layout",
      "helicopter_body_mount_1": "helicopter_rocket_pod_gen2",
      "nose_gun_type_slot": "helicopter_medium_nose_gun_gen2",
      "armor_type_slot": "helicopter_armor_gen2",
      "engine_type_slot": "helicopter_turbine_engine_gen2",
      "defence_type_slot": "flare_launchers",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "helicopter_body_mount_2": "helicopter_multiple_atgm_gen2",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
     "note": ""
    },
    {
     "name": "AH-1Z Viper",
     "eras": [2020, 2030],
     "design": "heavy_tank_chassis_3",
     "basis": "adapted:AH-1W SuperCobra",
     "status": "In service",
     "service": "Operational 2011",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "gunship_layout",
      "helicopter_wing_mount_1": "helicopter_rocket_pod_gen1",
      "nose_gun_type_slot": "helicopter_medium_nose_gun_gen2",
      "armor_type_slot": "helicopter_armor_gen2",
      "engine_type_slot": "helicopter_turbine_engine_gen2",
      "defence_type_slot": "flare_launchers",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_2",
      "helicopter_wing_mount_2": "helicopter_multiple_atgm_gen2",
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
     "name": "UH-60 Black Hawk",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from 1979, UH-60M from 2008",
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
     "name": "CH-47D/F Chinook",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "CH-47D from 1982, CH-47F from 2007",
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
     "name": "CH-46E Sea Knight",
     "eras": [2000, 2010],
     "design": "heavy_tank_amphibious_chassis_0",
     "basis": "built",
     "status": "In service",
     "service": "Upgraded in the 1980s, retired 2015",
     "modules": {
      "chassis_type_slot": "helicopter_heavy_chassis",
      "helicopter_body_layout": "heavy_unarmed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen1",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_1",
      "defence_type_slot": "flare_launchers"
     },
     "note": ""
    },
    {
     "name": "CH-53E Super Stallion",
     "eras": [2000, 2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_1",
     "basis": "built",
     "status": "In service",
     "service": "In service from 1981",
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
     "name": "UH-1N Twin Huey",
     "eras": [2000, 2010],
     "design": "heavy_tank_amphibious_chassis_0",
     "basis": "built",
     "status": "In service",
     "service": "In service from the early 1970s",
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
     "name": "UH-1Y Venom",
     "eras": [2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Operational 2008",
     "modules": {
      "chassis_type_slot": "helicopter_medium_chassis",
      "helicopter_body_layout": "armed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen3",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_3",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_light_machinegun",
      "helicopter_body_mount_2": "defensive_light_machinegun",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
     "note": ""
    },
    {
     "name": "MV-22B Osprey",
     "eras": [2010, 2020, 2030],
     "design": "heavy_tank_amphibious_chassis_2",
     "basis": "built",
     "status": "In service",
     "service": "Operational June 2007",
     "modules": {
      "chassis_type_slot": "helicopter_heavy_chassis",
      "helicopter_body_layout": "heavy_armed_transport_layout",
      "engine_type_slot": "helicopter_twin_engine_gen3",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_3",
      "defence_type_slot": "flare_launchers",
      "helicopter_body_mount_1": "defensive_heavy_machinegun",
      "helicopter_body_mount_2": "defensive_heavy_machinegun",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
     "note": "Tiltrotor, shown on the transport helicopter type."
    },
    {
     "name": "CH-53K King Stallion",
     "eras": [2030],
     "design": "heavy_tank_amphibious_chassis_3",
     "basis": "built",
     "status": "In service",
     "service": "Operational April 2022",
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
   "id": "airforce",
   "name": "Air Force and Marine fighters",
   "class": "Fighter",
   "variants": [
    {
     "name": "F-15C Eagle (MSIP II)",
     "eras": [2000, 2010, 2020],
     "design": "medium_plane_fighter_airframe_2",
     "basis": "built",
     "status": "In service",
     "service": "In service 1979, MSIP upgrades to the 1990s",
     "modules": {
      "fixed_main_weapon_slot": "weap_a2a_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_1",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "Pure air-superiority fighter armed with AIM-120."
    },
    {
     "name": "F-15E Strike Eagle",
     "eras": [2000, 2010, 2020, 2030],
     "design": "medium_plane_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1988",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_3": "spec_redundant_2",
      "special_slot_type_4": "spec_tgp_2",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_med_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_a2a_hardpoint_2"
     },
     "note": ""
    },
    {
     "name": "F-15EX Eagle II",
     "eras": [2030],
     "design": "medium_plane_airframe_2",
     "basis": "adapted:F-15E Strike Eagle",
     "status": "In service",
     "service": "Operational July 2024",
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
     "name": "F-16C Fighting Falcon Block 40/42",
     "eras": [2000, 2010, 2020, 2030],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:F-16C Blk 40/42",
     "status": "In service",
     "service": "In service from 1988",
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
     "note": ""
    },
    {
     "name": "F-16C Fighting Falcon Block 50/52",
     "eras": [2000, 2010, 2020, 2030],
     "design": "small_plane_strike_airframe_2",
     "basis": "adapted:F-16C Blk 50/52",
     "status": "In service",
     "service": "In service from 1991",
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
     "name": "F-22A Raptor",
     "eras": [2010, 2020, 2030],
     "design": "medium_plane_fighter_airframe_3",
     "basis": "built",
     "status": "In service",
     "service": "Operational December 2005",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_a2a_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_int_mp_light_hardpoint_2",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_diamond",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_stealthshape_1",
      "special_slot_type_3": "spec_stealthmats_1",
      "special_slot_type_4": "spec_thrust_vector_2",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "Stealth, supercruise and thrust vectoring. Production ended at 187 operational aircraft."
    },
    {
     "name": "F-35A Lightning II",
     "eras": [2020, 2030],
     "design": "medium_plane_airframe_3",
     "basis": "built",
     "status": "In service",
     "service": "Operational August 2016",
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
     "note": "Sensor-fused stealth strike fighter with internal bays."
    },
    {
     "name": "F-35A Lightning II (Block 4)",
     "eras": [2030],
     "design": "medium_plane_airframe_3",
     "basis": "built",
     "status": "Contracted",
     "service": "Incremental fielding under way",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_mp_med_hardpoint_3",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_int_mp_light_hardpoint_3",
      "engine_type_slot": "engine_jet_single_4",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_diamond",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_stealthshape_2",
      "special_slot_type_3": "spec_stealthmats_2",
      "special_slot_type_4": "spec_tgp_3",
      "sc_cockpit_slot": "sc_cockpit_single"
     },
     "note": "TR-3 processing and wider weapon integration. Upgrade schedule has slipped several times."
    },
    {
     "name": "F-35B Lightning II",
     "eras": [2020, 2030],
     "design": "cv_small_plane_strike_airframe_3",
     "basis": "mod",
     "status": "In service",
     "service": "Operational July 2015",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_diamond",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_stealthmats_1",
      "special_slot_type_3": "spec_stealthshape_1",
      "special_slot_type_4": "spec_thrust_vector_1",
      "fixed_auxiliary_weapon_slot_1": "weap_int_a2a_hardpoint_1"
     },
     "note": "Short take-off version for the Marine Corps."
    }
   ]
  },
  {
   "id": "navalfighters",
   "name": "Carrier aircraft",
   "class": "Carrier fighter",
   "variants": [
    {
     "name": "F-14B Tomcat",
     "eras": [2000],
     "design": "cv_medium_plane_fighter_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1987, retired 2005",
     "modules": {
      "fixed_main_weapon_slot": "weap_a2a_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_variable",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_3": "spec_tgp_1",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_med_hardpoint_1"
     },
     "note": ""
    },
    {
     "name": "F-14D Tomcat",
     "eras": [2000],
     "design": "cv_medium_plane_fighter_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1990, retired 2006",
     "modules": {
      "fixed_main_weapon_slot": "weap_a2a_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_variable",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_3": "spec_tgp_1",
      "fixed_auxiliary_weapon_slot_1": "weap_mp_med_hardpoint_1"
     },
     "note": ""
    },
    {
     "name": "F/A-18C Hornet",
     "eras": [2000, 2010, 2020],
     "design": "cv_medium_plane_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1987",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2"
     },
     "note": "The Navy ended operational use in 2018. Marine squadrons continued."
    },
    {
     "name": "F/A-18E Super Hornet",
     "eras": [2010, 2020, 2030],
     "design": "cv_medium_plane_fighter_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "Operational 2001",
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
     "note": ""
    },
    {
     "name": "F/A-18F Super Hornet",
     "eras": [2010, 2020, 2030],
     "design": "cv_medium_plane_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "Operational 2001",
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
     "note": ""
    },
    {
     "name": "F-35C Lightning II",
     "eras": [2020, 2030],
     "design": "cv_small_plane_strike_airframe_3",
     "basis": "mod",
     "status": "In service",
     "service": "Operational February 2019",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_diamond",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_stealthmats_1",
      "special_slot_type_3": "spec_stealthshape_1",
      "fixed_auxiliary_weapon_slot_1": "weap_int_a2a_hardpoint_1"
     },
     "note": ""
    },
    {
     "name": "S-3B Viking",
     "eras": [2000],
     "design": "cv_medium_plane_maritime_patrol_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1987, retired 2009",
     "modules": {
      "fixed_main_weapon_slot": "weap_as_hardpoint_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_mad_1",
      "fixed_auxiliary_weapon_slot_1": "weap_as_hardpoint_2"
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
     "name": "A-10A Thunderbolt II",
     "eras": [2000],
     "design": "medium_plane_cas_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1977",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_cas_hardpoint_1",
      "fixed_gun_slot": "weap_multi_at_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_protection_1",
      "special_slot_type_3": "spec_redundant_2",
      "special_slot_type_4": "spec_tgp_1",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_cas_hardpoint_1",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2"
     },
     "note": ""
    },
    {
     "name": "A-10C Thunderbolt II",
     "eras": [2010, 2020],
     "design": "medium_plane_cas_airframe_2",
     "basis": "adapted:A-10A Thunderbolt II",
     "status": "In service",
     "service": "Operational 2007",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_cas_hardpoint_1",
      "fixed_gun_slot": "weap_multi_at_2",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_cas_hardpoint_1",
      "fixed_auxiliary_weapon_slot_2": "weap_mp_light_hardpoint_2",
      "engine_type_slot": "engine_jet_double_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_protection_1",
      "special_slot_type_3": "spec_redundant_2",
      "special_slot_type_4": "spec_tgp_1"
     },
     "note": ""
    },
    {
     "name": "AV-8B Harrier II",
     "eras": [2000, 2010, 2020],
     "design": "cv_small_plane_strike_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1985",
     "modules": {
      "fixed_main_weapon_slot": "weap_mp_med_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_a2a_hardpoint_2",
      "engine_type_slot": "engine_light_single_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_delta",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_thrust_vector_1",
      "special_slot_type_3": "spec_tgp_2"
     },
     "note": ""
    },
    {
     "name": "F-117A Nighthawk",
     "eras": [2000],
     "design": "small_plane_cas_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "Operational 1983, retired 2008",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_ag_cas_hardpoint_2",
      "engine_type_slot": "engine_light_double_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_2": "spec_stealthshape_1",
      "special_slot_type_3": "spec_tgp_2",
      "fixed_auxiliary_weapon_slot_1": "weap_int_ag_cas_hardpoint_2"
     },
     "note": ""
    },
    {
     "name": "AC-130H Spectre",
     "eras": [2000, 2010],
     "design": "large_plane_cas_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "Retired 2015",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_gunship_2",
      "fixed_gun_slot": "weap_ag_gunship_1",
      "engine_type_slot": "engine_prop_quad_1",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_redundant_1",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_gunship_1",
      "fixed_auxiliary_weapon_slot_2": "weap_ag_gunship_1"
     },
     "note": ""
    },
    {
     "name": "AC-130U Spooky",
     "eras": [2000, 2010],
     "design": "large_plane_cas_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1995, retired 2020",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_gunship_2",
      "fixed_gun_slot": "weap_ag_gunship_1",
      "engine_type_slot": "engine_prop_quad_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_redundant_2",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_gunship_1",
      "fixed_auxiliary_weapon_slot_2": "weap_ag_gunship_1"
     },
     "note": ""
    },
    {
     "name": "AC-130J Ghostrider",
     "eras": [2020, 2030],
     "design": "large_plane_cas_airframe_1",
     "basis": "adapted:AC-130U Spooky",
     "status": "In service",
     "service": "Operational 2017",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_gunship_2",
      "fixed_gun_slot": "weap_ag_gunship_1",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_gunship_1",
      "fixed_auxiliary_weapon_slot_2": "weap_ag_gunship_1",
      "engine_type_slot": "engine_prop_quad_2",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_redundant_2"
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
     "name": "B-52H Stratofortress",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1961",
     "modules": {
      "fixed_main_weapon_slot": "weap_ag_strat_2",
      "engine_type_slot": "engine_jet_eight_1",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_nuclear_consent",
      "fixed_auxiliary_weapon_slot_1": "weap_ag_strat_2",
      "fixed_auxiliary_weapon_slot_2": "weap_ag_cas_hardpoint_2"
     },
     "note": ""
    },
    {
     "name": "B-1B Lancer",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "Operational 1986",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_ag_strat_2",
      "engine_type_slot": "engine_jet_quad_3",
      "avionics_type_slot": "avionics_manned_2",
      "wingform_type_slot": "wing_variable",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_stealthmats_1",
      "special_slot_type_3": "spec_nuclear_consent",
      "special_slot_type_4": "spec_nuclear_consent",
      "fixed_auxiliary_weapon_slot_1": "weap_int_ag_strat_2",
      "fixed_auxiliary_weapon_slot_2": "weap_ag_cas_hardpoint_2"
     },
     "note": ""
    },
    {
     "name": "B-2A Spirit",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_airframe_3",
     "basis": "mod",
     "status": "In service",
     "service": "Operational 1997",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_ag_strat_2",
      "engine_type_slot": "engine_jet_quad_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_flyingwing",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_stealthshape_1",
      "special_slot_type_3": "spec_stealthmats_1",
      "special_slot_type_4": "spec_nuclear_consent",
      "fixed_auxiliary_weapon_slot_1": "weap_int_ag_strat_2",
      "fixed_auxiliary_weapon_slot_2": "weap_int_ag_strat_2",
      "fixed_auxiliary_weapon_slot_3": "weap_ag_cas_hardpoint_2"
     },
     "note": ""
    },
    {
     "name": "B-21 Raider",
     "eras": [2030],
     "design": "large_plane_airframe_3",
     "basis": "adapted:B-2A Spirit",
     "status": "Contracted",
     "service": "First flight November 2023, in low-rate production",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_ag_strat_2",
      "fixed_gun_slot": "weap_ag_cas_hardpoint_2",
      "fixed_auxiliary_weapon_slot_1": "weap_int_ag_strat_2",
      "fixed_auxiliary_weapon_slot_2": "weap_int_ag_strat_2",
      "engine_type_slot": "engine_jet_quad_3",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_flyingwing",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_stealthshape_1",
      "special_slot_type_3": "spec_stealthmats_1",
      "special_slot_type_4": "spec_nuclear_consent"
     },
     "note": "Replaces the B-1B and B-2A."
    }
   ]
  },
  {
   "id": "support",
   "name": "Patrol, early warning and transport aircraft",
   "class": "Support aircraft",
   "variants": [
    {
     "name": "P-3C Orion",
     "eras": [2000, 2010, 2020],
     "design": "large_plane_maritime_patrol_airframe_1",
     "basis": "adapted:P-3 Orion",
     "status": "In service",
     "service": "In service from 1969",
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
     "name": "P-8A Poseidon",
     "eras": [2020, 2030],
     "design": "large_plane_maritime_patrol_airframe_1",
     "basis": "adapted:P-1",
     "status": "In service",
     "service": "Operational November 2013",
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
     "note": "Maritime patrol aircraft based on the Boeing 737."
    },
    {
     "name": "E-3 Sentry",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_awacs_airframe_2",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1977",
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
     "name": "E-2C Hawkeye",
     "eras": [2000, 2010, 2020],
     "design": "cv_medium_plane_scout_airframe_2",
     "basis": "adapted:E-2 Hawkeye",
     "status": "In service",
     "service": "In service from 1973",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_awacs_2",
      "engine_type_slot": "engine_prop_double_2",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2"
     },
     "note": ""
    },
    {
     "name": "E-2D Advanced Hawkeye",
     "eras": [2020, 2030],
     "design": "cv_medium_plane_scout_airframe_2",
     "basis": "adapted:E-2 Hawkeye",
     "status": "In service",
     "service": "Operational October 2014",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_awacs_2",
      "engine_type_slot": "engine_prop_double_2",
      "avionics_type_slot": "avionics_manned_4",
      "wingform_type_slot": "wing_straight",
      "special_slot_type_1": "spec_countermeasures_2"
     },
     "note": ""
    },
    {
     "name": "C-130H Hercules",
     "eras": [2000, 2010, 2020],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "adapted:C-130 Hercules",
     "status": "In service",
     "service": "Built until the 1990s",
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
     "name": "C-130J Super Hercules",
     "eras": [2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1999",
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
     "name": "C-141 Starlifter",
     "eras": [2000],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1965, retired 2006",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_jet_quad_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_1",
      "special_slot_type_2": "spec_refuel_2",
      "special_slot_type_3": "spec_redundant_1"
     },
     "note": ""
    },
    {
     "name": "C-5 Galaxy",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_1",
     "basis": "mod",
     "status": "In service",
     "service": "In service from 1970",
     "modules": {
      "fixed_main_weapon_slot": "weap_buff_transport",
      "engine_type_slot": "engine_jet_quad_2",
      "avionics_type_slot": "avionics_manned_1",
      "wingform_type_slot": "wing_swept",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_refuel_2",
      "special_slot_type_3": "spec_redundant_2"
     },
     "note": ""
    },
    {
     "name": "C-17A Globemaster III",
     "eras": [2000, 2010, 2020, 2030],
     "design": "large_plane_air_transport_airframe_2",
     "basis": "adapted:C-17 Globemaster III",
     "status": "In service",
     "service": "Operational 1995",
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
   "id": "drones",
   "name": "Armed and surveillance drones",
   "class": "Unmanned aircraft",
   "variants": [
    {
     "name": "RQ-1 / MQ-1 Predator",
     "eras": [2000, 2010],
     "design": "small_plane_suicide_airframe_2",
     "basis": "adapted:RQ-1 Predator",
     "status": "In service",
     "service": "First deployed 1995, retired 2018",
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
     "name": "MQ-9A Reaper",
     "eras": [2010, 2020, 2030],
     "design": "small_plane_suicide_airframe_2",
     "basis": "adapted:RQ-1 Predator",
     "status": "In service",
     "service": "In service from 2007",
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
   "id": "carriers",
   "name": "Aircraft carriers",
   "class": "Aircraft carrier",
   "variants": [
    {
     "name": "Kitty Hawk class",
     "eras": [2000],
     "design": "carrier_hull_1",
     "basis": "mod",
     "status": "In service",
     "service": "From 1961, last ship retired 2009",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_oil_power",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_1",
      "fixed_ship_auxillary_slot_2": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot_1": "module_ram_1",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_flight_deck": "module_flight_deck_5",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "front_2_custom_slot": "module_ram_1",
      "mid_1_custom_slot": "module_ciws_1",
      "mid_2_custom_slot": "module_helipads_1",
      "mid_3_custom_slot": "module_helipads_1",
      "rear_1_custom_slot": "module_ram_1",
      "rear_2_custom_slot": "module_ciws_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_1"
     },
     "note": ""
    },
    {
     "name": "USS Enterprise",
     "eras": [2000, 2010],
     "design": "carrier_hull_1",
     "basis": "mod",
     "status": "In service",
     "service": "From 1961, inactivated 2012",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_early_reactor_power",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot_2": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot_1": "module_ram_3",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_flight_deck": "module_flight_deck_5",
      "front_1_custom_slot": "module_ciws_2",
      "front_2_custom_slot": "module_ciws_2",
      "mid_1_custom_slot": "module_helipads_1",
      "mid_2_custom_slot": "module_helipads_1",
      "mid_3_custom_slot": "module_helipads_1",
      "rear_1_custom_slot": "module_ram_3",
      "rear_2_custom_slot": "module_ram_3",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_2"
     },
     "note": ""
    },
    {
     "name": "USS John F. Kennedy",
     "eras": [2000],
     "design": "carrier_hull_1",
     "basis": "mod",
     "status": "In service",
     "service": "From 1968, retired 2007",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_oil_power",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot_2": "module_ciws_3",
      "fixed_ship_auxillary_slot_1": "module_ram_3",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_flight_deck": "module_flight_deck_5",
      "front_1_custom_slot": "module_ciws_2",
      "front_2_custom_slot": "module_ciws_2",
      "mid_1_custom_slot": "module_helipads_1",
      "mid_2_custom_slot": "module_helipads_1",
      "mid_3_custom_slot": "module_helipads_1",
      "rear_1_custom_slot": "module_ram_2",
      "rear_2_custom_slot": "module_naval_missile_mount_quad",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_3"
     },
     "note": ""
    },
    {
     "name": "Nimitz class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "carrier_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From 1975",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_adv_reactor_power",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_auxillary_slot_2": "module_ciws_3",
      "fixed_ship_auxillary_slot_1": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot": "module_esm_1",
      "fixed_ship_flight_deck": "module_flight_deck_6",
      "front_1_custom_slot": "module_ram_3",
      "front_2_custom_slot": "module_ciws_3",
      "mid_1_custom_slot": "module_helipads_2",
      "mid_2_custom_slot": "module_helipads_2",
      "mid_3_custom_slot": "module_helipads_2",
      "rear_1_custom_slot": "module_ciws_3",
      "rear_2_custom_slot": "module_ram_3",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_3"
     },
     "note": ""
    },
    {
     "name": "Gerald R. Ford class",
     "eras": [2020, 2030],
     "design": "carrier_hull_2",
     "basis": "adapted:Nimitz Class RCOH",
     "status": "In service",
     "service": "Commissioned July 2017",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_3",
      "front_1_custom_slot": "module_helipads_2",
      "front_2_custom_slot": "module_helipads_2",
      "mid_1_custom_slot": "module_helipads_2",
      "mid_2_custom_slot": "module_naval_missile_mount_quad",
      "mid_3_custom_slot": "module_ciws_3",
      "rear_1_custom_slot": "module_ram_3",
      "rear_2_custom_slot": "module_ciws_3",
      "fixed_ship_flight_deck": "module_flight_deck_6",
      "fixed_ship_auxillary_slot": "module_esm_1",
      "fixed_ship_auxillary_slot_1": "module_ciws_3",
      "fixed_ship_auxillary_slot_2": "module_ram_3",
      "fixed_ship_radar_slot": "module_radar_5",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_surface_adv_reactor_power"
     },
     "note": "Electromagnetic catapults and a new reactor plant."
    }
   ]
  },
  {
   "id": "amphib",
   "name": "Amphibious ships",
   "class": "Amphibious assault ship",
   "variants": [
    {
     "name": "Tarawa class",
     "eras": [2000, 2010],
     "design": "helicopter_operator_hull_1",
     "basis": "mod",
     "status": "In service",
     "service": "From 1976, last ship retired 2015",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot_3": "module_fuel_tank",
      "fixed_ship_auxillary_slot_2": "module_ram_2",
      "fixed_ship_auxillary_slot": "module_ciws_2",
      "fixed_ship_battery_slot": "module_light_flight_deck_1",
      "front_1_custom_slot": "module_helipads_1",
      "mid_1_custom_slot": "module_helipads_1",
      "rear_1_custom_slot": "module_fuel_tank"
     },
     "note": ""
    },
    {
     "name": "Wasp class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "helicopter_operator_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From 1989",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_auxillary_slot_3": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot_2": "module_fuel_tank",
      "fixed_ship_auxillary_slot": "module_ciws_3",
      "fixed_ship_battery_slot": "module_light_flight_deck_2",
      "front_1_custom_slot": "module_ciws_3",
      "mid_1_custom_slot": "module_helipads_2",
      "rear_1_custom_slot": "module_helipads_2",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_3"
     },
     "note": ""
    },
    {
     "name": "America class",
     "eras": [2020, 2030],
     "design": "helicopter_operator_hull_3",
     "basis": "adapted:Type 075 Yushen",
     "status": "In service",
     "service": "Commissioned October 2014",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power3",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_auxillary_slot_3": "module_fuel_tank",
      "fixed_ship_auxillary_slot_2": "module_ram_4",
      "fixed_ship_auxillary_slot": "module_ram_4",
      "fixed_ship_battery_slot": "module_light_flight_deck_3",
      "front_1_custom_slot": "module_helipads_2",
      "mid_1_custom_slot": "module_helipads_2",
      "rear_1_custom_slot": "module_fuel_tank"
     },
     "note": "Aviation-focused big-deck assault ship."
    },
    {
     "name": "Austin class",
     "eras": [2000, 2010],
     "design": "helicopter_operator_hull_1",
     "basis": "mod",
     "status": "In service",
     "service": "From 1965",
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
     "name": "San Antonio class",
     "eras": [2010, 2020, 2030],
     "design": "helicopter_operator_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From January 2006",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_auxillary_slot_3": "module_naval_vls_cells_64",
      "fixed_ship_auxillary_slot_2": "module_ram_3",
      "fixed_ship_auxillary_slot": "module_ciws_3",
      "fixed_ship_battery_slot": "module_light_flight_deck_1",
      "front_1_custom_slot": "module_helipads_2",
      "mid_1_custom_slot": "module_fuel_tank",
      "rear_1_custom_slot": "module_helipads_2",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_3"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "cruisers",
   "name": "Cruisers and destroyers",
   "class": "Cruiser or destroyer",
   "variants": [
    {
     "name": "Ticonderoga class (Mk 26 launchers)",
     "eras": [2000],
     "design": "cruiser_hull_2",
     "basis": "adapted:Ticonderoga Class - Mark 26 Twin-Arm Missile Variant",
     "status": "In service",
     "service": "From 1983, retired 2004–2005",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_oil_power",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_battery_slot_4": "module_torpedoes_2",
      "fixed_ship_battery_slot_3": "module_naval_missile_mount_quad",
      "fixed_ship_battery_slot_2": "module_ciws_2",
      "fixed_ship_battery_slot": "module_127mm_guns_2",
      "front_1_custom_slot": "module_127mm_guns_2",
      "front_2_custom_slot": "module_naval_missile_mount_quad",
      "mid_1_custom_slot": "module_ciws_2",
      "mid_2_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_naval_missile_mount_quad",
      "rear_2_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_3"
     },
     "note": ""
    },
    {
     "name": "Ticonderoga class (Mk 41 VLS)",
     "eras": [2000, 2010, 2020],
     "design": "cruiser_hull_2",
     "basis": "adapted:Ticonderoga Class - Mark 41 VLS Variant",
     "status": "In service",
     "service": "From 1986",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_oil_power",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_battery_slot_4": "module_torpedoes_2",
      "fixed_ship_battery_slot_3": "module_naval_vls_cells_64",
      "fixed_ship_battery_slot_2": "module_ciws_3",
      "fixed_ship_battery_slot": "module_127mm_guns_2",
      "front_1_custom_slot": "module_127mm_guns_2",
      "front_2_custom_slot": "module_naval_vls_cells_64",
      "mid_1_custom_slot": "module_ciws_3",
      "mid_2_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_naval_vls_cells_32",
      "rear_2_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_3"
     },
     "note": ""
    },
    {
     "name": "Spruance class",
     "eras": [2000],
     "design": "destroyer_hull_1",
     "basis": "mod",
     "status": "In service",
     "service": "From 1975, last ship retired 2005",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power",
      "fixed_ship_fire_control_system_slot": "module_screen_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_2",
      "fixed_ship_auxillary_slot_2": "module_naval_vls_cells_64",
      "fixed_ship_auxillary_slot": "module_127mm_guns_2",
      "fixed_ship_battery_slot": "module_127mm_guns_2",
      "front_1_custom_slot": "module_naval_vls_cells_64",
      "mid_1_custom_slot": "module_ciws_2",
      "mid_2_custom_slot": "module_ciws_2",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_1"
     },
     "note": ""
    },
    {
     "name": "Arleigh Burke Flight I",
     "eras": [2000, 2010, 2020, 2030],
     "design": "destroyer_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From July 1991",
     "modules": {
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power",
      "fixed_ship_fire_control_system_slot": "module_screen_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_auxillary_slot_3": "module_naval_vls_cells_64",
      "fixed_ship_auxillary_slot_2": "module_torpedoes_2",
      "fixed_ship_auxillary_slot": "module_esm_1",
      "fixed_ship_battery_slot": "module_127mm_guns_2",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "mid_1_custom_slot": "module_naval_vls_cells_64",
      "mid_2_custom_slot": "module_ciws_3",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_3"
     },
     "note": ""
    },
    {
     "name": "Arleigh Burke Flight II",
     "eras": [2000, 2010, 2020, 2030],
     "design": "destroyer_hull_2",
     "basis": "built",
     "status": "In service",
     "service": "From 1998",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2",
      "front_1_custom_slot": "module_torpedoes_2",
      "mid_1_custom_slot": "module_naval_vls_cells_32",
      "mid_2_custom_slot": "module_naval_vls_cells_64",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_battery_slot": "module_127mm_battery",
      "fixed_ship_auxillary_slot": "module_esm_1",
      "fixed_ship_auxillary_slot_2": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot_3": "module_ciws_2",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_fire_control_system_slot": "module_capital_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power2"
     },
     "note": "SPY-1D Aegis destroyer with 90 Mk 41 cells and Harpoon."
    },
    {
     "name": "Arleigh Burke Flight IIA",
     "eras": [2000, 2010, 2020, 2030],
     "design": "destroyer_hull_3",
     "basis": "built",
     "status": "In service",
     "service": "From August 2000",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_3",
      "front_1_custom_slot": "module_torpedoes_2",
      "mid_1_custom_slot": "module_naval_vls_cells_32",
      "mid_2_custom_slot": "module_naval_vls_cells_64",
      "rear_1_custom_slot": "module_light_helipad_2",
      "fixed_ship_battery_slot": "module_127mm_guns_2",
      "fixed_ship_auxillary_slot": "module_esm_1",
      "fixed_ship_auxillary_slot_2": "module_ciws_3",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_fire_control_system_slot": "module_capital_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power2"
     },
     "note": "Adds twin helicopter hangars and 96 cells."
    },
    {
     "name": "Arleigh Burke Flight III",
     "eras": [2030],
     "design": "destroyer_hull_3",
     "basis": "built",
     "status": "In service",
     "service": "Lead ship commissioned 2023",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_5",
      "front_1_custom_slot": "module_torpedoes_4",
      "mid_1_custom_slot": "module_naval_vls_cells_32",
      "mid_2_custom_slot": "module_naval_vls_cells_64",
      "rear_1_custom_slot": "module_light_helipad_2",
      "fixed_ship_battery_slot": "module_127mm_guns_2",
      "fixed_ship_auxillary_slot": "module_esm_2",
      "fixed_ship_auxillary_slot_2": "module_ciws_4",
      "fixed_ship_radar_slot": "module_radar_5",
      "fixed_ship_fire_control_system_slot": "module_capital_advanced_integrated_missile_radar_control",
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power3"
     },
     "note": "SPY-6 radar and Aegis Baseline 10 for air and missile defence."
    },
    {
     "name": "Zumwalt class",
     "eras": [2020, 2030],
     "design": "stealth_destroyer_hull_1",
     "basis": "built",
     "status": "In service",
     "service": "Commissioned October 2016",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_anti_ship_4",
      "front_1_custom_slot": "module_naval_vls_cells_64",
      "mid_1_custom_slot": "module_naval_vls_cells_16",
      "mid_2_custom_slot": "module_127mm_guns_3",
      "rear_1_custom_slot": "module_light_helipad_2",
      "fixed_ship_auxillary_slot": "module_ram_4",
      "fixed_ship_radar_slot": "module_radar_5",
      "fixed_ship_fire_control_system_slot": "module_advanced_integrated_missile_radar_control",
      "fixed_ship_engine_slot": "module_surface_jet_turbine_power3"
     },
     "note": "Three ships. The 155 mm gun is mapped to the 127 mm module."
    }
   ]
  },
  {
   "id": "frigates",
   "name": "Frigates and patrol ships",
   "class": "Frigate",
   "variants": [
    {
     "name": "Oliver Hazard Perry class",
     "eras": [2000, 2010],
     "design": "frigate_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From 1977, retired 2015",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_analog_fire_control",
      "fixed_ship_radar_slot": "module_sonar_2",
      "fixed_ship_auxillary_slot_2": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot_1": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot": "module_torpedoes_1",
      "fixed_ship_battery_slot": "module_76mm_gun_2",
      "front_1_custom_slot": "module_ciws_2",
      "rear_1_custom_slot": "module_light_helipad_1",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_2"
     },
     "note": ""
    },
    {
     "name": "Freedom class LCS",
     "eras": [2010, 2020, 2030],
     "design": "stealth_corvette_hull_1",
     "basis": "built",
     "status": "In service",
     "service": "From November 2008",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_anti_ship_2",
      "fixed_ship_battery_slot": "module_76mm_gun_1",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_light_surface_jet_turbine_power3",
      "front_1_custom_slot": "module_ram_3"
     },
     "note": "Littoral combat ship. The 57 mm gun uses the nearest naval gun module."
    },
    {
     "name": "Independence class LCS",
     "eras": [2010, 2020, 2030],
     "design": "stealth_corvette_hull_1",
     "basis": "built",
     "status": "In service",
     "service": "From January 2010",
     "modules": {
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_anti_ship_3",
      "fixed_ship_battery_slot": "module_76mm_gun_1",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_light_surface_jet_turbine_power3",
      "front_1_custom_slot": "module_ram_3"
     },
     "note": "Trimaran littoral combat ship."
    },
    {
     "name": "Cyclone class",
     "eras": [2000, 2010, 2020],
     "design": "corvette_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From 1993",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_1",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_2",
      "fixed_ship_auxillary_slot": "module_naval_missile_mount_quad",
      "fixed_ship_battery_slot": "module_chain_gun",
      "front_1_custom_slot": "module_chain_gun",
      "rear_1_custom_slot": "module_naval_missile_mount_quad",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_air_defense_2"
     },
     "note": ""
    }
   ]
  },
  {
   "id": "subs",
   "name": "Submarines",
   "class": "Submarine",
   "variants": [
    {
     "name": "Sturgeon class",
     "eras": [2000],
     "design": "attack_submarine_hull_1",
     "basis": "mod",
     "status": "In service",
     "service": "From 1967, last boat retired 2004",
     "modules": {
      "fixed_ship_engine_slot": "module_sub_early_reactor_power",
      "fixed_ship_radar_slot": "module_sonar_1",
      "fixed_ship_auxillary_slot_2": "module_torpedoes_1",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_1",
      "fixed_ship_auxillary_slot": "module_minelaying",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_1"
     },
     "note": ""
    },
    {
     "name": "Los Angeles class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "attack_submarine_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From 1976",
     "modules": {
      "fixed_ship_engine_slot": "module_sub_adv_reactor_power",
      "fixed_ship_radar_slot": "module_sonar_3",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_2",
      "fixed_ship_auxillary_slot_2": "module_sub_esm_1",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_2",
      "fixed_ship_auxillary_slot": "module_naval_sub_vls_cells_8",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_2",
      "fixed_ship_missile_ammo_slot": "module_naval_sub_ammo_anti_ship_2"
     },
     "note": ""
    },
    {
     "name": "Seawolf class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "attack_submarine_hull_3",
     "basis": "mod",
     "status": "In service",
     "service": "From 1997",
     "modules": {
      "fixed_ship_engine_slot": "module_sub_mod_reactor_power",
      "fixed_ship_radar_slot": "module_sonar_4",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_2",
      "fixed_ship_auxillary_slot_2": "module_sub_esm_1",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_2",
      "fixed_ship_auxillary_slot": "module_naval_sub_vls_cells_8",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_2",
      "fixed_ship_missile_ammo_slot": "module_naval_sub_ammo_anti_ship_3"
     },
     "note": ""
    },
    {
     "name": "Virginia class",
     "eras": [2010, 2020, 2030],
     "design": "attack_submarine_hull_3",
     "basis": "mod",
     "status": "In service",
     "service": "From October 2004",
     "modules": {
      "fixed_ship_engine_slot": "module_sub_mod_reactor_power",
      "fixed_ship_radar_slot": "module_sonar_4",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_3",
      "fixed_ship_auxillary_slot_2": "module_sub_esm_2",
      "fixed_ship_auxillary_slot_1": "module_torpedoes_3",
      "fixed_ship_auxillary_slot": "module_naval_sub_vls_cells_8",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_3",
      "fixed_ship_missile_ammo_slot": "module_naval_sub_ammo_anti_ship_3"
     },
     "note": ""
    },
    {
     "name": "Ohio class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "missile_submarine_hull_2",
     "basis": "mod",
     "status": "In service",
     "service": "From 1981",
     "modules": {
      "fixed_ship_engine_slot": "module_sub_adv_reactor_power",
      "fixed_ship_radar_slot": "module_sonar_4",
      "fixed_ship_auxillary_slot_3": "module_torpedoes_2",
      "fixed_ship_auxillary_slot_2": "module_sub_esm_1",
      "fixed_ship_auxillary_slot_1": "module_naval_sub_vls_cells_8",
      "fixed_ship_auxillary_slot": "module_naval_sub_vls_cells_8",
      "fixed_ship_battery_slot": "module_anti_ship_torpedoes_2",
      "fixed_ship_missile_ammo_slot": "module_naval_sub_ammo_land_attack_2"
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
     "name": "M47 Dragon",
     "eras": [2000],
     "design": "Anti_tank_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1975",
     "modules": {},
     "note": ""
    },
    {
     "name": "BGM-71 TOW 2",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Heavy_Anti_tank_2",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1983",
     "modules": {},
     "note": ""
    },
    {
     "name": "FGM-148 Javelin",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_tank_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1996",
     "modules": {},
     "note": ""
    },
    {
     "name": "FIM-92 Stinger",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_Air_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1981",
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
     "name": "M8 Armored Gun System",
     "eras": [2000, 2010],
     "design": "medium_tank_destroyer_chassis_2",
     "basis": "adapted:B1 Centauro",
     "status": "Cancelled",
     "service": "Type-classified 1995, cancelled 1996",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_4": "tank_battlestation_2",
      "ammunition_load_slot": "mixed_main_ammo_2"
     },
     "note": "Air-droppable 105 mm light tank meant to replace the Sheridan. Cancelled to fund other Army priorities."
    },
    {
     "name": "XM2001 Crusader",
     "eras": [2000, 2010],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "adapted:M109A6 Paladin",
     "status": "Cancelled",
     "service": "Prototypes from 2000, cancelled 2002",
     "modules": {
      "main_armament_slot": "art_med_gun_gen3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "cluster_ammo_1",
      "special_type_slot_2": "laser_guided_ammo_1",
      "special_type_slot_4": "tank_battlestation_3",
      "ammunition_load_slot": "artillery_medium_ammo_3"
     },
     "note": "Automated 155 mm howitzer judged too heavy for rapid deployment."
    },
    {
     "name": "XM1203 NLOS-Cannon",
     "eras": [2010],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "adapted:M109A6 Paladin",
     "status": "Cancelled",
     "service": "Prototypes 2008–2009, cancelled 2009",
     "modules": {
      "main_armament_slot": "art_med_gun_gen3",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "cluster_ammo_1",
      "special_type_slot_2": "laser_guided_ammo_1",
      "special_type_slot_4": "tank_battlestation_4",
      "ammunition_load_slot": "artillery_medium_ammo_3"
     },
     "note": "Future Combat Systems howitzer."
    },
    {
     "name": "XM1202 Mounted Combat System",
     "eras": [2010],
     "design": "medium_tank_destroyer_chassis_2",
     "basis": "adapted:B1 Centauro",
     "status": "Cancelled",
     "service": "Never fielded, cancelled 2009",
     "modules": {
      "main_armament_slot": "tank_medium_cannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_unmanned_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_4": "tank_battlestation_4",
      "ammunition_load_slot": "mixed_main_ammo_3"
     },
     "note": "Future Combat Systems tank of roughly 20 to 27 tonnes with a 120 mm gun."
    },
    {
     "name": "Expeditionary Fighting Vehicle",
     "eras": [2010],
     "design": "medium_tank_flame_chassis_2",
     "basis": "adapted:M2A3 Bradley",
     "status": "Cancelled",
     "service": "Prototypes from 2003, cancelled January 2011",
     "modules": {
      "main_armament_slot": "small_autocannon_2",
      "secondary_armament_slot": "afv_atgm_gen2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_light",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen5",
      "reload_type_slot": "automatic_loading",
      "special_type_slot_1": "smoke_launchers_2",
      "special_type_slot_2": "afv_reverse_doors",
      "special_type_slot_3": "afv_troop_capacity",
      "special_type_slot_4": "tank_battlestation_3",
      "special_type_slot_6": "spaced_armor_gen2",
      "ammunition_load_slot": "mixed_autocannon_ammo_3"
     },
     "note": "High-speed Marine amphibian stopped because of cost and reliability."
    },
    {
     "name": "XM1299 ERCA",
     "eras": [2020, 2030],
     "design": "medium_tank_artillery_chassis_2",
     "basis": "adapted:M109A7 Paladin",
     "status": "Cancelled",
     "service": "Prototypes from 2018, cancelled 2024",
     "modules": {
      "main_armament_slot": "art_med_gun_gen4",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_torsion_bar_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen3",
      "engine_type_slot": "tank_diesel_engine_gen3",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "laser_guided_ammo_2",
      "special_type_slot_4": "tank_battlestation_4",
      "ammunition_load_slot": "artillery_medium_ammo_4"
     },
     "note": "58-calibre 155 mm gun with excessive barrel wear."
    },
    {
     "name": "M10 Booker",
     "eras": [2030],
     "design": "medium_tank_destroyer_chassis_2",
     "basis": "adapted:B1 Centauro",
     "status": "Cancelled",
     "service": "First delivery February 2024, cancelled June 2025",
     "modules": {
      "main_armament_slot": "tank_small_medium_cannon_3",
      "secondary_armament_slot": "afv_coax_machine_gun_2",
      "turret_type_slot": "tank_base_tank_turret",
      "suspension_type_slot": "tank_pneumatic_suspension_medium",
      "armor_type_slot": "afv_alum_armor_gen2",
      "engine_type_slot": "tank_diesel_engine_gen4",
      "reload_type_slot": "manual_loading",
      "special_type_slot_1": "smoke_launchers_3",
      "special_type_slot_4": "tank_battlestation_4",
      "ammunition_load_slot": "mixed_main_ammo_2"
     },
     "note": "105 mm assault gun for infantry divisions with a four-person crew and hand loading. At least 26 were delivered before cancellation."
    }
   ]
  },
  {
   "id": "proto-air",
   "name": "Aircraft and helicopters",
   "class": "Cancelled or prototype",
   "variants": [
    {
     "name": "RAH-66 Comanche",
     "eras": [2000, 2010],
     "design": "heavy_tank_chassis_2",
     "basis": "adapted:AH-64D Apache Longbow",
     "status": "Cancelled",
     "service": "First flight January 1996, cancelled February 2004",
     "modules": {
      "nose_gun_type_slot": "helicopter_medium_nose_gun_gen2",
      "helicopter_body_layout": "gunship_layout",
      "chassis_type_slot": "helicopter_medium_chassis",
      "engine_type_slot": "helicopter_turbine_engine_gen3",
      "armor_type_slot": "helicopter_armor_gen2",
      "helicopter_body_mount_1": "helicopter_multiple_atgm_gen3",
      "helicopter_wing_mount_1": "helicopter_aa_missile_gen2",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_3",
      "defence_type_slot": "em_lock_detection_system_gen2",
      "defence_type_slot_2": "stealth_modification_gen1"
     },
     "note": "Stealthy scout and attack helicopter with a 20 mm gun and missiles in internal bays. Two prototypes flew."
    },
    {
     "name": "YF-23",
     "eras": [2000, 2010],
     "design": "medium_plane_fighter_airframe_3",
     "basis": "adapted:F-22A Raptor",
     "status": "Cancelled",
     "service": "First flight August 1990, lost to the F-22 in 1991",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_a2a_hardpoint_1",
      "fixed_gun_slot": "weap_multi_gun_2",
      "fixed_auxiliary_weapon_slot_1": "weap_int_a2a_hardpoint_1",
      "fixed_auxiliary_weapon_slot_2": "weap_int_mp_light_hardpoint_2",
      "engine_type_slot": "engine_jet_double_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_diamond",
      "special_slot_type_1": "spec_countermeasures_2",
      "special_slot_type_2": "spec_stealthmats_1",
      "special_slot_type_3": "spec_stealthshape_1"
     },
     "note": "Faster and stealthier rival to the F-22, without thrust vectoring."
    },
    {
     "name": "Boeing X-32",
     "eras": [2000, 2010],
     "design": "small_plane_strike_airframe_3",
     "basis": "adapted:F-35A Lightning II",
     "status": "Cancelled",
     "service": "First flight September 2000, lost to the X-35 in 2001",
     "modules": {
      "fixed_main_weapon_slot": "weap_int_mp_med_hardpoint_2",
      "fixed_gun_slot": "weap_multi_gun_3",
      "fixed_auxiliary_weapon_slot_1": "weap_int_a2a_hardpoint_1",
      "engine_type_slot": "engine_light_single_3",
      "avionics_type_slot": "avionics_manned_3",
      "wingform_type_slot": "wing_diamond",
      "special_slot_type_1": "spec_countermeasures_3",
      "special_slot_type_2": "spec_stealthmats_1",
      "special_slot_type_3": "spec_stealthshape_1"
     },
     "note": "Boeing's Joint Strike Fighter demonstrator."
    },
    {
     "name": "Bell 360 Invictus",
     "eras": [2030],
     "design": "heavy_tank_chassis_3",
     "basis": "adapted:AH-64E",
     "status": "Cancelled",
     "service": "Prototype completed 2023, programme cancelled February 2024",
     "modules": {
      "nose_gun_type_slot": "helicopter_medium_nose_gun_gen3",
      "helicopter_body_layout": "gunship_layout",
      "chassis_type_slot": "helicopter_medium_chassis",
      "engine_type_slot": "helicopter_turbine_engine_gen4",
      "armor_type_slot": "helicopter_armor_gen2",
      "helicopter_body_mount_1": "helicopter_multiple_atgm_gen4",
      "sensor_and_avionics_slot": "sensors_and_avionics_gen_4",
      "defence_type_slot": "flare_launchers",
      "defence_type_slot_2": "em_lock_detection_system_gen2"
     },
     "note": "Scout helicopter for the cancelled FARA programme. Never flew."
    }
   ]
  },
  {
   "id": "proto-sea",
   "name": "Warships",
   "class": "Cancelled or prototype",
   "variants": [
    {
     "name": "Constellation class",
     "eras": [2030],
     "design": "frigate_hull_5",
     "basis": "mod",
     "status": "Cancelled",
     "service": "Under construction from 2022, cancelled November 2025 except the first two ships",
     "modules": {
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_3",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_radar_slot": "module_radar_3",
      "fixed_ship_battery_slot": "module_76mm_gun_4",
      "fixed_ship_auxillary_slot": "module_naval_vls_cells_16",
      "fixed_ship_auxillary_slot_1": "module_naval_missile_mount_quad",
      "fixed_ship_auxillary_slot_2": "module_naval_missile_mount_quad",
      "front_1_custom_slot": "module_naval_missile_mount_quad",
      "rear_1_custom_slot": "module_light_helipad_2",
      "fixed_ship_missile_ammo_slot": "module_naval_ammo_balanced_4"
     },
     "note": "Frigate derived from the European FREMM. Only the two ships already being built are to be finished."
    }
   ]
  }
 ],
 "sources": [
  {
   "title": "CRS: The Army’s M-1E3 Abrams Tank Modernization Program",
   "url": "https://www.everycrsreport.com/reports/IF12495.html"
  },
  {
   "title": "CRS: The U.S. Army’s Mobile Brigade Combat Team",
   "url": "https://www.everycrsreport.com/reports/IF13128.html"
  },
  {
   "title": "CRS: Army force structure and brigade combat teams (R48606)",
   "url": "https://www.congress.gov/crs-product/R48606"
  },
  {
   "title": "CRS: Marine Littoral Regiment (IF12200)",
   "url": "https://www.congress.gov/crs-product/IF12200"
  },
  {
   "title": "Wikipedia: M10 Booker",
   "url": "https://en.wikipedia.org/wiki/M10_Booker"
  },
  {
   "title": "Wikipedia: Constellation-class frigate",
   "url": "https://en.wikipedia.org/wiki/Constellation-class_frigate"
  },
  {
   "title": "Wikipedia: RAH-66 Comanche",
   "url": "https://en.wikipedia.org/wiki/Boeing%E2%80%93Sikorsky_RAH-66_Comanche"
  }
 ]
});
