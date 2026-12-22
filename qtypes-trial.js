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
