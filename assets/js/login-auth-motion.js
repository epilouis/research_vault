(function(){
'use strict';
const form=document.getElementById('loginForm');
const overlay=document.getElementById('loginAuthOverlay');
if(!form||!overlay)return;
const terms=document.getElementById('agree_terms');

form.addEventListener('submit',function(){
    if(terms && !terms.checked)return;
    overlay.classList.add('is-visible');
    overlay.setAttribute('aria-hidden','false');
    document.body.classList.add('rv-auth-busy');
});

window.addEventListener('pageshow',function(){
    overlay.classList.remove('is-visible');
    overlay.setAttribute('aria-hidden','true');
    document.body.classList.remove('rv-auth-busy');
});
})();
