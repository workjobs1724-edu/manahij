/* code19: PPTX builder for the lesson Presentation tab (PptxGenJS, vendored) 
   Classroom-readable: title >=32pt, body >=20pt, all RTL right-aligned, supervisor name on every slide. */
(function(){
  var SUP='المشرف الأكاديمي محمد مصباح';
  var SITE='المناهج التفاعلية';
  var FONT='Arial';
  var ACC='0E6B4A',DARK='1D3557',GOLD='E8A91C';

  function loadLib(){
    if(window.PptxGenJS)return Promise.resolve();
    if(window.__pptxLoading)return window.__pptxLoading;
    window.__pptxLoading=new Promise(function(res,rej){
      var s=document.createElement('script');
      s.src='vendor/pptxgenjs.min.js?v=1';
      s.onload=function(){res()};
      s.onerror=function(){rej(new Error('load'))};
      document.head.appendChild(s);
    });
    return window.__pptxLoading;
  }

  function txt(s){
    if(s==null)return '';
    if(typeof s==='string')return s;
    if(typeof s==='number'||typeof s==='boolean')return String(s);
    if(Array.isArray(s))return s.map(txt).filter(Boolean).join('\n');
    if(typeof s==='object'){var out=[];for(var k in s){if(Object.prototype.hasOwnProperty.call(s,k)){var v=txt(s[k]);if(v)out.push(v)}}return out.join('\n')}
    return String(s);
  }
  function isSourceNote(h){return /^\s*من أسئلة درس/.test(String(h||''))}
  function gname(g){try{var r=((window.D&&D.grades)||[]).filter(function(x){return String(x.g)==String(g)})[0];if(r&&r.t)return r.t}catch(e){}return 'الصف '+txt(g)}
  function tstr(t){var v=txt(t);if(!v)return '';return /^[0-9]+$/.test(v)?ar(v)+' دقيقة':v}
  function ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}

  function shell(P,title,sub){
    var s=P.addSlide();
    s.addText(txt(title),{x:0.35,y:0.18,w:9.3,h:0.8,fontFace:FONT,fontSize:32,bold:true,color:ACC,align:'right',rtlMode:true,valign:'middle'});
    if(sub)s.addText(txt(sub),{x:0.35,y:0.92,w:9.3,h:0.35,fontFace:FONT,fontSize:15,color:'777777',align:'right',rtlMode:true});
    s.addShape(P.ShapeType.rect,{x:0.35,y:1.30,w:9.3,h:0.035,fill:{color:GOLD}});
    s.addText(SITE+' — إشراف: '+SUP,{x:0.35,y:5.18,w:9.3,h:0.3,fontFace:FONT,fontSize:10,color:'9AA5A0',align:'center',rtlMode:true});
    return s;
  }

  function bullets(P,items,size,top,height){
    var body=items.map(function(t){return '•  '+txt(t)}).join('\n');
    P.addText(body,{x:0.4,y:top,w:9.2,h:height,fontFace:FONT,fontSize:size||20,color:'1F2A2E',align:'right',rtlMode:true,
      lineSpacingMultiple:1.3,valign:'top',fit:'shrink'});
  }

  function build(L){
    var P=new window.PptxGenJS();
    try{P.rtlMode=true}catch(e){}
    P.layout='LAYOUT_16x9';
    P.author=SUP;P.company=SITE;P.title=txt(L.title);

    /* 1 cover */
    var c=P.addSlide();
    c.addText(SITE,{x:0.4,y:0.5,w:9.2,h:0.6,fontFace:FONT,fontSize:24,bold:true,color:'0B6B4D',align:'center',rtlMode:true});
    c.addText(txt(L.title),{x:0.4,y:1.35,w:9.2,h:1.1,fontFace:FONT,fontSize:40,bold:true,color:DARK,align:'center',rtlMode:true});
    c.addText(txt(L.unit),{x:0.4,y:2.45,w:9.2,h:0.5,fontFace:FONT,fontSize:20,color:'555555',align:'center',rtlMode:true});
    var sub=[];
    if(L.subject)sub.push(txt(L.subject));
    if(L.grade)sub.push(gname(L.grade));
    if(L.time)sub.push(tstr(L.time));
    c.addText(sub.join(' · '),{x:0.4,y:2.95,w:9.2,h:0.45,fontFace:FONT,fontSize:18,color:'777777',align:'center',rtlMode:true});
    c.addShape(P.ShapeType.rect,{x:3.3,y:3.55,w:3.4,h:0.035,fill:{color:GOLD}});
    c.addText(SUP,{x:0.4,y:3.75,w:9.2,h:0.55,fontFace:FONT,fontSize:22,bold:true,color:ACC,align:'center',rtlMode:true});
    c.addText(SITE+' · شرح من صفحات الكتاب المقرر',{x:0.4,y:4.35,w:9.2,h:0.35,fontFace:FONT,fontSize:13,color:'888888',align:'center',rtlMode:true});

    /* 2 outcomes */
    if((L.outcomes||[]).length){
      var o=shell(P,'نواتج التعلم',txt(L.unit));
      bullets(o,L.outcomes,20,1.5,3.4);
    }

    /* 3 vocab */
    if((L.vocab||[]).length){
      var v=shell(P,'المصطلحات','مفردات هذا الدرس ومعانيها');
      var rows=[['المصطلح','المعنى']].concat((L.vocab||[]).map(function(p){return [txt(p[0]),txt(p[1])]}));
      v.addTable(rows,{x:0.4,y:1.5,w:9.2,colW:[2.8,6.4],fontFace:FONT,fontSize:18,align:'right',rtlMode:true,
        border:{type:'solid',color:'D8DEDB',pt:1},fill:{color:'FFFFFF'},color:'1F2A2E',rowH:0.52,valign:'middle'});
      try{v.table[0].rows[0].cells.forEach(function(cl){cl.options={bold:true,fill:{color:'EAF5EF'},color:ACC}})}catch(e){}
    }

    /* 4..n body slides */
    (L.slides||[]).forEach(function(sl){
      var hasAny=(sl.t==='table'&&(sl.rows||[]).length)||(sl.t==='cards'&&(sl.cards||[]).length)||(sl.t==='steps'&&(sl.steps||[]).length)||(sl.b&&sl.b.length);
      if(!hasAny)return;
      var s=shell(P,sl.title||L.title,'');
      if(sl.t==='table'){
        var rows=[(sl.head||[])].concat(sl.rows||[]);
        var nc=Math.max.apply(null,rows.map(function(r){return r.length}))||2;
        var cw=[];for(var ci=0;ci<nc;ci++){cw.push(ci===0?2.8:(9.2-2.8)/Math.max(1,nc-1))}
        s.addTable(rows.map(function(r){return r.map(txt)}),{x:0.4,y:1.5,w:9.2,colW:cw,fontFace:FONT,fontSize:18,align:'right',rtlMode:true,
          border:{type:'solid',color:'D8DEDB',pt:1},color:'1F2A2E',valign:'middle',fill:{color:'FFFFFF'},rowH:0.5});
        try{s.table[0].rows[0].cells.forEach(function(cl){cl.options={bold:true,fill:{color:'EAF5EF'},color:ACC}})}catch(e){}
      }else if(sl.t==='cards'){
        bullets(s,(sl.cards||[]).map(function(cc){return txt(cc[0])+': '+txt(cc[1])}),20,1.5,3.5);
      }else if(sl.t==='steps'){
        bullets(s,(sl.steps||[]).map(function(cc,i){return ar(i+1)+') '+txt(cc)}),20,1.5,3.5);
      }else{
        bullets(s,sl.b,20,1.5,3.5);
      }
    });

    /* Q&A slides */
    var qa=[];
    (L.guided||[]).forEach(function(q){qa.push(q)});
    (L.quiz||[]).forEach(function(q){qa.push(q)});
    qa.forEach(function(q){
      var s=shell(P,'تدريب وسؤال','');
      s.addText(txt(q.q),{x:0.4,y:1.45,w:9.2,h:1.0,fontFace:FONT,fontSize:22,bold:true,color:DARK,align:'right',rtlMode:true,valign:'top',fit:'shrink'});
      var lines=[],ans='';
      if(q.t==='mc'){
        (q.o||[]).forEach(function(o){lines.push('•  '+txt(o))});
        ans=txt((q.o||[])[q.a]);
      }else if(q.t==='tf'){
        lines.push('•  صح');lines.push('•  خطأ');
        ans=q.a===1?'صح':'خطأ';
      }else if(q.t==='order'&&q.o){
        (q.o||[]).forEach(function(o,i){lines.push(ar(i+1)+') '+txt(o))});
        ans=txt(q.a);
      }else if(q.t==='match'){
        (q.pairs||q.o||[]).forEach(function(p){lines.push(Array.isArray(p)?(txt(p[0])+' ← '+txt(p[1])):txt(p))});
        ans=txt(q.a);
      }else{
        ans=txt(q.a);
        if(!ans&&q.acc)ans=[].concat(q.acc).map(txt).join(' / ');
      }
      var optY=2.45;
      if(lines.length){
        s.addText(lines.join('\n'),{x:0.5,y:optY,w:9.0,h:Math.min(2.0,0.45*lines.length+0.2),fontFace:FONT,fontSize:20,color:'1F2A2E',
          align:'right',rtlMode:true,lineSpacingMultiple:1.2,valign:'top',fit:'shrink'});
      }
      var ansY=Math.min(4.55,optY+(lines.length?Math.min(2.0,0.45*lines.length+0.2):0.15)+0.15);
      if(ans){
        s.addShape(P.ShapeType.roundRect,{x:0.5,y:ansY,w:9.0,h:0.62,fill:{color:'EAF5EF'},line:{color:'0E6B4A',width:1},rectRadius:0.08});
        s.addText('الإجابة: '+ans,{x:0.65,y:ansY+0.04,w:8.7,h:0.54,fontFace:FONT,fontSize:20,bold:true,color:'0B6B4D',align:'right',rtlMode:true,valign:'middle',fit:'shrink'});
      }
      if(q.hint&&!isSourceNote(q.hint)){
        s.addText('ملاحظة: '+txt(q.hint),{x:0.5,y:Math.min(4.85,ansY+0.7),w:9.0,h:0.35,fontFace:FONT,fontSize:13,color:'888888',align:'right',rtlMode:true});
      }
    });

    /* summary + teacher + end */
    if(L.summary){
      var sm=shell(P,'الملخص',txt(L.title));
      var smTxt=Array.isArray(L.summary)?L.summary.map(function(x){return '•  '+txt(x)}).join('\n'):txt(L.summary);
      sm.addText(smTxt,{x:0.4,y:1.5,w:9.2,h:3.5,fontFace:FONT,fontSize:20,color:'1F2A2E',align:'right',rtlMode:true,lineSpacingMultiple:1.3,valign:'top',fit:'shrink'});
    }
    if(L.teacher){
      var t=shell(P,'للمعلم','ملاحظات إشراف: '+SUP);
      var tt=txt(L.teacher);
      t.addText(tt,{x:0.4,y:1.5,w:9.2,h:3.5,fontFace:FONT,fontSize:18,color:'1F2A2E',align:'right',rtlMode:true,lineSpacingMultiple:1.25,valign:'top',fit:'shrink'});
    }
    var end=P.addSlide();
    end.addText(SITE,{x:0.4,y:1.9,w:9.2,h:0.6,fontFace:FONT,fontSize:26,bold:true,color:'0B6B4D',align:'center',rtlMode:true});
    end.addText(SUP,{x:0.4,y:2.6,w:9.2,h:0.55,fontFace:FONT,fontSize:22,color:ACC,align:'center',rtlMode:true});
    return P;
  }

  window.mhPptxBuild=function(L){return build(L)};

  window.ppt=function(){
    var L=st.l,b=document.getElementById('body');
    if(!L)return;
    var name=(L.title||L.id||'lesson').replace(/[\\/:*?"<>|]/g,'-');
    b.innerHTML='<div class="box" dir="rtl">'
      +'<p>عرض باوربوينت لهذا الدرس مبني من شرائح الدرس نفسها: شرح وأمثلة وتدريب وأسئلة وإجابات وملاحظات للمعلم.</p>'
      +'<p><button id="pptxGo" class="btn" style="border:0;cursor:pointer;padding:12px 22px;border-radius:12px;background:var(--acc);color:#fff;font-weight:800;font-family:inherit;font-size:16px">⬇ تحميل العرض (PowerPoint)</button></p>'
      +'<p id="pptxMsg" style="color:#0B6B4D;font-weight:700;min-height:22px"></p>'
      +'<p><a href="'+(window.D&&D.ein?D.ein:'https://ien.edu.sa')+'" target="_blank">الكتاب الأصلي على منصة عين</a></p>'
      +'</div>';
    var btn=document.getElementById('pptxGo'),msg=document.getElementById('pptxMsg');
    btn.onclick=function(){
      msg.textContent='جارٍ تجهيز الملف…';btn.disabled=true;
      loadLib().then(function(){
        var P=build(L);
        return P.writeFile({fileName:name+'.pptx'});
      }).then(function(){msg.textContent='تم تجهيز العرض ✔';btn.disabled=false})
        .catch(function(e){msg.textContent='تعذّر تجهيز الملف. جرّب تاني.';btn.disabled=false});
    };
  };
})();

/* code19b: hide a lesson tab that has nothing to show (no guided items -> no Practice,
   no quiz/exit items -> no Quiz). Empty tabs used to open on "Score: 0 / 0" with no question. */
(function(){
  function n(k){
    try{ if(typeof items!=='function') return -1; var a=items(k)||[]; return a.length; }catch(e){ return -1; }
  }
  function strip(){
    try{
      if(typeof st==='undefined'||!st||!st.l) return;
      var bar=document.querySelector('.tabs'); if(!bar) return;
      var tabs=bar.querySelectorAll('.tab');
      for(var i=0;i<tabs.length;i++){
        var t=tabs[i], m=/setTab\('([a-z]+)'\)/.exec(t.getAttribute('onclick')||'');
        if(!m) continue;
        var k=m[1], hide=false;
        if(k==='prac'){ var g=n('g'); hide=(g===0); }
        else if(k==='quiz'){ var q=n('q'), e=n('e'); if(q===0&&e===0) hide=true; }
        if(hide){ t.style.display='none'; t.setAttribute('data-empty','1'); }
        else { t.style.display=''; t.removeAttribute('data-empty'); }
      }
    }catch(e){}
  }
  var o=window.render;
  if(typeof o==='function'){
    window.render=function(){ var r=o.apply(this,arguments); strip(); return r; };
  }
  window.__stripEmptyTabs=strip;
})();

/* code19c: optional PDF button on a lesson page. The index row may carry a 9th
   value (the pdf path); rows without it behave exactly as before. The full lesson
   object replaces the index stub on load, so the pdf is looked up in the grade
   index (already cached by code14) when the lesson object has none. */
(function(){
  function okUrl(u){
    u=String(u||'').trim();
    if(!u) return '';
    if(/^https?:\/\//i.test(u)||u.charAt(0)==='/') return u;
    if(/^[A-Za-z0-9_][A-Za-z0-9_.\/-]*$/.test(u)) return u;
    return '';
  }
  function place(url){
    try{
      var bar=document.querySelector('.tabs');
      if(!bar) return;
      var old=document.getElementById('pdfBtn');
      if(old&&old.parentNode) old.parentNode.removeChild(old);
      url=okUrl(url);
      if(!url) return;
      if(typeof st==='undefined'||!st||!st.l) return;
      var a=document.createElement('a');
      a.id='pdfBtn'; a.href=url; a.target='_blank'; a.rel='noopener';
      a.textContent=(st.l.lang==='en')?'\u{1F4C4} Open the PDF':'\u{1F4C4} \u0641\u062A\u062D \u0627\u0644\u0640PDF';
      a.style.cssText='display:inline-block;margin:12px 0 0;padding:9px 18px;border-radius:12px;background:#0b6b4d;color:#fff;font-weight:800;text-decoration:none;font-size:14px';
      bar.parentNode.insertBefore(a, bar.nextSibling);
    }catch(e){}
  }
  function lookup(cb){
    try{
      var g=(typeof D!=='undefined'&&D&&D.g)?D.g:null;
      if(!g||typeof window.__mh13!=='function') return cb('');
      var want=(typeof st!=='undefined'&&st&&st.l)?st.l.id:'';
      if(!want) return cb('');
      window.__mh13('gidx'+g+'.json').then(function(o){
        var rows=(o&&o.lessons)||[];
        for(var i=0;i<rows.length;i++){ if(rows[i]&&rows[i][0]===want){ return cb(rows[i][8]||''); } }
        cb('');
      }).catch(function(){ cb(''); });
    }catch(e){ cb(''); }
  }
  function pdfBtn(){
    try{
      if(typeof st==='undefined'||!st||!st.l) { var b0=document.getElementById('pdfBtn'); if(b0&&b0.parentNode) b0.parentNode.removeChild(b0); return; }
      var direct=okUrl(st.l.pdf);
      if(direct){ place(direct); return; }
      var id=st.l.id;
      lookup(function(u){ if(u && typeof st!=='undefined' && st && st.l && st.l.id===id) place(u); });
    }catch(e){}
  }
  window.__pdfBtn=pdfBtn;
  var o=window.render;
  if(typeof o==='function'){
    window.render=function(){ var r=o.apply(this,arguments); pdfBtn(); return r; };
  }
})();

/* code19d: the lesson slide card builds an <h2> but fills it from h only, so slides
   that keep their heading in title (table/steps/b) render with no heading at all.
   Fill the empty <h2> from the slide's title, keeping the card untouched otherwise. */
(function(){
  function slideTitle(){
    try{
      if(typeof st==='undefined'||!st||st.tab!=='learn'||!st.l) return;
      var h2=document.querySelector('#body .slide h2');
      if(!h2) return;
      var sl=(st.l.slides||[])[st.i]||{};
      var t=String(sl.title||sl.h||'').replace(/\s+/g,' ').trim();
      if(!t) return;
      if(h2.textContent.replace(/\s+/g,' ').trim()===t) return;
      h2.textContent=t;
      h2.style.color=(st.l.accent||'#0b6b4d');
      h2.style.textAlign='right';
      h2.style.fontSize='19px';
      h2.style.margin='2px 0 12px';
      h2.style.fontWeight='800';
    }catch(e){}
  }
  window.__slideTitle=slideTitle;
  var o=window.render;
  if(typeof o==='function'){
    window.render=function(){ var r=o.apply(this,arguments); slideTitle(); return r; };
  }
})();
