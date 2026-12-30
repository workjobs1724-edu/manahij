/* avoid downloading the old lv bundle when a deep link asks for a grade */
(function(){
  try{
    var of=window.fetch;
    window.fetch=function(u,o){
      var s=(typeof u==='string')?u:(u&&u.url)||'';
      if(/^lv\d+\.json/.test(s)){return Promise.resolve(new Response('{"lessons":[]}',{status:200,headers:{'Content-Type':'application/json'}}))}
      return of.apply(this,arguments);
    };
  }catch(e){}
})();
/* code13: lazy lesson loading on top of code12 (index-driven) */
(function(){
var V=(window.__MHV||'45{'),MEM={},LSK='mh13'+V+':';var OG=(typeof window.gswitch==='function')?window.gswitch:null,OL=(typeof window.lesson==='function')?window.lesson:null;
function ls(k){try{var s=localStorage.getItem(LSK+k);return s?JSON.parse(s):null}catch(e){return null}}
function lss(k,v){try{localStorage.setItem(LSK+k,JSON.stringify(v))}catch(e){}}
function jget(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})}
function file(f){if(MEM[f])return Promise.resolve(MEM[f]);var c=ls(f);if(c){MEM[f]=c;return Promise.resolve(c)}return jget(f+'?v='+V).then(function(o){MEM[f]=o;lss(f,o);return o})}
function stub(r){return {id:r[0],file:r[1],title:r[2],subject:r[3],unit:r[4],term:(r[5]===1||r[5]===2)?r[5]:undefined,lang:r[6]||'ar',pdf:r[8]||'',slides:[{img:r[7]||''}]}}
window.__mh13=file;
window.gswitch=function(ev,g){
  if(ev&&ev.preventDefault)ev.preventDefault();
  if(!D)return false;
  if(g==D.g){subjects();return false}
  document.getElementById('app').innerHTML='<p style="text-align:center;padding:40px;color:#0b6b4d;font-weight:700">جارٍ تحميل الصف...</p>';
  window.scrollTo(0,0);
  jget('gidx'+g+'.json?v='+V).then(function(o){
    var D0=D,rows=o.lessons||[],L=rows.map(stub),sj=[];
    L.forEach(function(x){if(x.subject&&sj.indexOf(x.subject)<0)sj.push(x.subject)});
    D={lessons:L,g:+g,imgs:(D0.imgs||{}),ein:D0.ein,grades:D0.grades,subj:sj,meta:(GMETA[g]||D0.meta)};
    IMGS=D.imgs;LES[+g]=L;L.forEach(function(x){RK[x.id]=999});
    var mt=GMETA[g]||D0.meta;
    try{document.getElementById('gt1').textContent=mt.gt;document.getElementById('gt2').textContent=mt.gt;document.title=mt.title;}catch(e){}
    try{history.replaceState(null,'','?g='+g)}catch(e){}
    subjects();
  }).catch(function(){
    if(OG){try{return OG(ev,g)}catch(e){}}
    document.getElementById('app').innerHTML='<div style="text-align:center;padding:40px"><p style="color:#b91c1c;font-weight:700">تعذّر تحميل قائمة دروس الصف.</p><button onclick="gswitch(null,'+g+')" style="margin-top:14px;padding:10px 24px;border:0;border-radius:12px;background:#0e6b4a;color:#fff;font-weight:700;cursor:pointer">حاول تاني</button></div>';
  });
  return false;
};
window.lesson=function(i){
  var l=D&&D.lessons?D.lessons[i]:null;
  if(!l)return;
  if(l.__mh13full){st.l=l;setAcc(l.accent);st.tab='obj';st.i=0;render();return}
  var app=document.getElementById('app');
  app.innerHTML='<div style="text-align:center;padding:40px;color:#0b6b4d;font-weight:700">جارٍ تحميل الدرس…</div>';
  var f=l.file,id=l.id;
  if(!f){if(OL){try{return OL(i)}catch(e){}}return}
  file(f).then(function(o){
    var full=null;
    Object.keys(o).forEach(function(k){var a=o[k];if(Array.isArray(a))a.forEach(function(x){if(x&&x.id===id)full=x})});
    if(!full)throw new Error('notfound');
    full.__mh13full=1;D.lessons[i]=full;
    st.l=full;setAcc(full.accent);st.tab='obj';st.i=0;render();
  }).catch(function(){
    app.innerHTML='<div style="text-align:center;padding:40px"><p style="color:#b91c1c;font-weight:700">تعذّر تحميل الدرس. جرّب تاني.</p><button onclick="lesson('+i+')" style="margin-top:14px;padding:10px 24px;border:0;border-radius:12px;background:#0e6b4a;color:#fff;font-weight:700;cursor:pointer">حاول تاني</button></div>';
  });
};
})();

