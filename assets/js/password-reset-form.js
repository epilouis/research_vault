(function(){
'use strict';
const form=document.getElementById('resetPasswordForm');
if(!form)return;
const password=document.getElementById('password');
const confirm=document.getElementById('confirm_password');
const meter=document.getElementById('strengthFill');
const requirements={length:document.getElementById('reqLength'),letter:document.getElementById('reqLetter'),number:document.getElementById('reqNumber'),match:document.getElementById('reqMatch')};
let submitting=false;
function setRequirement(el,ok){if(!el)return;el.classList.toggle('met',ok);const icon=el.querySelector('i');if(icon)icon.className=ok?'fas fa-check-circle':'far fa-circle'}
function refresh(){const value=password.value;const checks={length:value.length>=8,letter:/[A-Za-z]/.test(value),number:/\d/.test(value),match:value!==''&&value===confirm.value};setRequirement(requirements.length,checks.length);setRequirement(requirements.letter,checks.letter);setRequirement(requirements.number,checks.number);setRequirement(requirements.match,checks.match);const total=[checks.length,checks.letter,checks.number,/[^A-Za-z0-9]/.test(value)].filter(Boolean).length;meter.style.width=(total*25)+'%';confirm.setCustomValidity(confirm.value&&value!==confirm.value?'Passwords do not match':'')}
password.addEventListener('input',refresh);confirm.addEventListener('input',refresh);
document.querySelectorAll('[data-password-toggle]').forEach(button=>button.addEventListener('click',()=>{const target=document.getElementById(button.dataset.passwordToggle);if(!target)return;const show=target.type==='password';target.type=show?'text':'password';button.innerHTML=show?'<i class="fas fa-eye-slash"></i>':'<i class="fas fa-eye"></i>';button.setAttribute('aria-label',show?'Hide password':'Show password')}));
form.addEventListener('submit',e=>{refresh();if(submitting||!form.checkValidity())return;submitting=true;form.classList.add('is-submitting');const button=document.getElementById('resetButton');if(button)button.disabled=true;});
refresh();
})();
