Archive.addNation({
 "id": "jubaland",
 "tag": "JUB",
 "name": "Jubaland",
 "summary": "The southern corner of Somalia with the port of Kismayo, a federal state since 2013 with Kenyan support.",
 "divisions": [
  {
   "id": "juba-valley-alliance-and-ras-kamboni-militias-2000",
   "type": "Militia",
   "era": 2000,
   "name": "Juba Valley Alliance and Ras Kamboni militias",
   "designation": "Kismayo",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 29,
   "columns": [
    {
     "label": "Militia battalion 1",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Militia battalion 2",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "juba-valley-alliance-and-ras-kamboni-militias-2010",
   "type": "Militia",
   "era": 2010,
   "name": "Juba Valley Alliance and Ras Kamboni militias",
   "designation": "Kismayo",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 29,
   "columns": [
    {
     "label": "Militia battalion 1",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Militia battalion 2",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "jubaland-security-forces-2020",
   "type": "Light infantry",
   "era": 2020,
   "name": "Jubaland Security Forces",
   "designation": "Kismayo and Garbaharey",
   "role": "Main infantry force",
   "status": "In service",
   "targetWidth": 30,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Motorised infantry battalion",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    }
   ],
   "support": ["Drone_Recce_Comp", "L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": ""
  },
  {
   "id": "jubaland-security-forces-2030",
   "type": "Light infantry",
   "era": 2030,
   "name": "Jubaland Security Forces",
   "designation": "Kismayo and Garbaharey",
   "role": "Main infantry force",
   "status": "Projected",
   "targetWidth": 30,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Motorised infantry battalion",
     "battalions": ["Mot_Inf_Bat", "Mot_Inf_Bat", "Mot_Inf_Bat"]
    }
   ],
   "support": ["Drone_Recce_Comp", "L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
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
     "name": "Mortars",
     "eras": [2000, 2010, 2020, 2030],
     "design": "artillery_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1995",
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
     "service": "In service in 2000",
     "modules": {},
     "note": ""
    },
    {
     "name": "9K32 Strela-2",
     "eras": [2000, 2010],
     "design": "Anti_Air_0",
     "basis": "fixed",
     "status": "In service",
     "service": "In service in 2000, retired by 2010",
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
     "name": "Technicals",
     "eras": [2000, 2010, 2020, 2030],
     "design": "util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 1998",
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
     "name": "Armoured patrol vehicles (Kenyan and Emirati)",
     "eras": [2020, 2030],
     "design": "heavy_util_vehicle_3",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2014",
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
