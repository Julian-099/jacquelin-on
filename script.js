const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const hist=['welcome'];let seq=[];
function show(id){$$('.screen').forEach(s=>s.classList.toggle('on',s.id===id));clearSeq()}
function go(id){hist.push(id);show(id)}
function back(){if(hist.length>1)hist.pop();show(hist[hist.length-1])}
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
$$('[data-back]').forEach(b=>b.addEventListener('click',back));
/* corazones */
function hearts(x,y,n=14){for(let i=0;i<n;i++){const h=document.createElement('span');h.className='heart';h.textContent=['💖','💗','💕','🌷','🎀'][i%5];h.style.left=x+'px';h.style.top=y+'px';h.style.setProperty('--dx',(Math.random()*240-120)+'px');h.style.setProperty('--dy',(-60-Math.random()*200)+'px');h.style.setProperty('--s',(16+Math.random()*18)+'px');document.body.appendChild(h);setTimeout(()=>h.remove(),1600)}}
/* lazos flotantes (assets/lazos) */
const fl=$('#float');for(let i=0;i<16;i++){const im=new Image();im.src=`assets/lazos/lazo-${i%3+1}.svg`;im.alt='';im.style.cssText=`left:${Math.random()*95}%;--s:${28+Math.random()*34}px;--t:${12+Math.random()*12}s;--dl:${-Math.random()*20}s;--x:${Math.random()*80-40}px;--r:${Math.random()*80-40}deg`;fl.appendChild(im)}
for(let i=0;i<18;i++){const s=document.createElement('span');s.className='spark';s.textContent='✦';s.style.cssText=`left:${Math.random()*96}%;top:${Math.random()*96}%;font-size:${8+Math.random()*12}px;--t:${2+Math.random()*3}s;--dl:${-Math.random()*4}s`;fl.appendChild(s)}
/* tulipanes del ramo */
const cols=['#ff5d8f','#ffd23f','#b79cff','#ff7b54','#ffffff','#ff8fb1','#ff4d6d','#ffe27a','#9d8cff'];
const spots=[[160,170,1.5,0],[110,185,1.4,-18],[210,185,1.4,18],[72,215,1.3,-32],[248,215,1.3,32],[135,205,1.3,-8],[185,205,1.3,8],[160,225,1.2,0],[100,232,1.1,-22]];
$('#tulips').innerHTML=spots.map(([x,y,s,r],i)=>{const c=cols[i];return`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g class="tulip" style="--d:${i*.25}s;transform-box:fill-box;transform-origin:50% 100%"><path d="M0 0V80" stroke="#3fae6f" stroke-width="4"/><path d="M-15 2C-20-22-8-34 0-42 8-34 20-22 15 2Z" fill="${c}" stroke="#fff" stroke-width="1.5"/><path d="M0-42C-4-26-4-12 0 2C4-12 4-26 0-42Z" fill="#fff" opacity=".28"/></g></g>`}).join('');
const capy=$('#capy');capy.addEventListener('click',e=>{capy.classList.remove('bounce','wiggle');void capy.offsetWidth;capy.classList.add('bounce','wiggle');hearts(e.clientX,e.clientY)});
/* imágenes que faltan: aviso claro en vez de un ícono roto */
$$('img[data-need]').forEach(im=>im.addEventListener('error',()=>{const p=im.parentElement;p.classList.add('missing');p.textContent='Falta la imagen: '+im.dataset.need}));
/* historia de los cocodrilos (sin textos) dentro de 12/05/2022 */
const sc=$('#sc');let hb;
function clearSeq(){seq.forEach(clearTimeout);seq=[];clearInterval(hb);sc.className='sc s0'}
function later(f,ms){seq.push(setTimeout(f,ms))}
function rain(n){const r=sc.getBoundingClientRect();hearts(r.left+r.width*(.25+Math.random()*.5),r.top+r.height*(.2+Math.random()*.4),n)}
function playStory(){clearSeq();later(()=>sc.className='sc s1',150);later(()=>sc.className='sc s2',3800);
 later(()=>{sc.className='sc s3';rain(16);hb=setInterval(()=>rain(2),700)},7000);later(()=>clearInterval(hb),14000)}
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&sc.className==='sc s0')playStory();else if(!e.isIntersecting)clearSeq()}),{threshold:.55}).observe($('#story'));
$('#story').addEventListener('click',playStory);
/* corazones sueltos en la bienvenida */
setInterval(()=>{if($('#welcome').classList.contains('on'))hearts(Math.random()*innerWidth,innerHeight*.9,1)},1800);
