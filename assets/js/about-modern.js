(function(){
'use strict';
const section=document.getElementById('aboutMasterScroll');
const stage=document.getElementById('aboutMasterStage');
if(!section||!stage)return;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;

const progressEl=document.getElementById('aboutMasterProgress');
const counter=document.getElementById('aboutMasterCounter');
const vaultWord=document.getElementById('masterVaultWord');
const dots=[...stage.querySelectorAll('[data-master-jump]')];
const scenes=[...stage.querySelectorAll('[data-master-scene]')];
const sceneMap=Object.fromEntries(scenes.map(s=>[s.dataset.masterScene,s]));
const ranges={
  intro:[0,.01,.12,.18],
  vault:[.10,.16,.28,.34],
  purpose:[.27,.34,.44,.51],
  mentors:[.44,.51,.59,.66],
  team:[.59,.65,.71,.77],
  creator:[.71,.77,.81,.87],
  tech:[.81,.87,.91,.96],
  final:[.91,.96,1,1.02]
};
const chapters=[
  {key:'intro',at:0,label:'01 / 08'},
  {key:'vault',at:.14,label:'02 / 08'},
  {key:'purpose',at:.31,label:'03 / 08'},
  {key:'mentors',at:.48,label:'04 / 08'},
  {key:'team',at:.62,label:'05 / 08'},
  {key:'creator',at:.74,label:'06 / 08'},
  {key:'tech',at:.84,label:'07 / 08'},
  {key:'final',at:.94,label:'08 / 08'}
];
let ticking=false;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const range=(p,a,b)=>clamp((p-a)/(b-a));
const ease=t=>1-Math.pow(1-clamp(t),3);
const easeIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const lerp=(a,b,t)=>a+(b-a)*clamp(t);
const set=(el,styles)=>{if(!el)return;for(const [k,v] of Object.entries(styles))el.style[k]=v;};
function plateau(p,a,b,c,d){if(p<a||p>d)return 0;if(p<b)return ease(range(p,a,b));if(p<=c)return 1;return 1-ease(range(p,c,d));}
function progress(){const rect=section.getBoundingClientRect();const max=Math.max(1,section.offsetHeight-window.innerHeight);return clamp((-rect.top)/max);}
function sceneLocal(p,key){const r=ranges[key];return easeIO(range(p,r[0],r[3]));}
function showScene(key,p){const s=sceneMap[key],r=ranges[key];if(!s)return 0;const o=plateau(p,...r);s.style.opacity=String(o);s.style.pointerEvents=o>.7?'auto':'none';s.classList.toggle('is-active',o>.55);s.setAttribute('aria-hidden',o>.5?'false':'true');return o;}
function stagger(items,local,{x=0,y=30,scale=.96,step=.07,start=.05,end=.72,blur=4}={}){items.forEach((el,i)=>{const t=ease(range(local,start+i*step,end+i*step));set(el,{opacity:String(lerp(.03,1,t)),transform:`translate3d(${lerp(x,0,t)}px,${lerp(y,0,t)}px,0) scale(${lerp(scale,1,t)})`,filter:`blur(${lerp(blur,0,t)}px)`});});}
function updateIntro(p){const local=sceneLocal(p,'intro');const copy=stage.querySelector('.master-intro-copy');const parts=[...stage.querySelectorAll('.master-intro-copy > *')];const stats=[...stage.querySelectorAll('.master-stat-row article')];stagger(parts,local,{y:38,step:.08,start:.03,end:.55});stagger(stats,local,{y:32,scale:.92,step:.08,start:.25,end:.75});const exit=ease(range(p,.11,.18));set(copy,{transform:`translate3d(0,${lerp(0,-42,exit)}px,0) scale(${lerp(1,1.035,exit)})`,filter:`blur(${lerp(0,4,exit)}px)`});}
function updateVault(p){const local=sceneLocal(p,'vault');const wall=stage.querySelector('.master-paper-wall');const papers=[...stage.querySelectorAll('.master-paper')];const copy=[...stage.querySelectorAll('.scene-vault .master-scene-copy > *')];set(wall,{transform:`translate3d(0,${lerp(3,-3,local)}%,0) scale(${lerp(1.02,1.22,local)})`});papers.forEach((paper,i)=>{const t=ease(range(local,.03+i*.08,.62+i*.06));const dir=i%2?-1:1;set(paper,{opacity:String(lerp(.18,1,t)),transform:`translate3d(${dir*lerp(44,0,t)}px,${lerp(64,0,t)}px,0) rotate(${dir*lerp(3,0,t)}deg) scale(${lerp(.92,1,t)})`});});if(vaultWord){const vt=easeIO(range(local,.12,.88));set(vaultWord,{transform:`translate(-50%,-50%) scale(${lerp(.68,4.8,vt)})`,opacity:String(lerp(.65,1,range(local,.08,.35)))})}stagger(copy,local,{x:-32,y:24,step:.09,start:.35,end:.82,blur:5});}
function updatePurpose(p){const local=sceneLocal(p,'purpose');const photo=stage.querySelector('.master-purpose-photo img');const copy=[...stage.querySelectorAll('.master-purpose-copy > *')];const cards=[...stage.querySelectorAll('.master-purpose-grid article')];set(photo,{transform:`scale(${lerp(1.16,1.02,local)}) translate3d(${lerp(4,-2,local)}%,0,0)`});stagger(copy,local,{x:-52,y:18,step:.08,start:.06,end:.56});cards.forEach((card,i)=>{const t=ease(range(local,.24+i*.08,.72+i*.05));set(card,{opacity:String(lerp(.03,1,t)),transform:`translate3d(0,${lerp(62,0,t)}px,0) scale(${lerp(.91,1,t)}) rotateX(${lerp(8,0,t)}deg)`,filter:`blur(${lerp(6,0,t)}px)`});});}
function updateMentors(p){const local=sceneLocal(p,'mentors');const header=[...stage.querySelectorAll('.scene-mentors .master-scene-header > *')];const cards=[...stage.querySelectorAll('.master-mentor-card')];stagger(header,local,{x:-40,y:18,step:.08,start:.04,end:.48});cards.forEach((card,i)=>{const t=ease(range(local,.20+i*.08,.68+i*.055));const dir=i%2?-1:1;set(card,{opacity:String(lerp(.02,1,t)),transform:`translate3d(${dir*lerp(78,0,t)}px,${lerp(48,0,t)}px,0) scale(${lerp(.91,1,t)}) rotateY(${dir*lerp(6,0,t)}deg)`,filter:`blur(${lerp(5,0,t)}px)`});const img=card.querySelector('img');if(img)set(img,{transform:`scale(${lerp(1.15,1,t)})`});});}
function updateTeam(p){const local=sceneLocal(p,'team');const header=[...stage.querySelectorAll('.scene-team .master-scene-header > *')];const cards=[...stage.querySelectorAll('.master-team-card')];stagger(header,local,{x:-44,y:18,step:.08,start:.03,end:.5});cards.forEach((card,i)=>{const t=ease(range(local,.22+i*.11,.75+i*.06));const dir=i%2?1:-1;set(card,{opacity:String(lerp(.03,1,t)),transform:`translate3d(${dir*lerp(110,0,t)}px,${lerp(32,0,t)}px,0) scale(${lerp(.94,1,t)})`,filter:`blur(${lerp(5,0,t)}px)`});});}
function updateCreator(p){const local=sceneLocal(p,'creator');const visual=stage.querySelector('.master-creator-visual');const parts=[...stage.querySelectorAll('.master-creator-copy > *')];const chips=[...stage.querySelectorAll('.master-chip-row span')];const t=ease(range(local,.06,.7));set(visual,{opacity:String(lerp(.04,1,t)),transform:`translate3d(${lerp(-80,0,t)}px,${lerp(50,0,t)}px,0) rotate(${lerp(-5,0,t)}deg) scale(${lerp(.9,1,t)})`});const img=visual&&visual.querySelector('img');if(img)set(img,{transform:`scale(${lerp(1.15,1,t)}) translateY(${lerp(12,0,t)}px)`});stagger(parts.filter(el=>!el.classList.contains('master-chip-row')),local,{x:62,y:18,step:.07,start:.14,end:.64});stagger(chips,local,{y:18,scale:.82,step:.05,start:.46,end:.84});}
function updateTech(p){const local=sceneLocal(p,'tech');const header=[...stage.querySelectorAll('.scene-tech .master-scene-header > *')];const cards=[...stage.querySelectorAll('.master-tech-grid article')];stagger(header,local,{x:-42,y:20,step:.08,start:.03,end:.48});cards.forEach((card,i)=>{const t=ease(range(local,.23+i*.08,.72+i*.055));const dir=i%2?1:-1;set(card,{opacity:String(lerp(.03,1,t)),transform:`translate3d(${dir*lerp(52,0,t)}px,${lerp(64,0,t)}px,0) scale(${lerp(.92,1,t)})`,filter:`blur(${lerp(5,0,t)}px)`});});}
function updateFinal(p){const local=sceneLocal(p,'final');const copy=[...stage.querySelectorAll('.master-final-copy > *')];const rings=[...stage.querySelectorAll('.master-final-rings span')];stagger(copy,local,{y:40,scale:.94,step:.09,start:.05,end:.66,blur:5});rings.forEach((ring,i)=>{const t=easeIO(local);set(ring,{transform:`scale(${lerp(.65,1.28+i*.05,t)}) rotate(${lerp(-8+i*5,12+i*7,t)}deg)`,opacity:String(lerp(.12,.8-i*.14,t))});});}
function chapterFor(p){let index=0;chapters.forEach((c,i)=>{if(p>=c.at)index=i;});return {index,...chapters[index]};}
function update(){ticking=false;const p=progress();if(progressEl)progressEl.style.transform=`scaleX(${p})`;Object.keys(ranges).forEach(key=>showScene(key,p));updateIntro(p);updateVault(p);updatePurpose(p);updateMentors(p);updateTeam(p);updateCreator(p);updateTech(p);updateFinal(p);const c=chapterFor(p);if(counter)counter.textContent=c.label;dots.forEach((dot,i)=>dot.classList.toggle('is-active',i===c.index));}
function requestUpdate(){if(!ticking){ticking=true;requestAnimationFrame(update);}}
dots.forEach(dot=>dot.addEventListener('click',()=>{const target=Number(dot.dataset.masterJump||0);const top=window.scrollY+section.getBoundingClientRect().top;const span=Math.max(1,section.offsetHeight-window.innerHeight);window.scrollTo({top:top+span*clamp(target),behavior:'smooth'});}));
window.addEventListener('scroll',requestUpdate,{passive:true});window.addEventListener('resize',requestUpdate);update();
})();
