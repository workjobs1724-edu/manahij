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
    return fetch('keyfix.json?v=5',{cache:'no-cache'})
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

/* worksheet card: keep code12's own card markup (rect card, icon, border) so it looks
   like the other cards, but label it honestly and let it be a real link. */
(function(){
 try{
  if(typeof window.warqaHTML==='function'){
   window.warqaHTML=function(){
    return '<a id="wqcard" class="scard" style="--c:#b45309;display:none;margin:12px 0;text-decoration:none;color:inherit" target="_blank" rel="noopener" href="#"><span class="ic">📄</span>ورقة عمل<small>PDF · اختبار من المنهج</small></a>';
   };
  }
 }catch(e){}
})();

/* audio fallback v2: Drive serves the mp3 with Content-Disposition: attachment,
   so an <audio src> refuses it. Fetch the bytes (CORS is open) and play a blob. */
(function(){
 try{
  if(typeof window.google!=='undefined') return;
  if(typeof window.audPlay!=='function') return;
  window.audPlay=function(btn){
   var c0=btn.getAttribute('data-au');
   var kk=(window.D?D.g:'')+':'+c0;
   var au=window.AUDC?AUDC[kk]:null;
   if(au){
    if(au.paused){au.play();btn.textContent='\u23f8 \u0625\u064a\u0642\u0627\u0641 \u0645\u0624\u0642\u062a ('+c0+')'}
    else{au.pause();btn.textContent='\u25b6 \u0627\u0633\u062a\u0645\u0639 ('+c0+')'}
    return false;
   }
   var id=(typeof AUDX!=='undefined'&&AUDX[D.g])?AUDX[D.g][c0]:null;
   if(!id){btn.textContent='\u0627\u0644\u0635\u0648\u062a \u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 ('+c0+')';return false}
   btn.disabled=true; btn.textContent='\u2026 \u062c\u0627\u0631\u064d \u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0635\u0648\u062a';
   fetch('https://drive.usercontent.google.com/download?id='+id+'&export=download')
    .then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.blob()})
    .then(function(bl){
     au=new Audio(URL.createObjectURL(bl)); if(window.AUDC)AUDC[kk]=au;
     au.onended=function(){btn.textContent='\u25b6 \u0627\u0633\u062a\u0645\u0639 ('+c0+')'};
     btn.disabled=false; btn.textContent='\u23f8 \u0625\u064a\u0642\u0627\u0641 \u0645\u0624\u0642\u062a ('+c0+')';
     var pr=au.play(); if(pr&&pr.catch)pr.catch(function(){});
    })
    .catch(function(){
     btn.disabled=false; btn.textContent='\u062a\u0639\u0630\u0631 \u0627\u0644\u062a\u0634\u063a\u064a\u0644 ('+c0+')';
     var a=document.createElement('a');
     a.href='https://drive.google.com/file/d/'+id+'/view'; a.target='_blank'; a.rel='noopener';
     a.textContent=' \u0627\u0641\u062a\u062d \u0641\u064a \u062f\u0631\u0627\u064a\u0641';
     a.style.cssText='color:#fff;text-decoration:underline;margin-right:8px';
     btn.parentNode.insertBefore(a,btn.nextSibling);
    });
   return false;
  };
 }catch(e){}
})();
/* grade 9 has no AUDX map in code12; add it so the fallback works there too */
(function(){
 try{
  if(typeof AUDX==='undefined')return;
  if(AUDX['9']&&Object.keys(AUDX['9']).length)return;
  AUDX['9']={"CD1.02":"1ppuAczGDtaNjXNs9bpr8SarYf-89vvd7","CD1.03":"1HNMAwCh0LPBMWLQz-lgzRHnm7jSPzghh","CD1.04":"154PMU6yFxC0EwrTXF0qqccRzTcm2vbXM","CD1.05":"1XhC_D_k-S3TLZPGAfsSYEUHttdaTUttz","CD1.06":"1tFrk1F12RGoPwgxA_APn1AUL8XqmGiNp","CD1.07":"1MunvZrTqWm4aT2AlDMgbiopCFVWqXEu2","CD1.08":"1vK6P3dtGB3mO41GykYxTYgg_3cBIABa4","CD1.09":"1fS9fd1RxrT5u0bwmLnqoY1LeyhhFYekK","CD1.10":"1dvckqjqusJ9w-JucAw2GM-XogB_aikCB","CD1.11":"1dskJx5pmXXd5uHGBwU-pdS75H6lyWl5i","CD1.12":"1_EPmeZvZqvkf49MxRWlcRqHB93YWy-FD","CD1.13":"1Nps_-wMtp4XEwA7d_FWyksXyhVplBsWU","CD1.14":"1VIzOeaUNRe7PIQIlp45Z-EkWmvBN3Ucv","CD1.15":"1uCtYz63Q3S5vQIWNq2WYysHQmKvioGdI","CD1.16":"1lndju5T2H8acKBkQgqFeQpNb-6TjnCGB","CD1.17":"1um_tOdQTdwr7AjPjvVM1wj7pAFAXxa9_","CD1.18":"1RP4iRsM2-Mtzt7fPCYcaItd2HggRIv_V","CD1.19":"1PZHGn7swzNsiyuuOMBwHQHb8d9xkp3a-","CD1.20":"1Pvs5kyVXShYhwhhoC-splEy4xjvT1sba","CD1.21":"19DSKT5DzdCsHRQUfNBKpxEVjYckCG-GH","CD2.02":"1c-KI6DURxo3UV8vUFw7KQ81eVcOHj5Mg","CD2.03":"1MTHBjjrh4HE71SXdaKeoMQPGisP4mLrr","CD2.04":"1eQqDl_3g-4rnjKNGMVKPBK75Q37Qx7HN","CD2.05":"1HAmbWrV8jAKe5P7IUt4gDcniWkG1ljRY","CD2.06":"1zMI76rT_yH03gForvFUrfVkKGdJBKTfE","CD2.07":"1i-5DF9Z5Ns0Mve90iaR6PNcPm_dvTb7S","CD2.08":"1UxMAMwff-wBysx7JkkAcQo-opDEgr9aN","CD2.09":"1WBwi4SBJUS5yIl7CISoHjCMwLeIog6Kq","CD2.10":"1oIzx1A_LTU2ujvBfjdwzX8_pw_0Vt3R6","CD2.11":"1wLT65Wi-EHeiwqHZvZi66g7X4WwKYSKR","CD2.12":"1QO8UrQZcO07Kf9JtBnkcQa37waDsmiVE","CD2.13":"1jXFSU6iNlMHhidgBQww-7f5FK_XuvP8n","CD2.14":"1_s8A7cFwcSTt_zpp3Ksi8usgFCaPqNe_","CD2.15":"1sZ6uM_tIA9bZdpikrmRVi6LnAc75sfb1","CD2.16":"1EhOxQqhv3Kjy6LqFIZ4OU7Wt7uPm0p0d","CD2.17":"1GiNTGvFk1NVu3Ee1R68V-SxWDmGjvyNK","CD2.18":"1jmqk0cfLFLmWLgqdrXDQN-7QzS1mB-RT","CD2.19":"1dmI-bqk75-2OnFKycYZP57mZCy-wQEsT","CD2.20":"1RP01x43eKLhFyYpylxm6HbVzTP5EHu4s","CD2.21":"1N6zFOu6-x-WnFv5Si3_drIIU22zzsDXy","CD3.02":"1IJ3SzD05KkgeTSIDX5habpf_n2ajlzsg","CD3.03":"1BA8iIfHCcVdG04PrNAXxFoTMALNDn0H2","CD3.04":"1WWAzFehjwJFtUdnbDTuuVc-eTOAmDUAe","CD3.05":"1zn05d99DAeB3vqj8uxMHQuOus6URJc69","CD3.06":"1_VcMhve5Ziec2xYsHoP3mQaNL6hLA2b4","CD3.07":"1J_JvMgCyTn6ClJR9IpCTeAFvklNd43Wg","CD3.08":"1668SONND24Fb13xyAiG5QSsgJF3-_Wod","CD3.09":"1MSF_ADK26VzCH6T_2JGRCYBmcz1s4r-b","CD3.10":"1nO-u2oGFMDwj74tZNG6bh6vut-_4DcGC","CD3.11":"1xnMNhJ3aW_jYRlki6baHxHO5aqlqRMlz","CD3.12":"19jS_BpCGbX7Qlu1NrmSj1RelhAgRwEjQ","CD3.13":"1AOtffl2QbAtpJthAmyZRYXOVjhA0-4l3","CD3.14":"1MfGEL_VSxhZVV6r17NtCwzpTRt4pqpc9","CD3.15":"1r6vfa6X0uoPHESwhuq5v-b5YJ0zGxsBo","CD3.16":"1PiW8bo60dUCWk4GZv1Fnfbnhu4XHmpUX","CD3.17":"1z268wQG2LhUUvhWFmW_JRlNFnqNokJ0a","CD3.18":"1QNAVJFS4FhmDeAwdmA7l7rkuaVodWH_0","CD3.19":"1olKeXyALideh2BGyveMdK7qEVq-qqKmx","CD3.20":"1o0W45W0DG69vwIY5zEUpVx9-MTC2Qchu","CD3.21":"1aIzitV8-B28zOASvz17JDyhJIZafw6Gh","CD4.02":"1D1GYlJVrOTmlIrA5qzOGDnbLn9PJBtee","CD4.03":"12X-0qvIMYYqImvxspaY1TMGcEgPZmRsz","CD4.04":"1ZOcOR0f1_tzaWzg5pv_NMBNNoEAZpMEe","CD4.05":"1FJtz9kZG50sFqz-xXOqn7vhzu_OqRB69","CD4.06":"1yWz5wBnQmaNgF_NI2IAXZ4-rAUe3CsWZ","CD4.07":"10LKJaFnYcjw-8YJkdIrTqHGuO4NoQuF_","CD4.08":"1mEB53U2vRXH1ZA04dsRJsNCN2US8zO9D","CD4.09":"1vWoRg3PeLhL35b69IjC-ycATVpbZVKFD","CD4.10":"1bvZ0U1nIllxhBJnjR8-w0xqqivp5NEjm","CD4.11":"1HqTGbu69TgHjEnNR04ToweHl8ZeXs5OM","CD4.12":"1U_R8jkfwUi4pBh_H18Ner5qvfOmLgzDH","CD4.13":"19tvA8iGLGapIX9zBi3AEnDMzaZ7PtcZK","CD4.14":"1sIU0YsUbCDCZGbGtzvmqQXpNIm9Qsgoy","CD4.15":"1m73O9lH0axQEzroXyI6i651aUWus7Oe_","CD4.16":"1V0O_ROG5gnvl-cDdf6RFO-OF-sUlO4at","CD4.17":"1Og1JDmmUnlxDpFAh9FaxXyGd9UwIdFOt","CD4.18":"1ChbRd988tCNscLRRl-iQxubUb_QCKV2v","CD4.19":"1oO-CVbBiHEKZ0Mq23NEoxBkS03tcdFMg","CD4.20":"1__-WvzxA3oK1JFZI39ew-oghql37IIwW","CD4.21":"1yj4rsoLOOT68l5lo5ItzRp_Isa5QII8M"};
 }catch(e){}
})();

