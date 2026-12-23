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
