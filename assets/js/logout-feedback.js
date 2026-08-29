(function(){
'use strict';
const cfg=window.RVLogoutFeedback||{};
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

async function post(data){
    const response=await fetch(cfg.endpoint||'logout_feedback.php',{
        method:'POST',
        credentials:'same-origin',
        headers:{'X-Requested-With':'XMLHttpRequest','Accept':'application/json'},
        body:data
    });
    const text=await response.text();
    let json;
    try{json=JSON.parse(text)}catch(_){throw new Error('The logout endpoint returned an unexpected response.');}
    if(!response.ok||!json.success){throw new Error(json.message||'The request could not be completed.');}
    return json;
}

function redirectAfter(url,delay){window.setTimeout(()=>window.location.replace(url||'login.php?logged_out=1'),reduce?80:delay);}

if(cfg.mode==='logout'){
    const transition=document.getElementById('logoutTransition');
    const data=new FormData();
    data.set('csrf_token',cfg.csrf||'');
    data.set('action','logout');
    window.setTimeout(async()=>{
        try{
            const result=await post(data);
            transition?.classList.add('is-done');
            const heading=transition?.querySelector('h1');
            const paragraph=transition?.querySelector('p:not(.rv-session-eyebrow)');
            if(heading)heading.textContent='Vault closed.';
            if(paragraph)paragraph.textContent='Your session has been cleared safely. See you next time.';
            redirectAfter(result.redirect,850);
        }catch(error){
            const paragraph=transition?.querySelector('p:not(.rv-session-eyebrow)');
            if(paragraph)paragraph.textContent=error.message+' Refresh the page to try again.';
        }
    },reduce?20:520);
    return;
}

const modal=document.getElementById('feedbackModal');
const form=document.getElementById('logoutFeedbackForm');
const errorBox=document.getElementById('feedbackError');
const submitBtn=document.getElementById('submitFeedback');
const skipBtn=document.getElementById('skipFeedback');
const thanks=document.getElementById('feedbackThanks');
const thanksText=document.getElementById('feedbackThanksText');
if(!modal||!form)return;

function setBusy(value){submitBtn.disabled=value;skipBtn.disabled=value;modal.classList.toggle('is-busy',value);}
function setError(message){errorBox.textContent=message||'';}

form.querySelectorAll('[data-rating]').forEach(block=>{
    const input=block.querySelector('input[type="hidden"]');
    const stars=[...block.querySelectorAll('.rv-star')];
    const paint=value=>stars.forEach((star,index)=>{
        const active=index<value;
        star.classList.toggle('is-active',active);
        star.setAttribute('aria-checked',String(index+1===value));
    });
    stars.forEach((star,index)=>{
        star.addEventListener('click',()=>{
            const value=index+1;
            input.value=String(value);
            paint(value);
            setError('');
        });
        star.addEventListener('mouseenter',()=>paint(index+1));
        star.addEventListener('mouseleave',()=>paint(Number(input.value)||0));
        star.addEventListener('keydown',event=>{
            if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
            event.preventDefault();
            let value=Number(input.value)||1;
            value=Math.max(1,Math.min(5,value+(event.key==='ArrowRight'?1:-1)));
            input.value=String(value);paint(value);stars[value-1]?.focus();
        });
    });
});

function validate(){
    for(const name of ['overall','navigation','search','performance','design']){
        if(Number(form.elements[name].value)<1){return 'Please rate all five categories before submitting.';}
    }
    return '';
}

async function finishWith(action,formData){
    setBusy(true);setError('');
    try{
        const data=formData||new FormData();
        data.set('csrf_token',cfg.csrf||'');
        data.set('action',action);
        const result=await post(data);
        if(action==='submit'){
            if(thanksText)thanksText.textContent=result.message||'Thank you for helping ResearchVault grow.';
            thanks?.classList.add('is-visible');
            thanks?.setAttribute('aria-hidden','false');
            redirectAfter(result.redirect,1250);
        }else{
            modal.classList.add('is-leaving');
            window.setTimeout(()=>{
                document.body.innerHTML='<main class="rv-logout-shell"><section class="rv-logout-transition"><div class="rv-session-rings" aria-hidden="true"><span></span><span></span><span></span><div class="rv-logout-ring-center">RV</div></div><p class="rv-session-eyebrow">Secure session close</p><h1>See you next time.</h1><p>Your session has been cleared. We’ll ask for feedback again the next time you sign out.</p></section></main>';
            },reduce?0:300);
            redirectAfter(result.redirect,850);
        }
    }catch(error){setBusy(false);setError(error.message||'Something went wrong. Please try again.');}
}

form.addEventListener('submit',event=>{
    event.preventDefault();
    const validation=validate();
    if(validation){setError(validation);return;}
    finishWith('submit',new FormData(form));
});
skipBtn.addEventListener('click',()=>finishWith('skip'));
})();