/* audio fallback v3: embed the Drive preview player (plays in-page without
   needing direct media access, which Drive blocks with attachment disposition). */
(function(){
 try{
  if(typeof window.google!=='undefined') return;
  if(typeof window.audPlay!=='function') return;
  window.audPlay=function(btn){
   var c0=btn.getAttribute('data-au');
   var id=(typeof AUDX!=='undefined'&&window.D&&AUDX[D.g])?AUDX[D.g][c0]:null;
   var nid='auf_'+String(c0).replace(/[^a-z0-9]/gi,'_');
   var ex=document.getElementById(nid);
   if(ex){ ex.parentNode.removeChild(ex); btn.textContent='\u25b6 \u0627\u0633\u062a\u0645\u0639 \u0644\u0644\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u0623\u0635\u0644\u064a ('+c0+')'; return false }
   if(!id){ btn.textContent='\u0627\u0644\u0635\u0648\u062a \u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 ('+c0+')'; return false }
   var f=document.createElement('iframe');
   f.id=nid; f.src='https://drive.google.com/file/d/'+id+'/preview';
   f.setAttribute('allow','autoplay');
   f.style.cssText='width:100%;height:130px;border:0;border-radius:10px;margin-top:6px;display:block;background:#fff';
   btn.parentNode.insertBefore(f,btn.nextSibling);
   btn.textContent='\u23f8 \u0625\u062e\u0641\u0627\u0621 \u0627\u0644\u0645\u0634\u063a\u0651\u0644 ('+c0+')';
   return false;
  };
 }catch(e){}
})();