/* deep-link support: ?g= / ?l= must also use the index */
(function(){
  function q(k){var m=new RegExp('[?&]'+k+'=([^&]+)').exec(location.search);return m?decodeURIComponent(m[1]):null}
  var g=q('g'), l=q('l');
  if(!g&&!l)return;
  var t0=Date.now();
  var iv=setInterval(function(){
    try{
      if(g&&D&&D.g!==+g){window.gswitch(null,+g);}
      if(l&&(!st||!st.l)){
        var idx=-1; for(var i=0;i<(D.lessons||[]).length;i++){if(D.lessons[i].id===l){idx=i;break}}
        if(idx>-1){window.lesson(idx);}
      }
    }catch(e){}
    if(Date.now()-t0>20000)clearInterval(iv);
  },800);
})();

/* grade 9 audio: AUDX in code12.js has keys 1-8 only, so every grade 9 listen button was hidden. */
(function(){try{if(typeof AUDX!=='undefined'&&AUDX&&!AUDX['9']){AUDX['9']={"CD1.02":"1ppuAczGDtaNjXNs9bpr8SarYf-89vvd7","CD1.03":"1HNMAwCh0LPBMWLQz-lgzRHnm7jSPzghh","CD1.04":"154PMU6yFxC0EwrTXF0qqccRzTcm2vbXM","CD1.05":"1XhC_D_k-S3TLZPGAfsSYEUHttdaTUttz","CD1.06":"1tFrk1F12RGoPwgxA_APn1AUL8XqmGiNp","CD1.07":"1MunvZrTqWm4aT2AlDMgbiopCFVWqXEu2","CD1.08":"1vK6P3dtGB3mO41GykYxTYgg_3cBIABa4","CD1.09":"1fS9fd1RxrT5u0bwmLnqoY1LeyhhFYekK","CD1.10":"1dvckqjqusJ9w-JucAw2GM-XogB_aikCB","CD1.11":"1dskJx5pmXXd5uHGBwU-pdS75H6lyWl5i","CD1.12":"1_EPmeZvZqvkf49MxRWlcRqHB93YWy-FD","CD1.13":"1Nps_-wMtp4XEwA7d_FWyksXyhVplBsWU","CD1.14":"1VIzOeaUNRe7PIQIlp45Z-EkWmvBN3Ucv","CD1.15":"1uCtYz63Q3S5vQIWNq2WYysHQmKvioGdI","CD1.16":"1lndju5T2H8acKBkQgqFeQpNb-6TjnCGB","CD1.17":"1um_tOdQTdwr7AjPjvVM1wj7pAFAXxa9_","CD1.18":"1RP4iRsM2-Mtzt7fPCYcaItd2HggRIv_V","CD1.19":"1PZHGn7swzNsiyuuOMBwHQHb8d9xkp3a-","CD1.20":"1Pvs5kyVXShYhwhhoC-splEy4xjvT1sba","CD1.21":"19DSKT5DzdCsHRQUfNBKpxEVjYckCG-GH","CD2.02":"1c-KI6DURxo3UV8vUFw7KQ81eVcOHj5Mg","CD2.03":"1MTHBjjrh4HE71SXdaKeoMQPGisP4mLrr","CD2.04":"1eQqDl_3g-4rnjKNGMVKPBK75Q37Qx7HN","CD2.05":"1HAmbWrV8jAKe5P7IUt4gDcniWkG1ljRY","CD2.06":"1zMI76rT_yH03gForvFUrfVkKGdJBKTfE","CD2.07":"1i-5DF9Z5Ns0Mve90iaR6PNcPm_dvTb7S","CD2.08":"1UxMAMwff-wBysx7JkkAcQo-opDEgr9aN","CD2.09":"1WBwi4SBJUS5yIl7CISoHjCMwLeIog6Kq","CD2.10":"1oIzx1A_LTU2ujvBfjdwzX8_pw_0Vt3R6","CD2.11":"1wLT65Wi-EHeiwqHZvZi66g7X4WwKYSKR","CD2.12":"1QO8UrQZcO07Kf9JtBnkcQa37waDsmiVE","CD2.13":"1jXFSU6iNlMHhidgBQww-7f5FK_XuvP8n","CD2.14":"1_s8A7cFwcSTt_zpp3Ksi8usgFCaPqNe_","CD2.15":"1sZ6uM_tIA9bZdpikrmRVi6LnAc75sfb1","CD2.16":"1EhOxQqhv3Kjy6LqFIZ4OU7Wt7uPm0p0d","CD2.17":"1GiNTGvFk1NVu3Ee1R68V-SxWDmGjvyNK","CD2.18":"1jmqk0cfLFLmWLgqdrXDQN-7QzS1mB-RT","CD2.19":"1dmI-bqk75-2OnFKycYZP57mZCy-wQEsT","CD2.20":"1RP01x43eKLhFyYpylxm6HbVzTP5EHu4s","CD2.21":"1N6zFOu6-x-WnFv5Si3_drIIU22zzsDXy","CD3.02":"1IJ3SzD05KkgeTSIDX5habpf_n2ajlzsg","CD3.03":"1BA8iIfHCcVdG04PrNAXxFoTMALNDn0H2","CD3.05":"1zn05d99DAeB3vqj8uxMHQuOus6URJc69","CD3.06":"1_VcMhve5Ziec2xYsHoP3mQaNL6hLA2b4","CD3.07":"1J_JvMgCyTn6ClJR9IpCTeAFvklNd43Wg","CD3.08":"1668SONND24Fb13xyAiG5QSsgJF3-_Wod","CD3.09":"1MSF_ADK26VzCH6T_2JGRCYBmcz1s4r-b","CD3.11":"1xnMNhJ3aW_jYRlki6baHxHO5aqlqRMlz","CD3.12":"19jS_BpCGbX7Qlu1NrmSj1RelhAgRwEjQ","CD3.13":"1AOtffl2QbAtpJthAmyZRYXOVjhA0-4l3","CD3.14":"1MfGEL_VSxhZVV6r17NtCwzpTRt4pqpc9","CD3.15":"1r6vfa6X0uoPHESwhuq5v-b5YJ0zGxsBo","CD3.16":"1PiW8bo60dUCWk4GZv1Fnfbnhu4XHmpUX","CD3.17":"1z268wQG2LhUUvhWFmW_JRlNFnqNokJ0a","CD3.18":"1QNAVJFS4FhmDeAwdmA7l7rkuaVodWH_0","CD3.19":"1olKeXyALideh2BGyveMdK7qEVq-qqKmx","CD3.20":"1o0W45W0DG69vwIY5zEUpVx9-MTC2Qchu","CD3.21":"1aIzitV8-B28zOASvz17JDyhJIZafw6Gh"};}}catch(e){}})();

