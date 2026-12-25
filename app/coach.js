/* Coach Kehath : bulles, tuto guidé, sons, victoire, vidéo d'accueil, annonces, installation de l'icône Vitriya.
   Utilisé par l'app (/) et Vitriya OS (/os/). */
(function(){
const ROOT=location.pathname.startsWith('/os')?'../':'./';
const FACES=true;
const NAME='Coach Vi';
const ls={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const css=`
.vc-ov{position:fixed;inset:0;z-index:9000;pointer-events:none;font-family:'Hanken Grotesk','Inter',Helvetica,Arial,sans-serif;color:#0A0A0A}
.vc-ov>*{pointer-events:auto}.vc-ov>.vc-hole{pointer-events:none}
.vc-face{width:58px;height:58px;flex:none;border-radius:50%;overflow:hidden}.vc-face svg,.vc-face img{width:100%;height:100%;display:block;object-fit:cover}
.vc-bub{position:fixed;z-index:9002;left:14px;right:14px;max-width:400px;display:flex;gap:10px;align-items:flex-end;animation:vcfu .35s both}
.vc-bub .vc-t{flex:1;background:#fff;border-radius:18px 18px 18px 4px;padding:13px 15px;font-size:15px;font-weight:600;line-height:1.4;box-shadow:0 18px 44px -14px rgba(0,0,0,.55);border:1px solid #eee}
.vc-bub .vc-t small{display:block;color:#EF0606;font-size:11px;font-weight:800;margin-bottom:3px;letter-spacing:.12em;text-transform:uppercase}
.vc-bub .vc-acts{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center}
.vc-b{border:0;border-radius:999px;padding:10px 16px;font:800 14px inherit;font-family:inherit;background:#EF0606;color:#fff;cursor:pointer}
.vc-b.k{background:#0A0A0A}.vc-b.g{background:#F2F2F0;color:#0A0A0A}
.vc-skip{background:none;border:0;color:#888;font:700 12.5px inherit;font-family:inherit;cursor:pointer;padding:6px}
.vc-shade{position:fixed;inset:0;z-index:9001;background:rgba(10,10,10,.55)}
.vc-hole{position:fixed;z-index:9001;border-radius:16px;box-shadow:0 0 0 9999px rgba(10,10,10,.58);pointer-events:none;outline:3px solid #EF0606;outline-offset:3px;animation:vcpu 1.3s infinite;transition:.3s}
@keyframes vcpu{50%{outline-offset:9px}}
@keyframes vcfu{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes vcjump{0%{transform:scale(.3) rotate(-10deg)}70%{transform:scale(1.08)}100%{transform:none}}
@keyframes vcfall{to{transform:translateY(110vh) rotate(600deg)}}
@keyframes vcfl{0%,100%{transform:translateY(-8px) rotate(-4deg)}50%{transform:translateY(8px) rotate(4deg)}}
@keyframes vcbar{to{width:100%}}
.vc-win{position:fixed;inset:0;z-index:9005;background:rgba(255,255,255,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;animation:vcfu .3s both}
.vc-win .vc-face{width:130px;height:130px;animation:vcjump .7s cubic-bezier(.3,1.7,.5,1)}
.vc-win h2{font-size:32px;letter-spacing:-.03em;margin:18px 0 6px;font-weight:800}.vc-win p{color:#666;margin:0 0 18px;max-width:340px;line-height:1.45}
.vc-badge{display:inline-flex;gap:8px;background:#FFF1F1;color:#EF0606;font-weight:800;border-radius:999px;padding:8px 14px;margin-bottom:20px}
.vc-conf{position:fixed;top:-20px;width:10px;height:14px;z-index:9006;animation:vcfall 1.7s linear forwards;border-radius:2px}
.vc-wide{width:100%;max-width:340px;padding:16px;border-radius:16px;font-size:16px}
.vc-vid{position:fixed;inset:0;z-index:9010;background:#000;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;text-align:center}
.vc-vid .vc-glow{position:absolute;width:640px;height:640px;border-radius:50%;background:radial-gradient(circle,rgba(239,6,6,.38),transparent 62%)}
.vc-vid .vc-bar{position:absolute;top:calc(env(safe-area-inset-top) + 18px);left:18px;right:110px;height:3px;background:rgba(255,255,255,.22);border-radius:2px;overflow:hidden}.vc-vid .vc-bar i{display:block;height:100%;width:0;background:#fff}
.vc-vid .vc-sk{position:absolute;top:calc(env(safe-area-inset-top) + 8px);right:16px;background:rgba(255,255,255,.15);border:0;color:#fff;font:700 13px inherit;font-family:inherit;border-radius:999px;padding:9px 16px;cursor:pointer}
.vc-vid .vc-hero{width:140px;height:140px;animation:vcfl 3.6s ease-in-out infinite;position:relative}
.vc-vid .vc-hero .vc-face{width:140px;height:140px;box-shadow:0 30px 60px -10px rgba(239,6,6,.6)}
.vc-vid .vc-tx{position:relative;font-size:clamp(28px,7vw,46px);font-weight:800;letter-spacing:-.03em;margin-top:30px;min-height:2.6em;padding:0 22px;max-width:640px}
.vc-vid .vc-tx span{display:block;animation:vcfu .6s both}.vc-vid .vc-tx small{display:block;font-size:16px;font-weight:500;color:#aaa;letter-spacing:0;margin-top:10px}
.vc-vid .vc-go{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 28px);left:20px;right:20px;max-width:420px;margin:0 auto}
.vc-sheet{position:fixed;inset:0;z-index:9004;background:rgba(10,10,10,.5);display:flex;align-items:flex-end;justify-content:center}
.vc-sh{background:#fff;width:100%;max-width:480px;border-radius:26px 26px 0 0;padding:22px 20px calc(env(safe-area-inset-bottom) + 24px);animation:vcup .35s cubic-bezier(.2,1,.3,1);max-height:92vh;overflow:auto}
@media(min-width:821px){.vc-sheet{align-items:center}.vc-sh{border-radius:26px}}
@keyframes vcup{from{transform:translateY(100%)}to{transform:none}}
.vc-sh h2{margin:4px 0 6px;font-size:24px;letter-spacing:-.02em;font-weight:800}.vc-sh p{color:#666;margin:0 0 12px;line-height:1.45}
.vc-lab{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#888;display:flex;align-items:center;gap:8px;font-weight:700}.vc-lab:before{content:"";width:6px;height:6px;border-radius:50%;background:#EF0606}
.vc-seg{display:flex;background:#F2F2F0;border-radius:12px;padding:4px;margin:10px 0}.vc-seg button{flex:1;border:0;background:transparent;padding:9px;border-radius:9px;font:700 14px inherit;font-family:inherit;cursor:pointer}.vc-seg button.on{background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.08)}
.vc-steps{display:grid;gap:8px;margin:12px 0 16px}.vc-steps div{display:flex;gap:12px;align-items:center;background:#F4F4F2;border-radius:14px;padding:12px;font-size:14.5px}.vc-steps b{width:28px;height:28px;border-radius:50%;background:#0A0A0A;color:#fff;display:grid;place-items:center;flex:none;font-size:13px}
.vc-ch{display:flex;gap:14px;align-items:center;width:100%;text-align:left;border:1.5px solid #E8E8E5;background:#fff;border-radius:22px;padding:16px;margin-bottom:10px;cursor:pointer;font-family:inherit;color:#0A0A0A}.vc-ch:hover{border-color:#0A0A0A}
.vc-ch i{width:50px;height:50px;border-radius:15px;display:grid;place-items:center;flex:none;background:#0A0A0A}.vc-ch i.r{background:#EF0606}.vc-ch i svg{width:24px;height:24px}
.vc-ch b{font-size:17px;display:block}.vc-ch span{font-size:13.5px;color:#666}.vc-ch .vc-ar{margin-left:auto;color:#bbb;font-size:22px}
.vc-page{position:fixed;inset:0;z-index:9008;background:#fff;overflow:auto;display:flex;justify-content:center;padding:calc(env(safe-area-inset-top) + 40px) 20px 40px}
.vc-page .vc-col{width:100%;max-width:480px}
.vc-page h1{font-size:clamp(30px,7vw,42px);letter-spacing:-.035em;line-height:1.03;margin:8px 0 10px;font-weight:800}
.vc-page .vc-sub{color:#666;margin:0 0 22px;font-size:16px}
.vc-logo{display:flex;align-items:center;gap:10px;margin-bottom:26px}.vc-logo img{width:34px;height:34px;border-radius:9px;background:#000}.vc-logo b{letter-spacing:.2em;font-size:15px}
.vc-ann{position:fixed;inset:0;z-index:9007;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:20px}
.vc-ann .vc-c{background:#000;color:#fff;border-radius:26px;overflow:hidden;width:100%;max-width:420px;position:relative;animation:vcfu .4s both}
.vc-ann .vc-st{height:260px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 45%,rgba(239,6,6,.42),transparent 62%)}
.vc-ann .vc-st .vc-face{width:120px;height:120px;animation:vcjump .7s cubic-bezier(.3,1.7,.5,1)}
.vc-k{background:#fff;border-radius:50%;box-shadow:0 0 0 4px #EF0606,0 12px 30px rgba(0,0,0,.35)}.vc-k img{border-radius:50%}.vc-sig{font-size:13px;color:#999;margin:-6px 0 16px}.vc-sig b{color:#fff}
.vc-ann .vc-c{max-height:100%;overflow:auto}@media(max-height:640px){.vc-ann{padding:12px}.vc-ann .vc-st{height:150px}.vc-ann .vc-st .vc-face{width:96px;height:96px}}.vc-ann .vc-bd{padding:20px}.vc-ann h2{margin:6px 0 6px;font-size:24px;font-weight:800}.vc-ann p{color:#bbb;margin:0 0 16px;font-size:14.5px;line-height:1.45}
.vc-ann .vc-x{position:absolute;top:12px;right:12px;background:rgba(255,255,255,.15);border:0;color:#fff;border-radius:999px;padding:7px 12px;font:700 12px inherit;font-family:inherit;cursor:pointer}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* --- visage --- */
const OUTS={chef:1,boutique:1,pro:1};
function outfit(){const o=ls.g('vc-out');return OUTS[o]?o:''}
function setOutfit(act){const o=/restau|caf/i.test(act||'')?'chef':/boutique/i.test(act||'')?'boutique':act?'pro':'';if(o)ls.s('vc-out',o)}
function fname(m){const o=outfit();return o&&/^(talk|happy|star|wink)$/.test(m)?'face-'+o+'-'+m:'face-'+m}
function face(m){m=m||'talk';
 if(FACES)return `<div class="vc-face"><img src="${ROOT}coach/${fname(m)}.png" alt="${NAME}"></div>`;
 const E={happy:'<path d="M34 46q5-6 10 0M56 46q5-6 10 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',
  talk:'<circle cx="39" cy="45" r="5.5" fill="#fff"/><circle cx="61" cy="45" r="5.5" fill="#fff"/><circle cx="40" cy="46" r="2.6" fill="#0A0A0A"/><circle cx="62" cy="46" r="2.6" fill="#0A0A0A"/>',
  wink:'<circle cx="39" cy="45" r="5.5" fill="#fff"/><circle cx="40" cy="46" r="2.6" fill="#0A0A0A"/><path d="M55 46h11" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
  star:'<path d="M39 37l2.6 5.2 5.7.8-4.1 4 1 5.6-5.2-2.7-5.2 2.7 1-5.6-4.1-4 5.7-.8zM61 37l2.6 5.2 5.7.8-4.1 4 1 5.6-5.2-2.7-5.2 2.7 1-5.6-4.1-4 5.7-.8z" fill="#fff"/>',
  think:'<circle cx="39" cy="44" r="5.5" fill="#fff"/><circle cx="61" cy="44" r="5.5" fill="#fff"/><circle cx="41" cy="42" r="2.6" fill="#0A0A0A"/><circle cx="63" cy="42" r="2.6" fill="#0A0A0A"/>',
  oops:'<path d="M34 42l9 6M43 42l-9 6M57 42l9 6M66 42l-9 6" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'}[m]||'';
 const M={happy:'<path d="M37 60q13 13 26 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',talk:'<ellipse cx="50" cy="63" rx="7" ry="5" fill="#fff"/>',wink:'<path d="M39 61q11 8 22 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',star:'<path d="M35 58q15 19 30 0z" fill="#fff"/>',think:'<path d="M42 64h14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',oops:'<ellipse cx="50" cy="64" rx="5" ry="6" fill="#fff"/>'}[m]||'';
 return `<div class="vc-face"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#0A0A0A"/><circle cx="26" cy="58" r="6.5" fill="#EF0606" opacity=".75"/><circle cx="74" cy="58" r="6.5" fill="#EF0606" opacity=".75"/>${E}${M}</svg></div>`}
function kface(m){return `<div class="vc-face vc-k"><img src="${ROOT}coach/kehath-${m||'hello'}.png" alt="Kehath"></div>`}
const faceUrl=m=>FACES?ROOT+'coach/face-'+(m||'talk')+'.png':ROOT+'icon-vitriya-192.png';

/* --- sons --- */
let AC;const ac=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
document.addEventListener('pointerdown',ac,{once:true});
function tone(f,t,d,type,v){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.value=f;const n=a.currentTime+t;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v||.25,n+.02);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(a.destination);o.start(n);o.stop(n+d+.05)}
const snd={
 win:()=>{[[523,0],[659,.1],[784,.2],[1047,.32]].forEach(([f,t])=>tone(f,t,.38,'triangle',.32));tone(1568,.46,.55,'sine',.18)},
 pop:()=>{tone(660,0,.1,'triangle',.2);tone(990,.06,.14,'triangle',.16)},
 tap:()=>tone(880,0,.08,'sine',.12),
 bell:()=>{tone(1320,0,.42,'sine',.26);tone(1760,.12,.5,'sine',.2)},
 oops:()=>{tone(400,0,.15,'square',.08);tone(300,.12,.2,'square',.07)}};

/* --- outils --- */
let OV=null;const clear=()=>{if(OV){OV.remove();OV=null}document.querySelectorAll('[data-vcz]').forEach(e=>{e.style.zIndex=e.dataset.vcz;e.style.position=e.dataset.vcp;delete e.dataset.vcz;delete e.dataset.vcp})};
const mk=h=>{clear();OV=document.createElement('div');OV.className='vc-ov';OV.innerHTML=h;document.body.appendChild(OV);return OV};
function typeIn(el,t){let i=0;const f=()=>{if(!el.isConnected)return;el.textContent=t.slice(0,++i);if(i<t.length)setTimeout(f,18)};f()}
const bottom=()=>(innerWidth<821?96:28);

/* bulle : resolves sur un bouton ; o={mood,btn,btn2,skip,top,shade} */
function say(text,o){o=o||{};return new Promise(res=>{
 const ov=mk(`${o.shade?'<div class="vc-shade"></div>':''}<div class="vc-bub" style="${o.top?'top:calc(env(safe-area-inset-top) + 14px)':'bottom:'+bottom()+'px'}">${face(o.mood)}<div class="vc-t"><small>${NAME}</small><span class="vc-ty"></span>${o.btn||o.skip?`<div class="vc-acts">${o.btn?`<button class="vc-b" data-r="1">${o.btn}</button>`:''}${o.btn2?`<button class="vc-b g" data-r="2">${o.btn2}</button>`:''}${o.skip?'<button class="vc-skip" data-r="0">Passer le tuto</button>':''}</div>`:''}</div></div>`);
 snd.bell();typeIn(ov.querySelector('.vc-ty'),text);
 ov.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){snd.tap();clear();res(+b.dataset.r)}else if(!o.btn&&!o.skip){clear();res(1)}});
 if(o.auto)setTimeout(()=>{if(OV===ov){clear();res(1)}},o.auto)})}

