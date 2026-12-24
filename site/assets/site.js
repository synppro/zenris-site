(()=>{
'use strict';
const q=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>Array.from(r.querySelectorAll(s));
const base=document.body.dataset.base,local=location.protocol==='file:';
const url=path=>local?path.replace(/\/(?=[?#]|$)/,'/index.html'):path;
if(local)all('a[href]').forEach(a=>{let href=a.getAttribute('href');if(href.startsWith('.'))a.setAttribute('href',url(href))});
const on=(el,state)=>el.setAttribute('aria-pressed',String(state));
const menu=q('#hamb'),nav=q('#global'),finder=q('#finder'),input=q('#site-q'),list=q('#matches');
function menuToggle(open){
 nav.classList.toggle('expanded',open);menu.setAttribute('aria-expanded',String(open))
}
menu.onclick=()=>menuToggle(!nav.classList.contains('expanded'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))menuToggle(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('.shell'))menuToggle(false)});
const index=[["Blog de radiologie","ZenRIS · Articole și ghiduri","blog/","arhivă știri CNAS DocMed"],["ZenRIS","ZenMD · Sistem informatic de radiologie","","ris"],["ZenView · Imagini DICOM în ZenRIS","ZenRIS · Viewer intern","zenview/","viewer dicom"],["Programări","ZenRIS · Vizită","#modul-scheduling","Calendar pe aparat, intervale disponibile, pacienți fără programare și listă de așteptare. calendar walk-in resurse"],["Pacienți","ZenRIS · Vizită","#modul-patient","Căutare, identificatori, contacte, asigurări și administrarea fișei. mrn cnp duplicat"],["Dosar electronic","ZenRIS · Vizită","#modul-ehr","Istoricul cererilor, examinărilor, rapoartelor și documentelor pacientului. istoric timeline EHR"],["Cereri de examinare","ZenRIS · Vizită","#modul-order","Urmărirea cererii de la înregistrare până la intrarea în sală. accession number tehnician sală"],["Nomenclatoare","ZenRIS · Vizită","#modul-nomenclature","Cataloage de proceduri, coduri și date de referință. catalog servicii codificare"],["Documente","ZenRIS · Vizită","#modul-document","Bilete, consimțăminte, documente medicale și atașamente. upload pdf scanare"],["Studii imagistice","ZenRIS · Diagnostic","#modul-study","Listă de lucru, prioritizare, asocierea imaginilor și reconciliere. worklist dicom pacs TAT"],["Vizualizare DICOM în ZenRIS","ZenRIS · Diagnostic","#modul-viewer","ZenView este viewerul intern al ZenRIS. MPR 3D imagini viewer"],["Raport medical","ZenRIS · Diagnostic","#modul-report","Șabloane, versiuni, semnare, cosemnare și rezultate pe segmente. addendum PDF semnătură ZenNotes"],["Asistență la redactare","ZenRIS · Diagnostic","#modul-ai","Dictare și propuneri de text din notițele medicului. AI inteligență artificială voce transcriere"],["Controlul calității","ZenRIS · Diagnostic","#modul-quality","Revizuiri independente, discrepanțe și urmărirea acțiunilor. peer review QA"],["Doze de radiații","ZenRIS · Diagnostic","#modul-radiation_dose","Registru filtrabil și tipăribil cu sursa valorii și unitatea de măsură. RDSR expunere"],["Distribuirea cazurilor","ZenRIS · Echipă","#modul-workload","Reguli de asignare în funcție de disponibilitate, specialitate și încărcare. gărzi gardă alocare"],["Teleradiologie","ZenRIS · Echipă","#modul-teleradiology","Parteneri, grupuri de medici, alocare pe segmente și termene de raportare. TAT SLA webhook pool"],["Comunicare","ZenRIS · Echipă","#modul-communication","Notificări, șabloane, reguli de livrare și escaladări. SMSLink SMTP email Microsoft 365 push"],["Portal pacient","ZenRIS · Echipă","#modul-portal","Programări, rapoarte, imagini, documente, mesaje și consimțăminte. pacienți partajare PDF ZIP"],["Copilot","ZenRIS · Echipă","#modul-copilot","Căutări și acțiuni asistate în limita drepturilor utilizatorului. AI căutare"],["Centru de ajutor","ZenRIS · Echipă","#modul-help_center","Îndrumare contextuală pentru ecranul în care lucrează utilizatorul. ajutor ghid"],["CNAS și SIUI","ZenRIS · Financiar","#modul-siui","Bilete de trimitere, card CEAS, plafoane, validări și raportări. PIAS ZenAgent card CAS asigurat decontare"],["Facturare și activitate","ZenRIS · Financiar","#modul-billing","Contracte, tarife, casierie, încasări și centralizatoare. facturi proforme centralizator gărzi"],["Fiscalizare","ZenRIS · Financiar","#modul-fiscal","Fluxuri pentru bonuri și facturare electronică în România. ANAF eFactura SPV UBL"],["Exporturi și istoric","ZenRIS · Financiar","#modul-export","Generarea și urmărirea exporturilor autorizate. PDF Excel XLSX CSV XML"],["ZenGateway","ZenRIS · Conectivitate","#modul-local_gateway","Legătura dintre aparatele DICOM din clinică și sistemul central. MWL PACS HTTPS"],["Mesagerie HL7","ZenRIS · Conectivitate","#modul-hl7","Schimb de cereri și rezultate prin mesaje HL7 v2. MLLP ORM ORU ACK"],["Integrare HIS","ZenRIS · Conectivitate","#modul-his","Legătura cu sistemul informatic al spitalului. spital extern"],["Conector eLogin","ZenRIS · Conectivitate","#modul-his_elogin","Preluarea solicitărilor și trimiterea rezultatelor către eLogin. HIS MWL"],["Conector EasyMedical","ZenRIS · Conectivitate","#modul-his_easymedical","Cereri de imagistică, documente și finalizarea solicitărilor în EasyMedical. HIS atașamente"],["Flux clinic","ZenRIS · Prezentare","#flux",""],["ZenView","ZenRIS · Prezentare","#zenview",""],["Raportare","ZenRIS · Prezentare","#raportare",""],["Operare","ZenRIS · Prezentare","#operare",""],["Integrări","ZenRIS · Prezentare","#integrari",""],["Securitate","ZenRIS · Prezentare","#siguranta",""],["Catalog","ZenRIS · Prezentare","#module",""],["Ortopedie și coloană","ZenRIS · ZenView · Instrumente","zenview/#instrument-1","Pentru coloană ai unghiul Cobb, unghiul vertebral și etichetarea vertebrelor. Pentru membre poți alege goniometria, distanța TT–TG, unghiurile pentru osteotomia tibială înaltă (HTO), diferența de înălțime și instrumentul pentru picior plat. Vezi meniul de măsurători"],["Contururi, arii și volume","ZenRIS · ZenView · Instrumente","zenview/#instrument-2","Măsori distanțe și unghiuri sau urmărești un contur cu o polilinie, un poligon închis ori un desen liber. Elipsa și dreptunghiul delimitează regiuni de interes (ROI). Poți citi aria, intensitatea și, pentru CT, valorile în unități Hounsfield. Ai instrumente pentru volum, calibrare, text și săgeți. Vezi statisticile ROI din CT"],["Cardiologie și ecocardiografie","ZenRIS · ZenView · Instrumente","zenview/#instrument-3","Pe imagini compatibile poți măsura raportul cardiotoracic (CTR), marca o regiune miocardică sau urmări curba timp–intensitate. Instrumentul Cardiac Volume estimează volumul pe baza conturului și a unei axe, împărțind forma în 20 de segmente. Pentru acest instrument nu este confirmată metoda Simpson biplană. Vezi instrumentul Cardiac Volume"],["ECG, intervale și frecvență cardiacă","ZenRIS · ZenView · Instrumente","zenview/#instrument-4","Poți măsura amplitudinea în mV, durata în secunde, frecvența cardiacă în bătăi pe minut și axa QRS. La plasarea reperelor pentru QT, viewerul afișează RR, QT și QTc. Corecția QT folosește formula Bazett. Pentru comparație așezi alături două trasee cu aceeași viteză și aceeași sensibilitate. Vezi reperele RR, QT și QTc"],["Filtre și imprimare ECG","ZenRIS · ZenView · Instrumente","zenview/#instrument-5","Reglezi viteza traseului, sensibilitatea și dispunerea derivațiilor. Pentru semnalul din exemplu, eșantionat la 500 Hz, meniul oferă filtre de 20, 40, 100, 150 și 250 Hz. Comanda ECG Print pregătește traseul pentru imprimare. Setările includ grila, calitatea și formatul datei și orei. Vezi meniul de imprimare"],["MPR curbat, oblic și dentar","ZenRIS · ZenView · Instrumente","zenview/#instrument-6","În reconstrucția curbată (CPR sau Curved MPR) trasezi o linie prin mai multe puncte pe o secțiune și închei cu dublu clic. ZenView desfășoară structurile de pe traseu în alt panou. Pentru un plan înclinat folosești MPR oblic, iar pentru arcada dentară ai modul Dental MPR. Vezi traseul și reconstrucția CPR"],["Fuziune PET, CT și RM","ZenRIS · ZenView · Instrumente","zenview/#instrument-7","Păstrezi imaginea anatomică de referință și alegi paleta de culori pentru seria suprapusă. Suprapunerea necesită serii cu geometrie compatibilă. În această configurație, comanda Fusion acceptă CT, RM și PET (PT). Seriile NM nu sunt incluse în selecția de fuziune. Vezi exemplul PET/RM simulat"],["Serii dinamice și construcție 4D","ZenRIS · ZenView · Instrumente","zenview/#instrument-8","Pentru achiziții compatibile, cu mai multe faze temporale, meniul 4D Tools oferă comenzi pentru construirea seriei și afișarea cursorului temporal. Acesta permite parcurgerea fazelor. Captura prezintă comenzile, pe două serii statice. Vezi opțiunile 4D"],["Chirurgie, endoscopie și video","ZenRIS · ZenView · Instrumente","zenview/#instrument-9","Pentru o înregistrare operatorie sau endoscopică arhivată ca video DICOM, selectezi seria video din studiu. Redarea depinde de formatul fișierului și de codecurile acceptate de browser. Secvențele multiframe de ecografie se parcurg separat, cu funcția Cine. Vezi un exemplu multiframe"],["Oftalmologie","ZenRIS · ZenView · Instrumente","zenview/#instrument-10","Pentru obiecte DICOM oftalmologice compatibile, ZenView citește datele de keratometrie, lungimea axială și informațiile despre puterea lentilei intraoculare. Valorile și lateralitatea provin din datele transmise de aparat."],["Anatomie patologică digitală","ZenRIS · ZenView · Instrumente","zenview/#instrument-11","O lamă digitalizată în format DICOM WSI (Whole Slide Imaging) poate conține mai multe niveluri de mărire. La navigare, viewerul solicită fragmentele corespunzătoare regiunii și nivelului ales. Sunt necesare obiecte WSI compatibile în arhivă."],["Grile și montaj de secțiuni","ZenRIS · ZenView · Instrumente","zenview/#instrument-12","Multi image afișează mai multe secțiuni ale aceleiași serii, de exemplu șase imagini într-o grilă 2 × 3. Overview oferă dispuneri până la 4 × 4. Modul separat Montage pentru compunerea unei imagini noi nu este activ în bara de instrumente curentă. Vezi cele șase secțiuni RM"],["Protocoale și sincronizare","ZenRIS · ZenView · Instrumente","zenview/#instrument-13","Protocolul de afișare (Hanging Protocol) stabilește dispunerea seriilor la deschiderea studiului. Poți schimba protocolul, lega derularea seriilor compatibile și sincroniza contrastul, paleta de culori, deplasarea sau zoomul. Pentru secvențe multiframe poți sincroniza și redarea. Vezi opțiunile de sincronizare"],["Spațiu de lucru și monitoare","ZenRIS · ZenView · Instrumente","zenview/#instrument-14","În meniul Hanging Protocol poți reține contrastul, mărirea și poziția imaginii. Cu Save workspace state salvezi dispunerea pentru a relua studiul. Configurarea protocoalelor comune revine administratorului autorizat. Poți deschide imaginile pe un monitor și raportul ZenRIS pe altul. Vezi salvarea spațiului de lucru"],["Documente DICOM și non-DICOM","ZenRIS · ZenView · Instrumente","zenview/#instrument-15","Etichetele DICOM descriu achiziția. În lista seriilor poți găsi rapoarte structurate SR, PDF-uri încapsulate și imagini Secondary Capture. Viewerul poate citi și conținut non-DICOM asociat studiului, cum ar fi documente sau materiale video compatibile puse la dispoziție de arhivă. Vezi radiografia și PDF-ul"],["Imagini-cheie și stări de prezentare","ZenRIS · ZenView · Instrumente","zenview/#instrument-16","O selecție de imagini-cheie (Key Object Selection sau KOS) face trimitere la cadrele relevante. O stare de prezentare în tonuri de gri (GSPS) poate descrie afișarea și adnotările. ZenView citește obiectele compatibile existente în PACS. Salvarea altor selecții și stări în PACS este dezactivată în acest flux."],["Segmentări și suprapuneri DICOM","ZenRIS · ZenView · Instrumente","zenview/#instrument-17","Un contur ROI desenat pentru măsurare rămâne în sesiune. Pentru rezultate existente în PACS, ZenView poate citi obiecte de segmentare DICOM SEG, contururi RTSTRUCT și suprapuneri grafice DICOM Overlay compatibile. Crearea și salvarea segmentărilor 2D sau 3D în PACS sunt dezactivate. Vezi un exemplu de măsurare ROI"],["Mamografie, CAD și rezultate AI","ZenRIS · ZenView · Instrumente","zenview/#instrument-18","Marcajele de pe mamografii provin dintr-un raport Mammography CAD SR asociat proiecțiilor. Rezultatele unei analize externe pot fi consultate când sunt furnizate în formate compatibile, de exemplu SR, PDF sau Secondary Capture. Interpretarea rămâne la medic. Acest flux nu oferă editarea și retrimiterea către un algoritm AI în timp real. Vezi marcajele demonstrative"],["Specialități","ZenRIS · ZenView · Prezentare","zenview/#specialitati",""],["Instrumente","ZenRIS · ZenView · Prezentare","zenview/#functii",""],["Cine","ZenRIS · ZenView · Prezentare","zenview/#serie",""],["CAD","ZenRIS · ZenView · Prezentare","zenview/#cad",""],["Flux ZenRIS","ZenRIS · ZenView · Prezentare","zenview/#flux",""],["Întrebări","ZenRIS · ZenView · Prezentare","zenview/#intrebari",""],["Spații de lucru pentru echipă","ZenRIS","solutii/#echipa","recepție tehnician radiolog coordonator management"],["Întrebări frecvente despre ZenRIS","ZenRIS","solutii/#intrebari","PACS instalare clinici acces"],["Centre de imagistică","ZenRIS · În practică","solutii/#centre","Un pacient sună pentru o examinare RM. Recepția alege aparatul și durata potrivită, verifică biletul sau tariful și urmărește vizita până la eliberarea rezultatului."],["Spitale","ZenRIS · În practică","solutii/#spitale","Secția trimite cererea prin sistemul spitalului. ZenRIS o pune la dispoziția echipei de radiologie și, după semnare, poate întoarce raportul către sistemul sursă."],["Rețele de clinici","ZenRIS · În practică","solutii/#retele","Echipele locale își gestionează resursele și pacienții. Conducerea urmărește activitatea pe instituții, iar medicii consultă cazurile pentru care au primit drepturi."],["Teleradiologie","ZenRIS · În practică","solutii/#teleradiologie","Un centru partener trimite studiul și documentele. Coordonatorul vede ce examinări așteaptă un medic, cum este distribuită activitatea și care sunt cazurile aproape de termen."],["ZenRIS în practică","ZenRIS · Fluxuri","solutii/","exemple spitale"],["Turul interactiv al unei examinări RM","ZenRIS · Demonstrație","tur/","tur ghidat"],["Contact ZenMD","ZenMD","contact/","e-mail prezentare ofertă preț"]];
const norm=v=>v.normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const data=index.map(([title,area,to,words])=>({title,area,to,t:norm(title),info:norm(title+' '+area+' '+words)}));
function find(){
 const text=norm(input.value),ws=text.split(' '),items=text?data.filter(row=>ws.every(w=>row.info.includes(w))).sort((a,b)=>Number(b.t.startsWith(text))-Number(a.t.startsWith(text))||Number(b.t.includes(text))-Number(a.t.includes(text))):['','zenview/','tur/','solutii/','contact/'].map(path=>data.find(x=>x.to===path)).filter(Boolean);
 q('#match-count').textContent=!text?'Acces rapid':!items.length?'Nu am găsit rezultate. Încearcă „DICOM”, „CNAS” sau „raport”.':items.length===1?'Un rezultat':items.length+' rezultate';
 list.replaceChildren();list.scrollTop=0;
 for(const {title,area,to} of items){
 const a=document.createElement('a'),b=document.createElement('small');a.textContent=title;b.textContent=area;a.append(b);
 a.href=to.startsWith('https://')?to:url(base+to);a.onclick=()=>{finder.close();if(a.pathname===location.pathname&&a.hash===location.hash)requestAnimationFrame(deepLink)};list.append(a);
 }
}
function dialogShow(){if(q('dialog[open]'))return;input.value='';find();finder.showModal();input.focus()}
q('#sOpen').onclick=dialogShow;q('#sClose').onclick=()=>finder.close();
input.oninput=find;
finder.addEventListener('keydown',e=>{
 const current=all('a',list).indexOf(document.activeElement);
 if(e.key==='Enter'&&document.activeElement===input){e.preventDefault();q('a',list)?.click()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();const i=current+(e.key==='ArrowDown'?1:-1);if(i<0)input.focus();else list.children[i]?.focus();
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('expanded')){menuToggle(false);menu.focus()}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();dialogShow()}
});
all('dialog').forEach(d=>d.addEventListener('click',e=>{
 if(e.target!==d)return;const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()
}));
function keys(buttons){
 buttons.forEach((b,i)=>b.onkeydown=e=>{
  const n=({Home:0,End:buttons.length-1,ArrowRight:i+1,ArrowLeft:i-1})[e.key];if(n===undefined)return;
  e.preventDefault();const next=buttons[(n+buttons.length)%buttons.length];next.focus();next.click()
 });
}
const roles=all('[data-idx]');
roles.forEach((b,i)=>b.onclick=()=>{roles.forEach((t,j)=>on(t,i===j));all('.role-view').forEach((v,j)=>v.hidden=j!==i)});
keys(roles);
const slice=q('#slice');
if(slice){
 const range=q('#cine'),btn=q('#slices');let timer;
 function paint(n){
  range.value=n;slice.src=base+'assets/imagini/rm-'+String(n).padStart(2,'0')+'.webp';slice.alt='Secțiunea '+n+' din seria RM demonstrativă';q('#slice-number').textContent=String(n).padStart(2,'0')+' / 55'
 }
 function pause(){clearInterval(timer);timer=null;on(btn,false);btn.setAttribute('aria-label','Redă secvența RM')}
 btn.onclick=()=>{if(timer)return pause();on(btn,true);btn.setAttribute('aria-label','Pauză');timer=setInterval(()=>paint(Number(range.value)%55+1),168)};
 range.oninput=()=>{pause();paint(Number(range.value))};
 new IntersectionObserver(([s])=>{if(!s.isIntersecting)pause()}).observe(slice);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
}
const modal=q('#lightbox');
if(modal){
 const photo=q('img',modal),stage=q('figure',modal),more=q('#enlarge-more');
 function zoom(on){modal.classList.toggle('zoomed',on);more.setAttribute('aria-pressed',String(on));photo.style.setProperty('--zoom',Math.max(photo.naturalWidth,innerWidth*1.55)+'px');stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2}
 function display(img){
  photo.src=img.src;photo.alt=img.alt;q('p',modal).textContent=img.alt;
  if(!modal.open)modal.showModal();
  zoom(false)
 }
 all('[data-enlarge]').forEach(b=>b.onclick=()=>display(q('img',b)));
 more.onclick=photo.onclick=()=>zoom(!modal.classList.contains('zoomed'));q('#dismiss').onclick=()=>modal.close()
}
const stages=all('[data-stage]');
let active=0;
if(stages.length){
 const next=q('#next-slide'),prev=q('#previous'),panels=all('.tour-stage');
 function choose(n,update=true){
  active=(n+stages.length)%stages.length;
  stages.forEach((button,j)=>{on(button,j===active);panels[j].hidden=j!==active});
  prev.disabled=active===0;next.textContent=active===stages.length-1?'Reia turul':'Continuă';
  q('#status-step').textContent='Pasul '+(active+1)+' din '+stages.length;
  if(update)history.replaceState(null,'','#'+stages[active].dataset.stage)
 }
 stages.forEach((btn,i)=>btn.onclick=()=>choose(i));prev.onclick=()=>choose(active-1);next.onclick=()=>choose(active+1);keys(stages);
 document.addEventListener('keydown',e=>{
  if(q('dialog[open]')||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||!['ArrowRight','ArrowLeft'].includes(e.key))return;
  e.preventDefault();choose(active+(e.key==='ArrowRight'?1:-1))
 });
 function fromAddress(){choose(Math.max(0,stages.findIndex(b=>b.dataset.stage===location.hash.slice(1))),false)}
 fromAddress();window.addEventListener('hashchange',fromAddress)
}
const preset={receptie:'flow1',examinare:'flow2',alocare:'flow3',interpretare:'flow4',rezultat:'flow6',teleradiologie:'office1',financiar:'office2',activitate:'office3',dicom:'bridge0',hl7:'bridge1',his:'bridge2',servicii:'bridge3',comunicare:'bridge4',calitate:'qa1',doze:'qa2'};
function deepLink(){
 const hash=location.hash.slice(1);if(!hash)return;
 const key=preset[hash];
 let target=document.getElementById(hash);
 if(key){
  const btn=q('.'+key.slice(0,-1)+' [data-pane="'+key.slice(-1)+'"]');
  if(btn){btn.click();target=btn.closest('section')}
 }else if(target?.matches('details[data-code],details[id^=instrument]')){
  if(target.matches('[data-code]'))q('#reset').click();else q('.erase').click();
  target.open=true;target.querySelector('summary').focus({preventScroll:true});
 }else return;
 if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
}
window.addEventListener('hashchange',deepLink);window.addEventListener('load',deepLink);
if(q('#local')){
 const n=q('#local'),obs=new MutationObserver(()=>{
  const a=q('a[aria-current]',n);if(!a)return;
  const r=n.getBoundingClientRect(),ar=a.getBoundingClientRect();if(ar.left<r.left+8||ar.right>r.right-22)n.scrollLeft+=ar.left-r.left-(r.width-ar.width)/2
 });
 obs.observe(n,{attributes:true,subtree:true,attributeFilter:['aria-current']})
}
})();
