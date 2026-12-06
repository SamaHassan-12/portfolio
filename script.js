// scroll progress + glow
const bar=document.getElementById('bar'),glow=document.getElementById('glow');
addEventListener('scroll',()=>{bar.style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%'});
addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
// typing effect
const words=['Data Analyst','BI Dashboard Developer','AI & ML Enthusiast'],t=document.getElementById('typed');
let w=0,c=0,del=false;
(function type(){const s=words[w];t.textContent=s.slice(0,c);
if(!del&&c++===s.length){del=true;return setTimeout(type,1400)}
if(del&&--c===0){del=false;w=(w+1)%words.length}
setTimeout(type,del?40:90)})();
// reveal on scroll (staggered)
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
 const sibs=[...e.target.parentElement.children].filter(x=>x.classList.contains('rv'));
 e.target.style.transitionDelay=(sibs.indexOf(e.target)*0.12)+'s';
 e.target.classList.add('show');
 e.target.querySelectorAll('[data-c]').forEach(count);
 if(e.target.matches('[data-c]'))count(e.target);
 io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// counters
function count(el){if(el.dataset.done)return;el.dataset.done=1;
const to=+el.dataset.c,s=el.dataset.s||'',st=performance.now();
(function f(n){const p=Math.min((n-st)/1600,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+(p===1?s:'');if(p<1)requestAnimationFrame(f)})(st)}
// 3D tilt on project cards
document.querySelectorAll('.pc').forEach(c=>{
c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transition='border-color .3s';c.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`});
c.addEventListener('mouseleave',()=>{c.style.transition='transform .5s,border-color .3s';c.style.transform=''})});

// certificate lightbox
const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);
document.addEventListener('click',e=>{const f=e.target.closest('.cert');
if(f){const im=f.querySelector('img');if(im.naturalWidth){lb.querySelector('img').src=im.src;lb.classList.add('on')}}
else if(lb.classList.contains('on'))lb.classList.remove('on')});
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});