/* tuto obligé : éclaire l'élément, il faut le toucher ; resolves 1 (touché) ou 0 (passé) */
function spot(sel,text,o){o=o||{};return new Promise(res=>{
 const el=typeof sel==='string'?document.querySelector(sel):sel;if(!el){res(1);return}
 el.scrollIntoView({block:'center',behavior:'instant'});
 setTimeout(()=>{const r=el.getBoundingClientRect();const top=r.top>innerHeight/2;
  const ov=mk(`<div class="vc-hole" style="left:${r.left-4}px;top:${r.top-4}px;width:${r.width+8}px;height:${r.height+8}px"></div><div class="vc-bub" style="${top?'top:calc(env(safe-area-inset-top) + 14px)':'bottom:'+bottom()+'px'}">${face(o.mood||'wink')}<div class="vc-t"><small>${NAME}</small><span class="vc-ty"></span><div class="vc-acts"><button class="vc-skip" data-r="0">Passer le tuto</button></div></div></div>`);
  ov.querySelector('.vc-hole').style.pointerEvents='none';
  el.dataset.vcz=el.style.zIndex||'';el.dataset.vcp=el.style.position||'';if(getComputedStyle(el).position==='static')el.style.position='relative';el.style.zIndex=9003;
  snd.bell();typeIn(ov.querySelector('.vc-ty'),text);
  const done=v=>{document.removeEventListener('click',cap,true);clear();res(v)};
  const cap=e=>{if(el.contains(e.target)){snd.tap();setTimeout(()=>done(1),0);return}
   const s=e.target.closest&&e.target.closest('[data-r="0"]');if(s){e.stopPropagation();done(0);return}
   e.stopPropagation();e.preventDefault();snd.oops();const t=ov.querySelector('.vc-ty');if(t)t.parentNode.style.animation='none',requestAnimationFrame(()=>{t.parentNode.style.animation='vcfu .3s both'})};
  document.addEventListener('click',cap,true)},120)})}

