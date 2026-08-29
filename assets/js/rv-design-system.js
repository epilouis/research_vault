(function(){
'use strict';
if(window.__RV_DESIGN_SYSTEM__)return;
window.__RV_DESIGN_SYSTEM__=true;
const root=document.documentElement;
const KEY='theme';
const sun='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path></svg>';
const moon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"></path></svg>';
function normalized(value){return value==='dark'?'dark':'light'}
function current(){return normalized(root.getAttribute('data-theme')||localStorage.getItem(KEY)||'light')}
function apply(value,persist){
  const next=normalized(value);
  root.setAttribute('data-theme',next);
  root.style.colorScheme=next;
  if(persist!==false){try{localStorage.setItem(KEY,next)}catch(_){}}
  document.querySelectorAll('[data-rv-theme-state]').forEach(el=>el.setAttribute('data-rv-theme-state',next));
  const btn=document.getElementById('rv-global-theme-toggle');
  if(btn){btn.innerHTML=next==='dark'?sun:moon;btn.setAttribute('aria-label',next==='dark'?'Switch to light mode':'Switch to dark mode');btn.setAttribute('title',next==='dark'?'Light mode':'Dark mode');}
  document.dispatchEvent(new CustomEvent('rv:themechange',{detail:{theme:next}}));
}
function makeToggle(){
  if(!document.getElementById('sidebar')||document.getElementById('rv-global-theme-toggle'))return;
  const btn=document.createElement('button');
  btn.id='rv-global-theme-toggle';btn.type='button';
  btn.addEventListener('click',()=>apply(current()==='dark'?'light':'dark',true));
  document.body.appendChild(btn);
}
function init(){
  apply(localStorage.getItem(KEY)||root.getAttribute('data-theme')||'light',false);
  makeToggle();
  apply(current(),false);
  /* Legacy per-page theme controls remain hidden, but keep them out of tab order too. */
  ['themeToggle','aboutThemeToggle','teacherThemeToggle','editThemeToggle'].forEach(id=>{const el=document.getElementById(id);if(el&&el.id!=='rv-global-theme-toggle'){el.setAttribute('aria-hidden','true');el.tabIndex=-1;}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue)apply(e.newValue,false)});
window.RVTheme={get:current,set:(value)=>apply(value,true),toggle:()=>apply(current()==='dark'?'light':'dark',true)};
})();
