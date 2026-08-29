(function(){
'use strict';
const form=document.getElementById('otpVerificationForm');
if(!form)return;
const cells=[...document.querySelectorAll('.otp-cell')];
const boxes=[...document.querySelectorAll('.otp-box')];
const group=document.getElementById('otpBoxes');
const hidden=document.getElementById('otpHidden');
const status=document.getElementById('verificationStatus');
const verifyButton=document.getElementById('verifyButton');
const initialError=(window.RVPasswordResetVerify&&window.RVPasswordResetVerify.initialError)||'';
let busy=false;

function getCode(){return boxes.map(b=>b.value).join('');}
function setStatus(text,type){status.textContent=text||'';status.className='verification-status'+(type?' '+type:'');}
function refreshCell(index){const cell=cells[index],box=boxes[index];if(cell&&box)cell.classList.toggle('filled',!!box.value);}
function focusIndex(index){if(boxes[index])boxes[index].focus();}
function clearInvalid(){group.classList.remove('invalid','shake');}
function triggerShake(){group.classList.add('invalid','shake');clearTimeout(group._shake);group._shake=setTimeout(()=>group.classList.remove('shake'),450);}
function setBusy(value){busy=value;group.classList.toggle('is-loading',value);boxes.forEach(b=>b.disabled=value);verifyButton.disabled=value;verifyButton.textContent=value?'Verifying...':'Verify & Continue';}
function submitCode(){
    if(busy)return;
    const value=getCode();
    hidden.value=value;
    if(value.length!==6){
        setStatus('Enter the full 6-digit OTP.');
        triggerShake();
        const firstEmpty=boxes.findIndex(b=>!b.value);
        focusIndex(firstEmpty>=0?firstEmpty:0);
        return;
    }
    clearInvalid();
    setBusy(true);
    setStatus('Verifying OTP...','loading');
    window.setTimeout(()=>form.submit(),700);
}

boxes.forEach((box,index)=>{
    box.addEventListener('input',()=>{
        clearInvalid();
        box.value=box.value.replace(/\D/g,'').slice(-1);
        refreshCell(index);
        if(box.value&&index<boxes.length-1)focusIndex(index+1);
        hidden.value=getCode();
        if(getCode().length===6)submitCode();
    });
    box.addEventListener('keydown',e=>{
        if(e.key==='Backspace'){
            if(box.value){box.value='';refreshCell(index);hidden.value=getCode();e.preventDefault();return;}
            if(index>0){focusIndex(index-1);boxes[index-1].value='';refreshCell(index-1);hidden.value=getCode();e.preventDefault();}
        }
        if(e.key==='ArrowLeft'&&index>0){e.preventDefault();focusIndex(index-1)}
        if(e.key==='ArrowRight'&&index<boxes.length-1){e.preventDefault();focusIndex(index+1)}
        if(e.key==='Enter'){e.preventDefault();submitCode();}
    });
    box.addEventListener('paste',e=>{
        e.preventDefault();
        const pasted=(e.clipboardData||window.clipboardData).getData('text').replace(/\D/g,'').slice(0,6);
        pasted.split('').forEach((digit,i)=>{if(boxes[i]){boxes[i].value=digit;refreshCell(i);}});
        hidden.value=getCode();
        focusIndex(Math.min(Math.max(pasted.length-1,0),boxes.length-1));
        if(pasted.length===6)submitCode();
    });
});

form.addEventListener('submit',e=>{
    if(busy)return;
    e.preventDefault();
    submitCode();
});

if(initialError){
    setStatus(initialError);
    group.classList.add('invalid');
    window.setTimeout(triggerShake,90);
}
focusIndex(0);
})();
