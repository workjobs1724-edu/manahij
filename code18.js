/* code18: register the «المهارات الرقمية» subject card (no other behaviour) */
(function(){
  try{
    if(typeof SUBJ!=="undefined"&&SUBJ&&SUBJ.push){
      var has=false;
      for(var i=0;i<SUBJ.length;i++){if(SUBJ[i]&&SUBJ[i].n==="المهارات الرقمية")has=true}
      if(!has)SUBJ.push({n:"المهارات الرقمية",on:1,ic:"💻",c:"#0d9488",m:["المهارات الرقمية"]});
    }
  }catch(e){}
})();
