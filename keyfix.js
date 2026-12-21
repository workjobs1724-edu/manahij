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

/* audio fallback: on GitHub Pages there is no google.script.run, so play the
   original Drive recording straight from AUDX[grade][code] instead. */
(function(){
 try{
  if(typeof window.google!=='undefined') return;
  if(typeof window.audPlay!=='function') return;
  window.audPlay=function(btn){
   var c0=btn.getAttribute('data-au');
   var k=(window.D?D.g:'')+':'+c0;
   var au=window.AUDC?AUDC[k]:null;
   if(au){
    if(au.paused){au.play();btn.textContent='⏸ إيقاف مؤقت ('+c0+')'}
    else{au.pause();btn.textContent='▶ استمع ('+c0+')'}
    return false;
   }
   var id=(typeof AUDX!=='undefined'&&AUDX[D.g])?AUDX[D.g][c0]:null;
   if(!id){btn.textContent='الصوت غير متوفر ('+c0+')';return false}
   var src='https://drive.google.com/uc?export=download&id='+id;
   au=new Audio(src); if(window.AUDC)AUDC[k]=au;
   au.onended=function(){btn.textContent='▶ استمع ('+c0+')'};
   au.onerror=function(){
    btn.textContent='تعذر التشغيل داخل الصفحة ('+c0+')';
    var a=document.createElement('a');
    a.href='https://drive.google.com/file/d/'+id+'/view'; a.target='_blank'; a.rel='noopener';
    a.textContent=' افتح في درايف'; a.style.cssText='color:#fff;text-decoration:underline;margin-right:8px';
    btn.parentNode.insertBefore(a,btn.nextSibling);
   };
   var pr=au.play(); if(pr&&pr.catch)pr.catch(function(){});
   btn.textContent='⏸ إيقاف مؤقت ('+c0+')';
   return false;
  };
 }catch(e){}
})();
