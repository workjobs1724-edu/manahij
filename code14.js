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
var V='42c',MEM={},LSK='mh13'+V+':';var OG=(typeof window.gswitch==='function')?window.gswitch:null,OL=(typeof window.lesson==='function')?window.lesson:null;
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
