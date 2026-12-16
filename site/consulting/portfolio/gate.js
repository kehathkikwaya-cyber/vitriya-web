/* accès par code : le code n'est pas écrit dans la page, seulement son empreinte */
(function(){var H='a399f707af642db3f86e8d63d5cf18da7a07cdc5b4a6bfa1332e953947e3d24b',K='vp-ok';
async function sha(s){var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')}
async function ok(c){return (await sha(String(c||'').trim().toUpperCase()))===H}
window.VPG={ok:ok,code:function(){return localStorage.getItem(K)||''}};
document.documentElement.style.visibility='hidden';
(async function(){
 var q=new URLSearchParams(location.search).get('k');
 var c=q||localStorage.getItem(K)||'';
 if(c&&await ok(c)){localStorage.setItem(K,c);if(q)history.replaceState(null,'',location.pathname);document.documentElement.style.visibility='';return}
 localStorage.removeItem(K);
 var show=function(){document.body.innerHTML='<div style="min-height:100vh;display:grid;place-items:center;background:#0B0B0B;color:#fff;font-family:Inter Tight,Helvetica,Arial,sans-serif;text-align:center;padding:24px"><form id="vg" style="width:100%;max-width:340px"><img src="/v-red.png" alt="Vitriya" style="height:46px;margin-bottom:22px"><div style="font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:#999;margin-bottom:10px">Portfolio privé</div><h1 style="margin:0 0 18px;font-size:26px">Entre ton code d\'accès</h1><input id="vc" type="password" autocomplete="off" placeholder="Code" style="width:100%;box-sizing:border-box;padding:15px;border-radius:14px;border:1px solid #333;background:#161616;color:#fff;font-size:16px;text-align:center"><button style="margin-top:12px;width:100%;padding:15px;border:0;border-radius:14px;background:#EF0606;color:#fff;font-weight:700;font-size:16px;cursor:pointer">Entrer</button><div id="ve" style="color:#EF0606;margin-top:12px;font-size:14px;min-height:18px"></div></form></div>';
  document.documentElement.style.visibility='';
  document.getElementById('vg').onsubmit=async function(e){e.preventDefault();var v=document.getElementById('vc').value;if(await ok(v)){localStorage.setItem(K,v.trim().toUpperCase());location.reload()}else document.getElementById('ve').textContent='Code incorrect'}};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();
})()})();
