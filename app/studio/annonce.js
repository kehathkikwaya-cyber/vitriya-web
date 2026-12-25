/* Annonce animée de l'ouverture du Studio, présentée par Kehath (Bitmoji).
   studioAnnonce({root, studio, locked, sound}) : resolves 1 (ouvrir le Studio) ou 0 (plus tard). */
window.studioAnnonce=function(o){o=o||{};const root=o.root||'./',st=o.studio||root+'studio/',img=n=>`${st}annonce/${n}.webp`;
/* sons : le téléphone n'autorise le son qu'après un toucher, d'où l'écran « Ouvrir » si rien n'a encore été touché */
let A;try{A=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
const tone=(f,t,d,v,type)=>{if(!A||A.state!=='running')return;const q=A.createOscillator(),g=A.createGain(),n=A.currentTime+t;q.type=type||'triangle';q.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.02);g.gain.exponentialRampToValueAtTime(.001,n+d);q.connect(g);g.connect(A.destination);q.start(n);q.stop(n+d+.05)};
const snd={pop:()=>{tone(660,0,.1,.22);tone(990,.07,.16,.18)},tick:n=>tone(620+n*32,0,.06,.1),knock:()=>{tone(120,0,.14,.4,'sine');tone(110,.18,.16,.4,'sine')},win:()=>{[[523,0],[659,.1],[784,.2],[1047,.32]].forEach(([f,t])=>tone(f,t,.4,.3));tone(1568,.46,.6,.18,'sine')},ding:()=>{tone(1320,0,.4,.22,'sine');tone(1760,.1,.5,.16,'sine')}};
const css=`
.sa{position:fixed;inset:0;z-index:9020;overflow:hidden;background:#0A0A0A;color:#fff;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.sa *{box-sizing:border-box}
.sa-s{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:calc(env(safe-area-inset-top) + 72px) 24px calc(env(safe-area-inset-bottom) + 36px);clip-path:circle(0 at 50% 62%);visibility:hidden}
.sa-s.on{visibility:visible;animation:saIris .75s cubic-bezier(.7,0,.2,1) forwards}.sa-s.was{visibility:visible;clip-path:none}
.sa-s.bk{background:#0A0A0A}.sa-s.wh{background:#fff;color:#0A0A0A}.sa-s.rd{background:#EF0606}
.sa h2{font-size:clamp(38px,11.5vw,72px);line-height:1;letter-spacing:-.045em;font-weight:800;margin:0;max-width:11em;position:relative;z-index:3;text-wrap:balance}
.sa h2 span{display:inline-block;overflow:hidden;vertical-align:bottom;padding:.06em .04em .12em}.sa h2 i{display:inline-block;font-style:normal;transform:translateY(115%)}
.sa .on h2 i{animation:saWord .65s cubic-bezier(.2,1.25,.4,1) forwards;animation-delay:calc(.35s + var(--i)*.09s)}
.sa p{font-size:18px;line-height:1.4;margin:14px 0 0;max-width:24em;opacity:0;position:relative;z-index:3}.sa .on p{animation:saUp .5s 1.05s forwards}
.sa-k{width:clamp(150px,44vw,210px);aspect-ratio:1;border-radius:50%;background:#EBEEF1;box-shadow:0 0 0 6px #EF0606;margin-bottom:30px;position:relative;z-index:3;transform:scale(0)}
.rd .sa-k{box-shadow:0 0 0 6px #fff}.sa-k img{width:100%;height:100%;border-radius:50%;display:block}
.sa .on .sa-k{animation:saPop .8s .15s cubic-bezier(.3,1.7,.5,1) forwards}.sa .on .sa-k img{animation:saNod 2.4s 1s ease-in-out infinite}
.sa-k b{position:absolute;right:-26px;top:-8px;background:#fff;color:#0A0A0A;border-radius:22px 22px 22px 5px;padding:15px 17px;display:flex;gap:6px;transform:scale(0);transform-origin:0 100%}.sa .on .sa-k b{animation:saPop .5s .8s cubic-bezier(.3,1.7,.5,1) forwards}
.sa-k b u{width:9px;height:9px;border-radius:50%;background:#EF0606;animation:saDot 1s infinite}.sa-k b u:nth-child(2){animation-delay:.15s}.sa-k b u:nth-child(3){animation-delay:.3s}
.sa-rain{position:absolute;inset:-10% -4%;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;transform:rotate(-7deg)}
.sa-rain div{display:flex;flex-direction:column;gap:12px;transform:translateY(100%)}.sa-rain div:nth-child(2){margin-top:-90px}
.sa .on .sa-rain div{animation:saRain 4.6s .25s cubic-bezier(.1,.7,.3,1) forwards}.sa .on .sa-rain div:nth-child(2){animation-delay:.05s}.sa .on .sa-rain div:nth-child(3){animation-delay:.4s}
.sa-rain img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:14px;display:block}
.sa-num{position:relative;z-index:3;background:#fff;border-radius:34px;padding:22px 34px 26px;box-shadow:0 30px 70px -20px rgba(0,0,0,.5);transform:scale(0)}.sa .on .sa-num{animation:saPop .7s .7s cubic-bezier(.3,1.5,.5,1) forwards}
.sa-num strong{display:block;font-size:clamp(92px,30vw,170px);line-height:.95;letter-spacing:-.07em;font-weight:800;color:#EF0606;font-variant-numeric:tabular-nums}.sa-num em{font-style:normal;font-size:20px;white-space:nowrap;font-weight:700;letter-spacing:-.02em}
.sa-door{position:absolute;top:0;bottom:0;width:50.5%;background:#0A0A0A;z-index:5}.sa-door.l{left:0;border-right:3px solid #EF0606}.sa-door.r{right:0;border-left:3px solid #EF0606}
.sa-door:after{content:"";position:absolute;top:50%;width:9px;height:74px;border-radius:9px;background:#EF0606}.sa-door.l:after{right:18px}.sa-door.r:after{left:18px}
.sa .on .sa-door{animation:saShake .5s .55s,saL .8s 1.1s cubic-bezier(.7,0,.2,1) forwards}.sa .on .sa-door.r{animation:saShake .5s .55s,saR .8s 1.1s cubic-bezier(.7,0,.2,1) forwards}
.sa-in .sa-go button{background:#0A0A0A}.sa-in.on .sa-k{animation-delay:.2s!important}.sa-in.on h2 i{animation-delay:calc(.4s + var(--i)*.09s)!important}
.rd.on .sa-k{animation-delay:1.35s}.rd.on .sa-k img{animation-delay:2.2s}.rd.on h2 i{animation-delay:calc(1.5s + var(--i)*.1s)}.rd.on p{animation-delay:2.2s}
.sa-ray{position:absolute;left:50%;top:42%;width:200vmax;height:200vmax;margin:-100vmax;background:repeating-conic-gradient(rgba(255,255,255,.1) 0 9deg,transparent 9deg 18deg);animation:saSpin 40s linear infinite}
.sa-c{position:absolute;top:-24px;width:10px;height:16px;border-radius:2px;z-index:4;opacity:0}.sa .on .sa-c{animation:saFall 2.6s linear forwards}
.sa-card{position:relative;width:min(58vw,38vh,290px);aspect-ratio:4/5;margin-bottom:22px;transform:translateY(60px) rotate(4deg);opacity:0;z-index:3}.sa .on .sa-card{animation:saCard .7s .35s cubic-bezier(.2,1.3,.4,1) forwards}
.sa-card img{position:absolute;inset:0;width:100%;height:100%;border-radius:20px;box-shadow:0 26px 60px -22px rgba(0,0,0,.55)}
.sa-card img+img{clip-path:circle(0 at 50% 118%)}.sa .on .sa-card img:nth-child(2){animation:saInk .8s 1.6s ease-out forwards}.sa .on .sa-card img:nth-child(3){animation:saInk .8s 2.9s ease-out forwards}
.sa-sw{display:flex;gap:16px;margin-bottom:22px;position:relative;z-index:3}.sa-sw i{width:44px;height:44px;border-radius:50%;box-shadow:0 0 0 3px #fff,0 0 0 5px #ddd}
.sa .on .sa-sw i{animation:saTap .5s calc(1.35s + var(--i)*1.3s)}
.sa-fan{position:relative;width:min(52vw,34vh,260px);aspect-ratio:4/5;margin-bottom:46px}.sa-fan>img{position:absolute;inset:0;width:100%;height:100%;border-radius:18px;box-shadow:0 20px 50px -16px rgba(0,0,0,.7);transform:translateY(120%)}
.sa .on .sa-fan>img{animation:saFan .9s calc(.25s + var(--i)*.1s) cubic-bezier(.2,1.3,.4,1) forwards}
.sa-fan .sa-k{position:absolute;width:96px;right:-34px;bottom:-30px;margin:0;box-shadow:0 0 0 5px #EF0606}.sa .on .sa-fan .sa-k{animation-delay:1s}
.sa-go{opacity:0;width:100%;max-width:400px;margin-top:24px;position:relative;z-index:6}.sa .on .sa-go{animation:saUp .5s 1.4s forwards}
.sa button{font:inherit;cursor:pointer;border:0}.sa-go button{display:block;width:100%;min-height:58px;border-radius:999px;background:#EF0606;color:#fff;font-size:19px;font-weight:800;letter-spacing:-.01em;animation:saBeat 1.6s 2.2s infinite}
.sa-go button+button{background:none;color:#bbb;font-size:15px;font-weight:600;min-height:46px;animation:none;margin-top:4px}
.sa-top{position:absolute;z-index:10;top:calc(env(safe-area-inset-top) + 12px);left:16px;right:16px;pointer-events:none}.sa-top.dk{filter:invert(1)}
.sa-bars{display:flex;gap:5px}.sa-bars i{flex:1;height:4px;border-radius:4px;background:rgba(255,255,255,.3);overflow:hidden}.sa-bars i:before{content:"";display:block;height:100%;background:#fff;transform:scaleX(0);transform-origin:0 0}
.sa-bars i.ok:before{transform:none}.sa-bars i.cur:before{animation:saBar var(--d) linear forwards}
.sa-x{position:absolute;z-index:11;right:12px;top:calc(env(safe-area-inset-top) + 22px);background:rgba(128,128,128,.32);color:inherit;border-radius:999px;min-height:44px;padding:0 18px;font-weight:700;font-size:15px}
.sa-x.dk{color:#0A0A0A;background:rgba(255,255,255,.9)}
@keyframes saIris{to{clip-path:circle(150% at 50% 62%)}}@keyframes saWord{to{transform:none}}@keyframes saUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes saPop{from{transform:scale(0) rotate(-14deg)}to{transform:none}}@keyframes saNod{50%{transform:rotate(-4deg) translateY(-4px)}}@keyframes saDot{50%{transform:translateY(-6px)}}
@keyframes saRain{to{transform:translateY(-22%)}}@keyframes saL{to{transform:translateX(-101%)}}@keyframes saR{to{transform:translateX(101%)}}@keyframes saShake{25%{transform:translateX(-5px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}
@keyframes saSpin{to{transform:rotate(1turn)}}@keyframes saFall{0%{opacity:1}90%{opacity:1}to{opacity:0;transform:translateY(112vh) rotate(700deg)}}@keyframes saCard{to{opacity:1;transform:rotate(-2deg)}}
@keyframes saInk{to{clip-path:circle(150% at 50% 118%)}}@keyframes saTap{40%{transform:scale(.72)}70%{transform:scale(1.25)}}
@keyframes saFan{to{transform:translateX(calc((var(--i) - 1)*46%)) translateY(calc((var(--i) - 1)*(var(--i) - 1)*7%)) rotate(calc((var(--i) - 1)*11deg))}}
@keyframes saBeat{50%{transform:scale(1.035)}}@keyframes saBar{to{transform:none}}
@media(prefers-reduced-motion:reduce){.sa *,.sa .on *{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important}.sa-c,.sa-ray{display:none}.sa-bars i.cur:before{animation-duration:var(--d)!important}}`;
const w=(t)=>{let n=0;return '<h2>'+t.split(' ').map(x=>`<span><i style="--i:${n++}">${x}</i></span>`).join(' ')+'</h2>'};
const k=(m,x)=>`<div class="sa-k"><img src="${root}coach/kehath-${m}.png" alt="Kehath">${x||''}</div>`;
const pic=(n,s)=>`<img src="${img(n)}" alt="" style="${s||''}">`;
const conf=Array.from({length:44},(_,i)=>`<i class="sa-c" style="left:${(i*37)%100}%;background:${['#fff','#0A0A0A','#FFB3B3'][i%3]};animation-delay:${(1.35+(i*17%60)/100).toFixed(2)}s"></i>`).join('');
const S=[
 {c:'bk',d:3400,h:k('think','<b><u></u><u></u><u></u></b>')+w('Vous avez attendu.')+'<p>Longtemps, je sais. Merci d’être encore là.</p>',s:'pop'},
 {c:'wh',d:4200,h:`<div class="sa-rain">${[[1,5,3,7],[2,4,6,1],[3,7,5,2]].map(a=>`<div>${a.concat(a).map(n=>pic('c'+n)).join('')}</div>`).join('')}</div><div class="sa-num"><strong>0</strong><em>carrousels prêts à publier</em></div>`,s:'pop',n:1,dk:1},
 {c:'rd',d:5000,h:`<div class="sa-ray"></div><div class="sa-door l"></div><div class="sa-door r"></div>${conf}${k('top')}${w('Le Studio est ouvert.')}<p>Triple Root, Urbanism, Lyftmax. Tout est dedans.</p>`,s:'win',sd:1250,x:[[550,'knock']]},
 {c:'wh',d:5000,h:`<div class="sa-card">${pic('m0')}${pic('m1')}${pic('m2')}</div><div class="sa-sw"><i style="--i:0;background:#F2C14E"></i><i style="--i:1;background:#FF8A5C"></i></div>${w('Ta marque. Tes couleurs.')}<p>Change le texte, l’image et les couleurs, puis enregistre en HD.</p>`,x:[[1600,'ding'],[2900,'ding']],s:'pop',dk:1},
 {c:'bk',d:0,h:`<div class="sa-fan">${pic('c4','--i:0')}${pic('c6','--i:2')}${pic('c2','--i:1')}${k('wink')}</div>${w('À toi de publier.')}<p>${o.locked?'Le Studio est inclus à partir de la formule Starter.':'Choisis ton premier carrousel, il est prêt.'}</p><div class="sa-go"><button data-r="1">${o.locked?'Débloquer le Studio':'Ouvrir le Studio'}</button><button data-r="0">Plus tard</button></div>`,s:'win'}];
return new Promise(res=>{const el=document.createElement('div');el.className='sa';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Le Studio est ouvert');
 el.innerHTML=`<style>${css}</style>${S.map(s=>`<section class="sa-s ${s.c}">${s.h}</section>`).join('')}<section class="sa-s rd sa-in"><div class="sa-ray"></div>${k('hello')}${w('J’ai quelque chose pour toi.')}<div class="sa-go"><button data-in>Ouvrir</button></div></section><div class="sa-top"><div class="sa-bars">${S.map(s=>`<i style="--d:${s.d||400}ms"></i>`).join('')}</div></div><button class="sa-x" data-r="0">Passer</button>`;
 const sec=[...el.querySelectorAll('.sa-s:not(.sa-in)')],intro=el.querySelector('.sa-in'),top=el.querySelector('.sa-top'),bars=[...el.querySelectorAll('.sa-bars i')],x=el.querySelector('.sa-x');let i=-1,T=[];
 const play=n=>snd[n]&&snd[n]();
 const stop=()=>{T.forEach(clearTimeout);T=[]};
 const end=r=>{stop();document.removeEventListener('keydown',key);el.remove();setTimeout(()=>{try{A&&A.close()}catch(e){}},1500);res(r)};
 const show=n=>{stop();i=Math.max(0,Math.min(S.length-1,n));const s=S[i];sec.forEach((e,j)=>{e.classList.remove('on','was');e.style.zIndex=j===i?2:1;if(j===i-1)e.classList.add('was')});void el.offsetWidth;sec[i].classList.add('on');
  bars.forEach((b,j)=>{b.className=j<i?'ok':j===i?'cur':''});x.classList.toggle('dk',!!s.dk);el.querySelector('.sa-top').classList.toggle('dk',!!s.dk);x.hidden=i===S.length-1;
  T.push(setTimeout(()=>play(s.s),s.sd||350));
  if(s.n){const b=sec[i].querySelector('strong');b.textContent='0';const a=performance.now()+900,f=t=>{if(S[i]!==s||!el.isConnected)return;const q=Math.max(0,Math.min(1,(t-a)/1500));b.textContent=Math.round(260*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f);for(let n=0;n<14;n++)T.push(setTimeout(()=>snd.tick(n),900+n*85));T.push(setTimeout(snd.ding,2250))}
  (s.x||[]).forEach(([t,n])=>T.push(setTimeout(snd[n],t)))
  if(s.d)T.push(setTimeout(()=>show(i+1),s.d))};
 const key=e=>{if(e.key==='Escape')end(0);else if(i<0)return;else if(e.key==='ArrowRight')show(i+1);else if(e.key==='ArrowLeft')show(i-1)};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){if(+b.dataset.r)snd.win();return end(+b.dataset.r)}if(i<0){if(!intro.classList.contains('on'))return;try{A&&A.resume()}catch(_){}intro.classList.replace('on','was');top.hidden=false;show(0);return}if(e.clientX<innerWidth*.3)show(i-1);else if(i<S.length-1)show(i+1)});
 document.addEventListener('keydown',key);document.body.appendChild(el);
 /* images prêtes avant de jouer, 2,5 s au plus */
 Promise.race([Promise.all([...el.querySelectorAll('img')].map(m=>m.decode().catch(()=>0))),new Promise(r=>setTimeout(r,2500))]).then(()=>{if(!el.isConnected)return;const ua=navigator.userActivation;if(A&&A.state==='running'&&(!ua||ua.hasBeenActive)){intro.remove();show(0)}else{top.hidden=true;intro.classList.add('on')}})})};
