(function(){
  const root=document.documentElement;
  const saved=localStorage.getItem('theme')||'light';
  root.setAttribute('data-theme',saved);
  function sync(){const b=document.getElementById('rv-theme-toggle');if(b)b.textContent=root.getAttribute('data-theme')==='dark'?'☀️':'🌙';}
  document.addEventListener('DOMContentLoaded',function(){
    sync();
    const b=document.getElementById('rv-theme-toggle');
    if(b)b.addEventListener('click',function(){const next=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',next);localStorage.setItem('theme',next);sync();});

    const readiness=document.getElementById('submissionReadiness');
    if(readiness){
      const fields={title:document.getElementById('submissionTitle'),authors:document.getElementById('submissionAuthors'),strand:document.getElementById('submissionStrand'),year:document.getElementById('submissionYear'),abstract:document.getElementById('submissionAbstract'),pdf:document.getElementById('submissionPdf')};
      let attached=readiness.dataset.hasPdf==='1';
      const maxYear=(new Date()).getFullYear();
      function valid(key){const el=fields[key]; if(!el)return false; const v=(el.value||'').trim(); if(key==='title')return v.length>=3;if(key==='authors'||key==='strand')return v.length>0;if(key==='year'){const n=parseInt(v,10);return n>=2000&&n<=maxYear;}if(key==='abstract')return v.length>=20;if(key==='pdf')return attached||!!(el.files&&el.files.length);return false;}
      function update(){let count=0;Object.keys(fields).forEach(key=>{const ok=valid(key);if(ok)count++;const item=readiness.querySelector('[data-check="'+key+'"]');if(item){item.classList.toggle('done',ok);const icon=item.querySelector('.rv-check-icon');if(icon)icon.textContent=ok?'✓':'○';}});const score=document.getElementById('readinessScore');if(score)score.textContent=count+'/6';const submit=document.getElementById('submitForReviewBtn');if(submit){submit.disabled=count<6;submit.title=count<6?'Complete all required submission items first.':'';}}
       const abstractCount=document.getElementById('abstractCount');
       const pdfName=document.getElementById('pdfName');
       function updateFieldHints(){
         if(abstractCount){const length=(fields.abstract?.value||'').trim().length;abstractCount.textContent=length+' character'+(length===1?'':'s');abstractCount.classList.toggle('is-ready',length>=20);}
         if(pdfName&&fields.pdf?.files?.length){pdfName.textContent='Selected: '+fields.pdf.files[0].name;}
       }
       Object.values(fields).forEach(el=>{if(el){el.addEventListener('input',function(){update();updateFieldHints();});el.addEventListener('change',function(){update();updateFieldHints();});}});readiness.addEventListener('rv:submission-saved',function(){attached=readiness.dataset.hasPdf==='1';update();updateFieldHints();});update();updateFieldHints();
    }
  });
})();
