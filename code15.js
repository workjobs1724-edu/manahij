/* code15: English UI for lessons whose subject is English + hide empty "Book" tab */
(function(){
  var RE=/إنجليزي|انجليزي|English/i;
  function hasBook(l){return !!(l&&Array.isArray(l.book)&&l.book.length)}
  function norm(l){
    if(!l)return;
    if(l.lang!=='en'&&RE.test(l.subject||''))l.lang='en';
  }
  function pre(){
    try{
      var l=st&&st.l; if(!l)return;
      norm(l);
      if(st.tab==='book'&&!hasBook(l))st.tab='obj';
    }catch(e){}
  }
  function post(){
    try{
      var l=st&&st.l; if(!l)return;
      if(hasBook(l))return;
      var els=[].slice.call(document.querySelectorAll('#app [onclick*="setTab(\'book\')"]'));
      for(var i=0;i<els.length;i++){var e=els[i]; if(e&&e.parentNode)e.parentNode.removeChild(e)}
    }catch(e){}
  }
  var OR=window.render;
  if(OR){
    window.render=function(){
      pre();
      var r=OR.apply(this,arguments);
      post();
      return r;
    };
  }
  var OL=window.lesson;
  if(OL){
    window.lesson=function(i){
      try{var l=D&&D.lessons?D.lessons[i]:null; if(l&&l.__mh13full)norm(l)}catch(e){}
      return OL.apply(this,arguments);
    };
  }
})();

/* code15b: a lesson with no exit ticket must not show an empty "Exit check" section.
   The quiz tab always printed the heading and the empty score line, so lessons whose
   bank has no exit items looked broken. Remove both when exit is empty. */
(function(){
  function clean(){
    try{
      var L=window.st&&st.l; if(!L) return;
      if(L.exit&&L.exit.length) return;
      var hs=document.querySelectorAll('#body h3');
      for(var i=0;i<hs.length;i++){
        var h=hs[i],t=h.textContent||'';
        if(t.indexOf('\uD83C\uDFAB')>-1||t.indexOf('\u0628\u0637\u0627\u0642\u0629')>-1||t.indexOf('Exit check')>-1){
          var nx=h.nextElementSibling;
          if(nx&&nx.id==='sce'&&nx.parentNode)nx.parentNode.removeChild(nx);
          if(h.parentNode)h.parentNode.removeChild(h);
        }
      }
    }catch(e){}
  }
  var OQ=window.quiz;
  if(OQ&&!OQ.__ex){
    var W=function(){ var r=OQ.apply(this,arguments); clean(); return r; };
    W.__ex=1; window.quiz=W;
  }
  var OS=window.setTab;
  if(OS&&!OS.__ex){
    var W2=function(){ var r=OS.apply(this,arguments); clean(); return r; };
    W2.__ex=1; window.setTab=W2;
  }
})();
