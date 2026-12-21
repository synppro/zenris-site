(()=>{
'use strict';
const photos={"agenda":{"title":"Programări pe echipamente","desc":"Calendarul zilei pentru RM, ecografie, CT și radiologie digitală. Culorile disting starea programării.","src":"../assets/imagini/agenda.webp"},"new":{"title":"Programare nouă","desc":"Recepția caută pacientul și parcurge biletul, serviciul, intervalul și confirmarea.","src":"../assets/imagini/new.webp"},"receptie":{"title":"Recepția și sala de așteptare","desc":"Lista pacienților, bugetul CNAS și acțiunile administrative pentru vizita selectată.","src":"../assets/imagini/receptie.webp"},"patient":{"title":"Dosarul pacientului","desc":"Investigațiile și medicii responsabili, cu acces la documente, cereri și rezultate.","src":"../assets/imagini/patient.webp"},"orders":{"title":"Cererile de examinare","desc":"Personalul din sală urmărește procedurile, prioritățile, ora programării și timpul de așteptare.","src":"../assets/imagini/orders.webp"},"wl":{"title":"Lista de lucru a radiologului","desc":"Filtre pentru urgențe, stadiul raportării, medicul alocat și timpul scurs.","src":"../assets/imagini/wl.webp"},"detail":{"title":"Contextul studiului","desc":"Examinarea selectată, documentele, termenul și accesul la imagini rămân lângă lista de lucru.","src":"../assets/imagini/detail.webp"},"kanban":{"title":"Repartizarea pe stări","desc":"În modul Kanban, studiile se grupează după stadiul raportării.","src":"../assets/imagini/kanban.webp"},"timeline":{"title":"Cronologia studiilor","desc":"Examinările ordonate în timp, cu modalitate, prioritate și stadiul raportării.","src":"../assets/imagini/timeline.webp"},"primary4":{"title":"ZenView · Reconstrucție multiplanară și 3D","desc":"Trei secțiuni ortogonale ale unui volum RM și reconstrucția tridimensională.","src":"../assets/imagini/primary4.webp"},"grid":{"title":"ZenView · Serii în paralel","desc":"Patru serii RM în aceeași fereastră, cu planuri și ponderații diferite.","src":"../assets/imagini/grid.webp"},"measure":{"title":"ZenView · Măsurători","desc":"Distanță și regiune de interes eliptică pe o secțiune sagitală.","src":"../assets/imagini/measure.webp"},"report":{"title":"Redactarea raportului","desc":"Editor cu salvare automată, documentele examinării, istoric, indicație și acces la ZenView.","src":"../assets/imagini/report.webp"},"templates":{"title":"Șabloanele medicului","desc":"Radiologul alege un șablon din lista proprie, direct în editor.","src":"../assets/imagini/templates.webp"},"notes":{"title":"ZenNotes în editorul de raport","desc":"Notițe de lucru private, cu selecție pentru inserare în raport sau pregătirea unei propuneri cu AI.","src":"../assets/imagini/notes.webp"},"dash":{"title":"Activitatea radiologului","desc":"Studii, ciorne, termene de raportare, solicitări de cosemnare și alerte.","src":"../assets/imagini/dash.webp"},"tele":{"title":"Coordonarea teleradiologiei","desc":"Cazurile fără alocare, termenele, capacitatea medicilor și grupurile de lucru.","src":"../assets/imagini/tele.webp"},"mobile":{"title":"ZenRIS pe telefon","desc":"Lista medicului cu priorități, modalități și ciorne.","src":"../assets/imagini/mobile.webp"},"portal":{"title":"Portalul pacientului","desc":"Rapoartele noi, programările viitoare și cronologia evenimentelor din cont.","src":"../assets/imagini/portal.webp"},"portalreports":{"title":"Rezultatele pacientului","desc":"Rapoarte finalizate, medicul semnatar și accesul la PDF.","src":"../assets/imagini/portalreports.webp"},"referrals":{"title":"Bilete și validări CNAS","desc":"Plafonul lunii, serviciile, starea validării în SIUI și semnarea cu cardul.","src":"../assets/imagini/referrals.webp"},"cnas":{"title":"Contracte și raportare CNAS","desc":"Contract, perioadă curentă, servicii, certificate și starea raportărilor recente.","src":"../assets/imagini/cnas.webp"},"billing":{"title":"Activitatea financiară","desc":"Servicii rămase de facturat, facturi restante, încasări și alerte contractuale.","src":"../assets/imagini/billing.webp"},"stats":{"title":"Activitatea pe segmente","desc":"Centralizatorul lunar pe medic și regiune examinată, cu volume, tarife și valori.","src":"../assets/imagini/stats.webp"},"doses":{"title":"Condica de doze","desc":"Modalitatea, echipamentul, unitățile și sursa valorilor înregistrate pentru fiecare examen.","src":"../assets/imagini/doses.webp"},"quality":{"title":"Evaluarea între colegi","desc":"Starea revizuirilor, concordanța și cazurile care necesită discuții.","src":"../assets/imagini/quality.webp"},"gateway":{"title":"Conexiunile locale DICOM","desc":"Echipamentele conectate prin gateway, starea conexiunii și ultima comunicare.","src":"../assets/imagini/gateway.webp"},"hl7":{"title":"Schimbul de mesaje HL7","desc":"Integrări configurate pentru cereri și rezultate, grupate pe instituție.","src":"../assets/imagini/hl7.webp"},"his":{"title":"Conectarea cu HIS","desc":"Exemplu de conectare EasyMedical, cu verificarea conexiunii și acces la cereri.","src":"../assets/imagini/his.webp"},"audit":{"title":"Jurnalul de audit","desc":"Operațiuni filtrabile după utilizator, acțiune, modul și moment.","src":"../assets/imagini/audit.webp"}}, keys=Object.keys(photos);
const $=(s,root=document)=>root.querySelector(s),all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const press=(el,on)=>el.setAttribute('aria-pressed',String(on));
const cycle=(i,n)=>((i%n)+n)%n;
const pad=i=>String(i).padStart(2,'0');

const nav=$('#local');
const sections=all('[data-nav]'),navLinks=all('a',nav);
let current;
function activeNav(){
 const mark=$('header').offsetHeight+Math.min(150,innerHeight*.21);
 const section=sections.filter(s=>s.getBoundingClientRect().top<=mark).pop()||sections[0];
 if(current===section.dataset.nav)return;
 current=section.dataset.nav;
 navLinks.forEach(link=>link.hash==='#'+current?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'));
}
activeNav();addEventListener('scroll',activeNav,{passive:true});addEventListener('resize',activeNav);
function swipe(el,move){
 let start;
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{if(!start||e.touches.length)return;const to=e.changedTouches[0],x=to.clientX-start.clientX,y=to.clientY-start.clientY;
 if(Math.abs(x)>58&&Math.abs(x)>Math.abs(y)*1.6)move(x<0?1:-1);start=null},{passive:true})
}
function keyboard(parent,items){
 parent.addEventListener('keydown',e=>{
 const i=items.indexOf(e.target);if(i===-1)return;
 let index=({ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:items.length-1})[e.key];if(index===undefined)return;
 e.preventDefault();const btn=items[cycle(index,items.length)];btn.focus();btn.click();
 })
}
for(const box of all('[data-carousel]')){
 const picks=all('[data-pick]',box),screen=$('.screen',box),img=$('img',screen);
 let now=0;
 function select(i){
 now=cycle(i,picks.length);const key=picks[now].dataset.pick,d=photos[key];
 picks.forEach((b,j)=>press(b,j===now));
 screen.dataset.open=key;screen.setAttribute('aria-label','Mărește captura · '+d.title);
 img.src=d.src;img.alt=d.desc;img.dataset.img=key;
 if($('.counter',box)){$('.counter b',box).textContent=pad(now+1);$('.caption',box).textContent=d.title}
 }
 picks.forEach((b,i)=>{b.setAttribute('aria-label',photos[b.dataset.pick].title);b.onclick=()=>select(i)});
 all('[data-move]',box).forEach(b=>b.onclick=()=>select(now+Number(b.dataset.move)));
 keyboard(box,picks);swipe(screen,n=>select(now+n))
}
const decks=all('.deck');
for(const deck of decks){
 const buttons=all('[data-pane]',deck),panels=all('.panel',deck);
 function select(i){buttons.forEach((b,j)=>press(b,i===j));panels.forEach((p,j)=>p.hidden=j!==i)}
 buttons.forEach((b,i)=>b.onclick=()=>select(i));
 keyboard(deck,buttons)
}
const selectModule={scheduling:'flow0',patient:'flow1',ehr:'flow1',order:'flow2',study:'flow3',nomenclature:'bridge2',document:'fold0',report:'fold0',ai:'fold1',quality:'qa1',radiation_dose:'qa2',workload:'office1',teleradiology:'office1',communication:'bridge4',copilot:'fold2',help_center:'flow0',siui:'office0',billing:'office2',fiscal:'bridge3',export:'qa0',local_gateway:'bridge0',hl7:'bridge1',his:'bridge2',his_elogin:'bridge2',his_easymedical:'bridge2'};
all('[data-code] a').forEach(link=>link.onclick=()=>{
 const preset=selectModule[link.closest('details').dataset.code];if(!preset)return;
 const i=Number(preset.slice(-1)),deck=preset.slice(0,-1);
 if(deck==='fold'){all('.folds details').forEach((el,j)=>el.open=j===i)}
 else $('.'+deck+' [data-pane="'+i+'"]').click();
});
const phases=all('.sequence button'),states=all('.diagram strong');
phases.forEach((btn,i)=>btn.onclick=()=>{
 phases.forEach((b,j)=>press(b,i===j));
 states.forEach((s,j)=>{const done=j===2?i===2:i>j;s.classList.toggle('ready',done);s.textContent=j===2?(done?'Disponibil':'În așteptare'):(done?'Semnat':'În lucru')});
 $('.diagram p').textContent=['Fiecare regiune are un autor desemnat. Ambele contribuții sunt în lucru.','Medicul A a semnat pentru torace. Raportul comun așteaptă semnătura pentru abdomen și pelvis.','Rapoartele semnate acoperă toate regiunile, fără suprapuneri. PDF-ul comun include ambele contribuții.'][i]
});keyboard($('.sequence'),phases);
const catalog=all('.catalog details'),groups=all('[data-cat]'),query=$('#query'),expand=$('#expand');
let category='Toate';
const norm=text=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const index=catalog.map(el=>norm([el.dataset.group,el.dataset.code,el.dataset.tags,...all("summary span,.modulemore p",el).map(n=>n.textContent)].join(' ')));
function expanded(){return catalog.every(el=>el.hidden||el.open)}
function showLabel(){expand.textContent=expanded()?'Restrânge toate':'Extinde toate'}
function filter(){
 const words=norm(query.value).split(' ');let count=0;
 catalog.forEach((el,i)=>{el.hidden=(category!=='Toate'&&el.dataset.group!==category)||!words.every(w=>index[i].includes(w));if(!el.hidden)count++});
 $('#found').textContent=count===1?'O funcție':count+(count>=20?' de funcții':' funcții');
 $('#none').hidden=count>0;expand.hidden=!count;showLabel();
}
groups.forEach(b=>b.onclick=()=>{category=b.dataset.cat;groups.forEach(g=>press(g,g===b));filter()});
catalog.forEach(el=>el.ontoggle=showLabel);
expand.onclick=()=>{const open=!expanded();catalog.forEach(el=>{if(!el.hidden)el.open=open});showLabel()};
query.oninput=filter;$('#reset').onclick=event=>{query.value='';groups[0].click();if(event.isTrusted)query.focus()};keyboard($('.cats'),groups);
const gallery=$('#gallery'),wall=$('#wall'),photo=$('#photo'),canvas=$('#canvas'),full=$('#full'),zoom=$('#zoom'),back=$('#backgrid');
let pos=-1,mag=false,wallPos=0;
function magnify(on){
 mag=on;press(zoom,on);zoom.setAttribute('aria-label',on?'Încadrează imaginea':'Mărește imaginea');
 canvas.classList.toggle('magnify',on);
 if(on){
 full.style.width=Math.max(full.naturalWidth,Math.min(canvas.clientWidth*1.6,full.naturalWidth*1.5))+'px';
 canvas.scrollLeft=(canvas.scrollWidth-canvas.clientWidth)/2;canvas.scrollTop=(canvas.scrollHeight-canvas.clientHeight)/2
 }else{full.style.width='';canvas.scrollTop=canvas.scrollLeft=0}
}
function display(key){
 if(!gallery.open){gallery.showModal();wallPos=0}
 if(!wall.hidden)wallPos=wall.scrollTop;
 wall.hidden=true;photo.hidden=false;zoom.hidden=false;back.disabled=false;
 pos=keys.indexOf(key);const data=photos[key];
 magnify(false);full.src=data.src;full.alt=data.desc;$('#phTitle').textContent=data.title;$('#phDesc').textContent=data.desc;
 $('#position').textContent=pad(pos+1)+' / '+keys.length;
}
function grid(){
 const fresh=!gallery.open;
 if(!wall.childElementCount)keys.forEach(key=>{
 const btn=document.createElement('button'),img=document.createElement('img');img.alt='';img.src=photos[key].src;
 btn.append(img,document.createTextNode(photos[key].title));
 btn.onclick=()=>{display(key);back.focus()};wall.append(btn)
 });
 photo.hidden=true;wall.hidden=false;zoom.hidden=true;back.disabled=true;$('#position').textContent=keys.length+' de capturi';
 if(fresh){gallery.showModal();wall.scrollTop=0;$('.close').focus()}else{wall.scrollTop=wallPos;wall.children[pos].focus()}
}
const step=n=>display(keys[cycle(pos+n,keys.length)]);
all('[data-gallery]').forEach(b=>b.onclick=grid);
all('[data-open]').forEach(b=>b.onclick=()=>{display(b.dataset.open);$('.close').focus()});
all('[data-step]').forEach(b=>b.onclick=()=>step(Number(b.dataset.step)));
back.onclick=grid;$('.close').onclick=()=>gallery.close();
zoom.onclick=full.onclick=()=>magnify(!mag);
gallery.onkeydown=e=>{if(photo.hidden||mag)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}};
swipe(canvas,n=>{if(!mag)step(n)});

let beforePrint=[];
addEventListener('beforeprint',()=>{beforePrint=all('main details:not([open])');beforePrint.forEach(d=>d.open=true)});
addEventListener('afterprint',()=>beforePrint.forEach(d=>d.open=false));
})();