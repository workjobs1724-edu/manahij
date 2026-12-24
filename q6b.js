/* q6: lesson questions sourced from curriculum sites (one file per grade+subject).
   Loaded on demand when a lesson opens. If a file is missing or broken, the app
   keeps its own questions: nothing here changes any rendering path. */
(function(){
  /* the banks are cached like the stores: use the same version token code14 puts on
     localStorage keys (mh<ver>:...) so one version bump refreshes both. */
  function __V(){
    try{
      var ks=Object.keys(localStorage);
      for(var i=0;i<ks.length;i++){var m=/^mh(\w+?):/.exec(ks[i]); if(m) return m[1];}
    }catch(e){}
    return '2';
  }

  var SUBJ=[['العلوم','sci'],['لغتي','ar'],['العربية','ar'],['الإسلامية','isl'],['اجتماع','soc'],['الإنجليزية','en'],['الانجليزية','en'],['English','en'],['الحياتية','life'],['الرياضيات','math']];
  var CACHE={}, REQ={}, PENDING=null;
  function fileFor(L){
    if(!L||!L.id)return null;
    /* some lesson ids are not g<grade>_* (eng_u6_01, g6en2_05_01): take the grade
       from the lesson itself first, then the id, then the open grade. */
    var m=/^g(\d+)/.exec(String(L.id));
    var g=L.grade||(m?m[1]:null)||(window.D&&D.g);
    if(!g)return null;
    var s=String(L.subject||'');
    for(var i=0;i<SUBJ.length;i++){ if(s.indexOf(SUBJ[i][0])>-1) return 'q'+g+SUBJ[i][1]+'.json'; }
    return null;
  }
  function apply(L,set){
    if(!L||!set)return false;
    try{
      if(set.guided&&set.guided.length)L.guided=set.guided;
      if(set.quiz&&set.quiz.length)L.quiz=set.quiz;
      L.__q6=1; return true;
    }catch(e){ return false; }
  }
  function tryApply(L){
    if(!L||!L.id||L.__q6)return false;
    var set=CACHE[L.id];
    if(set)return apply(L,set);
    var f=fileFor(L);
    if(!f)return false;
    if(!REQ[f]){
      REQ[f]=1;
      fetch(f+'?v='+__V(),{cache:'no-cache'}).then(function(r){ if(!r.ok)throw 0; return r.json(); })
        .then(function(o){
          for(var k in o){ if(Object.prototype.hasOwnProperty.call(o,k)) CACHE[k]=o[k]; }
          try{ var L2=window.st&&st.l; if(L2&&CACHE[L2.id]&&!L2.__q6){ apply(L2,CACHE[L2.id]); if(typeof window.render==='function') window.render(); } }catch(e){}
        }).catch(function(){});
    }
    return false;
  }
  function hook(){
    var OR=window.render;
    if(OR&&!OR.__q6w){
      var W=function(){ try{ tryApply(window.st&&st.l); }catch(e){} return OR.apply(this,arguments); };
      W.__q6w=1; window.render=W;
    }
    var OL=window.lesson;
    if(OL&&!OL.__q6w){
      var WL=function(){ var r=OL.apply(this,arguments); try{ tryApply(window.st&&st.l); }catch(e){} return r; };
      WL.__q6w=1; window.lesson=WL;
    }
  }
  hook();
  if(document.readyState!=='complete'){ window.addEventListener('load',hook); }
  else { setTimeout(hook,0); }
})();