/* #body direction follows the lesson language (rtl only for Arabic lessons) */
(function(){
  function fix(){
    try{
      var b=document.getElementById('body');
      if(!b||!window.st||!st.l) return;
      var d=(st.l.lang==='ar')?'rtl':'ltr';
      if(b.getAttribute('dir')!==d) b.setAttribute('dir',d);
    }catch(e){}
  }
  function start(){
    fix();
    var n=0, iv=setInterval(function(){fix(); if(++n>200) clearInterval(iv);}, 300);
  }
  if(document.readyState==='complete'||document.readyState==='interactive') start();
  else document.addEventListener('DOMContentLoaded', start);
  window.addEventListener('load', start);
  document.addEventListener('click',function(){fix();setTimeout(fix,120);setTimeout(fix,500);},true);
  function fixHints(){
    try{
      if(!window.st||!st.l||st.l.lang==='ar') return;
      var hs=document.querySelectorAll('.hint,div.hint');
      for(var i=0;i<hs.length;i++){
        var el=hs[i], t=el.textContent||'';
        if(t.indexOf('Hint: Source:')===0){ el.textContent=t.replace(/^Hint:\s*/,''); }
      }
      var bs=document.querySelectorAll('button');
      for(var j=0;j<bs.length;j++){
        var b=bs[j];
        if((b.textContent||'').trim()==='Hint'){
          var oc=b.getAttribute('onclick')||'';
          if(oc.indexOf('Source:')>-1) b.textContent='Source';
        }
      }
    }catch(e){}
  }
  var _ivh=setInterval(fixHints,400); setTimeout(function(){clearInterval(_ivh)},25000);
  document.addEventListener('click',function(){setTimeout(fixHints,150);setTimeout(fixHints,600);},true);

})();