/* victoire */
function win(title,text,badge,btn){return new Promise(res=>{snd.win();try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch(e){}
 const ov=mk(`<div class="vc-win">${face('star')}<h2>${title}</h2><p>${text}</p>${badge?`<div class="vc-badge">${badge}</div>`:''}<button class="vc-b vc-wide" data-r="1">${btn||'Continuer'}</button></div>`);
 for(let i=0;i<46;i++){const c=document.createElement('i');c.className='vc-conf';c.style.left=Math.random()*100+'vw';c.style.background=['#EF0606','#0A0A0A','#FFB3B3'][i%3];c.style.animationDelay=Math.random()*.5+'s';ov.appendChild(c)}
 ov.addEventListener('click',e=>{if(e.target.closest('[data-r]')){snd.tap();clear();res(1)}})})}

/* vidéo d'accueil (scènes animées, passable) */
function video(scenes,o){o=o||{};return new Promise(res=>{const dur=scenes.length*2600;
 const ov=mk(`<div class="vc-vid"><div class="vc-glow"></div><div class="vc-bar"><i style="animation:vcbar ${dur}ms linear forwards"></i></div><button class="vc-sk">Passer ›</button><div class="vc-hero">${face('happy')}</div><div class="vc-tx"></div>${o.btn?`<div class="vc-go" style="display:none"><button class="vc-b vc-wide" style="max-width:none">${o.btn}</button></div>`:''}</div>`);
 let i=0,end=false;const tx=ov.querySelector('.vc-tx');const fin=()=>{if(end)return;end=true;clear();res()};
 const nx=()=>{if(end||!tx.isConnected)return;if(i>=scenes.length){if(o.btn){ov.querySelector('.vc-go').style.display='block'}else fin();return}
  const s=scenes[i++];tx.innerHTML=`<span>${s[0]}${s[1]?`<small>${s[1]}</small>`:''}</span>`;ov.querySelector('.vc-hero').innerHTML=face(s[2]||'happy');if(i===1)snd.bell();setTimeout(nx,2600)};
 ov.querySelector('.vc-sk').onclick=()=>{snd.tap();fin()};if(o.btn)ov.querySelector('.vc-go button').onclick=()=>{snd.win();fin()};nx()})}

