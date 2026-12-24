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

/* code16e: real variable simulation for grade-1 science (g1sc_18) */
(function(){try{
 if(typeof SIMS!=='object'||!SIMS)return;
 SIMS['g1sc_18']={t:'scene',title:'🧪 المادة تتغير',instr:'حرّك المؤشر من بارد إلى ساخن وشاهد ما يحدث للماء',h:560,html:"<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<style>\nbody{margin:0;font-family:Tahoma,Arial,sans-serif;background:#f4faff;color:#1d3557}\nh2{margin:6px;font-size:18px;text-align:center}\n#st{text-align:center;font-size:14px;min-height:36px;margin:2px 8px}\nsvg.m{width:100%;max-width:460px;display:block;margin:0 auto;touch-action:none}\n#tray{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:6px;min-height:40px}\n.chip{display:flex;align-items:center;gap:4px;background:#ffd166;border:2px solid #c98a00;border-radius:16px;padding:3px 10px 3px 8px;font-size:13px;cursor:grab;user-select:none;touch-action:none}\n.chip svg{width:26px;height:26px}\n.btns{text-align:center;margin:6px}\nbutton{font-size:14px;border:0;border-radius:14px;padding:8px 14px;background:#06a77d;color:#fff;margin:2px;cursor:pointer}\nbutton.on{background:#e07a00}\n.slot{fill:rgba(255,255,255,.5);stroke:#1d3557;stroke-width:1.5;stroke-dasharray:4 3}\n.lab{font-size:12px;font-weight:700;fill:#1d3557}\n.zl{font-size:15px;font-weight:700;fill:#1d3557}\n@keyframes bob{50%{transform:translateY(-3px)}}.bob{animation:bob 1.6s ease-in-out infinite}\n</style></head><body>\n<div class=\"btns\"><button id=\"t1\">🧪 جرّب</button><button id=\"t2\" style=\"background:#e07a00\">🎬 فيديو</button></div>\n<div id=\"p1\"><h2>🧪 المادة تتغير</h2><div id=\"st\">حرّك المؤشر من بارد إلى ساخن وشاهد ما يحدث للماء</div>\n<svg class=\"m\" id=\"sv\" viewBox=\"0 0 460 400\"><rect width=\"460\" height=\"400\" rx=\"20\" fill=\"#f4faff\"/><g id=\"zs\"></g><g id=\"pl\"></g><g id=\"fx\"></g></svg>\n<div id=\"ctl\" class=\"btns\"></div>\n<div class=\"btns\"><button id=\"rs\">إعادة</button></div></div>\n<div id=\"p2\" style=\"display:none\"><svg class=\"m\" id=\"vs\" viewBox=\"0 0 460 330\"><g id=\"vg\"></g></svg><p style=\"text-align:center;font-size:13px;margin:4px 10px\"></p></div>\n<script>\nvar NS='http://www.w3.org/2000/svg',sv=document.getElementById('sv'),st=document.getElementById('st');\nfunction el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);(p||sv).appendChild(e);return e}\nfunction G(s,x,y,sc,p){var g=el('g',{transform:'translate('+x+','+y+') scale('+sc+')'},p);g.innerHTML=s;return g}\nfunction pt(e){var r=sv.getBoundingClientRect();return{x:(e.clientX-r.left)*460/r.width,y:(e.clientY-r.top)*400/r.height}}\nvar vg=document.getElementById('vg'),run=false,t0=Date.now();\nfunction E(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);vg.appendChild(e);return e}\nfunction V(s,x,y,sc){var g=E('g',{transform:'translate('+x+','+y+') scale('+sc+')'});g.innerHTML=s;return g}\nfunction T(s,x,y,z,c){var e=E('text',{x:x,y:y,'text-anchor':'middle','font-size':z||16,'font-weight':700,fill:c||'#1d3557'});e.textContent=s;var w=e.getComputedTextLength?e.getComputedTextLength():0;if(w>430)e.setAttribute('font-size',(z||16)*430/w);return e}\nfunction clip(t){}\nfunction loop(){if(!run)return;vg.innerHTML='';clip((Date.now()-t0)/1000);requestAnimationFrame(loop)}\ndocument.getElementById('t1').onclick=function(){run=false;p1.style.display='';p2.style.display='none'};\ndocument.getElementById('t2').onclick=function(){p1.style.display='none';p2.style.display='';run=true;loop()};\n\nvar C=[{\"type\":\"rng\",\"k\":\"t\",\"n\":\"الحرارة\",\"min\":0,\"max\":100,\"v\":0,\"u\":\"°\"}],S={},touched=0,fxg=document.getElementById('fx');\nvar ctl=document.getElementById('ctl');\nfunction draw(){fxg.innerHTML='';var ok=1,msg='';try{msg=DRAW(S)}catch(e){ok=0}st.textContent=msg||'';if(!touched){if(!ok||[].some.call(fxg.querySelectorAll('text'),function(t){return /undefined|NaN/.test(t.textContent)})){C.forEach(function(c){if(c.type=='opt'&&S[c.k]<0)S[c.k]=c.v||0});fxg.innerHTML='';try{DRAW(S)}catch(e){}}else{[].forEach.call(fxg.querySelectorAll('text'),function(t){if(/حاول|إجابة صحيحة/.test(t.textContent))t.style.display='none'})}}}\nfunction DRAW(S){var v=S.t,g=fxg,msg=\"\";\nel(\"rect\",{x:0,y:0,width:460,height:400,fill:\"#f1faff\"},g);\nel(\"rect\",{x:40,y:342,width:380,height:16,rx:6,fill:\"#d9b382\"},g);\nel(\"path\",{d:\"M150 190 L150 330 Q150 345 165 345 L295 345 Q310 345 310 330 L310 190\",fill:\"#eaf6ff\",stroke:\"#1d3557\",\"stroke-width\":3},g);\nif(v<25){\n  for(var i=0;i<3;i++){el(\"rect\",{x:168+i*46,y:272,width:42,height:58,rx:8,fill:\"#bfe9ff\",stroke:\"#7cc7e8\",\"stroke-width\":2},g);}\n  msg=\"الماء متجمد: جليد صلب.\";\n}else if(v<80){\n  el(\"rect\",{x:155,y:232,width:150,height:103,fill:\"#7cc7e8\"},g);\n  el(\"rect\",{x:155,y:232,width:150,height:12,fill:\"#a9dcf2\"},g);\n  msg=\"بالدفء الجليد داب وبقى ماء سائل.\";\n}else{\n  el(\"rect\",{x:155,y:252,width:150,height:83,fill:\"#7cc7e8\"},g);\n  for(var j=0;j<5;j++){el(\"circle\",{cx:175+j*30,cy:215-((v-80)*0.55+j*7),r:10,fill:\"#cfe9f5\",opacity:0.85},g);}\n  msg=\"الحرارة العالية بتحول الماء إلى بخار.\";\n}\nel(\"rect\",{x:400,y:60,width:26,height:280,rx:13,fill:\"#ffffff\",stroke:\"#1d3557\",\"stroke-width\":2},g);\nvar hh=(280-10)*(v/100);\nel(\"rect\",{x:404,y:70+(280-10-hh),width:18,height:hh,rx:9,fill:\"#e63946\"},g);\nvar tt=el(\"text\",{x:413,y:362,\"text-anchor\":\"middle\",\"font-size\":13,fill:\"#1d3557\"},g);tt.textContent=v+\"°\";\nreturn msg;}\nfunction init(){touched=0;ctl.innerHTML='';C.forEach(function(c){\n if(c.type=='tog'){S[c.k]=c.v||0;var b=document.createElement('button');b.textContent=c.n;b.className=S[c.k]?'on':'';b.onclick=function(){touched=1;S[c.k]=S[c.k]?0:1;b.className=S[c.k]?'on':'';draw()};ctl.appendChild(b)}\n else if(c.type=='opt'){S[c.k]=-1;var w=document.createElement('div');w.className='btns';c.o.forEach(function(o,i){var b=document.createElement('button');b.textContent=o;b.className=S[c.k]==i?'on':'';b.onclick=function(){touched=1;S[c.k]=i;[].forEach.call(w.children,function(x,j){x.className=j==i?'on':''});draw()};w.appendChild(b)});ctl.appendChild(w)}\n else{S[c.k]=c.v;var w=document.createElement('div');w.className='btns';w.innerHTML='<label>'+c.n+': <b id=\"sv_'+c.k+'\"></b></label><br><input type=\"range\" min=\"'+c.min+'\" max=\"'+c.max+'\" value=\"'+c.v+'\" style=\"width:80%\">';var r=w.querySelector('input'),o=w.querySelector('b');o.textContent=c.v+c.u;r.oninput=function(){touched=1;S[c.k]=+r.value;o.textContent=r.value+c.u;draw()};ctl.appendChild(w)}});draw()}\ndocument.getElementById('rs').onclick=init;init();\n\n</script></body></html>"};
}catch(e){}})();