/* audio scripts for grades 4-6 live in scmap.json (too big for keyfix.json);
   apply them to the lesson before render so the Book text tab appears. */
(function(){
 var SC=null;
 function put(l){ if(!l||!l.id||!SC)return; if(l.sc)return; var v=SC[l.id]; if(!v)return; try{l.sc=v}catch(e){} }
 fetch('scmap.json?v=1',{cache:'no-cache'}).then(function(r){ if(!r.ok) throw new Error('http'); return r.json() })
 .then(function(m){ SC=m; var OR=window.render;
   if(OR){ window.render=function(){ try{ if(window.st&&st.l) put(st.l) }catch(e){} return OR.apply(this,arguments) }; }
 }).catch(function(){});
})();

/* per-grade caption above the audio scripts (the stock line names Top Goal 1 for every grade) */
(function(){
 try{
  if(typeof window.scr!=='function') return;
  var OS=window.scr;
  var TXT={
   '1':'منقول حرفيًا من «We Can 1 - Teacher\u2019s Guide» (ماكجروهيل)، قسم Student Book Audio Script. الأرقام مثل 1.4 هي أرقام المسارات في الكتاب.',
   '2':'منقول حرفيًا من «We Can 2 - Teacher\u2019s Guide» (ماكجروهيل)، قسم Student Book Audio Script. الأرقام مثل 1.4 هي أرقام المسارات في الكتاب.',
   '4':'منقول حرفيًا من «Top Goal 1 - Teacher\u2019s Guide» (ماكجروهيل)، قسم Student Book Audio Script، صفحات 168-176. الأرقام مثل 1.4 هي أرقام المسارات في الكتاب.',
   '5':'منقول حرفيًا من «Top Goal 2 - Teacher\u2019s Guide» (ماكجروهيل)، قسم Student Book Audio Script، صفحات 170-177. الأرقام مثل 1.4 هي أرقام المسارات في الكتاب.'
  };
  var NOAUD='النص المكتوب غير متوفر: دليل المعلم المتاح لا يتضمن نصوصًا مجمّعة لمسارات هذا الصف. التسجيل الصوتي الأصلي يعمل بالضغط على زر التشغيل.';
  window.scr=function(){
   /* code12's scr() reads st.l.sc.as directly; lessons with no sc at all threw a
      TypeError and left the Script tab empty. Give it an empty object. */
   try{ if(window.st&&st.l&&!st.l.sc) st.l.sc={}; }catch(e){}
   var r=OS.apply(this,arguments);
   try{
    var g=String((window.D&&D.g)||''), body=document.getElementById('body');
    if(!body) return r;
    var hs=body.querySelectorAll('.hint'), i, t;
    for(i=0;i<hs.length;i++){
     t=hs[i].textContent||'';
     if(t.indexOf('Teacher')>=0 || t.indexOf('Audio Script')>=0){
      if(TXT[g]) hs[i].textContent=TXT[g];
      else hs[i].parentNode.removeChild(hs[i]);
     }
    }
    var txt=body.innerText||'';
    if(!TXT[g] && txt.indexOf('Track ') < 0 && txt.indexOf('استمع للتسجيل الأصلي')>=0){
     var d=document.createElement('div');
     d.className='box'; d.dir='rtl';
     d.innerHTML='<h3>\u{1F3A7} \u0646\u0635 \u0627\u0644\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u0635\u0648\u062a\u064a</h3><p class="hint">'+NOAUD+'</p>';
     body.insertBefore(d, body.firstChild);
    }
    /* an empty Script tab reads as a broken site: say so plainly when the lesson
       has neither a script nor a recording. */
    var bx=body.querySelectorAll('.box'), pl=(body.innerText||'').replace(/\s+/g,' ').trim();
    if(!bx.length && pl.length<130){
     var d2=document.createElement('div');
     d2.className='box'; d2.dir='rtl';
     d2.innerHTML='<h3>🎧 نص التسجيل الصوتي</h3><p class="hint">مفيش نص أو تسجيل متاح لهذا الدرس.</p>';
     body.insertBefore(d2, body.firstChild);
    }
   }catch(e){}
   return r;
  };
 }catch(e){}
})();