/* annonce (une seule fois par clé) */
function announce(key,a){if(ls.g('vc-ann-'+key))return Promise.resolve(0);return new Promise(res=>{
 const ov=mk(`<div class="vc-ann"><div class="vc-c"><button class="vc-x" data-r="0">Passer</button><div class="vc-st">${a.by==='kehath'?kface(a.mood||'hello'):face('star')}</div><div class="vc-bd"><div class="vc-lab" style="color:#999">${a.by==='kehath'?'Le mot de Kehath':'Nouveau sur Vitriya'}</div><h2>${a.title}</h2><p>${a.text}</p>${a.by==='kehath'?'<div class="vc-sig"><b>Kehath</b> &middot; co-fondateur de Vitriya</div>':''}<button class="vc-b vc-wide" style="max-width:none" data-r="1">${a.btn||'Découvrir'}</button><button class="vc-skip" style="width:100%;margin-top:8px;color:#999" data-r="0">Plus tard</button></div></div></div>`);
 snd.bell();ov.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;ls.s('vc-ann-'+key,'1');if(+b.dataset.r)snd.win();else snd.tap();clear();res(+b.dataset.r)})})}

/* installation de l'icône Vitriya */
let BIP=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e});
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
function install(force){if(isStandalone())return Promise.resolve(0);const sn=+ls.g('vc-inst-snooze')||0;if(!force&&Date.now()<sn)return Promise.resolve(0);
 return new Promise(res=>{let os=isIOS?'i':'a';const draw=()=>{const ov=mk(`<div class="vc-sheet"><div class="vc-sh"><div style="display:flex;gap:14px;align-items:center"><img src="${ROOT}icon-vitriya-192.png" style="width:62px;height:62px;border-radius:16px;background:#000"><div><div class="vc-lab">Sur ton écran</div><h2>Mets Vitriya sur ton téléphone</h2></div></div>
 <p style="margin-top:10px">Une icône Vitriya qui ouvre directement ton espace. Et tu es prévenu de tes commandes.</p>
 <div class="vc-seg"><button data-os="a" class="${os==='a'?'on':''}">Android</button><button data-os="i" class="${os==='i'?'on':''}">iPhone</button></div>
 ${os==='a'?`<button class="vc-b vc-wide" style="max-width:none" data-r="ins">Installer Vitriya</button>${BIP?'':'<p style="font-size:13px;margin:10px 0 0">Si rien ne s’ouvre : menu ⋮ de Chrome, puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».</p>'}`:`<div class="vc-steps"><div><b>1</b>Ouvre ce lien dans Safari, puis touche Partager ⬆︎</div><div><b>2</b>Choisis « Sur l’écran d’accueil »</div><div><b>3</b>Touche « Ajouter »</div></div><button class="vc-b k vc-wide" style="max-width:none" data-r="ok">C’est fait</button>`}
 <button class="vc-skip" style="width:100%;margin-top:10px" data-r="later">Plus tard</button></div></div>`);
  ov.addEventListener('click',async e=>{const t=e.target.closest('[data-os],[data-r]');if(!t)return;if(t.dataset.os){os=t.dataset.os;snd.tap();return draw()}
   const r=t.dataset.r;if(r==='ins'){if(BIP){BIP.prompt();try{const c=await BIP.userChoice;BIP=null;if(c.outcome==='accepted'){snd.win();clear();ls.s('vc-inst-snooze',String(Date.now()+864e9));return res(1)}}catch(_){}}else return;}
   if(r==='ok'){snd.win();clear();ls.s('vc-inst-snooze',String(Date.now()+864e9));return res(1)}
   if(r==='later'){snd.tap();clear();ls.s('vc-inst-snooze',String(Date.now()+3*864e5));return res(0)}})};draw()})}

/* notification système avec le visage du coach */
function notify(title,body,mood){try{if('Notification' in window&&Notification.permission==='granted'){const o={body,icon:faceUrl(mood||'talk'),badge:ROOT+'icon-vitriya-192.png',tag:'vitriya',renotify:true,vibrate:[200,100,200]};
 if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)navigator.serviceWorker.getRegistration().then(r=>r&&r.showNotification?r.showNotification(title,o):new Notification(title,o)).catch(()=>new Notification(title,o));else new Notification(title,o)}}catch(e){}}

/* page plein écran (choix, etc.) */
function page(h){const ov=mk(`<div class="vc-page"><div class="vc-col">${h}</div></div>`);return ov}

window.VC={face,kface,snd,say,spot,win,video,announce,install,notify,page,clear,ls,NAME,isStandalone};
})();
