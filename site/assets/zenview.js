(()=>{
'use strict';
const one = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const num = n => String(n).padStart(2, '0');
const sources = all('.source').map(img => ({src:img.src, title:img.dataset.title, alt:img.alt}));
const links = all('#local a');
function trackSection(){
  const y = one('header').offsetHeight + 90;
  let active = links.filter(a => one(a.hash).getBoundingClientRect().top <= y).pop() || links[0];
  if (innerHeight + scrollY >= document.documentElement.scrollHeight-3) active = links.at(-1);
  links.forEach(a => a === active ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',trackSection,{passive:true});
window.addEventListener('resize',trackSection);
trackSection();

const hero = one('#hero-img'), gallery = one('#gallery'), large = one('#large'), big = one('.big');
let slide = 0, selected = 0;
const highlights = [ [0,'MPR · 3D'],[7,'PET/RM'],[10,'MG'],[13,'CT'],[16,'Eco'],[17,'ECG']];
const preview=one('.preview-strip');
highlights.forEach(([index,label],i)=>{
  const button = document.createElement('button'), thumb = new Image();
  thumb.src = sources[index].src;
  thumb.alt = '';
  button.setAttribute('aria-label',sources[index].title);
  button.append(thumb,document.createTextNode(label));
  button.onclick = ()=>cycle(i-slide);
  preview.append(button);
});
function cycle(by){
  slide = (slide+by+highlights.length)%highlights.length;
  const index = highlights[slide][0];
  hero.src = sources[index].src;
  hero.alt = sources[index].alt;
  one('#num').textContent = num(slide+1);
  one('#caption').textContent = sources[index].title;
  one('#hero-open').dataset.open = index;
  all('.preview-strip button').forEach((el,i)=>el.setAttribute('aria-pressed',i===slide));
}
cycle(0);
let touchOrigin;
hero.addEventListener('touchstart',e=>{touchOrigin=e.touches.length===1?e.touches[0]:null},{passive:true});
hero.addEventListener('touchend',e=>{
  if(!touchOrigin||e.touches.length)return;
  const end=e.changedTouches[0], dx=end.clientX-touchOrigin.clientX;
  if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(touchOrigin.clientY-end.clientY)){
    if(e.cancelable)e.preventDefault();
    cycle(-Math.sign(dx));
  }
  touchOrigin=null;
},{passive:false});

const caseButtons=all('.tabs button'), variants=all('[data-shot]');
function setStudyPhoto(index){
  const item=sources[index];
  one('#study-img').src=item.src;
  one('#study-img').alt=item.alt;
  one('#study-caption').textContent=item.title;
  one('#case-link').dataset.open=one('#case-open').dataset.open=index;
  variants.forEach(b=>b.setAttribute('aria-pressed', Number(b.dataset.shot)===index));
}
caseButtons.forEach(button=>{
  button.onclick=()=>{
    caseButtons.forEach(b=>{
      b.setAttribute('aria-pressed',b===button);
      document.getElementById(b.getAttribute('aria-controls')).hidden=b!==button;
    });
    const first=one('.readings article:not([hidden]) [data-shot]');
    setStudyPhoto(first ? Number(first.dataset.shot) : 16);
  };
});
variants.forEach(b=>b.onclick=()=>setStudyPhoto(Number(b.dataset.shot)));
setStudyPhoto(7);
const tools = all('.tool button');
tools.forEach((button,index) => {
  button.onclick = () => {
    tools.forEach(b => b.setAttribute('aria-expanded', b===button));
    all('.tools-grid .example img').forEach((img,i) => img.style.display = i===index ? 'block' : 'none');
    one('#example-title').textContent = sources[index+1].title;
    one('#example-open').dataset.open = one('#example-link').dataset.open = index+1;
  };
});
document.documentElement.classList.add('js');

const zoom = one('#zoom');
function magnify(enabled){
  big.classList.toggle('enlarged',enabled);
  zoom.setAttribute('aria-pressed',enabled);
  zoom.setAttribute('aria-label',enabled?'Micșorează imaginea':'Mărește imaginea');
  big.scrollLeft = enabled ? (big.scrollWidth-big.clientWidth)/2 : 0;
  big.scrollTop = enabled ? (big.scrollHeight-big.clientHeight)/2 : 0;
}
function selectPhoto(n){
  selected = (n+sources.length)%sources.length;
  const item = sources[selected];
  large.src = item.src;
  large.alt = item.alt;
  large.classList.toggle('portrait',selected===6);
  one('#gal-number').textContent = num(selected+1)+' / '+num(sources.length);
  one('#gal-title').textContent = item.title;
  one('#gal-description').textContent=item.alt;
  const strip=one('.thumbs'), active=strip.children[selected];
  strip.scrollLeft=active.offsetLeft-(strip.clientWidth-active.offsetWidth)/2;
  all('.thumbs button').forEach((button,i)=> i===selected ? button.setAttribute('aria-current','true') : button.removeAttribute('aria-current'));
  magnify(false);
}
sources.forEach((item,i)=>{
  const button = document.createElement('button'), thumb = new Image();
  button.setAttribute('aria-label',item.title);
  thumb.loading="lazy";thumb.src = item.src;
  thumb.alt = '';
  button.append(thumb);
  button.onclick = () => selectPhoto(i);
  one('.thumbs').append(button);
});
all('[data-open]').forEach(button => button.onclick = () => {
  pause();
  gallery.showModal();
  selectPhoto(Number(button.dataset.open));
});
all('[data-move]').forEach(button => button.onclick = () => {
  const d = Number(button.dataset.move);
  if(gallery.open) selectPhoto(selected+d);
  else cycle(d);
});
one('#close').onclick = () => gallery.close();
zoom.onclick = () => magnify(!big.classList.contains('enlarged'));
document.addEventListener('keydown', e => {

  const dir = e.key==='ArrowRight' ? 1 : e.key==='ArrowLeft' ? -1 : 0;
  if(!dir) return;
  if(gallery.open){
    e.preventDefault();
    selectPhoto(selected+dir);
  }else if(one('.showcase').contains(e.target)){
    e.preventDefault();
    cycle(dir);
    if(preview.contains(e.target))preview.children[slide].focus();
  }
});
let start;
big.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return;
  start={x:e.clientX,y:e.clientY,left:big.scrollLeft,top:big.scrollTop};
  if(e.pointerType==='mouse')big.setPointerCapture(e.pointerId);
});
big.addEventListener('pointermove',e=>{
  if(!start||e.pointerType!=='mouse'||!big.classList.contains('enlarged'))return;
  big.scrollLeft = start.left+start.x-e.clientX;
  big.scrollTop = start.top+start.y-e.clientY;
});
big.addEventListener('pointercancel',()=>start=null);
big.addEventListener('pointerup',e=>{
  if(!start||!e.isPrimary)return;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;
  start=null;
  if(Math.abs(dx)+Math.abs(dy)<8)zoom.click();
  else if(!big.classList.contains('enlarged')&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))selectPhoto(selected-Math.sign(dx));
});
large.draggable=false;

