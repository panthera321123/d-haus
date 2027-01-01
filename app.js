(()=>{'use strict';
const D=window.D,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let bm=false;const t=(a,b)=>bm?b:a;
const HT=document.documentElement,Q=new URLSearchParams(location.search),pic=Q.has('pic');
const KEY='dhaus-demo';let mem={};try{mem=JSON.parse(localStorage.getItem(KEY)||'{}');if(!mem.t||Date.now()-mem.t>864e5)mem={}}catch(e){mem={}}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify({t:Date.now(),l:bm?'bm':'en',s:[...picked],b:branch(),v:vlt}))}catch(e){}};
const picked=new Set((mem.s||[]).filter(k=>D.S[k]));let vlt=mem.v||'';
const branch=()=>($('[name=branch]:checked')||{}).value||'';

/* language */
const orig=new Map();$$('[data-bm]').forEach(n=>orig.set(n,n.innerHTML));
const alts=new Map();$$('[data-alt-bm]').forEach(n=>alts.set(n,n.alt));
function lang(l){bm=l==='bm';document.documentElement.lang=bm?'ms':'en';
 orig.forEach((h,n)=>{if(bm)n.textContent=n.dataset.bm;else n.innerHTML=h});alts.forEach((a,n)=>n.alt=bm?n.dataset.altBm:a);
 $('#car').placeholder=t('Myvi 2021, white','Myvi 2021, putih');$('.burger').textContent=t('Menu','Menu');
 $$('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));openNow();days();paint();polishText()}
$$('[data-l]').forEach(b=>b.onclick=()=>{lang(b.dataset.l);keep()});

/* Malaysia time */
const now=()=>{const d=new Date(Date.now()+8*36e5);return{d,h:d.getUTCHours(),iso:d.toISOString().slice(0,10)}};
function openNow(){const h=now().h,on=h>=9&&h<20;$$('[data-open]').forEach(n=>{n.classList.toggle('shut',!on);n.textContent=on?t('Open now, until 8 PM','Buka sekarang, hingga 8 malam'):t('Closed now, opens 9 AM','Tutup sekarang, buka 9 pagi')})}

/* menu, opening switch */
const nav=$('#nav'),bg=$('.burger');bg.onclick=()=>bg.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=e=>{if(e.target.closest('a')){nav.classList.remove('open');bg.setAttribute('aria-expanded',false)}};
const ver=v=>{document.body.dataset.v=v;$$('button[data-v]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===v))};
$$('button[data-v]').forEach(b=>b.onclick=()=>{ver(b.dataset.v);scrollTo(0,0);enter()});ver(Q.get('v')==='2'?'2':'1');

/* polish: a hazy layer over the real photo, rubbed away */
const rub=$('#rub'),cv=$('#haze'),pad=$('.pad'),pt=$('#p-text'),pb=$('#p-do');let cx=null,W=0,H=0,done=false,last=null,moves=0,busy=false;
function polishText(){pt.textContent=done?t('Real customer’s car, real reflection.','Kereta pelanggan, pantulan sebenar.'):t('Rub the bonnet side to side.','Gosok bonet dari sisi ke sisi.');
 pb.firstElementChild.textContent=done?t('Dust it again','Biar berdebu semula'):t('Polish it for me','Gilapkan untuk saya')}
function haze(){const im=$('img',rub);if(!im.complete||!im.naturalWidth)return;const r=rub.getBoundingClientRect();W=cv.width=Math.round(r.width);H=cv.height=Math.round(r.height);cx=cv.getContext&&cv.getContext('2d');if(!cx||!W)return;
 const pos=getComputedStyle(im).objectPosition.split(' ').map(parseFloat),k=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;
 const s=document.createElement('canvas'),q=Math.max(26,Math.round(W/26));s.width=q;s.height=Math.max(8,Math.round(q*H/W));const c=s.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(im,(W-w)*(pos[0]||50)/100*q/W,(H-h)*(pos[1]||50)/100*q/W,w*q/W,h*q/W);
 cx.globalCompositeOperation='source-over';cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.drawImage(s,0,0,W,H);cx.fillStyle='rgba(104,108,116,.44)';cx.fillRect(0,0,W,H);
 cx.lineWidth=.7;for(let i=0;i<420;i++){const x=Math.random()*W,y=H*.25+Math.random()*H*.75,R=14+Math.random()*90,a=Math.random()*7;cx.strokeStyle='rgba(235,238,244,'+(.05+Math.random()*.12).toFixed(2)+')';cx.beginPath();cx.arc(x,y,R,a,a+.5+Math.random());cx.stroke()}
 done=false;last=null;moves=0;rub.classList.remove('clean');0;polishText()}
function wipe(x,y){if(!cx||done)return;const R=Math.max(54,W*.06);cx.globalCompositeOperation='destination-out';const p=last||[x,y],n=Math.max(1,Math.ceil(Math.hypot(x-p[0],y-p[1])/(R/3)));
 for(let i=1;i<=n;i++){const X=p[0]+(x-p[0])*i/n,Y=p[1]+(y-p[1])*i/n,g=cx.createRadialGradient(X,Y,R*.2,X,Y,R);g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(X-R,Y-R,2*R,2*R)}
 last=[x,y];pad.style.left=x+'px';pad.style.top=y+'px';if(++moves%14===0&&!busy&&cleared()>.5)finish()}
function cleared(){const s=document.createElement('canvas');s.width=s.height=24;const c=s.getContext('2d');c.drawImage(cv,0,0,24,24);const a=c.getImageData(0,0,24,24).data;let n=0;for(let i=3;i<a.length;i+=4)if(a[i]<120)n++;return n/576}
function finish(){done=true;rub.classList.add('clean');polishText()}
const at=e=>{const r=rub.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
rub.addEventListener('pointerdown',e=>{if(busy){busy=false;pad.classList.remove('spin')}last=null;wipe(...at(e))});rub.addEventListener('pointermove',e=>{if(!busy&&(e.pointerType==='mouse'||e.buttons))wipe(...at(e))});
['pointerup','pointercancel','pointerleave'].forEach(n=>rub.addEventListener(n,()=>last=null));
function buff(ms){if(still||pic||!cx)return finish();busy=true;last=null;pad.classList.add('spin');const t0=performance.now(),run=n=>{if(!busy)return;const p=Math.min(1,(n-t0)/ms);wipe(W*(.5+.46*Math.sin(p*19-1.5)),H*(.16+.74*p));if(p<1)requestAnimationFrame(run);else{busy=false;pad.classList.remove('spin');finish()}};requestAnimationFrame(run)}
pb.onclick=()=>{if(busy)return;done?haze():buff(1500)};
function enter(){const im=$('img',rub);busy=false;if(still||pic){HT.className='still';finish();return}HT.className='pre';const go=()=>{if(HT.className!=='pre')return;HT.className='play';haze();if(document.body.dataset.v==='1')setTimeout(()=>{if(!done&&!moves)buff(2100)},520)};
 Promise.race([im.decode?im.decode().catch(()=>0):0,new Promise(r=>setTimeout(r,1600))]).then(()=>setTimeout(go,120))}
{let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;if(!done)haze()}})}

/* services */
$$('.s').forEach(li=>{const b=$('.s-n',li),d=$('.s-d',li);b.onclick=()=>{const was=b.getAttribute('aria-expanded')==='true';$$('.s').forEach(o=>{$('.s-n',o).setAttribute('aria-expanded',false);$('.s-d',o).hidden=true});if(!was){b.setAttribute('aria-expanded',true);d.hidden=false}
 $('#s-img').src='img/'+li.dataset.img+'.webp?v='+D.V}});
function toggle(k,on){on===undefined&&(on=!picked.has(k));on?picked.add(k):picked.delete(k);if(k==='tint'&&!on)vlt='';paint();keep()}
$$('[data-add]').forEach(b=>b.onclick=()=>toggle(b.dataset.add));$$('[name=svc]').forEach(c=>c.onchange=()=>toggle(c.value,c.checked));

/* tint */
const R=$('#vlt'),tint=()=>{const v=+R.value;$('#t-out').textContent=$('#t-tag').textContent=v+'%';$('#film').style.opacity=(1-Math.pow(v/100,1/2.2)).toFixed(3);R.setAttribute('aria-valuetext',v+'%')};
if(vlt)R.value=vlt;R.oninput=()=>{tint();if(vlt){vlt=R.value;paint();keep()}};$('#t-add').onclick=()=>{vlt=R.value;toggle('tint',true)};

/* reviews and photos */
const rr=$('#r-row'),go=n=>rr.scrollBy({left:n*($('.q').offsetWidth+30),behavior:still?'auto':'smooth'});$('#r-prev').onclick=()=>go(-1);$('#r-next').onclick=()=>go(1);
const dl=$('#big');$$('[data-big]').forEach(b=>b.onclick=()=>{const i=$('img',dl);i.src='img/'+b.dataset.big+'.webp?v='+D.V;i.alt=$('img',b).alt;$('p',dl).textContent=t('Photo: ','Gambar: ')+b.dataset.by+', Google';dl.showModal?dl.showModal():dl.setAttribute('open','')});
$('.x',dl).onclick=()=>dl.close?dl.close():dl.removeAttribute('open');dl.onclick=e=>{if(e.target===dl)dl.close()};

/* workshops */
const tabs=$$('[data-b]');function door(k,f){tabs.forEach(b=>{const on=b.dataset.b===k;b.setAttribute('aria-selected',on);on?b.removeAttribute('tabindex'):b.tabIndex=-1;$('#bp-'+b.dataset.b).hidden=!on;if(on&&f)b.focus()})}
tabs.forEach((b,i)=>{b.onclick=()=>door(b.dataset.b);b.onkeydown=e=>{const n={ArrowRight:1,ArrowLeft:-1}[e.key];if(n){e.preventDefault();door(tabs[(i+n+tabs.length)%tabs.length].dataset.b,1)}}});
$$('[data-pick]').forEach(b=>b.onclick=()=>{$('[name=branch][value='+b.dataset.pick+']').checked=true;paint();keep();$('#book').scrollIntoView()});
$$('.map').forEach(m=>$('button',m).onclick=()=>{const f=document.createElement('iframe');f.src='https://www.google.com/maps?q='+m.dataset.q+'&z=17&hl='+(bm?'ms':'en')+'&output=embed';f.title=t('Map','Peta');m.textContent='';m.classList.add('on');m.append(f)});
$('#near').onclick=()=>{const o=$('#near-out'),no=()=>o.textContent=t('Couldn’t read your location. Pick a workshop above.','Lokasi anda tidak dapat dibaca. Pilih cawangan di atas.');if(!navigator.geolocation)return no();o.textContent=t('Checking…','Menyemak…');
 navigator.geolocation.getCurrentPosition(p=>{const a=Math.PI/180,km=b=>{const x=(b[3]-p.coords.longitude)*a*Math.cos((b[2]+p.coords.latitude)/2*a),y=(b[2]-p.coords.latitude)*a;return Math.hypot(x,y)*6371};const [k,b]=Object.entries(D.B).sort((x,y)=>km(x[1])-km(y[1]))[0];door(k);o.textContent=b[0]+t(', about ',', lebih kurang ')+km(b).toFixed(km(b)<10?1:0)+t(' km in a straight line',' km garis lurus')},no,{timeout:8000})};

/* booking */
const DN=[['Sun','Ahd'],['Mon','Isn'],['Tue','Sel'],['Wed','Rab'],['Thu','Kha'],['Fri','Jum'],['Sat','Sab']],MN=[['Jan','Jan'],['Feb','Feb'],['Mar','Mac'],['Apr','Apr'],['May','Mei'],['Jun','Jun'],['Jul','Jul'],['Aug','Ogo'],['Sep','Sep'],['Oct','Okt'],['Nov','Nov'],['Dec','Dis']];
function days(){const was=($('[name=day]:checked')||{}).value,n=now(),out=[];for(let i=0;i<8;i++){if(!i&&n.h>=19)continue;const d=new Date(n.d.getTime()+i*864e5),v=d.toISOString().slice(0,10),x=bm?1:0;out.push([v,(i===0?t('Today, ','Hari ini, '):i===1?t('Tomorrow, ','Esok, '):'')+DN[d.getUTCDay()][x]+' '+d.getUTCDate()+' '+MN[d.getUTCMonth()][x]])}
 out.push(['any',t('Not sure yet','Belum pasti')]);$('#days').innerHTML=out.map(([v,l])=>'<label class="chip"><input type="radio" name="day" value="'+v+'"'+(v===was?' checked':'')+'><span>'+l+'</span></label>').join('');$$('[name=day]').forEach(r=>r.onchange=paint)}
function text(){const L=[t('Hi D-HAUS, booking request from your website.','Hai D-HAUS, permintaan tempahan dari laman web anda.')],c=$('#car').value.trim(),b=branch(),d=$('[name=day]:checked'),h=$('#time'),n=$('#nm').value.trim();
 L.push('',t('Car: ','Kereta: ')+(c||'…'),t('Needs: ','Perlu: ')+([...picked].map(k=>{const s=D.S[k];return s[bm?1:0]+(k==='tint'&&vlt?' ('+vlt+'%)':'')+(s[2]?' '+s[2]:'')}).join(', ')||'…'),t('Workshop: ','Cawangan: ')+(b?D.B[b][0]:'…'),t('Day: ','Hari: ')+(d?d.nextElementSibling.textContent:'…'));
 if(h.value)L.push(t('Drop-off: ','Hantar: ')+h.selectedOptions[0].textContent);if(n)L.push(t('Name: ','Nama: ')+n);L.push('',t('Is that okay? Please tell me the price for my car.','Boleh? Tolong beritahu harga untuk kereta saya.'));return L.join('\n')}
function paint(){$$('[data-add]').forEach(b=>{const on=picked.has(b.dataset.add);b.setAttribute('aria-pressed',on);b.firstElementChild.textContent=on?t('Added','Ditambah'):t('Add to my visit','Tambah ke lawatan');b.closest('.s').classList.toggle('on',on)});
 $$('[name=svc]').forEach(c=>c.checked=picked.has(c.value));$('#t-add span').textContent=vlt?t('Added at ','Ditambah pada ')+vlt+'%':t('Add this shade to my visit','Tambah tahap ini ke lawatan');
 $('#bar-t').textContent=t('Book on WhatsApp','Tempah')+(picked.size?' ('+picked.size+')':'');$('#bub').textContent=text()}
['#car','#nm'].forEach(s=>$(s).oninput=paint);$('#time').onchange=paint;$$('[name=branch]').forEach(r=>r.onchange=()=>{paint();keep()});$('#form').onsubmit=e=>{e.preventDefault();$('#send').click()};
$('#send').onclick=()=>{const d=$('[name=day]:checked'),h=+$('#time').value,n=now();const bad=[['car',!$('#car').value.trim(),t('Tell us the car first, like Myvi 2021.','Beritahu kereta dahulu, contohnya Myvi 2021.'),'#car'],['svc',!picked.size,t('Pick at least one job.','Pilih sekurang-kurangnya satu servis.'),'[name=svc]'],['branch',!branch(),t('Pick a workshop.','Pilih cawangan.'),'[name=branch]'],['day',!d,t('Pick a day, or “Not sure yet”.','Pilih hari, atau “Belum pasti”.'),'[name=day]'],['time',!!(d&&d.value===n.iso&&h&&h<=n.h),t('That time has passed today. Pick a later one.','Masa itu sudah lepas hari ini. Pilih yang lebih lewat.'),'#time']];
 let first;bad.forEach(([k,b,m,s])=>{$('#e-'+k).textContent=b?m:'';if(b&&!first)first=s});if(first){const f=$(first);f.focus({preventScroll:true});(f.closest('.f')||f).scrollIntoView({block:'center'});return}
 window.open('https://wa.me/'+D.WA+'?text='+encodeURIComponent(text()),'_blank','noopener')};

/* phone bar: after the opening, away from the form */
const bar=$('#bar'),see=()=>{const y=scrollY,p=$('#polish').offsetTop+$('#polish').offsetHeight-200,b=$('#book').getBoundingClientRect();bar.hidden=!(y>p&&b.top>innerHeight*.7)};addEventListener('scroll',see,{passive:true});

if(mem.b&&D.B[mem.b])$('[name=branch][value='+mem.b+']').checked=true;
if(pic)document.body.classList.add('pic');tint();const q=new URLSearchParams(location.search).get('lang');lang(q==='bm'||q==='ms'?'bm':q==='en'?'en':mem.l||'en');see();enter();setInterval(openNow,6e4)})();
