/* code16: listening audio map — g1 units 4-5 (new), g2 units 4-5 corrected */
(function(){
  try{
    var A=window.AUDL;
    if(!A||typeof A!=='object')return;
    var ADD={
    "g1en_13":["CD1.33", "CD1.34"],
    "g1en_14":["CD1.35", "CD1.36", "CD1.37"],
    "g1en_15":["CD1.38", "CD1.39", "CD1.40"],
    "g1en_16":["CD1.41", "CD1.42", "CD1.43"],
    "g1en_17":["CD1.44", "CD1.45"],
    "g1en_18":["CD1.46", "CD1.47", "CD1.48", "CD1.49"],
    "g1en_19":["CD1.50", "CD1.51"],
    "g1en_20":["CD1.52"],
    "g2eng_08":["CD1.37", "CD1.39"],
    "g2eng_15":["CD1.38"]
    };
    for(var k in ADD){ if(Object.prototype.hasOwnProperty.call(ADD,k)) A[k]=ADD[k]; }
  }catch(e){}
})();
/* code16b: aliases so interactive experiments (SIMS) attach to real lesson ids */
(function(){try{if(typeof SIMS!=='object'||!SIMS)return;var M={
"g1sci_2_1":"g1sc_03",
"g1sci_3_1":"g1sc_05",
"g1sci_4_1":"g1sc_07",
"g1sci_4_2":"g1sc_08",
"g1sci_5_2":"g1sc_10",
"g2sci_2_1":"g2sc_02_01",
"g3sci_2_1":"g3sc2_02_01",
"g3sci_3_2":"g3sc2_03_02",
"g3sci_5_1":"g3sc2_05_01",
"g4sci_1_2":"g4sc_01_02",


"g1sci_5_3":"g1sc_11",
"g2sci_3_1":"g2sc_03_01",
"g2sci_3_2":"g2sc_03_02",
"g3sci_6_1":"g3sc2_06_01",
"g3sci_6_2":"g3sc2_06_02",
"g4sci_2_1":"g4sc_02_01",
"g4sci_2_2":"g4sc_02_02",
"g4sci_2_3":"g4sc_02_03",
"g5sci_1_1":"g5sci_01_01",
"g5sci_3_1":"g5sci_03_01",
"g6sci_5_2":"g6sci_03_10"
};for(var k in M){if(!Object.prototype.hasOwnProperty.call(M,k))continue;if(SIMS[k]&&!SIMS[M[k]])SIMS[M[k]]=SIMS[k];}}catch(e){}})();
/* code16c: grade-6 experiments are keyed 'sci_X_Y' in code12 */
(function(){try{if(typeof SIMS!=='object'||!SIMS)return;var M={
"sci_2_1":"g6sci_01_03",
"sci_2_2":"g6sci_01_04",
"sci_3_1":"g6sci_02_05",
"sci_3_2":"g6sci_02_06",
"sci_4_1":"g6sci_02_07",
"sci_4_2":"g6sci_02_08",
"sci_5_1":"g6sci_03_09",
"sci_5_2":"g6sci_03_10",
"sci_6_1":"g6sci_03_11",
"sci_6_2":"g6sci_03_12"
};for(var k in M){if(!Object.prototype.hasOwnProperty.call(M,k))continue;if(SIMS[k]&&!SIMS[M[k]])SIMS[M[k]]=SIMS[k];}}catch(e){}})();
/* code16d: remaining experiments mapped to lesson ids */
(function(){try{if(typeof SIMS!=='object'||!SIMS)return;var M={
"g1sci_1_1":"g1sc_01",
"g1sci_1_2":"g1sc_02",
"g1sci_2_2":"g1sc_04",
"g1sci_3_2":"g1sc_06",
"g1sci_5_1":"g1sc_09",
"g2sci_1_1":"g2sc_01_01",
"g2sci_1_2":"g2sc_01_02",
"g2sci_2_2":"g2sc_02_02",
"g2sci_4_1":"g2sc_04_01",
"g2sci_4_2":"g2sc_04_02",
"g2sci_5_1":"g2sc_05_01",
"g2sci_5_2":"g2sc_05_02",
"g2sci_6_1":"g2sc_06_01",
"g2sci_6_2":"g2sc_06_02",
"g3sci_1_1":"g3sc2_01_01",
"g3sci_1_2":"g3sc2_01_02",
"g3sci_2_2":"g3sc2_02_02",
"g3sci_3_1":"g3sc2_03_01",
"g3sci_4_1":"g3sc2_04_01",
"g3sci_4_2":"g3sc2_04_02",
"g3sci_5_2":"g3sc2_05_02",
"g4sci_1_1":"g4sc_01_01",
"g4sci_3_1":"g4sc_03_01",
"g4sci_3_2":"g4sc_03_02",
"g4sci_3_3":"g4sc_03_03",
"g4sci_4_1":"g4sc_04_01",
"g4sci_4_2":"g4sc_04_02",
"g4sci_5_1":"g4sc_05_01",
"g4sci_5_2":"g4sc_05_02",
"g5sci_1_2":"g5sci_01_02",
"g5sci_2_1":"g5sci_02_01",
"g5sci_2_2":"g5sci_02_02",
"sci_2_2":"g6sci_01_04",
"sci_3_1":"g6sci_02_05",
"sci_3_2":"g6sci_02_06",
"sci_4_1":"g6sci_02_07",
"sci_4_2":"g6sci_02_08",
"sci_5_1":"g6sci_03_09",
"sci_6_1":"g6sci_03_11"
};for(var k in M){if(!Object.prototype.hasOwnProperty.call(M,k))continue;if(SIMS[k]&&!SIMS[M[k]])SIMS[M[k]]=SIMS[k];}}catch(e){}})();
