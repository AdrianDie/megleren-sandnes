const topp=document.querySelector('.topp'),sirkel=document.querySelector('.sirkel'),meny=document.querySelector('.meny');
const rolig=matchMedia('(prefers-reduced-motion:reduce)').matches;
let venter=false;
function rull(){
  venter=false;
  topp.classList.toggle('rullet',scrollY>30);
  // dørene åpner seg videre når man ruller
  if(sirkel&&!rolig&&scrollY<innerHeight) sirkel.style.setProperty('--apning',(scrollY*.16).toFixed(1)+'px');
}
addEventListener('scroll',()=>{if(!venter){venter=true;requestAnimationFrame(rull)}},{passive:true});rull();
const aapne=document.querySelector('.topp .menyknapp'),lukke=document.querySelector('.meny .menyknapp');
function sett(o){
  meny.classList.toggle('apen',o);aapne.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';
  document.querySelectorAll('.topp,main,footer').forEach(e=>e.inert=o);
  if(o)lukke.focus();
}
aapne.addEventListener('click',()=>sett(true));
lukke.addEventListener('click',()=>{sett(false);aapne.focus()});
meny.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>sett(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&meny.classList.contains('apen')){sett(false);aapne.focus()}});
matchMedia('(min-width:1061px)').addEventListener('change',e=>{if(e.matches&&meny.classList.contains('apen'))sett(false)});
