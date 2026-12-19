const header=document.querySelector('.site-header');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide=document.querySelector('.wide-photo img');
let lastY=scrollY,ticking=false,navJump=false,navT;
function onScroll(){
  const y=scrollY;
  header.classList.toggle('scrolled',y>40);
  if(!drawer.classList.contains('open')&&!navJump) header.classList.toggle('hide',y>lastY&&y>400);
  lastY=y;
  if(wide&&!reduce){const r=wide.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const p=(r.top+r.height/2-innerHeight/2)/innerHeight;wide.style.transform='translate3d(0,'+(p*-5).toFixed(2)+'%,0)'}}
  ticking=false;
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
// stagger siblings in grids
document.querySelectorAll('.program,.features,.info').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--d',(i%4)*0.05+'s')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px 25% 0px'});
document.querySelectorAll('[data-reveal],[data-zoom]').forEach(el=>io.observe(el));
// menu/anchor jumps: show everything at once and keep the header visible
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{
  document.querySelectorAll('[data-reveal]').forEach(el=>el.classList.add('in'));
  header.classList.remove('hide');navJump=true;clearTimeout(navT);navT=setTimeout(endJump,3000);
}));
function endJump(){if(!navJump)return;navJump=false;lastY=scrollY;clearTimeout(navT)}
addEventListener('scrollend',()=>{if(navJump)endJump()});
if(location.hash) document.querySelectorAll('[data-reveal]').forEach(el=>el.classList.add('in'));
const drawer=document.getElementById('drawer'),openBtn=document.querySelector('.header-cta .burger');
const setMenu=o=>{drawer.classList.toggle('open',o);drawer.setAttribute('aria-hidden',!o);openBtn.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
openBtn.addEventListener('click',()=>setMenu(true));
drawer.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