const frame=one('#frame'), scrub=one('#scrub'), play=one('#play');
const series={"rm":["../../assets/imagini/rm-01.webp","../../assets/imagini/rm-02.webp","../../assets/imagini/rm-03.webp","../../assets/imagini/rm-04.webp","../../assets/imagini/rm-05.webp","../../assets/imagini/rm-06.webp","../../assets/imagini/rm-07.webp","../../assets/imagini/rm-08.webp","../../assets/imagini/rm-09.webp","../../assets/imagini/rm-10.webp","../../assets/imagini/rm-11.webp","../../assets/imagini/rm-12.webp","../../assets/imagini/rm-13.webp","../../assets/imagini/rm-14.webp","../../assets/imagini/rm-15.webp","../../assets/imagini/rm-16.webp","../../assets/imagini/rm-17.webp","../../assets/imagini/rm-18.webp","../../assets/imagini/rm-19.webp","../../assets/imagini/rm-20.webp","../../assets/imagini/rm-21.webp","../../assets/imagini/rm-22.webp","../../assets/imagini/rm-23.webp","../../assets/imagini/rm-24.webp","../../assets/imagini/rm-25.webp","../../assets/imagini/rm-26.webp",null,"../../assets/imagini/rm-28.webp","../../assets/imagini/rm-29.webp","../../assets/imagini/rm-30.webp","../../assets/imagini/rm-31.webp","../../assets/imagini/rm-32.webp","../../assets/imagini/rm-33.webp","../../assets/imagini/rm-34.webp","../../assets/imagini/rm-35.webp","../../assets/imagini/rm-36.webp","../../assets/imagini/rm-37.webp","../../assets/imagini/rm-38.webp","../../assets/imagini/rm-39.webp","../../assets/imagini/rm-40.webp","../../assets/imagini/rm-41.webp","../../assets/imagini/rm-42.webp","../../assets/imagini/rm-43.webp","../../assets/imagini/rm-44.webp","../../assets/imagini/rm-45.webp","../../assets/imagini/rm-46.webp","../../assets/imagini/rm-47.webp","../../assets/imagini/rm-48.webp","../../assets/imagini/rm-49.webp","../../assets/imagini/rm-50.webp","../../assets/imagini/rm-51.webp","../../assets/imagini/rm-52.webp","../../assets/imagini/rm-53.webp","../../assets/imagini/rm-54.webp","../../assets/imagini/rm-55.webp"],"us":["../../assets/imagini/eco-01.webp","../../assets/imagini/eco-02.webp","../../assets/imagini/eco-03.webp","../../assets/imagini/eco-04.webp","../../assets/imagini/eco-05.webp","../../assets/imagini/eco-06.webp","../../assets/imagini/eco-07.webp","../../assets/imagini/eco-08.webp","../../assets/imagini/eco-09.webp","../../assets/imagini/eco-10.webp","../../assets/imagini/eco-11.webp","../../assets/imagini/eco-12.webp","../../assets/imagini/eco-13.webp","../../assets/imagini/eco-14.webp","../../assets/imagini/eco-15.webp","../../assets/imagini/eco-16.webp","../../assets/imagini/eco-17.webp","../../assets/imagini/eco-18.webp","../../assets/imagini/eco-19.webp","../../assets/imagini/eco-20.webp"]};
series.rm[26]=frame.src;
const speed=one('#speed'), rates=[1,1.5,2,0.5];
let timer, current='rm', rate=0;
function showFrame(n){
  const frames=series[current];
  scrub.value=n;
  frame.src=frames[n-1];
  frame.alt=current==='rm'?'Secțiunea axială '+n+' din seria RM demonstrativă.':'Cadrul '+n+' din secvența ecografică sintetică.';
  one('#position').textContent=num(n)+' / '+frames.length;
  one('#prev').disabled=n===1;
  one('#next').disabled=n===frames.length;
}
function pause(){
  clearInterval(timer);
  timer=null;
  play.classList.remove('playing');
  play.setAttribute('aria-label','Redă seria');
}
function startPlayback(){
  if(+scrub.value===series[current].length)showFrame(1);
  play.classList.add('playing');
  play.setAttribute('aria-label','Oprește temporar redarea');
  timer=setInterval(()=>showFrame(+scrub.value%series[current].length+1),150/rates[rate]);
}
function switchSeries(id){
  pause();
  current=id;
  scrub.max=series[id].length;
  scrub.setAttribute('aria-label',id==='rm'?'Secțiune axială':'Cadru ecografic');
  all('[data-serie]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.serie===id));
  one('#cine-text').textContent=id==='rm' ?
    'Parcurge cele 55 de secțiuni axiale T1 ale atlasului cerebral. Trage cursorul pentru a te opri la nivelul dorit.' :
    'Urmărește cele 20 de cadre ale unei ecografii abdominale sintetice. Pune pauză și folosește săgețile pentru a compara două cadre succesive.';
  showFrame(id==='rm'?27:1);
}
all('[data-serie]').forEach(b=>b.onclick=()=>switchSeries(b.dataset.serie));
play.onclick=()=>timer?pause():startPlayback();
speed.onclick=()=>{
  rate=(rate+1)%rates.length;
  speed.textContent=String(rates[rate]).replace('.',',')+'×';
  speed.setAttribute('aria-label','Viteză de redare '+speed.textContent+'. Schimbă viteza');
  if(timer){pause();startPlayback()}
};
scrub.oninput=()=>{pause();showFrame(+scrub.value)};
one('#prev').onclick=()=>{pause();showFrame(+scrub.value-1)};
one('#next').onclick=()=>{pause();showFrame(+scrub.value+1)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting) pause()}).observe(one('.player'));
all('[data-play]').forEach(a=>a.onclick=()=>{switchSeries(a.dataset.play);startPlayback()});
showFrame(27);