/* workbook audio scripts (grades 4-5) shown under the student-book scripts */
(function(){
 var WB=null, PENDING=false;
 function esc(s){return String(s==null?'':s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
 function draw(){
  try{
   var L=(window.st&&st.l)||null, body=document.getElementById('body');
   if(!L||!body||!WB) return;
   var e=WB[L.id];
   if(!e||!e.wb||!e.wb.length) return;
   if(body.getAttribute('data-wb')===L.id) return;
   var h='<div class="box" dir="rtl"><h3>\u{1F4DD} \u0646\u0635\u0648\u0635 \u0627\u0644\u0648\u0631\u0643 \u0628\u0648\u0643</h3>';
   e.wb.forEach(function(w){
    h+='<p class="hint" style="margin:12px 0 2px">\u062a\u0645\u0631\u064a\u0646 '+esc(w.c)+(w.page?(' \u2014 \u0635\u0641\u062d\u0629 '+esc(w.page)):'')+'</p>'+
       '<pre dir="ltr" style="white-space:pre-wrap;text-align:left;font-family:inherit;font-size:15px;line-height:1.7;margin:0">'+esc(w.t)+'</pre>';
   });
   h+='</div>';
   body.insertAdjacentHTML('beforeend',h);
   body.setAttribute('data-wb',L.id);
  }catch(e){}
 }
 function load(){
  if(WB||PENDING) return; PENDING=true;
  fetch('wbscripts.json?v=1',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()})
   .then(function(m){WB=m; if(window.st&&st.tab==='scr'){ try{window.scr()}catch(e){} }})
   .catch(function(){});
 }
 load();
 if(typeof window.scr==='function'){
  var OS=window.scr;
  window.scr=function(){ var r=OS.apply(this,arguments); load(); draw(); return r };
 }
})();
/* question types: the bank now carries fill (with acc alternatives) and open
   (essay, with answer_key). fill already rendered through the text-input branch;
   open had no branch and no way to show its model answer, and it must not be
   graded. This layer adds the branch, the reveal button, and keeps open items
   out of the score. bloom / difficulty / marks stay internal. */
(function(){
 try{
  if(typeof window.setHtml!=='function'||typeof window.h!=='function') return;
  window.setHtml=function setHtml(items,key,showLvl,hints){var L=st.l,rtl=L.lang=="ar",o='';ans[key]={};
   items.forEach(function(q,k){var id=key+k;o+='<div class="q"><p>'+(k+1)+') '+h(q.q)+((showLvl&&q.lvl)?'<br><span class="lvb" style="background:'+lvc(q.lvl)+'">'+h(rtl?q.lvl:({'سهل':'Easy','متوسط':'Medium','صعب':'Hard','متقدم':'Challenge'}[q.lvl]||q.lvl))+'</span>':'')+'</p>';
    if(q.t=="mc")q.o.forEach(function(x,j){o+='<button class="opt" id="o'+id+'_'+j+'" onclick="pick(\''+key+'\','+k+','+j+')">'+h(x)+'</button>'});
    else if(q.t=="tf"){[rtl?"صح":"True",rtl?"خطأ":"False"].forEach(function(x,j){o+='<button class="opt" id="o'+id+'_'+j+'" onclick="pick(\''+key+'\','+k+','+j+')">'+x+'</button>'})}
    else if(q.t=="match"){var n=q.pairs.length,ro=[];for(var r=0;r<n;r++)ro.push((r+1)%n);
     q.pairs.forEach(function(p,i){o+='<div class="mrow"><span>'+h(p[0])+'</span><select id="s'+id+'_'+i+'"><option value="">'+(rtl?'اختر...':'Choose...')+'</option>';ro.forEach(function(r){o+='<option value="'+r+'">'+h(q.pairs[r][1])+'</option>'});o+='</select></div>'});
     o+='<button class="btn" onclick="chk(\''+key+'\','+k+')">'+(rtl?'تحقق':'Check')+'</button>'}
    else if(q.t=="order"){var n2=q.items.length,po=[];for(var r2=0;r2<n2;r2++)po.push((r2+2)%n2);
     po.forEach(function(oi,j){o+='<div class="mrow"><span>'+h(q.items[oi])+'</span><select id="s'+id+'_'+oi+'"><option value="">#</option>';for(var t=1;t<=n2;t++)o+='<option value="'+t+'">'+t+'</option>';o+='</select></div>'});
     o+='<button class="btn" onclick="chk(\''+key+'\','+k+')">'+(rtl?'تحقق':'Check')+'</button>'}
    else if(q.t=="multi"){q.o.forEach(function(x,j){o+='<label class="opt chk"><input type="checkbox" id="c'+id+'_'+j+'"> <span>'+h(x)+'</span></label>'});
     o+='<button class="btn" onclick="chk(\''+key+'\','+k+')">'+(rtl?'تحقق':'Check')+'</button>'}
    else if(q.t=="open"){o+='<textarea id="ta'+id+'" rows="3" style="width:100%;max-width:640px;font:inherit;padding:8px;border:1px solid #cfd8d3;border-radius:10px;display:block"></textarea><div style="margin-top:6px"><button class="btn alt" style="font-size:13px;padding:5px 12px" onclick="openShow(\''+key+'\','+k+')">'+(rtl?'الإجابة النموذجية':'Model answer')+'</button></div>'}
    else o+='<input type="text" id="in'+id+'" autocomplete="off"><button class="btn" onclick="chk(\''+key+'\','+k+')">'+(rtl?'تحقق':'Check')+'</button>';
    if(hints&&q.hint)o+='<button class="btn alt" style="font-size:13px;padding:4px 10px" onclick="this.outerHTML=\'<div class=hint>'+(rtl?'تلميح: ':'Hint: ')+h(q.hint).replace(/'/g,"\\'")+'</div>\'">'+(rtl?'تلميح':'Hint')+'</button>';
    o+='<div class="fb" id="fb'+id+'"></div></div>'});
   return o+'<div class="score" id="sc'+key+'"></div>'};

  window.openShow=function(key,k){
   try{
    var q=items(key)[k], f=document.getElementById("fb"+key+k); if(!q||!f) return;
    var rtl=st.l.lang=="ar", a=q.answer_key||q.a||"";
    f.innerHTML='<div class="hint" style="white-space:pre-wrap;border-inline-start:3px solid #e8a91c;padding-inline-start:8px"><b>'+(rtl?'الإجابة النموذجية: ':'Model answer: ')+'</b>'+h(a)+'</div>';
   }catch(e){}
  };
  if(typeof window.right0==='function'){
   var OR0=window.right0;
   window.right0=function(q){
    try{
     if(q&&q.t=="fill") return (q.acc&&q.acc[0])||q.a||"";
     if(q&&q.t=="open") return q.answer_key||q.a||"";
    }catch(e){}
    return OR0.apply(this,arguments);
   };
  }
  if(typeof window.score==='function'){
   window.score=function(key){
    try{
     var it=items(key),open=0,t=0,n=0,d=0,A=ans[key]||{},i;
     for(i=0;i<it.length;i++){ if(it[i]&&it[i].t=="open"){open++;continue} t++; }
     for(var k in A){ d++; if(A[k]) n++; }
     var rtl=st.l.lang=="ar", el=document.getElementById("sc"+key); if(!el) return;
     var txt=(rtl?'الدرجة: ':'Score: ')+n+' / '+t;
     if(open) txt+=(rtl?' — و'+open+' سؤال مقالي للتدريب بدون درجة':' — plus '+open+' open question(s), practice only');
     el.textContent=txt;
     if(d==t&&key=="q"){ try{var kk="best_"+st.l.id,b=+localStorage.getItem(kk)||0;if(n>b)localStorage.setItem(kk,n)}catch(e){} }
    }catch(e){}
   };
  }
 }catch(e){}
})();

/* teacher tools entry: a visible shortcut in the header and two cards on the home
   screen, pointing at the quiz maker and the worksheet maker. */
(function(){
 function toolsHTML(){
  return '<h3 style="margin:26px 0 10px;color:#084d35;font-size:17px;border-inline-start:4px solid #e8a91c;padding-inline-start:8px">🧰 أدوات المعلم</h3>'+
   '<div class="grid">'+
   '<div class="scard" style="--c:#0b6b4d" onclick="window.open(\'tools/quiz/\',\'_blank\')"><span class="ic">📝</span>صانع الاختبارات<small style="white-space:normal;max-width:92%;overflow-wrap:anywhere;line-height:1.45">اختبار A4 + نموذج إجابة</small></div>'+
   '<div class="scard" style="--c:#8a4fa3" onclick="window.open(\'tools/ws/\',\'_blank\')"><span class="ic">📄</span>صانع أوراق العمل<small style="white-space:normal;max-width:92%;overflow-wrap:anywhere;line-height:1.45">ورقة عمل بدون إجابات</small></div>'+
   '</div>';
 }
 function add(){ try{ var app=document.getElementById('app'); if(!app||document.getElementById('tchToolsBox')) return; if(!app.querySelector('.hero')) return; var d=document.createElement('div'); d.id='tchToolsBox'; d.innerHTML=toolsHTML(); app.appendChild(d);}catch(e){} }
 ['home','stagePick'].forEach(function(n){ var f=window[n]; if(typeof f!=='function'||f.__tt) return; var w=function(){ var r=f.apply(this,arguments); setTimeout(add,0); return r;}; w.__tt=1; window[n]=w; });
 try{ var hdr=document.querySelector('header .hdr'); if(hdr&&!document.getElementById('tchToolsLink')){ var a=document.createElement('a'); a.id='tchToolsLink'; a.href='tools/quiz/'; a.target='_blank'; a.rel='noopener'; a.textContent='🧰 أدوات المعلم'; a.style.cssText='color:#fff;background:#0b6b4d;border:1px solid rgba(255,255,255,.5);padding:6px 12px;border-radius:10px;font-weight:800;font-size:13.5px;text-decoration:none;margin-inline-start:auto'; hdr.appendChild(a);} }catch(e){}
 setTimeout(add,1200);
})();

/* curriculum distribution tab: show it for every subject. Where a distribution
   entry exists in tawzee.json we keep it exactly as it is; where none exists we
   show the site's own teaching order with a plain notice — never invented weeks. */
(function(){
 try{
  if(typeof window.tzTab!=='function'||typeof window.tzView!=='function') return;
  var OTZ=window.tzView;
  window.tzTab=function(k){
   try{
    var row=document.getElementById('tzRow'); if(!row) return;
    row.innerHTML='<span class="tab" onclick="tzView('+k+')">توزيع المنهج</span>';
   }catch(e){}
  };
  window.tzOrderView=function(k){
   var sj=(typeof SUBJ!=='undefined')?SUBJ[k]:null; if(!sj) return;
   var name=sj.n, rows={}, order=[];
   (D.lessons||[]).forEach(function(L,i){
    if(String(L.subject||'')!==String(name)) return;
    if(L.term && typeof NT!=='undefined' && +L.term!==+NT) return;
    var u=L.unit||'—';
    if(!rows[u]){ rows[u]=[]; order.push(u); }
    rows[u].push({i:i, t:L.title||L.id});
   });
   var body='';
   if(!order.length){
    body='<p class="note">مفيش دروس منشورة لهذه المادة في هذا الفصل لحد الآن.</p>';
   } else {
    order.forEach(function(u){
     body+='<tr><td style="padding:6px;border:1px solid #dfe7e2;font-weight:700;white-space:nowrap">'+h(u)+'</td>'+
       '<td style="padding:6px;border:1px solid #dfe7e2">'+rows[u].map(function(x){
         return '<div style="margin:3px 0"><span onclick="lesson('+x.i+')" style="color:var(--acc);font-weight:700;cursor:pointer">'+h(x.t)+'</span></div>';
       }).join('')+'</td>'+
       '<td style="padding:6px;border:1px solid #dfe7e2;text-align:center">'+rows[u].length+'</td></tr>';
    });
   }
   var tot=0; order.forEach(function(u){ tot+=rows[u].length });
   var o='<button class="back" onclick="subj('+k+')">‹ رجوع للمادة</button>'+
    '<h2 style="color:var(--acc)">توزيع المنهج — '+h(name)+'</h2>'+
    '<p class="hint">'+h(GT?GT():'')+' — '+h(TN[NT])+'</p>'+
    '<p class="note" style="background:#fff8e6;border:1px solid #f0d9a8;border-radius:12px;padding:10px 12px">'+
    'التوزيع الأسبوعي الرسمي لهذه المادة لم يصل بعد. اللي تحت هو <b>ترتيب الدروس في موقعنا</b> حسب الوحدات، '+
    'وليس توزيعًا على أسابيع. اعتمد توزيع مدرستك أو إدارة التعليم.</p>'+
    (order.length?'<div style="overflow:auto"><table style="width:100%;border-collapse:collapse;background:#fff;border-radius:12px;font-size:14px"><thead><tr style="background:var(--acc);color:#fff"><th style="padding:8px 6px;border:1px solid #dfe7e2">الوحدة</th><th style="padding:8px 6px;border:1px solid #dfe7e2">الدروس بالترتيب</th><th style="padding:8px 6px;border:1px solid #dfe7e2">العدد</th></tr></thead><tbody>'+body+'</tbody></table></div>':'')+
    '<p class="note">إجمالي دروس المادة في هذا الفصل: '+tot+' · <span onclick="window.print()" style="color:var(--acc);font-weight:700;cursor:pointer">🖨 طباعة القائمة</span></p>';
   document.getElementById('app').innerHTML=o; window.scrollTo(0,0);
  };
  window.tzView=function(k){
   tzLoad(function(d){
    var e=null;
    try{ e=tzFind(k,d) }catch(x){}
    if(e){ try{ return OTZ(k) }catch(x){} }
    try{ window.tzOrderView(k) }catch(x){}
   });
  };
 }catch(e){}
})();

/* deep link: ?g=<grade>&subj=<index> opens that subject directly, so a subject page
   (and its curriculum-distribution tab) can be shared as one URL. The app re-renders
   the grade view after load, so we re-apply until the subject page sticks. */
(function(){
 try{
  var m=location.search.match(/[?&]subj=(\d+)/); if(!m) return;
  var k=+m[1], ticks=0;
  var want="";
  try{ want=(typeof SUBJ!=='undefined'&&SUBJ[k])?SUBJ[k].n:""; }catch(e){}
  var iv=setInterval(function(){
   ticks++;
   try{
    if(typeof D==='undefined'||!D||!D.lessons||!D.lessons.length||typeof subj!=='function') return;
    var head=(document.querySelector('#app h2')||{}).textContent||"";
    if(want && head.indexOf(want)>=0){ clearInterval(iv); return; }
    subj(k);
   }catch(e){}
   if(ticks>40) clearInterval(iv);
  },350);
 }catch(e){}
})();

/* worksheet PDF per lesson: if warqa/index.json has an entry {lesson, pdf} for the
   lesson being viewed, show a download link on the lesson page. No index or no
   entry → nothing is added and nothing else changes. */
(function(){
 var PDFS=null, TRIED=false;
 function normList(j){
  if(!j) return [];
  if(Array.isArray(j)) return j;
  var k=["papers","items","files","sheets","worksheets","sets"];
  for(var i=0;i<k.length;i++){ if(Array.isArray(j[k[i]])) return j[k[i]]; }
  return [];
 }
 function load(){
  if(TRIED) return; TRIED=true;
  fetch("warqa/index.json?t="+Date.now()).then(function(r){ if(!r.ok) throw 0; return r.json() })
   .then(function(j){
    var list=normList(j), m={};
    list.forEach(function(e){
     if(!e||typeof e!=="object") return;
     var id=e.lesson||e.lesson_id||e.lid||"";
     var pdf=e.pdf||e.worksheet||"";
     if(id&&pdf) m[String(id)]=String(pdf);
    });
    PDFS=m;
   }).catch(function(){});
 }
 function attach(){
  try{
   if(!PDFS||!window.st||!st.l) return;
   var p=PDFS[String(st.l.id)]; if(!p) return;
   if(window.warqaBlocked&&window.warqaBlocked(p)) return;  /* مخفي بالمفتاح تحت */
   if(document.getElementById("wqpdf")) return;
   var tabs=document.querySelector("#app .tabs"); if(!tabs) return;
   var a=document.createElement("a");
   a.id="wqpdf"; a.href=p; a.target="_blank"; a.rel="noopener";
   a.textContent=(st.l.lang==="ar"?"📄 ورقة العمل (PDF)":"📄 Worksheet (PDF)");
   a.style.cssText="display:inline-block;margin:10px 0 0;padding:7px 14px;border-radius:10px;background:#0b6b4d;color:#fff;font-weight:800;font-size:13.5px;text-decoration:none";
   tabs.parentNode.insertBefore(a, tabs.nextSibling);
  }catch(e){}
 }
 try{
  if(typeof window.render==="function"){
   var OR=window.render;
   window.render=function(){ var r=OR.apply(this,arguments); setTimeout(attach,0); return r; };
  }
 }catch(e){}
 load(); setTimeout(attach,1500);
})();

/* ===== أوراق العمل: مفتاح إظهار/إخفاء واحد (٢٢ ديسمبر ٢٠٢٦) =====
   WQ_HIDE_ON = false  →  كل كروت أوراق العمل ترجع تظهر زي الأول، من غير أي تعديل تاني.
   القائمة = الأوراق اللي اتأكد إن محتواها فيه سطر «أكتب بخط النسخ» أو وسم «بلوم» ظاهر.
   الملفات نفسها باقية في الريبو زي ما هي؛ ده إخفاء كارت/لينك بس. */
(function(){
 var WQ_HIDE_ON = true;              /* ← الفلاج الوحيد */
 var WQ_HIDDEN = {
  "warqa/g1/t2/arabic.pdf":1,
  "warqa/g1/t2/english.pdf":1,
  "warqa/g1/t2/islamic.pdf":1,
  "warqa/g1/t2/math.pdf":1,
  "warqa/g1/t2/science.pdf":1,
  "warqa/g2/t1/math.pdf":1,
  "warqa/g2/t1/science.pdf":1,
  "warqa/g2/t2/arabic.pdf":1,
  "warqa/g2/t2/english.pdf":1,
  "warqa/g2/t2/islamic.pdf":1,
  "warqa/g2/t2/life.pdf":1,
  "warqa/g2/t2/science.pdf":1,
  "warqa/g3/t1/arabic.pdf":1,
  "warqa/g3/t1/english.pdf":1,
  "warqa/g3/t1/islamic.pdf":1,
  "warqa/g3/t1/life.pdf":1,
  "warqa/g3/t1/math.pdf":1,
  "warqa/g3/t1/science.pdf":1,
  "warqa/g3/t2/arabic.pdf":1,
  "warqa/g3/t2/english.pdf":1,
  "warqa/g3/t2/islamic.pdf":1,
  "warqa/g3/t2/life.pdf":1,
  "warqa/g3/t2/math.pdf":1,
  "warqa/g3/t2/science.pdf":1,
  "warqa/g4/t1/arabic.pdf":1,
  "warqa/g4/t1/english.pdf":1,
  "warqa/g4/t1/islamic.pdf":1,
  "warqa/g4/t1/math.pdf":1,
  "warqa/g4/t1/science.pdf":1,
  "warqa/g4/t1/social.pdf":1,
  "warqa/g4/t2/arabic.pdf":1,
  "warqa/g4/t2/english.pdf":1,
  "warqa/g4/t2/islamic.pdf":1,
  "warqa/g4/t2/life.pdf":1,
  "warqa/g4/t2/math.pdf":1,
  "warqa/g4/t2/science.pdf":1,
  "warqa/g4/t2/social.pdf":1,
  "warqa/g5/t1/arabic.pdf":1,
  "warqa/g5/t1/english.pdf":1,
  "warqa/g5/t1/islamic.pdf":1,
  "warqa/g5/t1/math.pdf":1,
  "warqa/g5/t1/science.pdf":1,
  "warqa/g5/t1/social.pdf":1,
  "warqa/g5/t2/arabic.pdf":1,
  "warqa/g5/t2/english.pdf":1,
  "warqa/g5/t2/islamic.pdf":1,
  "warqa/g5/t2/life.pdf":1,
  "warqa/g5/t2/math.pdf":1,
  "warqa/g5/t2/science.pdf":1,
  "warqa/g5/t2/social.pdf":1,
  "warqa/g6/t1/arabic.pdf":1,
  "warqa/g6/t1/english.pdf":1,
  "warqa/g6/t1/islamic.pdf":1,
  "warqa/g6/t1/math.pdf":1,
  "warqa/g6/t1/science.pdf":1,
  "warqa/g6/t1/social.pdf":1,
  "warqa/g6/t2/arabic.pdf":1,
  "warqa/g6/t2/english.pdf":1,
  "warqa/g6/t2/islamic.pdf":1,
  "warqa/g6/t2/life.pdf":1,
  "warqa/g6/t2/math.pdf":1,
  "warqa/g6/t2/science.pdf":1,
  "warqa/g6/t2/social.pdf":1,
  "warqa/g7/t1/arabic.pdf":1,
  "warqa/g7/t1/islamic.pdf":1,
  "warqa/g7/t1/life.pdf":1,
  "warqa/g7/t1/math.pdf":1,
  "warqa/g7/t1/science.pdf":1,
  "warqa/g7/t1/social.pdf":1,
  "warqa/g7/t2/arabic.pdf":1,
  "warqa/g7/t2/english.pdf":1,
  "warqa/g7/t2/islamic.pdf":1,
  "warqa/g7/t2/life.pdf":1,
  "warqa/g7/t2/math.pdf":1,
  "warqa/g7/t2/science.pdf":1,
  "warqa/g7/t2/social.pdf":1,
  "warqa/g8/t1/arabic.pdf":1,
  "warqa/g8/t1/english.pdf":1,
  "warqa/g8/t1/islamic.pdf":1,
  "warqa/g8/t1/life.pdf":1,
  "warqa/g8/t1/math.pdf":1,
  "warqa/g8/t1/science.pdf":1,
  "warqa/g8/t1/social.pdf":1,
  "warqa/g8/t2/arabic.pdf":1,
  "warqa/g8/t2/english.pdf":1,
  "warqa/g8/t2/islamic.pdf":1,
  "warqa/g8/t2/life.pdf":1,
  "warqa/g8/t2/math.pdf":1,
  "warqa/g8/t2/science.pdf":1,
  "warqa/g8/t2/social.pdf":1,
  "warqa/g9/t1/arabic.pdf":1,
  "warqa/g9/t1/english.pdf":1,
  "warqa/g9/t1/islamic.pdf":1,
  "warqa/g9/t1/life.pdf":1,
  "warqa/g9/t1/math.pdf":1,
  "warqa/g9/t1/science.pdf":1,
  "warqa/g9/t1/social.pdf":1,
  "warqa/g9/t2/arabic.pdf":1,
  "warqa/g9/t2/english.pdf":1,
  "warqa/g9/t2/islamic.pdf":1,
  "warqa/g9/t2/life.pdf":1,
  "warqa/g9/t2/math.pdf":1,
  "warqa/g9/t2/science.pdf":1,
  "warqa/g9/t2/social.pdf":1
 };
 function wqPath(s){
  try{ if(typeof window.warqaUrl==="function"){ var u=window.warqaUrl(s); if(u) return u; } }catch(e){}
  try{
   var g=(window.D&&D.g)||"", t=(typeof NT!=="undefined"?NT:1), k=(typeof WSLUG!=="undefined")?WSLUG[s]:null;
   if(g&&k) return "warqa/g"+g+"/t"+t+"/"+k+".pdf";
  }catch(e){}
  return null;
 }
 window.warqaBlocked=function(p){ return !!(WQ_HIDE_ON&&p&&WQ_HIDDEN[p]); };
 window.warqaCheck=function(s){
  try{
   var u=wqPath(s); if(!u) return;
   var d=document.getElementById("wqcard");
   if(window.warqaBlocked(u)){ if(d){ d.style.display="none"; d.href="#"; } return; }
   fetch(u,{method:"HEAD",cache:"no-store"}).then(function(r){
    if(!r||!r.ok) return;
    var c=document.getElementById("wqcard"); if(!c) return;
    c.href=u; c.style.display="inline-block";
   }).catch(function(){});
  }catch(e){}
 };
})();

/* ===== قائمة أوراق العمل لكل مادة (٢٢ ديسمبر ٢٠٢٦) =====
   لو warqa/list.json فيه مدخل للمادة الحالية (مفتاحه g<صف>/t<فصل>/<مادة>)،
   نعرض عنوان + كارت لكل ورقة بعنوانها، ونخفي الكارت المفرد القديم.
   مفيش مدخل أو مفيش ملف → مفيش أي تغيير على السلوك القديم. */
(function(){
 var LISTS=null, TRIED=false;
 function slug(s){ try{ return (typeof WSLUG!=="undefined")?WSLUG[s]:null }catch(e){ return null } }
 function keyOf(){
  try{
   var g=(window.D&&D.g)||"", t=(typeof NT!=="undefined"?NT:1), k=slug(window.st&&st.s);
   if(!g||!k) return null;
   return "g"+g+"/t"+t+"/"+k;
  }catch(e){ return null }
 }
 function itemsFor(k){ try{ var v=LISTS&&LISTS[k]; return Array.isArray(v)?v:null }catch(e){ return null } }
 function hideSingle(){
  var c=document.getElementById("wqcard");
  if(c){ c.style.display="none"; c.href="#"; }
 }
 function load(){
  if(TRIED) return; TRIED=true;
  fetch("warqa/list.json?t="+Date.now()).then(function(r){ if(!r.ok) throw 0; return r.json() })
   .then(function(j){ LISTS=(j&&typeof j==="object"&&!Array.isArray(j))?j:{} })
   .catch(function(){ LISTS={} });
 }
 function draw(){
  try{
   var old=document.getElementById("wqlist"); if(old&&old.parentNode) old.parentNode.removeChild(old);
   var k=keyOf(); if(!k) return;
   var items=itemsFor(k); if(!items||!items.length) return;
   hideSingle();
   var vis=items.filter(function(it){
    return it&&it.pdf&&!(window.warqaBlocked&&window.warqaBlocked(it.pdf));
   });
   if(!vis.length) return;
   var app=document.getElementById("app"); if(!app) return;
   var box=document.createElement("div");
   box.id="wqlist";
   box.style.cssText="margin:18px 0 6px;text-align:right";
   var head=document.createElement("div");
   head.style.cssText="font-weight:800;color:#0b6b4d;font-size:17px;margin:0 0 10px";
   head.textContent="\ud83d\udcc4 \u0623\u0648\u0631\u0627\u0642 \u0639\u0645\u0644 "+(st.s||"")+" \u2014 \u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062f\u0631\u0627\u0633\u064a "+((typeof NT!=="undefined")?NT:1);
   box.appendChild(head);
   var row=document.createElement("div");
   row.style.cssText="display:flex;flex-wrap:wrap;gap:10px";
   for(var i=0;i<vis.length;i++){
    var it=vis[i];
    var a=document.createElement("a");
    a.className="scard";
    a.href=String(it.pdf); a.target="_blank"; a.rel="noopener";
    a.style.cssText="--c:#b45309;width:auto;min-width:250px;margin:0;padding:12px 16px;display:inline-block;text-decoration:none;color:inherit";
    var ic=document.createElement("span"); ic.className="ic"; ic.textContent="\ud83d\udcc4";
    a.appendChild(ic);
    a.appendChild(document.createTextNode(String(it.title||"\u0648\u0631\u0642\u0629 \u0639\u0645\u0644")));
    var sm=document.createElement("small"); sm.textContent="PDF \u00b7 \u0648\u0631\u0642\u0629 \u0639\u0645\u0644";
    a.appendChild(sm);
    row.appendChild(a);
   }
   box.appendChild(row);
   app.appendChild(box);
  }catch(e){}
 }
 var oc=window.warqaCheck;
 window.warqaCheck=function(s){
  try{
   var k=keyOf(); var it=itemsFor(k);
   if(it&&it.length){ hideSingle(); return; }
  }catch(e){}
  return (typeof oc==="function")?oc.apply(this,arguments):undefined;
 };
 try{
  if(typeof window.render==="function"){
   var OR=window.render;
   window.render=function(){ var r=OR.apply(this,arguments); setTimeout(draw,40); return r; };
  }
 }catch(e){}
 try{
  ["setTerm","subj","unitv"].forEach(function(n){
   var f=window[n];
   if(typeof f!=="function"||f.__wql) return;
   var w=function(){ var r=f.apply(this,arguments); setTimeout(draw,150); return r; };
   w.__wql=1; window[n]=w;
  });
 }catch(e){}
 load(); setTimeout(draw,1500); setTimeout(draw,3000);
})();
