(function(){
  'use strict';
  const UX={};
  let progressCount=0;
  function ensureChrome(){
    if(!document.getElementById('rv-toast-stack')){
      const stack=document.createElement('div');stack.id='rv-toast-stack';stack.setAttribute('aria-live','polite');stack.setAttribute('aria-atomic','false');document.body.appendChild(stack);
    }
    if(!document.getElementById('rv-async-progress')){
      const p=document.createElement('div');p.id='rv-async-progress';p.className='rv-async-progress';p.setAttribute('aria-hidden','true');document.body.appendChild(p);
    }
  }
  UX.toast=function(message,type='info',timeout=3600){
    ensureChrome();
    const el=document.createElement('div');el.className='rv-toast '+type;el.setAttribute('role',type==='error'?'alert':'status');
    const icon={success:'✓',error:'!',warning:'⚠',info:'ℹ'}[type]||'ℹ';
    el.innerHTML='<strong aria-hidden="true">'+icon+'</strong><div class="rv-toast-body"></div><button class="rv-toast-close" type="button" aria-label="Dismiss">×</button>';
    el.querySelector('.rv-toast-body').textContent=String(message||'');
    const close=()=>{el.style.opacity='0';setTimeout(()=>el.remove(),160)};el.querySelector('.rv-toast-close').addEventListener('click',close);document.getElementById('rv-toast-stack').appendChild(el);if(timeout>0)setTimeout(close,timeout);return el;
  };
  UX.progress=function(active){ensureChrome();const p=document.getElementById('rv-async-progress');if(active)progressCount++;else progressCount=Math.max(0,progressCount-1);p.classList.toggle('active',progressCount>0)};
  UX.setBusy=function(form,busy,submitter){
    if(!form)return;form.classList.toggle('rv-busy',!!busy);form.setAttribute('aria-busy',busy?'true':'false');
    form.querySelectorAll('button[type="submit"],input[type="submit"]').forEach(btn=>{if(busy){if(!btn.dataset.rvOriginalDisabled)btn.dataset.rvOriginalDisabled=btn.disabled?'1':'0';btn.disabled=true;}else{btn.disabled=btn.dataset.rvOriginalDisabled==='1';delete btn.dataset.rvOriginalDisabled;}});
    if(submitter){if(busy){submitter.dataset.rvOriginalHtml=submitter.innerHTML;submitter.innerHTML='<span class="rv-inline-spinner"></span>Working…';}else if(submitter.dataset.rvOriginalHtml){submitter.innerHTML=submitter.dataset.rvOriginalHtml;delete submitter.dataset.rvOriginalHtml;}}
  };
  UX.formData=function(form,submitter){const fd=new FormData(form);if(submitter&&submitter.name){fd.set(submitter.name,submitter.value||'');}return fd};
  UX.fetchDocument=async function(url,options){UX.progress(true);try{const res=await fetch(url,Object.assign({credentials:'same-origin',headers:{'X-ResearchVault-Ajax':'1'}},options||{}));const text=await res.text();return {res,text,doc:new DOMParser().parseFromString(text,'text/html')};}finally{UX.progress(false)}};
  UX.swap=function(currentSelector,newDoc,newSelector){const current=document.querySelector(currentSelector);const next=newDoc.querySelector(newSelector||currentSelector);if(!current||!next)return false;const active=document.activeElement;const focusId=active&&active.id?active.id:null;const selStart=active&&typeof active.selectionStart==='number'?active.selectionStart:null;const selEnd=active&&typeof active.selectionEnd==='number'?active.selectionEnd:null;const scrollY=window.scrollY,scrollX=window.scrollX;current.replaceWith(next);window.scrollTo({top:scrollY,left:scrollX,behavior:'auto'});if(focusId){const el=document.getElementById(focusId);if(el){try{el.focus({preventScroll:true})}catch(_){el.focus()}if(selStart!==null&&typeof el.setSelectionRange==='function'){try{el.setSelectionRange(selStart,selEnd??selStart)}catch(_){}}}}return true};
  UX.isAjax=function(){return true};
  window.RVUX=UX;
  window.showToast=window.showToast||function(message,type){return UX.toast(message,type==='error'?'error':(type==='success'?'success':'info'));};
   document.addEventListener('submit',function(e){
    if(e.defaultPrevented)return;
    const form=e.target;if(!(form instanceof HTMLFormElement)||form.dataset.rvAllowMultiple==='1')return;
    if(form.dataset.rvNativeSubmitting==='1'){e.preventDefault();return;}
    form.dataset.rvNativeSubmitting='1';
     const submitter=e.submitter;
    if(submitter&&submitter.name){const hidden=document.createElement('input');hidden.type='hidden';hidden.name=submitter.name;hidden.value=submitter.value||'';hidden.dataset.rvSubmitterClone='1';form.appendChild(hidden);}
     form.setAttribute('aria-busy','true');
     setTimeout(()=>form.querySelectorAll('button[type="submit"],input[type="submit"]').forEach(b=>b.disabled=true),0);
   });
   document.addEventListener('invalid',function(e){
     const field=e.target;
     if(field instanceof HTMLElement && !field.dataset.rvInvalidFocus){
       field.dataset.rvInvalidFocus='1';
       field.addEventListener('input',function(){delete field.dataset.rvInvalidFocus},{once:true});
       setTimeout(()=>{try{field.focus({preventScroll:true})}catch(_){field.focus()}},0);
     }
   },true);
  document.addEventListener('DOMContentLoaded',function(){
    ensureChrome();
    const params=new URLSearchParams(location.search);
    let consumed=false;
    if(params.get('submitted')==='1'){UX.toast('Research submitted for review.','success');params.delete('submitted');consumed=true;}
    else if(params.get('saved')==='1'){UX.toast('Changes saved.','success');params.delete('saved');consumed=true;}
    else if(params.get('locked')==='1'){UX.toast('That submission is locked until a reviewer requests a revision.','warning',5000);params.delete('locked');consumed=true;}
    if(consumed){const q=params.toString();history.replaceState({},'',location.pathname+(q?'?'+q:'')+location.hash);}
  });
})();
