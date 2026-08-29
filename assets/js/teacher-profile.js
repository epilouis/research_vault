(function(){
'use strict';
const cfg=window.RVTeacherProfile||{};
const root=document.documentElement;
const form=document.getElementById('teacherFilterForm');
const search=document.getElementById('teacherSearch');
const searchClear=document.getElementById('teacherSearchClear');
const strand=document.getElementById('teacherStrand');
const apply=document.getElementById('teacherApplyFilters');
const clear=document.getElementById('teacherClearFilters');
const theme=document.getElementById('teacherThemeToggle');
const copyEmail=document.getElementById('copyTeacherEmail');
const toast=document.getElementById('teacherToast');
let toastTimer=null;

function showToast(message){if(!toast)return;toast.textContent=message;toast.classList.add('is-visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('is-visible'),1800)}
function updateSearchClear(){if(searchClear&&search)searchClear.classList.toggle('is-visible',search.value.trim().length>0)}
function submitFilters(){if(!form)return;if(apply){apply.classList.add('is-loading');apply.setAttribute('aria-busy','true');const icon=apply.querySelector('.tp-button-icon');if(icon)icon.className='fa-solid fa-spinner tp-button-icon'}form.submit()}

if(search){search.addEventListener('input',updateSearchClear);updateSearchClear()}
if(searchClear){searchClear.addEventListener('click',()=>{search.value='';updateSearchClear();search.focus()})}
if(strand){strand.addEventListener('change',submitFilters)}
if(clear){clear.addEventListener('click',()=>{window.location.href='teacher_profile.php?id='+encodeURIComponent(cfg.teacherId||'')})}
if(form){form.addEventListener('submit',()=>{if(apply){apply.classList.add('is-loading');apply.setAttribute('aria-busy','true')}})}

function syncThemeIcon(){if(!theme)return;const dark=root.getAttribute('data-theme')==='dark';theme.innerHTML=dark?'<i class="fa-solid fa-sun"></i>':'<i class="fa-solid fa-moon"></i>';theme.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme')}
if(theme){syncThemeIcon();theme.addEventListener('click',()=>{const next=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',next);localStorage.setItem('theme',next);syncThemeIcon()})}

if(copyEmail){copyEmail.addEventListener('click',async()=>{const value=copyEmail.dataset.email||'';if(!value)return;try{await navigator.clipboard.writeText(value);showToast('Teacher email copied')}catch(_){showToast('Could not copy email')}})}

document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(search){search.focus();search.select()}}
  if(e.key==='Escape'&&document.activeElement===search&&search.value){search.value='';updateSearchClear()}
});

const cards=[...document.querySelectorAll('.tp-paper')];
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target)}})},{threshold:.08,rootMargin:'0px 0px -20px 0px'});
  cards.forEach((card,i)=>{card.style.transitionDelay=Math.min(i*35,210)+'ms';io.observe(card)});
}else{cards.forEach(card=>card.classList.add('is-visible'))}
})();
