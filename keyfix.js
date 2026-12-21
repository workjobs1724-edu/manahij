/* keyfix: apply small content corrections from keyfix.json at render time.
   No rendering path is changed; if the file is missing or broken the app behaves exactly as before. */
(function(){
  var MAP=null,LOADED=false;
  function build(a){
    MAP={};
    (Array.isArray(a)?a:[]).forEach(function(x){
      if(!x||!x.id||!x.path)return;
      (MAP[x.id]=MAP[x.id]||[]).push(x);
    });
    LOADED=true;
  }
  function load(){
    if(LOADED)return Promise.resolve(MAP);
    return fetch('keyfix.json?v=3',{cache:'no-cache'})
      .then(function(r){ if(!r.ok) throw new Error('http'); return r.json(); })
      .then(function(a){ build(a); return MAP; })
      .catch(function(){ build([]); return MAP; });
  }
  function segs(p){ return p.match(/[a-zA-Z_$][\w$]*|\[\d+\]/g)||[] }
  function setPath(o,p,v){
    var s=segs(p), cur=o, i, k;
    for(i=0;i<s.length-1;i++){
      k=s[i];
      cur = (k.charAt(0)==='[') ? cur[+k.slice(1,-1)] : cur[k];
      if(cur===null||cur===undefined) return false;
    }
    k=s[s.length-1];
    if(k.charAt(0)==='['){ cur[+k.slice(1,-1)]=v } else { cur[k]=v }
    return true;
  }
  function apply(l){
    if(!l||!l.id||!MAP||l.__kf)return;
    var list=MAP[l.id];
    if(!list)return;
    for(var i=0;i<list.length;i++){ try{ setPath(l,list[i].path,list[i].value) }catch(e){} }
    l.__kf=1;
  }
  load().then(function(){
    var OR=window.render;
    if(OR){
      window.render=function(){
        try{ if(st&&st.l) apply(st.l) }catch(e){}
        return OR.apply(this,arguments);
      };
    }
  });
})();

/* worksheet card label: real papers run 1-4 pages, so the card no longer promises one page */
(function(){
 try{
  if(typeof window.warqaHTML==='function'){
   window.warqaHTML=function(){ return " 📄 ورقة عمل PDF · اختبار من المنهج " };
  }
 }catch(e){}
})();
