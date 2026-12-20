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
