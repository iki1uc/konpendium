// raw.rabe.gabe.nahme.sam.wahrheit.js // 9.ort · SELBER KERN
"use strict";
const WAHRHEIT = {
  silber: "RAW", zoom: "WAHRHEIT", name: "raw.rabe.gabe.nahme",
  raw: "RAW = nie überschrieben",
  rabe: "RABE = bringt",
  gabe: "GABE = gegeben, nicht geschenkt",
  nahme: "NAHME = genommen, weil gezeigt",
  sam: "SAM = immer gerne bereit = teilt alles",
  nostradamus: "NOSTRADAMUS STIL = Zeit zeigt",
  picasso: "PICASSO DARBIETUNG = Form zeigt",
  tesla: "TESLA TIEF E = Energie unten trägt",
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
