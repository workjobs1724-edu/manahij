/* code18: register the «المهارات الرقمية» subject card + hide an empty «العرض» tab */
(function(){
  try{
    if(typeof SUBJ!=='undefined'&&SUBJ&&SUBJ.push){
      var has=false;
      for(var i=0;i<SUBJ.length;i++){if(SUBJ[i]&&SUBJ[i].n==='المهارات الرقمية')has=true}
      if(!has)SUBJ.push({n:'المهارات الرقمية',on:1,ic:'💻',c:'#0d9488',m:['المهارات الرقمية']});
    }
  }catch(e){}
  var OR=window.render;
  if(OR)window.render=function(){
    var r=OR.apply(this,arguments);
    try{
      var l=st&&st.l;
      if(l&&!l.dl){
        var els=[].slice.call(document.querySelectorAll('#app [onclick*="setTab(\'ppt\')"]'));
        for(var i=0;i<els.length;i++){var e=els[i];if(e&&e.parentNode)e.parentNode.removeChild(e)}
      }
    }catch(e){}
    return r;
  };
})();
