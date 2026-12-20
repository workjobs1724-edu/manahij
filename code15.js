/* code15: English UI for lessons whose subject is English (subject-based, not grade-based) */
(function(){
  var RE=/إنجليزي|انجليزي|English/i;
  function norm(l){
    if(!l)return false;
    if(l.lang==='en')return false;
    if(!RE.test(l.subject||''))return false;
    l.lang='en';
    return true;
  }
  var OR=window.render;
  if(OR){
    window.render=function(){
      try{norm(st&&st.l)}catch(e){}
      return OR.apply(this,arguments);
    };
  }
  var OL=window.lesson;
  if(OL){
    window.lesson=function(i){
      try{var l=D&&D.lessons?D.lessons[i]:null; if(l&&l.__mh13full)norm(l);}catch(e){}
      return OL.apply(this,arguments);
    };
  }
})();
