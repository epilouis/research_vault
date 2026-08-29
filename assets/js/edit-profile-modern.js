(function(){
'use strict';
const root=document.documentElement;
const config=window.RVEditProfile||{};
const form=document.getElementById('editProfileForm');
const themeToggle=document.getElementById('editThemeToggle');
const save=document.getElementById('saveProfile');
const unsaved=document.getElementById('unsavedState');
const upload=document.getElementById('profilePicInput');
const zone=document.getElementById('uploadZone');
const fileName=document.getElementById('fileName');
const remove=document.getElementById('removePhoto');
const previewImage=document.getElementById('photoPreviewImage');
const previewFallback=document.getElementById('photoPreviewFallback');
const heroImage=document.getElementById('profileImage');
const heroFallback=document.getElementById('profileFallback');
let dirty=false,submitting=false;

function theme(){return root.getAttribute('data-theme')==='dark'?'dark':'light'}
function paintTheme(){if(themeToggle)themeToggle.innerHTML=theme()==='dark'?'<i class="fa-solid fa-sun"></i>':'<i class="fa-solid fa-moon"></i>'}
paintTheme();
if(themeToggle)themeToggle.addEventListener('click',()=>{const next=theme()==='dark'?'light':'dark';root.setAttribute('data-theme',next);localStorage.setItem('theme',next);paintTheme()});

function markDirty(){if(submitting)return;dirty=true;if(unsaved){unsaved.classList.add('is-dirty');unsaved.innerHTML='<span></span> Unsaved changes';}}
if(form){form.querySelectorAll('input').forEach(input=>input.addEventListener(input.type==='file'?'change':'input',markDirty));form.querySelectorAll('input[type="checkbox"]').forEach(input=>input.addEventListener('change',markDirty));}

function setFallback(){if(previewImage){previewImage.hidden=true;previewImage.removeAttribute('src')}if(!previewFallback&&document.getElementById('photoPreview')){const span=document.createElement('span');span.id='photoPreviewFallback';span.textContent=config.initials||'RV';document.getElementById('photoPreview').prepend(span)}else if(previewFallback){previewFallback.hidden=false}if(heroImage){heroImage.hidden=true;heroImage.removeAttribute('src')}if(heroFallback)heroFallback.hidden=false;}
function showPreview(file){if(!file)return;if(!file.type.startsWith('image/')){if(fileName)fileName.textContent='Choose a JPG, PNG, GIF, or WebP image';return}if(file.size>5*1024*1024){if(fileName)fileName.textContent='That image is larger than 5 MB';return}const reader=new FileReader();reader.onload=()=>{if(previewImage){previewImage.src=String(reader.result);previewImage.hidden=false}const pf=document.getElementById('photoPreviewFallback');if(pf)pf.hidden=true;if(heroImage){heroImage.src=String(reader.result);heroImage.hidden=false}if(heroFallback)heroFallback.hidden=true};reader.readAsDataURL(file);if(fileName)fileName.textContent=file.name;if(remove)remove.checked=false;markDirty();}
if(upload)upload.addEventListener('change',()=>showPreview(upload.files&&upload.files[0]));
if(zone){['dragenter','dragover'].forEach(evt=>zone.addEventListener(evt,e=>{e.preventDefault();zone.classList.add('is-dragging')}));['dragleave','drop'].forEach(evt=>zone.addEventListener(evt,e=>{e.preventDefault();zone.classList.remove('is-dragging')}));zone.addEventListener('drop',e=>{const file=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];if(!file||!upload)return;try{const dt=new DataTransfer();dt.items.add(file);upload.files=dt.files}catch(_){}showPreview(file)});}
if(remove)remove.addEventListener('change',()=>{if(remove.checked){if(upload)upload.value='';if(fileName)fileName.textContent='Current photo will be removed';setFallback();}markDirty();});

document.querySelectorAll('.ep-password-toggle').forEach(btn=>btn.addEventListener('click',()=>{const input=document.getElementById(btn.dataset.target||'');if(!input)return;const showing=input.type==='text';input.type=showing?'password':'text';btn.innerHTML=showing?'<i class="fa-regular fa-eye"></i>':'<i class="fa-regular fa-eye-slash"></i>';btn.setAttribute('aria-label',showing?'Show password':'Hide password')}));

const newPassword=document.getElementById('newPassword');
const strength=document.getElementById('passwordStrength');
if(newPassword&&strength){const bar=strength.querySelector('i'),label=strength.querySelector('small');newPassword.addEventListener('input',()=>{const value=newPassword.value;if(!value){bar.style.width='0';bar.style.background='var(--ep-red)';label.textContent='Strength appears as you type';return}let score=0;if(value.length>=8)score++;if(value.length>=12)score++;if(/[a-z]/.test(value)&&/[A-Z]/.test(value))score++;if(/\d/.test(value))score++;if(/[^A-Za-z0-9]/.test(value))score++;const pct=Math.min(100,Math.max(20,score*20));bar.style.width=pct+'%';if(score<=1){bar.style.background='var(--ep-red)';label.textContent='Weak'}else if(score<=3){bar.style.background='var(--ep-gold)';label.textContent='Good'}else{bar.style.background='var(--ep-green)';label.textContent='Strong'}})}

if(form)form.addEventListener('submit',e=>{if(!form.checkValidity()){e.preventDefault();form.reportValidity();return}submitting=true;dirty=false;if(save){save.classList.add('is-loading');save.disabled=true;save.innerHTML='<i class="fa-solid fa-circle-notch"></i><span>Saving...</span>'}});
window.addEventListener('beforeunload',e=>{if(dirty&&!submitting){e.preventDefault();e.returnValue=''}});

if(config.hasErrors){const errors=document.getElementById('profileErrors');if(errors)setTimeout(()=>errors.scrollIntoView({behavior:'smooth',block:'center'}),80)}
if(config.success){dirty=false;if(unsaved){unsaved.classList.remove('is-dirty');unsaved.innerHTML='<span></span> Saved';}}
})();
