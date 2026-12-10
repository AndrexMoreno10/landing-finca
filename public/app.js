const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let lang='es',config=null,lastQuote=null,displayCurrency='COP';
let exchangeRateRequest=null;
const t=(es,en)=>lang==='es'?es:en;
const money=(n,currency=displayCurrency)=>{const amount=currency==='USD'&&config?.fx?n/config.fx.rate:n,locale=lang==='es'?'es-CO':'en-US';return new Intl.NumberFormat(locale,{style:'currency',currency:currency==='USD'&&config?.fx?'USD':'COP',currencyDisplay:'narrowSymbol',maximumFractionDigits:0}).format(amount)+(currency==='COP'?' COP':' USD');};
const safeGet=k=>{try{return localStorage.getItem(k)}catch{return null}},safeSet=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const source=Object.fromEntries(['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid'].map(k=>[k,new URLSearchParams(location.search).get(k)||'']));
const form=$('#reservation-form');
const mapsLabel=$('.footer-location-link [data-es]');
if(mapsLabel){mapsLabel.dataset.es='Ir a Google Maps';mapsLabel.dataset.en='Open Google Maps';mapsLabel.textContent='Ir a Google Maps';}
$('#language').onclick=()=>{lang=lang==='es'?'en':'es';safeSet('chalet-language',lang);const button=$('#language');button.classList.remove('is-changing');void button.offsetWidth;button.classList.add('is-changing');button.addEventListener('animationend',()=>button.classList.remove('is-changing'),{once:true});translate()};
document.querySelectorAll('.currency-option').forEach(button=>button.addEventListener('click',()=>{if(button.disabled)return;displayCurrency=button.dataset.currency;document.querySelectorAll('.currency-option').forEach(b=>{b.classList.toggle('is-active',b===button);b.setAttribute('aria-pressed',String(b===button))});$('#currency-attribution').hidden=displayCurrency!=='USD';renderNightlyPrice();updateQuote()}));
function toast(msg){const e=$('#toast');e.textContent=msg;e.style.display='block';clearTimeout(toast.timer);toast.timer=setTimeout(()=>e.style.display='none',6000)}
function modal(content){$('#modal-content').replaceChildren();if(typeof content==='string')$('#modal-content').innerHTML=content;else $('#modal-content').append(content);$('#modal').showModal()}
$('#close-modal').onclick=()=>$('#modal').close();$('#modal').onclick=e=>{if(e.target===$('#modal')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}};
$$('[data-photo]').forEach(b=>b.onclick=()=>{const img=new Image();img.src=b.dataset.photo;img.alt=t('Vista del chalet','View of the chalet');modal(img)});
function dateNow(){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Bogota',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function nextDay(d){return new Date(Date.parse(d)+86400000).toISOString().slice(0,10)}
for (const f of [form]) {
  const guests = f.elements.guests;
  guests.replaceChildren();
  for (let n = 1; n <= 26; n++) {
    const option = document.createElement('option');
    option.value = n;
    option.textContent = `${n} ${t(n === 1 ? 'persona' : 'personas', n === 1 ? 'guest' : 'guests')}`;
    guests.append(option);
  }
  guests.value = '1';
  const guestCounter = f.querySelector('.guest-counter');
  const guestConfirm = document.createElement('button');
  guestConfirm.type = 'button';
  guestConfirm.className = 'guest-confirm';
  guestConfirm.dataset.guestConfirm = '';
  guestConfirm.dataset.ariaEs = 'Confirmar número de huéspedes';
  guestConfirm.dataset.ariaEn = 'Confirm number of guests';
  guestConfirm.setAttribute('aria-label', guestConfirm.dataset.ariaEs);
  guestConfirm.setAttribute('aria-pressed', 'false');
  guestConfirm.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"/></svg><span data-es="Confirmar" data-en="Confirm">Confirmar</span>';
  guestCounter?.append(guestConfirm);
  const setGuestConfirmed = confirmed => {
    f.dataset.guestsConfirmed = String(confirmed);
    guestConfirm.classList.toggle('is-confirmed', confirmed);
    guestConfirm.setAttribute('aria-pressed', String(confirmed));
    f.dispatchEvent(new CustomEvent('guestconfirmationchange', { bubbles: true }));
  };
  f.elements.arrival.min = dateNow();
  f.elements.departure.min = nextDay(dateNow());
  f.elements.arrival.addEventListener('change', () => {
    if (f.elements.arrival.value) f.elements.departure.min = nextDay(f.elements.arrival.value);
    if (f.elements.departure.value && f.elements.departure.value <= f.elements.arrival.value) f.elements.departure.value = '';
    if (f === form) updateQuote();
  });
  const syncGuestCounter = () => {
    const output = f.querySelector('[data-guest-value]');
    if (output) output.textContent = guests.value;
    const minus = f.querySelector('[data-guest-step="-1"]');
    const plus = f.querySelector('[data-guest-step="1"]');
    if (minus) minus.disabled = Number(guests.value) <= 1;
    if (plus) plus.disabled = Number(guests.value) >= 26;
  };
  guests.addEventListener('change', () => { setGuestConfirmed(false); syncGuestCounter(); });
  f.addEventListener('click', event => {
    const confirm = event.target.closest('[data-guest-confirm]');
    if (confirm && f.contains(confirm)) { setGuestConfirmed(true); return; }
    const button = event.target.closest('[data-guest-step]');
    if (!button || !f.contains(button)) return;
    guests.value = String(Math.max(1, Math.min(26, Number(guests.value) + Number(button.dataset.guestStep))));
    guests.dispatchEvent(new Event('input', { bubbles: true }));
    guests.dispatchEvent(new Event('change', { bubbles: true }));
  });
  setGuestConfirmed(false);
  syncGuestCounter();
}
function getQuote(){const a=form.elements.arrival.value,d=form.elements.departure.value,g=Number(form.elements.guests.value);if(!a||!d)return null;const nights=(Date.parse(d)-Date.parse(a))/86400000;if(a<dateNow()||nights<1||nights>90||g<1||g>26)throw Error(t('Elige fechas futuras, entre 1 y 90 noches.','Choose future dates, between 1 and 90 nights.'));if(config?.blocks.some(b=>a<b.departure&&d>b.arrival))throw Error(t('Estas fechas no están disponibles. Prueba otro rango.','These dates are unavailable. Try another date range.'));return {arrival:a,departure:d,guests:g,nights,total:nights*1500000+(config?.cleaning||0)};}
function updateQuote(){lastQuote=null;const e=$('#quote');try{const q=getQuote();if(!q){e.textContent=t('Selecciona tus fechas para ver el total de tu estadía.','Choose your dates to see your stay total.');return;}lastQuote=q;const days=q.nights+1;e.innerHTML=`<div class="stay-duration"><span>${days} ${t(days===1?'día':'días',days===1?'day':'days')}</span><i aria-hidden="true">·</i><span>${q.nights} ${t(q.nights===1?'noche':'noches',q.nights===1?'night':'nights')}</span></div><div class="quote-line"><span>${money(1500000)} × ${q.nights} ${t('noches','nights')}</span><span>${money(q.nights*1500000)}</span></div>${config?.cleaning?`<div class="quote-line"><span>${t('Aseo','Cleaning')}</span><span>${money(config.cleaning)}</span></div>`:''}<div class="quote-total"><span><b>${t('Total estimado','Estimated total')}</b><small>${t('por toda la estadía','for the full stay')}</small></span><strong>${money(q.total)}</strong></div>${displayCurrency==='USD'?`<small>${t('Valor orientativo. El cobro se confirma en COP.','Indicative amount. Final charge is confirmed in COP.')}</small>`:''}<small>${t('Sujeto a confirmación de disponibilidad y tarifa.','Subject to availability and rate confirmation.')}</small>`;}catch(err){e.textContent=err.message;}}
form.addEventListener('input',updateQuote);
async function api(path,body){const r=await fetch(path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{});const j=await r.json();if(!r.ok)throw Error(j.error||t('No pudimos completar la solicitud.','We couldn’t complete your request.'));return j;}
function waLink(q,id){const amount=q?`${money(q.total,'COP')}${config?.fx?` · ${t('aprox.','approx.')} ${money(q.total,'USD')}`:''}`:'';const msg=t('Hola, quiero consultar disponibilidad para el Chalet Giraldo.','Hello, I’d like to check availability at Chalet Giraldo.')+(q?`\n${t('Llegada','Check-in')}: ${q.arrival} ${t('desde las 2:00 p. m. (sujeto a preparación)','from 2:00 p.m. (subject to preparation)')}\n${t('Salida','Check-out')}: ${q.departure} (12:00 p. m.)\n${t('Personas','Guests')}: ${q.guests}\n${t('Total estimado en COP','Estimated total in COP')}: ${amount}`:'')+(id?`\n${t('Solicitud','Request')}: ${id}`:'');return 'https://wa.me/'+config.whatsapp+'?text='+encodeURIComponent(msg)}
function whatsapp(q,id){if(!config?.whatsapp){toast(t('El contacto por WhatsApp estará disponible pronto. Puedes dejar tu solicitud en el formulario.','WhatsApp contact will be available soon. You can submit your request using the form.'));$('#reservar').scrollIntoView();return;}track('Contact',{content_name:'WhatsApp',...(q?{value:q.total,currency:'COP'}:{})});window.open(waLink(q,id),'_blank','noopener');}
$('#quote-whatsapp').onclick=()=>{try{const q=getQuote();if(!q)throw Error(t('Selecciona llegada y salida.','Select check-in and check-out.'));whatsapp(q)}catch(e){toast(e.message)}};
$('#floating-whatsapp').onclick=e=>{e.preventDefault();whatsapp(lastQuote)};
$('#location-whatsapp')?.addEventListener('click',e=>{e.preventDefault();if(!config?.whatsapp){toast(t('El contacto por WhatsApp estará disponible pronto. Puedes dejar tu solicitud en el formulario.','WhatsApp contact will be available soon. You can submit your request using the form.'));$('#availability').scrollIntoView({behavior:'smooth'});return;}track('Contact',{content_name:'WhatsApp directions'});const message=t('Hola, ¿me compartes las indicaciones exactas para llegar al chalet en Pueblo Tapao?','Hello, could you send me the exact directions to the chalet in Pueblo Tapao?');window.open('https://wa.me/'+config.whatsapp+'?text='+encodeURIComponent(message),'_blank','noopener');});
form.onsubmit=async e=>{e.preventDefault();if(!config){toast(t('La conexión no está lista. Recarga la página.','Connection is not ready. Reload the page.'));return;}const button=form.querySelector('[type="submit"]');button.disabled=true;$('#form-status').textContent=t('Guardando tu solicitud…','Saving your request…');try{const q=getQuote();if(!q)throw Error(t('Selecciona llegada y salida.','Select check-in and check-out.'));const b={...Object.fromEntries(new FormData(form)),consent:form.elements.consent.checked,source};b.phone=b.countryCode+' '+b.phone;delete b.countryCode;const result=await api('/api/leads',b);track('Lead',{value:result.quote.total,currency:'COP',content_name:'Solicitud de reserva'});$('#form-status').textContent=t('¡Solicitud recibida! Tus fechas están pendientes de confirmación.','Request received! Your dates are pending confirmation.');const box=$('#booking-success');box.hidden=false;box.className='success';box.replaceChildren();const p=document.createElement('p');p.textContent=t('Guardamos tu solicitud. Referencia: ','Your request was saved. Reference: ')+result.id.slice(0,8);box.append(p);if(config.whatsapp){const a=document.createElement('a');a.href=waLink(result.quote,result.id);a.target='_blank';a.rel='noopener';a.className='button dark full';a.textContent=t('Continuar con mi reserva en WhatsApp ↗','Continue my booking on WhatsApp ↗');a.onclick=()=>track('Contact',{content_name:'WhatsApp después de formulario'});box.append(a);}else{const p=document.createElement('p');p.textContent=t('Te contactaremos usando los datos que compartiste.','We’ll contact you using the details you shared.');box.append(p)}if(config.bank){const btn=document.createElement('button');btn.type='button';btn.className='text-link';btn.textContent=t('Ver datos para transferencia','View bank transfer details');btn.onclick=()=>{const wrap=document.createElement('div');const h=document.createElement('h3');h.textContent=t('Transferencia bancaria','Bank transfer');wrap.append(h);for(const s of [config.bank.name,config.bank.holder,config.bank.account,t('Transfiere únicamente después de confirmar tu reserva.','Only transfer after your booking is confirmed.')]){const p=document.createElement('p');p.textContent=s;wrap.append(p)}modal(wrap)};box.append(btn);} }catch(err){$('#form-status').textContent=err.message}finally{button.disabled=false}};
document.addEventListener('click',event=>{const chosen=event.target.closest('.rating-star');if(!chosen)return;const group=chosen.closest('.rating-picker'),value=Number(chosen.dataset.rating),field=group.parentElement.querySelector('input[name=rating]');field.value=String(value);group.querySelectorAll('.rating-star').forEach(star=>{const rating=Number(star.dataset.rating);star.classList.toggle('is-selected',rating<=value);star.setAttribute('aria-checked',String(rating===value));star.tabIndex=rating===value?0:-1})});
document.addEventListener('keydown',event=>{const current=event.target.closest?.('.rating-star');if(!current||!['ArrowLeft','ArrowRight'].includes(event.key))return;event.preventDefault();const next=Math.min(5,Math.max(1,Number(current.dataset.rating)+(event.key==='ArrowRight'?1:-1))),button=current.closest('.rating-picker').querySelector('[data-rating="'+next+'"]');button.click();button.focus()});

$('#privacy').onclick=()=>modal(`<h3>${t('Tus datos y tu solicitud','Your details and request')}</h3><p>${t('Usamos tu nombre, teléfono, correo si lo compartes, fechas y número de huéspedes únicamente para responder y gestionar esta solicitud. Registramos también el origen de la campaña para entender de dónde llegan las consultas. No se realiza ningún cobro al enviar el formulario.','We use your name, phone, optional email, dates and guest count to respond to and manage your request. We also record campaign attribution to understand where enquiries come from. Submitting the form does not charge you.')}</p><p>${t('Puedes solicitar la eliminación de tus datos al responsable de tu reserva. Si continúas en WhatsApp, se aplican también las políticas de ese servicio.','You can request deletion of your details from your booking contact. If you continue to WhatsApp, that service’s policies also apply.')}</p>`);
function track(name,data={}){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:name,...data});if(window.fbq&&safeGet('marketing-consent')==='yes')window.fbq('track',name,data);}
function enablePixel(){if(!config?.pixel||window.fbq)return;const n=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};n.queue=[];n.loaded=true;n.version='2.0';window.fbq=n;const s=document.createElement('script');s.async=true;s.src='https://connect.facebook.net/en_US/fbevents.js';document.head.append(s);n('init',config.pixel);n('track','PageView');}
$('#accept-marketing').onclick=()=>{safeSet('marketing-consent','yes');$('#cookie-banner').hidden=true;enablePixel()};$('#decline-marketing').onclick=()=>{safeSet('marketing-consent','no');$('#cookie-banner').hidden=true};
function renderNightlyPrice(){const formatted=money(1500000),amount=formatted.replace(/\s+(COP|USD)$/,''),price=$('#availability-nightly-price'),unit=document.createElement('span');unit.className='price-currency';unit.textContent=displayCurrency;price.replaceChildren(document.createTextNode(amount+' '),unit);$('#mobile-price-amount').textContent=formatted;const group=$('#currency-switch');if(group)group.setAttribute('aria-label',t('Moneda de cotización','Quote currency'));}
function showConfig(){const usd=$('[data-currency="USD"]'),rateMissing=!config?.fx;usd.disabled=rateMissing;usd.title=rateMissing?t('Cargando la tasa de cambio para USD.','Loading USD exchange rate.') : '';$('#currency-attribution').hidden=displayCurrency!=='USD'||rateMissing;document.querySelectorAll('.currency-option').forEach(b=>{b.classList.toggle('is-active',b.dataset.currency===displayCurrency);b.setAttribute('aria-pressed',String(b.dataset.currency===displayCurrency))});renderNightlyPrice();if(config?.fx)$('#availability-nightly-price').title=`${config.fx.source} · ${config.fx.updated}`;if(config.marketplace){$('#marketplace').hidden=false;$('#marketplace').href=config.marketplace}if(config.pixel){if(safeGet('marketing-consent')==='yes')enablePixel();else if(!safeGet('marketing-consent'))$('#cookie-banner').hidden=false;}}
function loadBrowserExchangeRate(){if(config?.fx||exchangeRateRequest)return exchangeRateRequest;const usd=$('[data-currency="USD"]');usd.title=t('Cargando la tasa de cambio para USD.','Loading USD exchange rate.');exchangeRateRequest=fetch('https://open.er-api.com/v6/latest/USD',{cache:'no-store'}).then(response=>{if(!response.ok)throw Error('Exchange rate unavailable');return response.json()}).then(data=>{const rate=Number(data?.rates?.COP);if(data?.result!=='success'||!Number.isFinite(rate)||rate<=0)throw Error('Exchange rate unavailable');config={...config,fx:{rate,source:'ExchangeRate-API',updated:data.time_last_update_utc}};showConfig();updateQuote()}).catch(()=>{usd.disabled=true;usd.title=t('No se pudo cargar la tasa para USD. Intenta más tarde.','Could not load the USD rate. Try again later.')}).finally(()=>{exchangeRateRequest=null});return exchangeRateRequest;}
function translate(){document.documentElement.lang=lang;$$(`[data-${lang}]`).forEach(element=>{element.innerHTML=element.getAttribute(`data-${lang}`)});$$(`[data-aria-${lang}]`).forEach(element=>element.setAttribute('aria-label',element.getAttribute(`data-aria-${lang}`)));$$('img[data-alt-es],img[data-alt-en]').forEach(image=>{const value=image.getAttribute(`data-alt-${lang}`);if(value)image.alt=value});$('#language').setAttribute('aria-label',t('Cambiar a inglés','Switch to Spanish'));renderNightlyPrice();updateQuote();}
$('#year').textContent=new Date().getFullYear();lang=safeGet('chalet-language')==='en'?'en':'es';translate();
api('/api/config').then(c=>{config=c;showConfig();updateQuote();if(!c.fx)loadBrowserExchangeRate()}).catch(()=>{toast(t('No pudimos conectar con el servidor. Recarga para enviar solicitudes.','Could not connect to the server. Reload to send requests.'));});
// Keep the photographic home and the video journey together before booking.
// The source sections stay independent so existing links keep their IDs.
document.addEventListener('DOMContentLoaded', () => {
  const main = document.querySelector('#main-content');
  const journey = main?.querySelector('#recorrido');
  const availability = main?.querySelector('#availability');
  if (main && journey && availability && journey.nextElementSibling !== availability) {
    journey.insertAdjacentElement('afterend', availability);
  }

  const experience = document.querySelector('#experiencias');
  const group = experience?.querySelector('.section-heading');
  if (experience && group && !experience.querySelector('.experience-ticker__track')) {
    const stats = group.querySelector('.experience-stats');
    const routes = [
      ['Parque del Café', 'Parque del Café', '5'],
      ['Aeropuerto El Edén', 'El Eden Airport', '25'],
      ['Armenia', 'Armenia', '20'],
    ];
    routes.forEach(([es, en, minutes]) => {
      const item = document.createElement('div');
      item.className = 'experience-route-stat';
      item.innerHTML = `<strong>${minutes}<small>min</small></strong><span data-es="${es}" data-en="${en}">${document.documentElement.lang === 'en' ? en : es}</span>`;
      stats?.append(item);
    });
    const track = document.createElement('div');
    const duplicate = group.cloneNode(true);
    track.className = 'experience-ticker__track';
    group.classList.add('experience-ticker__group');
    duplicate.classList.add('experience-ticker__group');
    duplicate.setAttribute('aria-hidden', 'true');
    duplicate.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
    for (const tickerGroup of [group, duplicate]) {
      const wifi = tickerGroup.querySelector('.experience-wifi-feature');
      const stats = tickerGroup.querySelector('.experience-stats');
      if (!wifi || !stats) continue;
      const facts = document.createElement('div');
      facts.className = 'experience-facts-pill';
      stats.insertAdjacentElement('beforebegin', facts);
      facts.append(wifi, stats);
    }
    track.append(group, duplicate);
    experience.append(track);
  }
});

