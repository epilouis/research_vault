(function(){
'use strict';
const form=document.getElementById('verificationForm');
if(!form)return;
const boxes=[...document.querySelectorAll('.otp-box')];
const group=document.getElementById('otpBoxes');
const status=document.getElementById('verificationStatus');
const verifyButton=document.getElementById('verifyButton');
const resendButton=document.getElementById('resendButton');
const card=document.getElementById('verificationCard');
const successState=document.getElementById('successState');
let busy=false,timer=null;
const minimumVerifyAnimationMs=700;
const csrf=form.querySelector('[name="csrf_token"]').value;
const config=window.RVVerification||{};

function setStatus(text,type=''){status.textContent=text;status.className='verification-status '+type}
function code(){return boxes.map(b=>b.value).join('')}
function clear(){
    boxes.forEach(b=>{b.value='';b.classList.remove('filled')});
    group.classList.remove('invalid','is-verifying','is-verified');
    boxes[0].focus();
}
function delay(ms){return new Promise(resolve=>setTimeout(resolve,ms))}
function startVerificationAnimation(){
    group.classList.remove('invalid','shake','is-verified');
    group.classList.add('is-verifying');
}
function stopVerificationAnimation(){group.classList.remove('is-verifying')}
function playVerifiedAnimation(){
    group.classList.remove('is-verifying');
    group.classList.add('is-verified');
}
function setBusy(value){busy=value;boxes.forEach(b=>b.disabled=value);verifyButton.disabled=value;if(value)resendButton.disabled=true;else if(!timer)resendButton.disabled=false}
function animateChange(box){box.classList.toggle('filled',!!box.value)}
function submitCode(){if(busy||code().length!==6)return;form.requestSubmit(verifyButton)}

boxes.forEach((box,index)=>{
    box.addEventListener('input',()=>{
        box.value=box.value.replace(/\D/g,'').slice(-1);
        animateChange(box);
        if(box.value&&index<5)boxes[index+1].focus();
        if(code().length===6)submitCode();
    });
    box.addEventListener('keydown',e=>{
        if(e.key==='Backspace'&&!box.value&&index>0){boxes[index-1].focus();boxes[index-1].value='';animateChange(boxes[index-1])}
        if(e.key==='ArrowLeft'&&index>0){e.preventDefault();boxes[index-1].focus()}
        if(e.key==='ArrowRight'&&index<5){e.preventDefault();boxes[index+1].focus()}
    });
    box.addEventListener('paste',e=>{
        e.preventDefault();
        const pasted=(e.clipboardData||window.clipboardData).getData('text').replace(/\D/g,'').slice(0,6);
        pasted.split('').forEach((digit,i)=>{if(boxes[i]){boxes[i].value=digit;animateChange(boxes[i])}});
        (boxes[Math.max(0,Math.min(pasted.length,6)-1)]||boxes[0]).focus();
        if(pasted.length===6)submitCode();
    });
});

function startCooldown(seconds){
    clearInterval(timer);
    timer=null;
    const parsed=Number(seconds);
    let left=Number.isFinite(parsed)?Math.max(0,Math.floor(parsed)):45;
    if(left<=0){
        resendButton.disabled=false;
        resendButton.textContent='Resend code';
        return;
    }
    resendButton.disabled=true;
    const render=()=>{resendButton.textContent='Resend in '+String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0')};
    render();
    timer=setInterval(()=>{
        left-=1;
        if(left<=0){clearInterval(timer);timer=null;resendButton.disabled=false;resendButton.textContent='Resend code';return}
        render();
    },1000);
}

async function request(url,body){
    const response=await fetch(url,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8','X-Requested-With':'XMLHttpRequest','Accept':'application/json'},body:new URLSearchParams(body)});
    const text=await response.text();
    let data;
    try{data=JSON.parse(text)}catch(_){
        const err=new Error('Verification endpoint returned HTTP '+response.status+' instead of JSON.');
        err.httpStatus=response.status;
        throw err;
    }
    return data;
}

form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(busy||code().length!==6)return;

    let completed=false;
    const animationStartedAt=performance.now();
    setBusy(true);
    startVerificationAnimation();
    setStatus('Checking your code...');

    try{
        const data=await request(config.verifyUrl,{csrf_token:csrf,code:code()});
        const remaining=Math.max(0,minimumVerifyAnimationMs-(performance.now()-animationStartedAt));
        if(remaining>0)await delay(remaining);

        if(data.status==='success'||data.status==='already_verified'){
            completed=true;
            playVerifiedAnimation();
            setStatus('Code verified.','success');
            setTimeout(()=>{
                card.classList.add('is-success');
                successState.setAttribute('aria-hidden','false');
                setTimeout(()=>{window.location.href='login.php?verified=1'},1250);
            },650);
        }else{
            stopVerificationAnimation();
            group.classList.add('invalid','shake');
            setStatus(data.message||'That verification code is incorrect.');
            clearTimeout(group._shake);
            group._shake=setTimeout(()=>group.classList.remove('shake'),450);
            clear();
            if(['expired','too_many_attempts','missing_code'].includes(data.status))resendButton.disabled=false;
        }
    }catch(error){
        const remaining=Math.max(0,minimumVerifyAnimationMs-(performance.now()-animationStartedAt));
        if(remaining>0)await delay(remaining);
        stopVerificationAnimation();
        console.error('ResearchVault verification request failed:',error);
        setStatus(config.localDebug&&error&&error.message?error.message:'We could not verify the code right now. Please try again.');
    }
    finally{
        if(!completed)setBusy(false);
    }
});

resendButton.addEventListener('click',async()=>{
    if(busy||resendButton.disabled)return;
    setBusy(true);setStatus('Sending a new code...');
    try{
        const data=await request(config.resendUrl,{csrf_token:csrf});
        if(data.status==='success'||data.status==='already_verified'){
            setStatus('New verification code sent.','success');clear();startCooldown(data.cooldown??45);
        }else{
            setStatus(data.message||'We could not send a new code.');
            if(data.retry_after!==undefined)startCooldown(data.retry_after);
        }
    }catch(_){setStatus('We could not send a new code right now.')}
    finally{if(!timer||resendButton.disabled===false)setBusy(false)}
});

startCooldown(config.initialCooldown??45);
boxes[0].focus();
})();
