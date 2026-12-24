"use strict";

(() => {
  const tank = (turret, len, more = {}) => ["armour", { turret, guns: [{ len, bore: 0.16 }], ...more }];
  const west = { l: 7.6, h: 1.3, n: 7, skirt: 0.42 };
  const soviet = { l: 6.6, h: 1.12, n: 6, skirt: 0.26, r: 0.36 };
  const t55 = { l: 6.2, h: 1.15, n: 5, gap: 0.22, r: 0.42 };
  const carrier = (turret, len, more = {}) => ["armour", { hull: "box", l: 5.3, h: 1.85, n: 5, at: 2.7, turret, guns: len ? [{ len, bore: 0.1, sleeve: 0 }] : [], ...more }];
  const eight = (turret, len, more = {}) => ["armour", { hull: "eight", l: 7.2, h: 2.05, wheels: [1.1, 2.4, 4.4, 5.7], tyre: 0.56, at: 3.6, turret, guns: len ? [{ len, bore: 0.1, sleeve: 0 }] : [], ...more }];
  const btr = (turret, len, more = {}) => ["armour", { hull: "btr", l: 7.6, h: 2.0, wheels: [1.25, 2.6, 4.6, 5.95], tyre: 0.57, at: 2.9, turret, guns: len ? [{ len, bore: 0.09, sleeve: 0 }] : [], ...more }];
  const six = (turret, len, more = {}) => ["armour", { hull: "btr", l: 6.0, h: 2.0, wheels: [1.1, 3.1, 4.6], tyre: 0.6, at: 2.6, turret, guns: len ? [{ len, bore: 0.09, sleeve: 0 }] : [], ...more }];
  const howitzer = (turret, len, more = {}) => ["armour", { hull: "steep", l: 6.3, h: 1.55, n: 7, r: 0.3, at: 4.1, turret, guns: [{ len, bore: 0.24, sleeve: 0, brake: 0.55, up: 8 }], ...more }];
  const truck = (load, more = {}) => ["truck", { load, ...more }];
  const long = { l: 10.6, wheels: [1.3, 2.9, 7.0, 8.5], tyre: 0.66, deck: 1.35, cabL: 2.2, cabH: 2.7 };
  const huge = { l: 12.4, wheels: [1.6, 3.6, 7.6, 9.6], tyre: 0.78, deck: 1.5, cabL: 2.4, cabH: 2.5 };
  const four = { l: 6.6, wheels: [1.15, 4.9], tyre: 0.55, deck: 1.2, cabL: 1.9, cabH: 2.6 };
  const car = (more = {}) => ["car", more];
  const mrap = (more = {}) => ["car", { l: 6.0, h: 2.75, nose: 1.35, belt: 1.95, wheels: [1.1, 4.7], tyre: 0.6, windows: 4, slope: 0.4, ...more }];
  const tracked = (load, more = {}) => ["carrier", { hull: "box", l: 6.2, h: 1.5, n: 6, load, ...more }];

  Silhouette.add(/^medium_tank_chassis/, [
    [/M1E3/, tank("unmanned", 4.9, { ...west, at: 3.9 })],
    [/^M1A/, tank("abrams", 5.0, { ...west, l: 7.9, at: 3.9 })],
    [/Leopard 2A4$|TAM/, tank("leo4", 4.6, { ...west, at: 3.7 })],
    [/KF51/, tank("flat", 5.2, { ...west, at: 3.7, missiles: [1.5, 0.95, 1.1, 0.4, 14] })],
    [/Leopard 2|Altay/, tank("leo5", 5.1, { ...west, at: 3.8 })],
    [/Neue Gepanzerte/, tank("unmanned", 5.6, { ...west })],
    [/K2GF|K2PL/, tank("flat", 5.2, { ...west, l: 7.5, n: 6 })],
    [/Leclerc|AMX-40/, tank("flat", 5.0, { ...west, l: 6.9, n: 6, at: 3.4 })],
    [/Merkava Mk [12]/, tank("merkava", 4.0, { hull: "merkava", l: 7.4, h: 1.5, n: 6, r: 0.4, skirt: 0.35, at: 4.6 })],
    [/Merkava/, tank("merkava", 4.7, { hull: "merkava", l: 7.6, h: 1.55, n: 6, r: 0.4, skirt: 0.5, at: 4.6 })],
    [/Challenger|Chieftain/, tank("wedgeEra", 5.0, { ...west, l: 7.5, n: 6 })],
    [/Vijayanta/, tank("cast", 4.4, { ...west, l: 7.4, n: 6, skirt: 0.3 })],
    [/Arjun/, tank("leo4", 4.7, { ...west, l: 7.7 })],
    [/Tank EX/, tank("leo4", 4.7, { ...soviet, l: 6.9 })],
    [/Sabra|M60T|Batash|Magach 7|M60A3 120/, tank("wedgeEra", 4.4, { hull: "mbt", l: 6.95, h: 1.55, n: 6, r: 0.36, skirt: 0.28 })],
    [/M47|M48|M60|Magach|CM-11|CM-12/, tank("cast", 4.3, { hull: "mbt", l: 6.95, h: 1.55, n: 6, r: 0.36 })],
    [/Leopard 1|AMX-30/, tank("cast", 4.5, { hull: "mbt", l: 6.8, h: 1.3, n: 6, r: 0.36, skirt: 0.2 })],
    [/T-55|Type 59|ZTZ-59$|ZTZ-79|Safir/, tank("dome", 4.4, t55)],
    [/ZTZ-59D|ZTZ-88/, tank("dome2", 4.5, { ...t55, skirt: 0.24, n: 6, gap: 0 })],
    [/T-62/, tank("dome", 4.9, { ...t55, l: 6.6, gap: 0 })],
    [/T-14|Object 195/, tank("unmanned", 5.6, { ...west, l: 8.2, h: 1.35, at: 4.2 })],
    [/Object 640|Object 477|Yatagan/, tank("wedgeEra", 5.2, { ...soviet, l: 7.1, n: 7 })],
    [/T-90M|T-84BM|T-84U|VT-4|ZTZ-99|ZTZ-100|ZTZ-96A|T-64BM|T-80BVM|T-90A|T-90S|T-90 /, tank("wedgeEra", 5.1, soviet)],
    [/Karrar|PT-94|PT-91|ZTZ-96|Zulfiqar 3|T-72B|T-80U|T-72AMT/, tank("dome2", 5.0, soviet)],
    [/Zulfiqar/, tank("leo4", 4.6, soviet)],
    [/T-64/, tank("dome", 5.0, { ...soviet, r: 0.29 })],
    [/T-72|T-80/, tank("dome", 5.0, soviet)],
  ]);

  Silhouette.add(/flame|destroyer/, [
    [/BMPT Term|BMPT Str|BMPT-64/, ["armour", { ...soviet, turret: "unmanned", guns: [{ len: 2.6, bore: 0.1, sleeve: 0 }, { len: 2.6, bore: 0.1, sleeve: 0, dy: -0.22 }], missiles: [0.3, 0.72, 1.6, 0.34, 4] }]],
    [/Sprut/, tank("dome2", 4.9, { hull: "wedge", l: 7.0, h: 1.25, n: 7, r: 0.3, at: 3.4 })],
    [/PT-76|ZTS-63|ZTQ-62|M41/, tank("dome", 4.0, { hull: "wedge", l: 6.7, h: 1.25, n: 6, r: 0.33, at: 3.1 })],
    [/PTZ-89/, tank("howitzer", 5.4, { hull: "steep", l: 6.1, h: 1.4, n: 6, at: 4.0 })],
    [/ZTD-05/, tank("dome2", 4.2, { hull: "amphibian", l: 8.6, h: 1.5, n: 6, at: 4.0 })],
    [/M551/, tank("cast", 2.0, { hull: "wedge", l: 6.0, h: 1.25, n: 5, r: 0.4, at: 3.0 })],
    [/M10 Booker|M8 Armored/, tank("abrams", 3.9, { ...west, l: 6.4, n: 6, skirt: 0.3 })],
    [/XM1202/, tank("unmanned", 4.2, { ...west, l: 6.4, n: 6 })],
    [/ZTQ-15|VT-5|Zorawar|PL-01|Anders|Kaplan|Luchs 2/, tank("flat", 4.2, { ...west, l: 6.8, h: 1.4, n: 6 })],
    [/Scorpion|Scimitar/, ["armour", { hull: "steep", l: 4.8, h: 1.25, n: 5, r: 0.28, at: 3.0, turret: "cone", guns: [{ len: 1.7, bore: 0.12, sleeve: 0 }] }]],
    [/AMX-10 RC|Vextra/, ["armour", { hull: "mbt", l: 6.4, h: 1.6, wheels: [1.1, 3.1, 5.0], tyre: 0.6, at: 3.4, turret: "wedgeEra", guns: [{ len: 3.6, bore: 0.15, brake: 0.3 }] }]],
    [/Jaguar$|EBRC/, ["armour", { hull: "eight", l: 7.1, h: 2.0, wheels: [1.2, 3.8, 5.5], tyre: 0.64, at: 3.5, turret: "ifvLarge", guns: [{ len: 1.9, bore: 0.14, sleeve: 0 }], missiles: [0.8, 0.55, 1.2, 0.3] }]],
    [/ERC-90|EE-9|Aqareb/, ["armour", { hull: "mbt", l: 5.6, h: 1.55, wheels: [1.0, 2.9, 4.5], tyre: 0.56, at: 2.7, turret: "cast", guns: [{ len: 3.2, bore: 0.13, sleeve: 0 }] }]],
    [/ZTL-11|M1128|CM-32 with 105/, eight("flat", 3.8, { guns: [{ len: 3.6, bore: 0.15, brake: 0.3 }] })],
    [/Schwerer Waffenträger|Boxer CRV/, eight("ifvLarge", 2.4, { h: 2.2 })],
    [/BRDM/, ["armour", { hull: "btr", l: 5.7, h: 1.85, wheels: [1.1, 4.3], tyre: 0.58, at: 2.7, turret: "cone", guns: [{ len: 0.9, bore: 0.08, sleeve: 0 }] }]],
    [/Fennek/, ["armour", { hull: "btr", l: 5.6, h: 1.8, wheels: [1.1, 4.3], tyre: 0.6, at: 2.9, turret: "station", guns: [{ len: 0.8, bore: 0.07, sleeve: 0 }], mast: 1 }]],
    [/Spähpanzer/, btr("ifv", 1.7, { h: 1.9, at: 3.4 })],
    [/M1117|V-150/, ["armour", { hull: "btr", l: 5.9, h: 1.95, wheels: [1.2, 4.4], tyre: 0.66, at: 2.9, turret: "ifv", guns: [{ len: 1.0, bore: 0.12, sleeve: 0 }] }]],
    [/RAM V-2|RBY/, ["armour", { hull: "open", l: 5.3, h: 1.6, wheels: [0.9, 4.3], tyre: 0.58, at: 2.8, turret: null }]],
    [/M7 Bradley/, carrier("ifv", 1.7, { l: 6.5, h: 1.95, n: 6, skirt: 0.5, at: 3.4, mast: 1 })],
    [/Bradley/, carrier("ifv", 1.8, { l: 6.5, h: 1.95, n: 6, skirt: 0.5, at: 3.4, missiles: [0.7, 0.7, 1.2, 0.32, 0] })],
  ]);

  Silhouette.add(/flame|destroyer/, [
    [/BMP-3F|BMP-3|BMD-4|ZBD-04|ZBD-03|BMD-3|2S38|Rakushka/, ["armour", { hull: "wedge", l: 6.9, h: 1.45, n: 6, r: 0.33, at: 3.5, turret: "ifvLarge", guns: [{ len: 2.9, bore: 0.14, sleeve: 0 }, { len: 2.4, bore: 0.07, sleeve: 0, dy: 0.18 }] }]],
    [/ZBD-05/, ["armour", { hull: "amphibian", l: 8.6, h: 1.5, n: 6, at: 4.2, turret: "ifv", guns: [{ len: 2.2, bore: 0.1, sleeve: 0 }] }]],
    [/Expeditionary/, ["armour", { hull: "amphibian", l: 9.0, h: 1.9, n: 7, at: 3.6, turret: "ifv", guns: [{ len: 2.0, bore: 0.1, sleeve: 0 }] }]],
    [/BMD-1|BMP-1|BWP-1|BWR-1|BRM-1|Boragh|ZBD-86$|Makran/, ["armour", { hull: "wedge", l: 6.6, h: 1.4, n: 6, r: 0.31, at: 3.5, turret: "cone", guns: [{ len: 1.5, bore: 0.15, sleeve: 0 }], missiles: [-0.3, 0.72, 0.9, 0.14, 4] }]],
    [/BMD-2|BMP-2|ZBD-86A|BRM-3|Abhay/, ["armour", { hull: "wedge", l: 6.7, h: 1.4, n: 6, r: 0.31, at: 3.5, turret: "ifv", guns: [{ len: 2.3, bore: 0.09, sleeve: 0, up: 3 }], missiles: [0.2, 1.05, 1.2, 0.18, 2] }]],
    [/Marder/, ["armour", { hull: "marder", l: 6.8, h: 1.9, n: 6, r: 0.33, skirt: 0.32, at: 3.2, turret: "ifv", guns: [{ len: 1.7, bore: 0.08, sleeve: 0, dy: 0.45 }], missiles: [0.8, 0.9, 1.1, 0.2] }]],
    [/^Puma S1|^Puma$/, ["armour", { hull: "steep", l: 7.4, h: 2.0, n: 6, r: 0.36, skirt: 0.6, at: 3.7, turret: "unmanned", guns: [{ len: 2.4, bore: 0.1, sleeve: 0 }], missiles: [1.1, 0.6, 1.2, 0.3] }]],
    [/T-15|Kurganets/, ["armour", { hull: "steep", l: 7.8, h: 2.0, n: 7, r: 0.36, skirt: 0.55, at: 3.9, turret: "unmanned", guns: [{ len: 2.4, bore: 0.09, sleeve: 0 }], missiles: [0.5, 0.75, 1.3, 0.4] }]],
    [/Lynx$|KF41|XM30|Borsuk|Carmel|Schakal|Tulpar|CV90|ACV-30$|K21/, ["armour", { hull: "steep", l: 7.3, h: 1.9, n: 6, r: 0.36, skirt: 0.45, at: 3.7, turret: "ifvLarge", guns: [{ len: 2.6, bore: 0.13, sleeve: 0 }], missiles: [0.9, 0.55, 1.2, 0.34] }]],
    [/Wiesel|Ozelot/, ["armour", { hull: "steep", l: 3.4, h: 1.15, n: 4, r: 0.26, at: 2.1, turret: "small", guns: [{ len: 1.3, bore: 0.07, sleeve: 0 }] }]],
    [/AMX-10P/, carrier("ifv", 1.5, { hull: "wedge", l: 5.8, h: 1.7 })],
    [/ACV-15|ACV-19|CM-25|AIFV/, carrier("ifv", 1.6, { l: 5.4, h: 1.85 })],
    [/LAV-25/, btr("ifv", 1.7, { l: 6.4, h: 1.95, wheels: [1.0, 2.2, 3.8, 5.0], tyre: 0.5, at: 3.8 })],
    [/Dragoon|Rosomak|Clouded Leopard|ZBL-08|VPK-7829|VBCI|LAV/, eight("ifvLarge", 2.1)],
    [/BTR-4E|BTR-90/, btr("ifv", 2.0, { missiles: [0.3, 0.8, 1.1, 0.24] })],
    [/ZSL-92$/, six("ifv", 1.7)],
  ]);

  Silhouette.add(/amphibious/, [
    [/ACV-15 AAPC/, carrier(null)],
    [/BTR-90/, btr("ifv", 2.0)],
    [/AAV|LVTP/, ["armour", { hull: "amphibian", l: 7.9, h: 2.3, n: 6, at: 3.0, turret: "small", guns: [{ len: 0.8, bore: 0.09, sleeve: 0 }] }]],
    [/ZAHA/, ["armour", { hull: "amphibian", l: 8.3, h: 2.3, n: 7, at: 3.4, turret: "station", guns: [{ len: 0.9, bore: 0.08, sleeve: 0 }] }]],
    [/Amphibious Combat/, eight("station", 0.9, { l: 8.6, h: 2.4, wheels: [1.4, 2.9, 5.2, 6.7], tyre: 0.66 })],
    [/BMO-T|BT-3F|Achzarit/, ["armour", { ...soviet, hull: "steep", h: 1.7, turret: "station", guns: [{ len: 0.9, bore: 0.07, sleeve: 0 }] }]],
    [/Nagmachon|Puma combat/, ["armour", { ...west, l: 7.2, n: 6, h: 1.4, turret: "howitzerRound", guns: [] }]],
    [/^Namer/, ["armour", { hull: "merkava", l: 7.6, h: 2.0, n: 6, r: 0.4, skirt: 0.6, at: 4.0, turret: "station", guns: [{ len: 0.9, bore: 0.07, sleeve: 0 }] }]],
    [/BTR-50|ZSD-63|MT-LB|Boragh|Makran/, ["armour", { hull: "wedge", l: 6.6, h: 1.4, n: 6, r: 0.33, at: 2.0, turret: "cone", guns: [{ len: 0.6, bore: 0.06, sleeve: 0 }] }]],
    [/BTR-D|BTR-MDM/, ["armour", { hull: "wedge", l: 6.3, h: 1.65, n: 6, r: 0.28, at: 2.6, turret: null }]],
    [/ZSD-89/, carrier("small", 0.6, { hull: "wedge", l: 6.2, h: 1.7 })],
    [/M981/, carrier("station", 0, { missiles: [0.1, 1.0, 1.0, 0.42, 0] })],
    [/M1283/, carrier("station", 0.7, { l: 6.4, h: 2.1, n: 6, skirt: 0.5, at: 3.2 })],
    [/^M113|CM-21|Spartan|Rakhsh|M113/, carrier(null)],
    [/M3 half/, ["armour", { hull: "open", l: 6.2, h: 1.75, wheels: [1.0, 4.0, 4.7, 5.4], tyre: 0.44, at: 2.0, turret: null }]],
    [/Bv 206/, ["articulated", {}]],
    [/VAB|XA-185|Fuchs/, six("small", 0.5, { h: 2.1 })],
    [/ZSL-92A/, six("small", 0.7)],
    [/BTR-60|BTR-70|BTR-80$|OT-64/, btr("cone", 0.8, { at: 2.6 })],
    [/BTR-80A|BTR-82A|BTR-3/, btr("small", 1.7, { at: 2.6 })],
    [/Griffon/, ["car", { l: 7.6, h: 2.6, nose: 0.7, belt: 1.7, wheels: [1.3, 4.5, 6.2], tyre: 0.6, windows: 5, slope: 0.6, load: [["turret", "station", 3.4, { len: 0.7, bore: 0.07, sleeve: 0 }]] }]],
    [/Boxer|Eitan|Stryker Rec|M1126|Clouded|M1129/, eight("station", 0.7, { h: 2.2 })],
  ]);

  Silhouette.add(/artillery_chassis/, [
    [/LAV-M/, btr(null, 0, { l: 6.4, h: 1.95, wheels: [1.0, 2.2, 3.8, 5.0], tyre: 0.5, at: 3.8, mast: 0 })],
    [/M1064|Panzermörser|M1287/, ["armour", { hull: "box", l: 5.3, h: 1.85, n: 5, at: 3.6, turret: "station", guns: [{ len: 1.1, bore: 0.18, sleeve: 0, up: 55 }] }]],
    [/M1129/, ["armour", { hull: "eight", l: 7.2, h: 2.2, wheels: [1.1, 2.4, 4.4, 5.7], at: 5.2, turret: "station", guns: [{ len: 1.1, bore: 0.18, sleeve: 0, up: 55 }] }]],
    [/PzH 2000|K9|Krab|Fırtına|AS-90|PLZ-05|Koalitsiya-SV$|2S35 |XM2001|XM1299|M109A7|M109A6/, howitzer("howitzer", 6.4, { l: 7.2, h: 1.6 })],
    [/Msta-S|2S19/, howitzer("howitzer", 6.2, { l: 6.9, n: 6, h: 1.35, at: 3.6 })],
    [/AMX-30 AuF1/, howitzer("howitzer", 5.6, { l: 6.7, n: 5, h: 1.35, at: 3.5 })],
    [/Sholef/, howitzer("howitzer", 5.8, { hull: "merkava", l: 7.4, n: 6 })],
    [/XM1203/, howitzer("howitzer", 4.6, { l: 6.2, n: 6 })],
    [/M109|M108|M44T|M52T|Rochev|Doher/, howitzer("howitzerRound", 4.6)],
    [/PLZ-83|Akatsiya/, howitzer("howitzerRound", 4.8, { l: 6.9, n: 6, h: 1.4 })],
    [/Gvozdika|Goździk|PLZ-89|PLZ-07|PLZ-70|Raad-2|2S34|2S31/, howitzer("howitzerRound", 3.6, { hull: "wedge", l: 7.0, h: 1.4, at: 4.2 })],
    [/Raad-1/, howitzer("howitzerRound", 3.6, { l: 5.6, n: 5 })],
    [/Nona-S$|2S9/, howitzer("howitzerRound", 1.7, { hull: "wedge", l: 6.0, h: 1.3, n: 6, at: 3.4, guns: [{ len: 1.7, bore: 0.2, sleeve: 0, up: 16 }] })],
    [/Nona-SVK|Magnolia/, btr("howitzerRound", 0, { at: 3.6, guns: [{ len: 1.7, bore: 0.2, sleeve: 0, up: 16 }] })],
    [/PLL|Stryker 105/, eight("flat", 3.4)],
    [/M107|2S7|Giatsint-S|M110A2|Catapult|Koksan|2S4 /, ["carrier", { hull: "mbt", l: 8.4, h: 1.2, n: 7, load: [["gun", 5.8, 8.4, 9, 0.34, 0]] }]],
    [/RCH 155/, ["armour", { hull: "eight", l: 7.4, h: 2.1, wheels: [1.1, 2.4, 4.4, 5.7], tyre: 0.56, at: 4.9, turret: "howitzer", guns: [{ len: 6.4, bore: 0.24, sleeve: 0, brake: 0.55, up: 8 }] }]],
    [/PLL-09|PCL-09/, truck([["gun", 5.6, 4.6, 14]], { l: 7.6 })],
    [/Koalitsiya-SV-KSh|Sigma|Ro.em/, truck([["turret", "howitzer", 6.4, { len: 6.2, bore: 0.24, sleeve: 0, brake: 0.55, up: 8 }]], { ...long })],
    [/Dana|Zuzana/, truck([["turret", "howitzer", 5.6, { len: 5.6, bore: 0.24, sleeve: 0, brake: 0.55, up: 8 }]], { ...long, l: 9.6, wheels: [1.3, 2.8, 7.0, 8.4] })],
    [/Bereg/, truck([["turret", "howitzer", 7.4, { len: 5.0, bore: 0.26, sleeve: 0, up: 8 }]], huge)],
    [/Archer/, ["truck", { ...long, wheels: [1.4, 6.6, 8.2], load: [["box", 3.0, 6.6, 0.75], ["gun", 7.4, 6.0, 0, 0.26, 0.6]] }]],
    [/Malva|Bohdana|Giatsint-K/, truck([["box", 2.5, 1.6, 1.2, "c"], ["gun", 7.8, 7.0, 10, 0.26, 0.6]], long)],
    [/CAESAR|PCL-181|Yavuz/, truck([["box", 2.4, 1.0, 1.1, "c"], ["gun", 6.6, 6.8, 10, 0.26, 0.6]], { l: 9.0, wheels: [1.3, 5.8, 7.3], tyre: 0.6 })],
    [/Brutus|Phlox|Drok/, truck([["gun", 6.0, 5.0, 14, 0.24, 0.5]], { l: 7.8, wheels: [1.2, 5.0, 6.4] })],
    [/Hawkeye MWS/, car({ l: 5.0, h: 1.8, back: "pickup", windows: 2, load: [["gun", 3.9, 3.0, 12, 0.18, 0.3]] })],
  ]);

  Silhouette.add(/rocket/, [
    [/HIMARS/, truck([["tubes", 6.9, 4.0, 1.15, 24, 2]], { l: 7.2, wheels: [1.2, 4.7, 6.1] })],
    [/M270|MARS|LRU/, ["carrier", { hull: "box", l: 7.0, h: 1.35, n: 6, load: [["box", 0.05, 1.8, 1.25], ["tubes", 6.7, 4.1, 1.15, 22, 2]] }]],
    [/PULS|Homar|Lahav/, truck([["tubes", 9.4, 4.4, 1.3, 26, 2]], long)],
    [/TOS-/, ["carrier", { ...soviet, load: [["tubes", 6.0, 3.8, 1.4, 14, 4]] }]],
    [/PHZ|Type 89/, ["carrier", { hull: "mbt", l: 6.6, h: 1.3, n: 6, load: [["tubes", 6.4, 3.4, 1.0, 20, 4]] }]],
    [/Smerch|Tornado-S|Vilkha|PHL-03|PHL-16|Kama/, truck([["tubes", 12.0, 8.0, 1.5, 16, 3]], huge)],
    [/BM-27|Uragan/, truck([["tubes", 9.4, 5.2, 1.2, 20, 3]], { ...long, cabH: 2.4 })],
    [/Pinaka|T-300|Fajr-5|Fath-360|RT-2000/, truck([["tubes", 9.6, 6.0, 1.35, 20, 2]], long)],
    [/Fajr-3|Kung Feng|LARS|RM-70|Langusta|T-122|BM-21|Tornado-G|PHL-81|Grad/, truck([["tubes", 7.2, 3.3, 1.0, 26, 5]], { l: 7.4, cab: "nose", cabL: 1.7, cabH: 2.6, wheels: [1.0, 4.6, 6.0], tyre: 0.55 })],
  ]);

  Silhouette.add(/aa_chassis/, [
    [/Tunguska/, ["armour", { hull: "steep", l: 7.4, h: 1.5, n: 6, at: 4.0, turret: "howitzerRound", guns: [{ len: 2.4, bore: 0.12, sleeve: 0, up: 22 }], missiles: [-0.9, 0.55, 2.6, 0.3, 22] }]],
    [/Pantsir/, truck([["turret", "howitzer", 6.6, { len: 1.8, bore: 0.12, sleeve: 0, up: 24 }], ["pod", 5.6, 0.9, 3.2, 0.75, 24], ["dish", 7.6, 2.3, 1.1]], long)],
    [/Gepard|Loara|PGZ-09|PGZ-95|PGZ-88/, ["armour", { ...west, l: 7.0, n: 6, h: 1.35, turret: "howitzer", guns: [{ len: 3.0, bore: 0.13, sleeve: 0, up: 20 }] }]],
    [/Shilka/, ["armour", { hull: "steep", l: 6.5, h: 1.2, n: 6, at: 3.4, turret: "howitzerRound", guns: [{ len: 1.6, bore: 0.1, sleeve: 0, up: 26 }, { len: 1.6, bore: 0.1, sleeve: 0, up: 26, dy: 0.2 }], mast: 1 }]],
    [/Korkut/, eight("howitzerRound", 0, { guns: [{ len: 2.4, bore: 0.12, sleeve: 0, up: 18 }], wheels: [1.1, 2.4, 4.4, 5.7] })],
    [/2S38/, ["armour", { hull: "wedge", l: 6.9, h: 1.45, n: 6, at: 3.6, turret: "ifvLarge", guns: [{ len: 3.2, bore: 0.15, sleeve: 0, up: 18 }] }]],
    [/Duster/, ["armour", { hull: "mbt", l: 5.8, h: 1.2, n: 5, at: 2.9, turret: "howitzerRound", guns: [{ len: 1.8, bore: 0.1, sleeve: 0, up: 26 }, { len: 1.8, bore: 0.1, sleeve: 0, up: 26, dy: 0.18 }] }]],
    [/M163/, ["carrier", { hull: "box", l: 5.3, h: 1.85, n: 5, load: [["turret", "small", 2.9, { len: 1.4, bore: 0.18, sleeve: 0, up: 22 }]] }]],
    [/Chaparral/, ["carrier", { hull: "box", l: 6.0, h: 1.2, n: 5, load: [["box", 0.05, 1.7, 1.0], ["rails", 4.8, 2.9, 0.16, 18, 3]] }]],
    [/Linebacker/, carrier("ifv", 1.8, { l: 6.5, h: 1.95, n: 6, skirt: 0.5, at: 3.4, missiles: [0.6, 0.75, 1.3, 0.46, 12] })],
    [/M-SHORAD|Skyranger/, eight("howitzerRound", 2.0, { guns: [{ len: 1.9, bore: 0.12, sleeve: 0, up: 16 }], missiles: [0.6, 1.05, 1.2, 0.34, 16] })],
    [/LAV-AD/, btr("ifv", 0, { l: 6.4, h: 1.95, wheels: [1.0, 2.2, 3.8, 5.0], tyre: 0.5, at: 3.8, guns: [{ len: 1.1, bore: 0.16, sleeve: 0, up: 18 }], missiles: [0.5, 0.75, 1.2, 0.36, 18] })],
    [/Ozelot/, ["carrier", { hull: "steep", l: 3.4, h: 1.15, n: 4, load: [["pod", 2.4, 0.6, 1.3, 0.42, 20]] }]],
    [/Avenger|Zıpkın|Gibka|Antelope|Poprad|Serval Mistral|Mistral ATLAS|SLAMRAAM|HMMWV with TOW|on Tigr/, car({ l: 5.0, h: 1.85, nose: 1.4, back: "pickup", windows: 2, load: [["pod", 3.9, 0.25, 1.7, 0.6, 18]] })],
    [/Kub$|Kvadrat|Akash/, ["carrier", { hull: "steep", l: 7.2, h: 1.35, n: 6, load: [["rails", 5.2, 5.6, 0.32, 14, 3]] }]],
    [/3rd Khordad/, truck([["rails", 7.6, 5.4, 0.36, 18, 3]], { l: 9.4, wheels: [1.3, 6.2, 7.6] })],
    [/Buk-M3/, ["carrier", { hull: "steep", l: 9.0, h: 1.4, n: 7, load: [["cans", 5.2, 0.55, 3.9, 3, 0], ["box", 0.6, 2.4, 0.5]] }]],
    [/Buk/, ["carrier", { hull: "steep", l: 8.8, h: 1.4, n: 7, load: [["box", 1.0, 2.2, 0.55], ["rails", 6.4, 5.4, 0.36, 12, 2], ["box", 3.6, 1.7, 0.9, "c"]] }]],
    [/Strela-10/, ["carrier", { hull: "wedge", l: 6.6, h: 1.4, n: 6, load: [["pod", 3.8, 0.85, 2.3, 0.62, 18]] }]],
    [/Osa/, ["armour", { hull: "amphibian", l: 9.1, h: 1.9, wheels: [1.7, 4.5, 7.3], tyre: 0.66, at: 5.0, turret: "howitzerRound", guns: [], missiles: [-0.4, 1.0, 2.8, 0.7, 14] }]],
    [/Tor-M2$|Tor-M2 |HQ-17/, truck([["turret", "howitzer", 6.6], ["dish", 7.7, 2.3, 1.3]], long)],
    [/Tor/, ["armour", { hull: "steep", l: 7.5, h: 1.45, n: 6, at: 3.9, turret: "howitzer", guns: [], mast: 0 }]],
    [/Crotale|HQ-7|Roland/, ["armour", { hull: "steep", l: 6.6, h: 1.6, wheels: [1.2, 5.2], tyre: 0.6, at: 3.6, turret: "howitzerRound", guns: [], missiles: [-0.3, 0.6, 2.5, 0.62, 12] }]],
    [/S-125|Newa|Pechora/, ["trailer", { l: 4.6, deck: 0.8, wheels: [3.2, 4.0], tyre: 0.42, load: [["rails", 3.4, 5.6, 0.36, 22, 2]] }]],
    [/S-300V/, ["carrier", { hull: "steep", l: 11.0, h: 1.6, n: 7, r: 0.4, load: [["box", 0.3, 2.0, 0.55], ["cans", 7.4, 0.95, 7.2, 2, 0]] }]],
    [/S-300|S-400|S-350|HQ-9|Bavar|Siper/, truck([["cans", 8.6, 0.9, 7.4, 3, 0.9]], { ...huge, l: 12.0 })],
    [/HQ-16/, truck([["cans", 6.6, 0.6, 5.4, 3, 0.2]], long)],
    [/Patriot/, ["trailer", { l: 9.0, deck: 1.3, wheels: [7.0, 8.2], load: [["stand", 6.0], ["tubes", 8.6, 5.6, 2.1, 38, 2]] }]],
    [/SAMP|IRIS-T|HİSAR-O|Sky Bow|MRSAM/, truck([["cans", 6.8, 0.6, 5.0, 3, 0.2]], long)],
    [/David/, ["trailer", { l: 8.4, deck: 1.3, wheels: [6.2, 7.4], load: [["cans", 5.0, 0.6, 5.8, 3, 0.2]] }]],
    [/Iron Dome/, ["trailer", { l: 5.0, deck: 1.0, wheels: [3.3, 4.2], load: [["tubes", 4.6, 3.3, 2.0, 70, 4]] }]],
    [/NASAMS|Multi-Mission/, truck([["tubes", 7.0, 3.9, 1.4, 28, 2]], { l: 7.4, wheels: [1.2, 4.9, 6.3] })],
    [/HİSAR-A/, ["armour", { hull: "box", l: 6.2, h: 1.85, n: 6, at: 3.2, turret: "howitzer", guns: [] }]],
    [/C-RAM/, ["trailer", { l: 6.4, deck: 1.2, wheels: [4.6, 5.6], load: [["gatling", 3.2]] }]],
    [/BTR-ZD/, ["carrier", { hull: "wedge", l: 6.3, h: 1.65, n: 6, load: [["turret", "small", 3.6, { len: 1.9, bore: 0.08, sleeve: 0, up: 28 }]] }]],
  ]);

  Silhouette.add(/^Heavy_Anti|^land_drone/, [
    [/LAV-AT/, btr("station", 0, { l: 6.4, h: 1.95, wheels: [1.0, 2.2, 3.8, 5.0], tyre: 0.5, at: 3.8, missiles: [-0.2, 0.85, 1.3, 0.42, 0] })],
    [/M901/, carrier("station", 0, { missiles: [0.0, 1.0, 1.4, 0.46, 0] })],
    [/M1134/, eight("station", 0, { missiles: [0.1, 0.85, 1.4, 0.5, 0] })],
    [/HMMWV with TOW|on Tigr/, car({ l: 4.9, h: 1.9, nose: 1.4, belt: 1.2, wheels: [0.85, 4.0], tyre: 0.48, slope: 0.55, load: [["pod", 2.9, 0.4, 1.5, 0.24, 4]] })],
    [/TOW 2|Toophan/, ["tripod", { tube: 1.6, d: 0.2 }]],
    [/9P148/, ["armour", { hull: "btr", l: 5.7, h: 1.85, wheels: [1.1, 4.3], tyre: 0.58, at: 3.0, turret: "station", guns: [], missiles: [0, 0.85, 1.3, 0.46, 4] }]],
    [/9P149/, ["carrier", { hull: "wedge", l: 6.5, h: 1.4, n: 6, load: [["pod", 3.8, 0.7, 1.9, 0.22, 6]] }]],
    [/9P157|9P162/, ["carrier", { hull: "wedge", l: 6.8, h: 1.45, n: 6, load: [["pod", 2.6, 0.75, 2.1, 0.5, 6]] }]],
    [/Kornet-D1|BTR-RD/, ["carrier", { hull: "wedge", l: 6.0, h: 1.5, n: 6, load: [["pod", 3.0, 0.7, 1.3, 0.42, 4]] }]],
    [/Uran-9/, ["armour", { hull: "steep", l: 5.1, h: 1.2, n: 6, r: 0.24, at: 2.8, turret: "unmanned", guns: [{ len: 2.0, bore: 0.09, sleeve: 0 }], missiles: [0.4, 0.95, 1.3, 0.34, 4] }]],
  ]);

  Silhouette.add(/^Anti_/, [
    [/Grom|Igla|Piorun|Verba|Stinger|Misagh|QW-1|Sungur|Fliegerfaust/, ["shoulder", { tube: 1.65, d: 0.09, nose: 1 }]],
    [/Mistral/, ["tripod", { tube: 1.9, d: 0.13 }]],
    [/Javelin|ERYX|MMP|HJ-12|Dragon|OMTAS/, ["shoulder", { tube: 1.15, d: 0.17, unit: 0.34 }]],
    [/Kornet|Dehlavieh|Stugna|TOW|Toophan/, ["tripod", { tube: 1.5, d: 0.2 }]],
    [/Spike|MELLS|MILAN|Fagot|Konkurs|Tosan|HJ-8/, ["tripod", { tube: 1.2, d: 0.16 }]],
  ]);

  Silhouette.add(/^artillery/, [
    [/2A36|M-46|PL-59/, ["howitzer", { barrel: 7.4, bore: 0.2, brake: 0.5, axles: 2, trail: 5, shield: 0.25 }]],
    [/D-20|PL-66|2A65/, ["howitzer", { barrel: 5.0, bore: 0.23, brake: 0.5, trail: 4.6, shield: 0.35 }]],
    [/D-30|PL-96/, ["howitzer", { barrel: 4.2, bore: 0.19, brake: 0.45, trail: 2.6, shield: 0.3 }]],
    [/M101|M119|Indian Field/, ["howitzer", { barrel: 2.6, bore: 0.17, brake: 0, trail: 3.2, shield: 0.3, tyre: 0.5 }]],
    [/M114/, ["howitzer", { barrel: 3.0, bore: 0.25, brake: 0, trail: 4.2, shield: 0.35, tyre: 0.6 }]],
    [/M777|AH4/, ["howitzer", { barrel: 5.4, bore: 0.2, brake: 0.55, trail: 3.6, tyre: 0.42, up: 20 }]],
    [/M198|TRF1|FH-77|GHN|Dhanush|ATAGS|Panter|Boran/, ["howitzer", { barrel: 6.2, bore: 0.23, brake: 0.55, trail: 5.0, tyre: 0.6, axles: 2 }]],
  ]);

  Silhouette.add(/util/, [
    [/HEMTT|PLS|LVSR/, truck([["bed", 3.2, 6.6, 1.5]], { ...long, cabH: 2.6 })],
    [/LMTV|KamAZ Mustang|Jelcz|GBC|EQ2102/, truck([["bed", 2.5, 4.9, 1.6]], { l: 7.6, wheels: [1.2, 5.0, 6.4] })],
    [/Unimog|Aravis|Star 266|Duro/, truck([["bed", 2.2, 3.6, 1.5]], { l: 6.0, wheels: [1.1, 4.5], cab: "nose", cabL: 1.4, cabH: 2.4 })],
    [/MTVR|M35|Ural-4320|Stallion/, truck([["bed", 3.2, 4.2, 1.4]], { l: 7.6, cab: "nose", cabL: 1.9, cabH: 2.6, wheels: [1.1, 5.0, 6.4] })],
    [/DT-30/, ["articulated", { l: 5.6, gap: 0.8, h: 2.7 }]],
    [/Panhard VBL/, ["armour", { hull: "btr", l: 3.9, h: 1.65, wheels: [0.8, 3.1], tyre: 0.42, at: 2.0, turret: null }]],
    [/Cobra|RAM Mk/, ["armour", { hull: "btr", l: 5.2, h: 1.95, wheels: [1.0, 4.0], tyre: 0.55, at: 2.9, turret: "station", guns: [{ len: 0.7, bore: 0.07, sleeve: 0 }] }]],
    [/Serval/, mrap({ l: 6.1, nose: 0.5, slope: 0.9, belt: 1.6, h: 2.5 })],
    [/Panhard PVP/, car({ l: 4.2, h: 2.1, nose: 0.9, belt: 1.35, wheels: [0.8, 3.3], tyre: 0.45, windows: 2, slope: 0.6 })],
    [/Bushmaster/, mrap({ l: 7.0, h: 2.6, nose: 1.1, wheels: [1.2, 5.3], windows: 5 })],
    [/Casspir|RG-31|RG-33|Cougar|MaxxPro|Kirpi|Varta|Kozak-2|Shrek|Typhoon/, mrap({ l: 6.8, h: 2.85, nose: 1.6, wheels: [1.2, 5.3] })],
    [/M-ATV|Eagle|Vuran|Ejder|Armado|Roshel|Dingo|Kalyani|Toofan|Raad|QRFV|Vystrel|David|Wolf|Kozak-7/, mrap({ l: 5.8, h: 2.45, nose: 1.4, belt: 1.55, windows: 3, wheels: [1.05, 4.6], tyre: 0.55 })],
    [/Infantry Squad|Interim Fast|Ranger Spec|GMV-S|Mungo/, car({ l: 5.0, back: "tub", h: 1.85, belt: 1.05 })],
    [/GMV 1.1|Safir|UAZ|BJ2020|Gypsy|Peugeot|Honker/, car({ l: 4.1, h: 1.95, nose: 1.05, belt: 1.15, wheels: [0.75, 3.2], tyre: 0.4, windows: 3, slope: 0.25 })],
    [/Land Cruiser/, car({ l: 5.0, h: 1.85, nose: 1.4, back: "pickup", windows: 2 })],
    [/VT4|G-Class|VP4|Storm|Storme/, car({ l: 4.5, h: 1.95, nose: 1.15, belt: 1.15, wheels: [0.8, 3.6], tyre: 0.42, windows: 3, slope: 0.25 })],
    [/HMMWV|Humvee|EQ2050|CSK-131|KLTV|Tigr|JLTV|Joint Light|Iveco|Typhoon-VDV|CSK-181|Novator|Akhmat|Enok|Caracal/, car({ l: 4.9, h: 1.9, nose: 1.4, belt: 1.2, wheels: [0.85, 4.0], tyre: 0.48, windows: 2, slope: 0.55 })],
  ]);

  const holds = (variant, pattern) => Object.values(variant.modules || {}).some((id) => pattern.test(id));
  const mark = (variant) => Number(/_(\d+)$/.exec(variant.design)?.[1] || 0);
  const wheeled = (variant) => holds(variant, /wheeled/);

  Silhouette.spare(/^medium_tank_chassis/, (v) => {
    if (wheeled(v)) return eight("flat", 4.2, { h: 1.8 });
    if (mark(v) >= 4) return tank("unmanned", 5.2, { ...west });
    if (mark(v) >= 2) return tank("flat", 5.0, { ...west, l: 7.4, n: 6 });
    return mark(v) ? tank("cast", 4.6, { ...west, skirt: 0, n: 6, l: 7.0 }) : tank("cast", 4.0, t55);
  });
  Silhouette.spare(/destroyer_chassis/, (v) => (wheeled(v) ? six("dome", 2.6) : tank("dome", 3.6, { ...soviet, l: 5.8, n: 5 })));
  Silhouette.spare(/flame/, (v) => {
    if (wheeled(v)) return eight("ifv", 1.9);
    return mark(v) >= 2 ? carrier("ifvLarge", 2.4, { l: 6.7, h: 1.9, n: 6, skirt: 0.45, at: 3.5 }) : carrier("ifv", 1.7);
  });
  Silhouette.spare(/amphibious/, (v) => {
    if (!wheeled(v)) return carrier("station", 0.7);
    return mark(v) >= 2 ? eight("station", 0.7, { h: 2.2 }) : six("small", 0.6);
  });
  Silhouette.spare(/artillery_chassis/, (v) => (wheeled(v) ? truck([["box", 2.4, 1.0, 1.1, "c"], ["gun", 6.6, 6.8, 10, 0.26, 0.6]], { l: 9.0, wheels: [1.3, 5.8, 7.3], tyre: 0.6 }) : howitzer(mark(v) >= 2 ? "howitzer" : "howitzerRound", mark(v) >= 2 ? 6.2 : 4.4)));
  Silhouette.spare(/rocket/, (v) => (mark(v) >= 2 ? truck([["tubes", 9.4, 4.8, 1.3, 24, 2]], long) : truck([["tubes", 7.2, 3.3, 1.0, 26, 5]], { l: 7.4, cab: "nose", cabL: 1.7, cabH: 2.6, wheels: [1.0, 4.6, 6.0], tyre: 0.55 })));
  Silhouette.spare(/aa_chassis/, (v) => {
    if (holds(v, /missile/)) return truck([["cans", 6.8, 0.6, 4.6, 3, 0.2]], long);
    return wheeled(v) ? truck([["turret", "howitzerRound", 5.6, { len: 2.2, bore: 0.12, sleeve: 0, up: 22 }]], { l: 7.6, wheels: [1.2, 4.9, 6.3] }) : ["armour", { ...west, l: 6.8, n: 6, h: 1.35, turret: "howitzer", guns: [{ len: 2.6, bore: 0.13, sleeve: 0, up: 20 }] }];
  });
  Silhouette.spare(/^Heavy_Anti|^land_drone/, () => car({ l: 4.9, h: 1.9, nose: 1.4, belt: 1.2, wheels: [0.85, 4.0], tyre: 0.48, slope: 0.55, load: [["pod", 2.9, 0.4, 1.5, 0.3, 4]] }));
  Silhouette.spare(/^Anti_Air/, () => ["shoulder", { tube: 1.65, d: 0.09, nose: 1 }]);
  Silhouette.spare(/^Anti_tank/, () => ["tripod", { tube: 1.3, d: 0.17 }]);
  Silhouette.spare(/^artillery/, () => ["howitzer", { barrel: 4.6, bore: 0.21, brake: 0.45, trail: 4.2, shield: 0.25 }]);
  Silhouette.spare(/^heavy_util/, () => mrap());
  Silhouette.spare(/util/, () => car());
})();
