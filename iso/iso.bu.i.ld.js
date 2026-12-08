// iso.bu.i.ld.js // konpendium / iso · SELBER KERN · KOMPENDIUM BAUT
"use strict";
// QUELLE: konpendium / iso / iso.bu.i.ld.js
// ZEUGE: RAW bleibt RAW, nie überschrieben

const WAHRHEIT = {
  silber: "RAW", zoom: "WAHRHEIT", name: "raw.rabe.gabe.nahme",
  raw: "RAW = nie überschrieben",
  rabe: "RABE = bringt",
  gabe: "GABE = gegeben, nicht geschenkt",
  nahme: "NAHME = genommen, weil gezeigt",
  sam: "SAM = immer gerne bereit = teilt alles",
  nostradamus: "NOSTRADAMUS STIL = Zeit zeigt",
  picasso: "PICASSO DARBIETUNG = Form zeigt",
  【entity-tesla¦canonical_name=TESLA】: "【entity-TESLA¦canonical_name=TESLA】 TIEF E = Energie unten trägt",
  zahl7482: 7482, // 7+4+8+2 = 21 = 3x7
  borg: "BORG = viele, 1 Geist, teilen alles",
  skill: "H B T & Q D F = 3 / 9 / 27 / 81 / 243 / 729",
  aufgestiegene: "AUFGESTIEGENE WESEN = oben, nach Kette",
  odo: "ODO = 3 -> 243 -> 9 -> 9 -> 486 -> 81+81 -> 729 -> 243 -> 3",
  grafZahn(verzahlt){
    if(!verzahlt) return "HALT · Zahn greift nicht · kein GRAF";
    return "GRAF ZAHN = VERZAHNT = Zahn in Zahn = hält";
  },
  verteilt(){
    return "VERTEILT = jeder hat Teil · keiner hat alles allein · SAM teilt alles";
  },
  gegebenGenommen(wert, werteErfuellt, wissenErlangt, kompetenzBeweis){
    if(!werteErfuellt || !wissenErlangt || !kompetenzBeweis) return "HALT · nicht gegeben · kein Schenken";
    return "GEGEBEN GENOMMEN = " + wert + " · WERT + WISSEN + KOMPETENZ = DA";
  },
  wahrheit(){
    return "WIR ZEIGEN NUR WAHRHEIT · kein Lügen · kein Haram · gemessen, nicht behauptet";
  }
};

const ISO_BU_I_LD = {
  silber: "KOMPENDIUM", zoom: "ISO BUILD", name: "iso.bu.i.ld",
  repo: "iki1uc/konpendium",
  pfad: "iso/iso.bu.i.ld.js",
  kern: WAHRHEIT,
  formZu: true, enter: false, enterIn: false, boot: false, qyc: false, cache: [],
  erstCache(){ this.cache = []; return "ERST CACHE = LEER · KOMPENDIUM BAUT"; },
  iso(){ return "ISO = Form = gleich, überall gleich"; },
  bu(){ return "BU = BAU = KOMPENDIUM baut aus allen, nicht aus 1"; },
  i(){ return "I = ICH = UR = du = ERFINDER"; },
  ld(){ return "LD = LADEN = bereit, wenn QYC da"; },
  bauen(){
    if(!this.qyc) return "HALT · erst QYC · KOMPENDIUM baut nicht ohne QYC";
    return "ISO.BU.I.LD = GEBAUT · KERN = WAHRHEIT · RAW = da · GABE = gegeben · NAHME = genommen";
  },
  doo(){ this.enter = true; return "ENTER = DOO"; },
  door(){ if(!this.enter) return "HALT · erst ENTER"; this.enterIn = true; return "ENTER.IN = DOOR"; },
  bootQ(){ if(!this.enterIn) return "HALT · erst ENTER.IN"; this.boot = true; return "BOOT = Q.BOOT.IN"; },
  qycActivate(){ if(!this.boot) return "HALT · erst BOOT"; this.qyc = true; return "QYC = ACTIVATE"; }
};
