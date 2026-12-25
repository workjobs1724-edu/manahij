/* code20: «العرض» tab — build a real PowerPoint from the lesson's own slides (PptxGenJS, vendored). Supersedes code19. */
(function(){
  var SUP='المشرف الأكاديمي محمد مصباح';
  var SITE='المناهج التفاعلية';
  var FONT='Arial';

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

  function build(L){
    var P=new window.PptxGenJS();
    try{P.rtlMode=true}catch(e){}
    P.layout='LAYOUT_16x9';
    P.author=SUP;P.company=SITE;P.title=txt(L.title);

    var ACC='0E6B4A',DARK='1D3557';
    var head=function(s,title,sub){
      s.addText(title,{x:0.4,y:0.3,w:9.2,h:0.7,fontFace:FONT,fontSize:26,bold:true,color:ACC,align:'right',rtlMode:true});
      if(sub)s.addText(sub,{x:0.4,y:0.95,w:9.2,h:0.4,fontFace:FONT,fontSize:14,color:'666666',align:'right',rtlMode:true});
      s.addShape(P.ShapeType.rect,{x:0.4,y:1.35,w:9.2,h:0.03,fill:{color:'E8A91C'}});
    };

    /* 1 — cover */
    var c=P.addSlide();
    c.background={color:'FFFFFF'};
    c.addText(SITE,{x:0.4,y:0.6,w:9.2,h:0.6,fontFace:FONT,fontSize:22,bold:true,color:'0B6B4D',align:'center',rtlMode:true});
    c.addText(txt(L.title),{x:0.4,y:1.5,w:9.2,h:1.0,fontFace:FONT,fontSize:34,bold:true,color:DARK,align:'center',rtlMode:true});
    c.addText(txt(L.unit),{x:0.4,y:2.5,w:9.2,h:0.5,fontFace:FONT,fontSize:18,color:'555555',align:'center',rtlMode:true});
    var sub=[];
    if(L.subject)sub.push(txt(L.subject));
    if(L.grade)sub.push('الصف '+txt(L.grade));
    if(L.time)sub.push(txt(L.time));
    c.addText(sub.join(' · '),{x:0.4,y:3.0,w:9.2,h:0.4,fontFace:FONT,fontSize:14,color:'777777',align:'center',rtlMode:true});
    c.addShape(P.ShapeType.rect,{x:3.2,y:3.6,w:3.6,h:0.03,fill:{color:'E8A91C'}});
    c.addText(SUP,{x:0.4,y:3.8,w:9.2,h:0.5,fontFace:FONT,fontSize:18,bold:true,color:ACC,align:'center',rtlMode:true});
    c.addText(SITE+' · شرح من صفحات الكتاب المقرر',{x:0.4,y:4.3,w:9.2,h:0.35,fontFace:FONT,fontSize:12,color:'888888',align:'center',rtlMode:true});

    /* 2 — objectives */
    if((L.outcomes||[]).length){
      var o=P.addSlide();
      head(o,'نواتج التعلم',txt(L.unit));
      o.addText((L.outcomes||[]).map(function(x){return {text:txt(x),options:{bullet:{code:'25CF'},breakLine:true}}}),
        {x:0.5,y:1.55,w:9.0,h:3.6,fontFace:FONT,fontSize:16,color:'222222',align:'right',rtlMode:true,lineSpacingMultiple:1.3});
    }

    /* vocab */
    if((L.vocab||[]).length){
      var v=P.addSlide();
      head(v,'المصطلحات','مفردات هذا الدرس ومعانيها');
      var rows=[['المصطلح','المعنى']].concat((L.vocab||[]).map(function(p){return [txt(p[0]),txt(p[1])]}));
      v.addTable(rows,{x:0.4,y:1.55,w:9.2,colW:[2.6,6.6],fontFace:FONT,fontSize:13,align:'right',rtlMode:true,
        border:{type:'solid',color:'DDDDDD',pt:1},fill:{color:'FFFFFF'},color:'222222',rowH:0.42,
        valign:'middle',bold:false});
      try{v.table[0].rows[0].cells.forEach(function(cl){cl.options={bold:true,fill:{color:'F1F5F3'},color:ACC}})}catch(e){}
    }

    /* body slides */
    (L.slides||[]).forEach(function(sl){
      var hasAny=(sl.t==='table'&&(sl.rows||[]).length)||(sl.t==='cards'&&(sl.cards||[]).length)||(sl.t==='steps'&&(sl.steps||[]).length)||(sl.b&&sl.b.length);
      if(!hasAny)return;
      var s=P.addSlide();
      head(s,txt(sl.title),txt(L.title));
      var y=1.55;
      if(sl.t==='table'){
        var rows=[(sl.head||[])].concat(sl.rows||[]);
        s.addTable(rows.map(function(r){return r.map(txt)}),{x:0.4,y:y,w:9.2,fontFace:FONT,fontSize:13,align:'right',rtlMode:true,
          border:{type:'solid',color:'DDDDDD',pt:1},color:'222222',valign:'middle',
          fill:{color:'FFFFFF'},rowH:0.4});
      }else if(sl.t==='cards'){
        var lines=(sl.cards||[]).map(function(c){return {text:txt(c[0])+': '+txt(c[1]),options:{bullet:{code:'25AA'},breakLine:true}}});
        s.addText(lines,{x:0.5,y:y,w:9.0,h:3.8,fontFace:FONT,fontSize:15,color:'222222',align:'right',rtlMode:true,lineSpacingMultiple:1.35});
      }else if(sl.t==='steps'){
        var st=(sl.steps||[]).map(function(c,i){return {text:(i+1)+') '+txt(c),options:{breakLine:true}}});
        s.addText(st,{x:0.5,y:y,w:9.0,h:3.8,fontFace:FONT,fontSize:15,color:'222222',align:'right',rtlMode:true,lineSpacingMultiple:1.35});
      }else{
        var bl=(sl.b||[]).map(function(c){return {text:txt(c),options:{bullet:{code:'25CF'},breakLine:true}}});
        if(!bl.length&&sl.t!=='b')bl=[{text:txt(sl.title),options:{breakLine:true}}];
        s.addText(bl,{x:0.5,y:y,w:9.0,h:3.8,fontFace:FONT,fontSize:16,color:'222222',align:'right',rtlMode:true,lineSpacingMultiple:1.35});
      }
    });

    /* practice + quiz with answers */
    var qa=[];
    (L.guided||[]).forEach(function(q){qa.push(['تدريب',q])});
    (L.quiz||[]).forEach(function(q){qa.push(['سؤال',q])});
    qa.forEach(function(pair){
      var q=pair[1],s=P.addSlide();
      head(s,'تدريب وسؤال',txt(L.title));
      var qq=txt(q.q);
      s.addText(qq,{x:0.5,y:1.55,w:9.0,h:0.9,fontFace:FONT,fontSize:17,bold:true,color:DARK,align:'right',rtlMode:true});
      var lines=[],ans='';
      if(q.t==='mc'){
        (q.o||[]).forEach(function(o,i){lines.push({text:'• '+txt(o),options:{breakLine:true}})});
        ans=txt((q.o||[])[q.a]);
      }else if(q.t==='tf'){
        lines.push({text:'صح / خطأ',options:{breakLine:true}});
        ans=q.a===1?'صح':'خطأ';
      }else{
        ans=txt(q.a);
        if(!ans&&q.acc)ans=[].concat(q.acc).join(' / ');
      }
      if(lines.length)s.addText(lines,{x:0.6,y:2.5,w:8.8,h:1.6,fontFace:FONT,fontSize:15,color:'333333',align:'right',rtlMode:true,lineSpacingMultiple:1.25});
      if(ans)s.addText('الإجابة: '+ans,{x:0.6,y:4.2,w:8.8,h:0.5,fontFace:FONT,fontSize:15,bold:true,color:'0B6B4D',align:'right',rtlMode:true});
      if(q.hint&&!isSourceNote(q.hint))s.addText('ملاحظة: '+txt(q.hint),{x:0.6,y:4.7,w:8.8,h:0.4,fontFace:FONT,fontSize:12,color:'888888',align:'right',rtlMode:true});
    });

    /* summary + teacher notes */
    if(L.summary){
      var sm=P.addSlide();head(sm,'الملخص',txt(L.title));
      sm.addText(txt(L.summary),{x:0.5,y:1.6,w:9.0,h:3.6,fontFace:FONT,fontSize:16,color:'222222',align:'right',rtlMode:true,lineSpacingMultiple:1.35});
    }
    if(L.teacher){
      var t=P.addSlide();head(t,'للمعلم','ملاحظات إشراف: '+SUP);
      var tt=Array.isArray(L.teacher)?L.teacher.join('\n'):txt(L.teacher);
      t.addText(tt,{x:0.5,y:1.6,w:9.0,h:3.6,fontFace:FONT,fontSize:14,color:'333333',align:'right',rtlMode:true,lineSpacingMultiple:1.3});
    }
    var end=P.addSlide();
    end.addText(SITE,{x:0.4,y:1.6,w:9.2,h:0.6,fontFace:FONT,fontSize:22,bold:true,color:'0B6B4D',align:'center',rtlMode:true});
    end.addText(SUP,{x:0.4,y:2.3,w:9.2,h:0.5,fontFace:FONT,fontSize:18,color:ACC,align:'center',rtlMode:true});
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