const cadButton=one('#cad-toggle');
function cadView(enabled){
  const n=enabled ? 28 : 29;
  cadButton.setAttribute('aria-pressed',String(enabled));
  one('#cad-img').src=sources[n].src;
  one('#cad-img').alt=sources[n].alt;
  one('#cad-label').textContent=sources[n].title;
  one('#cad-open').dataset.open=one('#cad-link').dataset.open=n;
}
cadButton.onclick=()=>cadView(cadButton.getAttribute('aria-pressed')!=='true');
cadView(true);

const find=one('#find'), clearSearch=one('.erase'), entries=all('.catalog-grid details');
function normalizeWords(text){
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
}
const searchIndex=entries.map(e=>normalizeWords(e.textContent));
function searchCatalog(){
  const query=normalizeWords(find.value);
  const words=query.split(' ');
  let count=0;
  entries.forEach((entry,i)=>{
    const matches=words.every(word=>searchIndex[i].includes(word));
    entry.hidden=!matches;
    entry.open=!!query&&matches;
    if(matches)count++;
  });
  clearSearch.hidden=!find.value;
  one('#found').textContent=!query?'':count===0?'Nu am găsit acest termen. Încearcă „volum”, „coloană” sau „CAD”.':count===1?'Un rezultat':count+' rezultate';
  trackSection();
}
find.oninput=searchCatalog;
clearSearch.onclick=event=>{find.value='';searchCatalog();if(event.isTrusted)find.focus()};
find.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();clearSearch.click()}};
one('a[href="#catalog"]').onclick=()=>find.focus({preventScroll:true});
searchCatalog();
})();