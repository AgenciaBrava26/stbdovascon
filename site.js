const nav=document.getElementById('nav');
const onScroll=()=>nav.classList.toggle('solid',scrollY>60);onScroll();addEventListener('scroll',onScroll,{passive:true});

const fmt=(v,dec)=>dec?v.toFixed(1).replace('.',','):Math.round(v).toString();
const conta=el=>{const alvo=parseFloat(el.dataset.conta),dec=el.dataset.conta.includes('.'),suf=el.dataset.suf||'';const t0=performance.now();const passo=t=>{const p=Math.min(1,(t-t0)/1200),e=1-Math.pow(1-p,3);el.textContent=fmt(alvo*e,dec)+suf;if(p<1)requestAnimationFrame(passo)};requestAnimationFrame(passo)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');e.target.querySelectorAll('[data-conta]').forEach(conta);io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const para=new URLSearchParams(location.search).get('para');
const paraEl=document.getElementById('para');
if(para&&paraEl){paraEl.textContent='Preparado para '+para.replace(/[-_]+/g,' ');paraEl.classList.add('on')}
if(para){document.querySelectorAll('a[href^="mundo.html"],a[href^="index.html"]').forEach(a=>{const u=new URL(a.getAttribute('href'),location.href);u.searchParams.set('para',para);a.href=u.pathname.split('/').pop()+u.search+u.hash})}

function confete(){const cores=['#4BD298','#00003A','#2E2EB8','#FFC800','#ffffff','#7BE3B6'];for(let n=0;n<28;n++){const c=document.createElement('i');c.className='confete';c.style.left=Math.random()*100+'vw';c.style.background=cores[n%cores.length];c.style.animationDelay=(Math.random()*.4)+'s';c.style.animationDuration=(1.2+Math.random()*.9)+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),2600)}}

// menu do celular
const burger=document.getElementById('burger');
if(burger){burger.addEventListener('click',()=>{const ab=nav.classList.toggle('aberto');burger.setAttribute('aria-expanded',ab)});
 document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('aberto');burger.setAttribute('aria-expanded','false')}))}

// dica de deslizar nos carrosséis do celular
document.querySelectorAll('.deslize').forEach(el=>{const d=document.createElement('p');d.className='dica-deslize';d.textContent='Arraste para o lado';el.after(d)});
