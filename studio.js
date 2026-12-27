(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const track=document.querySelector('.frames'), caption=document.querySelector('.controls span');
 const labels=['Głowica EpilStar · AI','Gabinet w Kętrzynie · AI','Wizualizacja gabinetu · AI','Julia, wirtualna ambasadorka · AI'];
 let current=0;
 track.onscroll=()=>{
 const index=Math.round(track.scrollLeft/track.clientWidth);
 if(index!==current && labels[index]){current=index;caption.textContent='0'+(index+1)+' / 04 · '+labels[index]}
 };
 document.querySelectorAll('.controls button').forEach((btn,i)=>btn.onclick=()=>track.scrollTo({left:track.clientWidth*((current+(i?1:3))%4),behavior:reduced.matches?'instant':'smooth'}));
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return;
 if(!reduced.matches)e.target.animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'});
 reveal.unobserve(e.target)
 }));
 document.querySelectorAll('.section-head,.light-card,.voucher-img').forEach(el=>reveal.observe(el))
})();
;(()=>{
const v=document.querySelector('.room video'), b=document.querySelector('#playroom');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let enabled=!motion.matches&&!navigator.connection?.saveData, visible=true;
function sync(){
 if(enabled&&visible&&!document.hidden) v.play().catch(()=>{if(v.error)b.hidden=true});
 else v.pause()
}
function label(){
 b.classList.toggle('running',!v.paused);
 b.setAttribute('aria-label',v.paused?'Odtwórz film':'Wstrzymaj film')
}
v.onplay=v.onpause=label;
b.onclick=()=>{enabled=v.paused;sync()};
motion.onchange=()=>{enabled=!motion.matches;sync()};
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(v)
})();