/* Audio-script source line: when every entry of a lesson's script is from the
   student book (s:"sb"), the note names the student book, not the teacher's
   guide. Any other case keeps the original BKNOTE line untouched. */
(function(){
  var BOOK={"1":"We Can 1","2":"We Can 2","3":"We Can 3","4":"Top Goal 1","5":"Top Goal 2","7":"Super Goal 1","8":"Super Goal 2","9":"Super Goal 3"};
  var PAGE={"5":"\u0665\u2013\u0666"};
  function fix(){
    try{
      if(!window.st||!st.l) return;
      var sc=st.l.sc;
      if(!sc||!sc.as||!sc.as.length) return;
      for(var i=0;i<sc.as.length;i++){ if(!sc.as[i]||sc.as[i].s!=='sb') return; }
      var g=String((window.D&&D.g)||'');
      var want='\u0645\u0646\u0642\u0648\u0644 \u062d\u0631\u0641\u064a\u064b\u0627 \u0645\u0646 \u0643\u062a\u0627\u0628 \u0627\u0644\u0637\u0627\u0644\u0628 '+(BOOK[g]||'')+(PAGE[g]?'\u060c \u0635\u0641\u062d\u0629 '+PAGE[g]:'');
      var boxes=document.querySelectorAll('#body .box');
      for(var j=0;j<boxes.length;j++){
        var h3=boxes[j].querySelector('h3');
        if(!h3||(h3.textContent||'').indexOf('\u0646\u0635 \u0627\u0644\u062a\u0633\u062c\u064a\u0644')<0) continue;
        var p=boxes[j].querySelector('p.hint')||boxes[j].querySelector('p');
        if(!p) continue;
        if((p.textContent||'')!==want) p.textContent=want;
      }
    }catch(e){}
  }
  function start(){ fix(); var n=0, iv=setInterval(function(){fix(); if(++n>200) clearInterval(iv);},300); }
  if(document.readyState==='complete'||document.readyState==='interactive') start();
  else document.addEventListener('DOMContentLoaded', start);
  window.addEventListener('load', start);
  document.addEventListener('click',function(){fix();setTimeout(fix,150);setTimeout(fix,600);},true);
})();
