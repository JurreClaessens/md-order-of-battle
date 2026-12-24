Archive.addNation({
 "id": "iceland",
 "tag": "ICE",
 "name": "Iceland",
 "summary": "No army. The Coast Guard and a small crisis unit guard the island.",
 "divisions": [
  {
   "id": "coast-guard-and-crisis-response-unit-2000",
   "type": "Militia",
   "era": 2000,
   "name": "Coast Guard and Crisis Response Unit",
   "designation": "Reykjavík",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 10,
   "columns": [
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "Iceland has no army, so this is a stand-in for its armed police and coast guard."
  },
  {
   "id": "coast-guard-and-crisis-response-unit-2010",
   "type": "Militia",
   "era": 2010,
   "name": "Coast Guard and Crisis Response Unit",
   "designation": "Reykjavík",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 10,
   "columns": [
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company"],
   "note": "Iceland has no army, so this is a stand-in for its armed police and coast guard."
  },
  {
   "id": "coast-guard-and-crisis-response-unit-2020",
   "type": "Militia",
   "era": 2020,
   "name": "Coast Guard and Crisis Response Unit",
   "designation": "Reykjavík",
   "role": "Local defence",
   "status": "In service",
   "targetWidth": 11,
   "columns": [
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Iceland has no army, so this is a stand-in for its armed police and coast guard."
  },
  {
   "id": "coast-guard-and-crisis-response-unit-2030",
   "type": "Militia",
   "era": 2030,
   "name": "Coast Guard and Crisis Response Unit",
   "designation": "Reykjavík",
   "role": "Local defence",
   "status": "Projected",
   "targetWidth": 11,
   "columns": [
    {
     "label": "Militia battalion",
     "battalions": ["Militia_Bat", "Militia_Bat"]
    }
   ],
   "support": ["L_Engi_Comp", "combat_service_support_company", "communications_company", "military_police_attachment"],
   "note": "Iceland has no army, so this is a stand-in for its armed police and coast guard."
  }
 ],
 "equipment": [
  {
   "id": "transporthelo",
   "name": "Transport helicopters",
   "class": "Transport helicopter",
   "variants": [
    {
     "name": "AS332 Super Puma",
     "eras": [2000, 2010, 2020, 2030],
     "design": "transport_helicopter_2",
     "basis": "adapted:AS532 Cougar",
     "status": "In service",
     "service": "In service from 1995",
     "modules": {},
     "note": ""
    }
   ]
  },
  {
   "id": "frigates",
   "name": "Frigates and corvettes",
   "class": "Warship",
   "variants": [
    {
     "name": "Ægir class",
     "eras": [2000, 2010, 2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 1968",
     "modules": {
      "fixed_ship_battery_slot": "module_chain_gun",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_3",
      "rear_1_custom_slot": "module_light_helipad_2"
     },
     "note": ""
    },
    {
     "name": "Þór class",
     "eras": [2020, 2030],
     "design": "corvette_hull_4",
     "basis": "built",
     "status": "In service",
     "service": "In service from 2011",
     "modules": {
      "fixed_ship_battery_slot": "module_chain_gun",
      "fixed_ship_radar_slot": "module_radar_4",
      "fixed_ship_fire_control_system_slot": "module_digital_integrated_fire_control",
      "fixed_ship_engine_slot": "module_light_surface_diesel_power_3",
      "rear_1_custom_slot": "module_light_helipad_2"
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
