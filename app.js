const $ = s=>document.querySelector(s);
const main=$('main'), dialog=$('dialog');
const branches=[
 ['Zentrum','Kölner Str. 13, 41812 Erkelenz'],
 ['Oerather Mühlenfeld','Xantener Allee 26b, 41812 Erkelenz']
];
const paths={
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 route:'M12 2 22 12 12 22 2 12Z M9 15v-4h7m-2-2 2 2-2 2',
 bag:'M4 7h16l1 14H3L4 7ZM8 10V6a4 4 0 0 1 8 0v4',
 arrow:'M3 12h17m-7-7 7 7-7 7',back:'M21 12H4m7-7-7 7 7 7',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 close:'M6 6l12 12M6 18 18 6',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 check:'M4 12l5 5L20 6',down:'M6 9l6 6 6-6',
 bike:'M9 17a4 4 0 1 1-8 0 4 4 0 1 1 8 0M23 17a4 4 0 1 1-8 0 4 4 0 1 1 8 0M5 17l5-9h6m-3-4h2l4 13M7 6H3'
};
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
const route=i=>`<a class="route" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branches[i][1]+', Deutschland')}">${icon('route')} Route planen</a>`;
const money=c=>(c/100).toLocaleString('de-DE',{style:'currency',currency:'EUR'});
const escapeText=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
let cart=[], mode='delivery', details={}, category=0, draft, timer;
try {cart=JSON.parse(sessionStorage.getItem('zentrum-v1')||'[]')} catch {}
const count=()=>cart.reduce((a,b)=>a+b.qty,0);
const total=()=>cart.reduce((a,b)=>a+b.qty*b.price,0);
const cartButton=()=>`<a class="btn" href="#korb">${icon('bag')} Warenkorb (${count()})</a>`;
function save(){
 try {sessionStorage.setItem('zentrum-v1',JSON.stringify(cart))} catch {}
}
function notify(text){
 $('#status').textContent=text;
 clearTimeout(timer);
 timer=setTimeout(()=>$('#status').textContent='',1700);
}
const offer=$('#offer');
const hasSpecial=()=>cart.some(x=>x.id===specialId);
let seenOffer=false;
try{seenOffer=sessionStorage.getItem('schnitzel-seen')==='yes'}catch{}
function showOffer(){
 seenOffer=true;
 try{sessionStorage.setItem('schnitzel-seen','yes')}catch{}
 offer.innerHTML=`<div class="offerTop"><span>Montags · 17–21 Uhr</span><button class="round" data-action="dismiss" aria-label="Angebot schließen">${icon('close')}</button></div>
 <h2 id="offerTitle">Schnitzel-Montag</h2>
 <p>Alle Schnitzel mit Pommes und Salat.</p>
 <div class="specials">${specials.map((name,i)=>`<button data-special="${i}">${name}${icon('plus')}</button>`).join('')}</div>
 <div class="total">Je Schnitzel <span>${money(products[specialId].price)}</span></div>
 <small>Nur solange der Vorrat reicht.</small>`;
 offer.showModal();
}
offer.addEventListener('click',e=>{
 if(e.target!==offer)return;
 const r=offer.getBoundingClientRect();
 if(e.clientX<r.left||e.clientY<r.top||e.clientY>r.bottom||e.clientX>r.right)offer.close();
});
function home(){
 return `<section class="hero">
 <div><h1><span>Pizza Lounge Erkelenz</span></h1>
 <p>Wähle deinen Standort und bestelle zur Lieferung oder Abholung.</p></div>
 <img fetchpriority="high" src="assets/pizza.jpg" alt="Pizza mit Mozzarella und Basilikum"></section>
 <h2 class="sectionLabel">Standorte</h2><div class="locations">${branches.map(([name,address],i)=>`
 <article>
 <div class="locationBody"><span class="place" aria-hidden="true">${i?'🌾':'🏛️'}</span>
 <h2>${name}</h2><p>${address}</p>
 <div class="actions"><a href="#${i?'oerath':'zentrum'}" class="btn">${i?'Zum Standort':'Zur Speisekarte'} ${icon('arrow')}</a>${route(i)}</div>
 </div></article>`).join('')}</div>`;
}
const back=(link,text)=>`<a class="back" href="#${link}">${icon('back')} ${text}</a>`;
function oerath(){
 return `<section class="narrow">${back('','Standorte')}<div class="panel"><div class="cover">${panorama(true)}</div>
 <h1>Oerather Mühlenfeld</h1><p>${branches[1][1]}</p>${route(1)}
 <hr><h2>Speisekarte folgt</h2><p>Für diesen Standort ist die Onlinebestellung noch nicht verfügbar.</p>
 <a href="#zentrum" class="btn">Zum Zentrum ${icon('arrow')}</a></div></section>`;
}
function restaurant(){
 return `<div class="banner"><h1>Zentrum</h1><p>${branches[0][1]}</p>${route(0)}</div>
 <div class="hours">${icon('clock')} Mo–Fr 13–21 Uhr <span>·</span> Sa–So 14–22 Uhr</div>
 <button data-action="offer" class="offerLink" aria-haspopup="dialog">🍽️ Schnitzel-Montag · 15,90 € ${icon('arrow')}</button>
 <nav aria-label="Kategorien"><div class="rail">${menu.map((g,i)=>`<button data-cat="${i}" aria-pressed="${i===category}">${g.title}</button>`).join('')}</div><button class="all" data-action="all" aria-label="Alle Kategorien">${icon('down')}</button></nav>
 <section id="items"></section><div id="dock"></div>`;
}
function showItems(){
 $('#items').innerHTML=menu.map((g,index)=>`<section class="menuGroup"><h2>${g.title}</h2><p>${g.note}</p><div class="grid">${products.map((p,id)=>p.special||p.category!==index?'':`
 <button class="item" data-item="${id}">${illustration(p)}<strong>${p.name.replace(/^(\d+) /,'<small>$1</small> ')}</strong>
 <span>${p.description||p.choices.map(c=>c.slice(1).join(' · ')).join(' ')}</span>
 <span class="priceRow"><b>${money(p.price)}</b><i>${icon('plus')}</i></span></button>`).join('')}</div></section>`).join('');
 updateDock();
}
function highlight(index){
 const rail=$('.rail');
 category=index;
 for(const tab of rail.children)tab.setAttribute('aria-pressed',+tab.dataset.cat===index);
 const tab=rail.children[index];
 rail.scrollTo({left:tab.offsetLeft+(tab.offsetWidth-rail.clientWidth)/2,
  behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function jumpToCategory(index){
 const group=$('#items').children[index];
 window.scrollBy(0,group.getBoundingClientRect().top-$('nav').offsetHeight-18);
 highlight(index);
}
function trackCategory(){
 const items=$('#items');
 if(!items)return;
 const threshold=$('nav').offsetHeight+Math.min(innerHeight*.18,140);
 let index=items.childElementCount-1;
 if(scrollY+innerHeight<document.documentElement.scrollHeight-2){
  while(index>0&&items.children[index].getBoundingClientRect().top>threshold)index--;
 }
 if(index!==category)highlight(index);
}
window.addEventListener('scroll',trackCategory,{passive:true});
window.addEventListener('resize',trackCategory);
function updateDock(){
 $('#dock').innerHTML=count()?`<a class="btn" href="#korb">${icon('bag')} Warenkorb (${count()}) <b>${money(total())}</b></a>`:'';
 $('.headerCart').innerHTML=cartButton();
}
function modal(title,content){
 dialog.innerHTML=`<div class="modalhead"><h2 id="modalTitle">${title}</h2><button class="round" data-action="close" aria-label="Schließen">${icon('close')}</button></div>${content}`;
 dialog.showModal();
 dialog.scrollTop=0;
}
const stepper=(qty,id)=>`<div class="step"><button type="button" aria-label="Weniger" data-minus="${id}" ${id==='draft'&&qty===1?'disabled':''}>${icon('minus')}</button><b>${qty}</b><button type="button" aria-label="Mehr" data-plus="${id}">${icon('plus')}</button></div>`;
function customize(id){
 const p=products[id];
 draft={id,qty:1};
 modal(p.name,`<form id="product"><div class="productInfo">${illustration(p)}<div><strong>${money(p.price)}</strong><p>${p.description||menu[p.category].title}</p></div></div>
 ${p.choices.map(([label,...values])=>`<label>${label}<select>${values.map(v=>`<option>${v}</option>`).join('')}</select></label>`).join('')}
 ${p.category===3?`<h3>Extras</h3>${toppings.map((t,i)=>`<label class="extra"><input type="checkbox" value="${i}">${t.name}<span>+ ${money(t.price)}</span></label>`).join('')}`:''}
 <div class="buy"></div></form>`);
 recalc();
 $('#product').onchange=recalc;
 $('#product').onsubmit=e=>{
   e.preventDefault();
   if((id===specialId&&lunch())||(p.category===0&&hasSpecial())){
    let error=$('#conflict');
    if(!error){error=document.createElement('p');error.id='conflict';error.setAttribute('role','alert');$('.buy').before(error)}
    error.textContent='Mittagsangebot und Schnitzel-Montag haben unterschiedliche Zeiten. Bitte getrennt bestellen.';
    error.scrollIntoView({block:'center'});
    return;
   }
   const existing=cart.find(x=>x.id===id&&x.options===draft.options);
   if(existing)existing.qty+=draft.qty;
   else cart.push(draft);
   save();dialog.close();updateDock();notify('Im Warenkorb · '+count());
 };
}
function recalc(){
 const extras=Array.from(dialog.querySelectorAll(':checked:not(option)'),el=>toppings[el.value]);
 draft.options=[...Array.from(dialog.querySelectorAll('select'),s=>s.value),...extras.map(t=>t.name)].join(', ');
 draft.price=products[draft.id].price+extras.reduce((sum,t)=>sum+t.price,0);
 $('.buy').innerHTML=stepper(draft.qty,'draft')+`<button class="btn">Hinzufügen · ${money(draft.qty*draft.price)}</button>`;
}

const delivery=()=>mode==='delivery';
const lunch=()=>cart.some(x=>products[x.id].category===0);
function lines(edit=false){
 return cart.map((x,i)=>{
 const p=products[x.id];
 return `<div class="line">${illustration(p)}<div><strong>${edit?'':x.qty+' × '}${p.name}</strong>
 <p>${[p.category>=9?p.description:'',x.options].filter(Boolean).join(' · ')}</p>
 </div><div class="linePrice">${edit?stepper(x.qty,i):''}<b>${money(x.qty*x.price)}</b></div></div>`;
 }).join('')+`<div class="total">Gesamt <span>${money(total())}</span></div>`;
}
function progress(step){
 return `<div class="progress">${['Warenkorb','Angaben','Prüfung'].map((title,i)=>`<span class="${i<=step?'reached':''}" ${i===step?'aria-current="step"':''}>${title}</span>`).join('')}</div>`;
}
function basket(){
 return `<div class="narrow">${back('zentrum','Speisekarte')}<section class="panel">${progress(0)}<h1>Warenkorb</h1>
 ${!count()?'<p>Dein Warenkorb ist leer.</p><a class="btn" href="#zentrum">Zur Speisekarte</a>':`
 <div class="switch">${['delivery','pickup'].map((m,i)=>`<button aria-pressed="${mode===m}" data-mode="${m}">${icon(i?'bag':'bike')}${i?'Abholung':'Lieferung'}</button>`).join('')}</div>
 ${lines(true)}<a class="btn wide" href="#daten">Weiter ${icon('arrow')}</a>`}</section></div>`;
}
function slots(){return availableSlots(lunch(),hasSpecial())}
function checkout(){
 const field=(key,label,auto,attrs='')=>`<label>${label}<input required name="${key}" autocomplete="${auto}" maxlength="100" value="${escapeText(details[key])}" ${attrs}></label>`;
 const title=delivery()?'Lieferung':'Abholung';
 return `<section class="narrow">${back('korb','Warenkorb')}<form class="panel" id="details">${progress(1)}<h1>${title}</h1>
 ${delivery()?'':`<p>Pizza Lounge Zentrum<br>${branches[0][1]}</p>${route(0)}`}
 ${field('customer','Vor- und Nachname','name')}
 ${delivery()?field('street','Straße und Hausnummer','address-line1')+field('city','Ort','address-level2'):''}
 <label>${delivery()?'Lieferzeit':'Abholzeit'}<select name="time" required><option value="">Zeit wählen</option>${slots().map(t=>`<option ${details.time===t?'selected':''}>${t}</option>`).join('')}</select></label>
 ${lunch()?'<p>Mittagsangebot nur bis 17 Uhr verfügbar.</p>':''}
 <div class="total">Gesamt <span>${money(total())}</span></div>
 <button class="btn wide">${delivery()?'Zur Zahlung':'Abholung prüfen'} ${icon('arrow')}</button></form></section>`;
}
function review(done=false){
 const d=details;
 return `<section class="narrow">${done?'':back('daten','Angaben ändern')}<div class="panel">
 ${done?'<span class="complete">'+icon('check')+'</span>':progress(2)}
 <h1>${done?(delivery()?'Vorschau abgeschlossen':'Abholanfrage gesendet'):delivery()?'Zahlung':'Deine Abholung'}</h1>
 <div class="destination"><div>${icon(delivery()?'bike':'bag')} Pizza Lounge · Zentrum</div>
 <h3>${delivery()?'Lieferung':'Abholung'} · ${escapeText(d.customer)}</h3>
 <p>${delivery()?escapeText(d.street+', '+d.city):branches[0][1]}<br>${escapeText(d.time)}</p>
 ${delivery()?'':route(0)}</div>${lines()}
 ${delivery()&&!done?'<div class="paypal"><strong>Pay<span>Pal</span></strong> Noch nicht verfügbar</div>':''}
 <p class="notice">${delivery()?(done?'Es wurde keine Bestellung gesendet und kein Geld abgebucht.':'Vorschau · Keine echte Bestellung oder Zahlung.'):(done?'Deine Anfrage wurde per E-Mail verschickt. Die Abholung ist noch nicht bestätigt.':'Deine Anfrage wird an die Pizza Lounge Zentrum gesendet.')}</p>
 ${done?'<button class="btn wide" data-action="reset">Zurück zu den Standorten</button>':`<button class="btn wide" data-action="finish">${delivery()?'Zahlung simulieren':'Abholung anfragen'} ${icon('arrow')}</button>`}
 </div></section>`;
}
let sending=false, sent=false;
async function sendPickup(button){
 if(sending||sent)return;
 sending=true;
 button.disabled=true;
 button.textContent='Wird gesendet …';
 const payload=JSON.stringify({customer:details.customer,time:details.time,items:cart.map(({id,qty,options})=>({id,qty,options})),total:total()});
 try{
  const response=await fetch('/api/pickup',{method:'POST',headers:{'Content-Type':'application/json'},body:payload,signal:AbortSignal.timeout(15000)});
  if(!response.ok||!(await response.json()).ok)throw Error();
  sent=true;
  try{sessionStorage.removeItem('zentrum-v1')}catch{}
  location.replace('#ende');
  render();
 }catch{
  if(button.isConnected){
   button.disabled=false;
   button.textContent='Erneut versuchen';
   $('.notice').textContent='Versand nicht bestätigt. Bitte prüfe die Abholzeit oder versuche es erneut.';
  }
 }finally{sending=false}
}
function render(){
 offer.close();dialog.close();notify('');
 let page=location.hash.slice(1);
 if(sending&&!sent&&page!=='pruefen'){location.replace('#pruefen');return}
 if(sent&&page!=='ende'){sent=false;cart=[];details={};save()}
 if(page==='ende'&&!delivery()&&!sent)page='pruefen';
 if(['daten','pruefen','ende'].includes(page)&&!count())page='korb';
 if(!sent&&['pruefen','ende'].includes(page)&&(!details.customer||details.mode!==mode||!slots().includes(details.time)))page='daten';
 const ordering=['zentrum','korb','daten','pruefen','ende'].includes(page);
 $('header').innerHTML=`<a href="#" class="logo" aria-label="Pizza Lounge · Startseite"><img src="assets/logo.png" alt="Pizza Lounge"></a>
 ${ordering?`<a class="change" href="#">${icon('pin')} Zentrum ${icon('down')}</a><div class="headerCart">${cartButton()}</div>`:`<span class="city">${icon('pin')} Erkelenz, NRW</span>`}`;
 main.className=page==='zentrum'?'menu':'';
 main.innerHTML=({zentrum:restaurant,oerath,korb:basket,daten:checkout,pruefen:()=>review(),ende:()=>review(true)})[page]?.()||home();
 if(page==='zentrum'){showItems();if(!seenOffer)showOffer()}
 document.title=(main.querySelector('h1')?.innerText.replace('\n',' ')||'Erkelenz')+' · Pizza Lounge';
 if(page==='zentrum'&&category)jumpToCategory(category);
 else window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const {action,cat,item,plus,minus,mode:choice}=b.dataset;
 if(action==='offer')showOffer();
 if(action==='dismiss')offer.close();
 if(b.dataset.special!==undefined){
  offer.close();customize(specialId);
  $('#product select').selectedIndex=Number(b.dataset.special);
  recalc();
 }
 if(action==='close')dialog.close();
 if(action==='all')modal('Kategorien',menu.map((g,i)=>`<button class="option" data-cat="${i}">${g.title} ${icon(i===category?'check':'arrow')}</button>`).join(''));
 if(cat!==undefined){
  dialog.close();jumpToCategory(+cat);
 }
 if(item!==undefined)customize(+item);
 if(plus!==undefined||minus!==undefined){
  const key=plus??minus, delta=plus!==undefined?1:-1;
  if(key==='draft'){draft.qty+=delta;recalc()}
  else{
   cart[key].qty+=delta;
   cart=cart.filter(x=>x.qty>0);save();main.innerHTML=basket();$('.headerCart').innerHTML=cartButton();
  }
 }
 if(choice){mode=choice;main.innerHTML=basket()}
 if(action==='finish'){
  if(!slots().includes(details.time)){location.hash='daten';return}
  if(delivery())location.hash='ende';
  else sendPickup(b);
 }
 if(action==='reset'){cart=[];details={};save();category=0;mode='delivery';location.hash=''}
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='details')return;
 e.preventDefault();
 for(const input of e.target.querySelectorAll('input')){
  input.value=input.value.trim();
  if(!input.reportValidity())return;
 }
 details={...Object.fromEntries(new FormData(e.target)),mode};
 if(!slots().includes(details.time)){render();notify('Bitte wähle eine neue Uhrzeit.');return}
 location.hash='pruefen';
});
window.addEventListener('hashchange',render);
render();
