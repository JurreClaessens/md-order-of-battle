Archive.addNation({
 "id": "lurd",
 "tag": "LUR",
 "name": "Liberians United for Reconciliation and Democracy",
 "summary": "Guinea-backed rebels who besieged Monrovia in 2003 and ended Taylor’s rule.",
 "divisions": [
  {
   "id": "lurd-forces-2000",
   "type": "Militia",
   "era": 2000,
   "name": "LURD forces",
   "designation": "Lofa county and Tubmanburg",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 41,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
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
   "note": "Disarmed in 2003 and 2004. Later years are only for a game where they win."
  },
  {
   "id": "lurd-forces-2010",
   "type": "Militia",
   "era": 2010,
   "name": "LURD forces",
   "designation": "Lofa county and Tubmanburg",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 41,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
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
   "note": "Disarmed in 2003 and 2004. Later years are only for a game where they win."
  },
  {
   "id": "lurd-forces-2020",
   "type": "Militia",
   "era": 2020,
   "name": "LURD forces",
   "designation": "Lofa county and Tubmanburg",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 42,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"]
    },
    {
     "label": "Militia battalion 1",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Militia battalion 2",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Disarmed in 2003 and 2004. Later years are only for a game where they win."
  },
  {
   "id": "lurd-forces-2030",
   "type": "Militia",
   "era": 2030,
   "name": "LURD forces",
   "designation": "Lofa county and Tubmanburg",
   "role": "Local defence",
   "status": "Projected",
   "targetWidth": 42,
   "columns": [
    {
     "label": "Infantry battalion",
     "battalions": ["L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat", "L_Inf_Bat"],
     "regimental": ["drone_tactical_company"]
    },
    {
     "label": "Militia battalion 1",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    },
    {
     "label": "Militia battalion 2",
     "battalions": ["Militia_Bat", "Militia_Bat", "Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment", "Sniper_company"],
   "note": "Disarmed in 2003 and 2004. Later years are only for a game where they win."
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
     "eras": [2010, 2020, 2030],
     "design": "artillery_1",
     "basis": "fixed",
     "status": "In service",
     "service": "In service from 2001",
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
     "service": "In use until the peace deal of 2003",
     "modules": {},
     "note": ""
    },
    {
     "name": "9K32 Strela-2",
     "eras": [2000, 2010, 2020, 2030],
     "design": "Anti_Air_0",
     "basis": "fixed",
     "status": "In service",
     "service": "In use until the peace deal of 2003",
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
     "service": "In service from 2000",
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
