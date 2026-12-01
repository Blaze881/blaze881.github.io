(()=>{'use strict';
let lang=pickLang(),S={apps:[],collections:[],promos:[],currency:'$'},CFG={};
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=(k,v={})=>(((I18N[lang]||{})[k]??I18N.en[k]??k)+'').replace(/\{(\w+)\}/g,(_,x)=>v[x]??'');
const L=o=>o?(o[lang]||o.en||Object.values(o)[0]||''):'';
const price=a=>a.price?S.currency+Number(a.price).toFixed(2):t('free');
const rate=r=>`<span class="stars" style="--r:${+r||0}" role="img" aria-label="${+r||0}/5">★★★★★</span>`;
const fmt=n=>Number(n).toLocaleString(lang);
const tile=(a,big)=>`<a class="tile${big?' big':''}" href="#/app/${esc(a.id)}"><img src="${esc(a.img)}" alt="" loading="lazy"><div class="info"><div class="t">${esc(a.name)}</div><div class="m">${rate(a.rating)}<span>${esc(price(a))}</span></div></div></a>`;
const grid=(l,spot)=>l.length?`<div class="grid">${l.map(a=>tile(a,spot&&a.spotlight)).join('')}</div>`:`<p class="empty">${t('none')}</p>`;
const ctile=c=>`<a class="ctile" href="#/collection/${esc(c.id)}"><img src="${esc(c.img)}" alt="" loading="lazy"><strong>${esc(L(c.title))}</strong><span>${esc(L(c.desc))}</span></a>`;
function nav(h){const r=h.split('/')[1]||'spotlight',m={spotlight:'#/',apps:'#/apps',games:'#/games',overview:'#/overview',collections:'#/collections',collection:'#/collections'};
 $('#nav').innerHTML=[['spotlight','#/'],['apps','#/apps'],['games','#/games'],['collections','#/collections'],['overview','#/overview']].map(([k,u])=>`<a href="${u}"${(m[r]||'')===u||(!h&&k==='spotlight')?' aria-current="page"':''}>${t(k)}</a>`).join('')}
function route(){const h=location.hash.replace(/^#\/?/,''),p=h.split('/'),m=$('#main');let html='',title=t('spotlight');
 const A=S.apps,sp=[...A.filter(a=>a.spotlight),...A.filter(a=>!a.spotlight)];
 if(!h){html=`<h1>${t('spotlight')}</h1>${grid(sp,true)}<h2>${t('collections')}</h2><div class="cgrid">${S.collections.slice(0,3).map(ctile).join('')}</div>${promos()}`}
 else if(p[0]==='apps'||p[0]==='games'){title=t(p[0]);html=`<h1>${title}</h1>${grid(A.filter(a=>a.cat===(p[0]==='apps'?'app':'game')))}`}
 else if(p[0]==='collections'){title=t('collections');html=`<h1>${title}</h1><div class="cgrid">${S.collections.map(ctile).join('')}</div>`}
 else if(p[0]==='collection'){const c=S.collections.find(x=>x.id===p[1]);if(c){title=L(c.title);const l=A.filter(a=>(a.collections||[]).includes(c.id));html=`<a class="crumb" href="#/collections">${t('collections')}</a><h1>${esc(title)}</h1><p class="lead">${esc(L(c.desc))}</p>${l.length?grid(l):`<p class="empty">${t('noneIn')}</p>`}`}}
 else if(p[0]==='overview'){title=t('overview');html=`<h1>${t('ovTitle')}</h1><p class="lead">${t('ovText')}</p><p class="stats"><b>${t('nApps',{n:A.filter(a=>a.cat==='app').length})}</b><b>${t('nGames',{n:A.filter(a=>a.cat==='game').length})}</b></p>${promos()}`}
 else if(p[0]==='search'){const q=decodeURIComponent(p.slice(1).join('/')),l=A.filter(a=>(a.name+' '+a.publisher).toLowerCase().includes(q.toLowerCase()));title=t('results',{q});html=`<h1>${esc(title)}</h1>${grid(l)}`}
 else if(p[0]==='publisher'){const n=decodeURIComponent(p.slice(1).join('/'));title=n;html=`<h1>${esc(n)}</h1>${grid(A.filter(a=>a.publisher===n))}`}
 else if(p[0]==='app'){const a=A.find(x=>x.id===p[1]);if(a){title=a.name;html=detail(a)}}
 if(!html)html=`<h1>404</h1><p class="empty">${t('notFound')}</p>`;
 m.innerHTML=html;if(p[0]==='app'){const x=A.find(y=>y.id===p[1]);x&&reviews(x)}document.title=title+' – Store Apps+Games';nav(h?'#/'+h:'');scrollTo(0,0)}
function promos(){return S.promos.length?`<div class="promos">${S.promos.map(p=>`<div><img src="${esc(p.img)}" alt="" loading="lazy"><h3>${esc(L(p.title))}</h3><p>${esc(L(p.text))}</p></div>`).join('')}</div>`:''}
function detail(a){const more=S.apps.filter(x=>x.publisher&&x.publisher===a.publisher&&x.id!==a.id),d=L(a.desc),f=[['pub',a.publisher&&`<a href="#/publisher/${encodeURIComponent(a.publisher)}">${esc(a.publisher)}</a>`],['size',esc(a.size)],['updated',esc(a.updated)],['version',esc(a.version)]].filter(x=>x[1]);
 return `<a class="crumb" href="#/${a.cat==='game'?'games':'apps'}">${t('cat_'+a.cat)}</a><h1>${esc(a.name)}</h1><div class="app"><div class="side"><img class="icon" src="${esc(a.img)}" alt="${esc(a.name)}"><p class="price">${esc(price(a))}</p><div class="rate">${rate(a.rating)} ${t('nReviews',{n:fmt(a.reviews||0)})}</div>
 ${a.apk?`<a class="get" href="${esc(a.apk)}" rel="noopener" download>${t('install')}</a>`:`<button class="get" data-soon>${t('install')}</button>`}<p class="note">${t('unofficial')}</p>
 ${f.length?`<dl>${f.map(([k,v])=>`<dt>${t(k)}</dt><dd>${v}</dd>`).join('')}</dl>`:''}
 ${more.length?`<h4>${t('moreFrom',{p:esc(a.publisher)})}</h4><div class="mini">${more.map(x=>`<a href="#/app/${esc(x.id)}"><img src="${esc(x.img)}" alt="${esc(x.name)}"></a>`).join('')}</div>`:''}</div>
 <div class="body">${d?`<h2>${t('desc')}</h2><pre class="desc">${esc(d)}</pre>`:`<p class="desc">${t('noDesc')}</p>`}
 ${(a.screens||[]).length?`<h2>${t('shots')}</h2><div class="shots">${a.screens.map(s=>`<img src="${esc(s)}" alt="">`).join('')}</div>`:''}
 <section id="revs" data-id="${esc(a.id)}"></section></div></div>`}
const on=()=>CFG.supabaseUrl&&CFG.supabaseKey;
const sb=(p,o={})=>fetch(CFG.supabaseUrl+'/rest/v1/'+p,{...o,headers:{apikey:CFG.supabaseKey,Authorization:'Bearer '+CFG.supabaseKey,'Content-Type':'application/json',...(o.headers||{})}});
const when=d=>{const x=new Date(d);return isNaN(x)?d:x.toLocaleDateString(lang)};
const rform=a=>localStorage.getItem('rv_'+a.id)?`<p class="note">${t('rDone')}</p>`:`<form class="rf" data-app="${esc(a.id)}"><h3>${t('rWrite')}</h3><fieldset class="rpick"><legend class="sr">${t('rRating')}</legend>${[5,4,3,2,1].map(n=>`<input type="radio" name="rt" id="rt${n}" value="${n}"><label for="rt${n}" title="${n}">★</label>`).join('')}</fieldset><label for="rn">${t('rName')}</label><input id="rn" name="author" type="text" maxlength="40" autocomplete="nickname"><label for="rb">${t('rText')}</label><textarea id="rb" name="body" maxlength="1000" required></textarea><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="get rbtn" type="submit">${t('rSend')}</button><p class="note rmsg" role="status"></p></form>`;
async function reviews(a){const box=$('#revs');if(!box)return;
 let list=(a.reviewsList||[]).map(r=>({author:r.author,rating:r.rating,body:r.text,created_at:r.date}));
 if(on()){try{const r=await sb(`reviews?app_id=eq.${encodeURIComponent(a.id)}&select=author,rating,body,created_at&order=created_at.desc&limit=100`);if(r.ok)list=[...await r.json(),...list]}catch{}}
 const b=$('#revs');if(!b||b.dataset.id!==a.id)return;
 if(!on()&&!list.length)return;
 b.innerHTML=`<h2>${t('reviews')}</h2>${on()?rform(a):''}${list.length?list.map(r=>`<div class="rev">${rate(r.rating)}<span class="by">${esc(r.author)} · ${esc(when(r.created_at))}</span><p>${esc(r.body)}</p></div>`).join(''):`<p class="empty">${t('noRev')}</p>`}`}
document.addEventListener('submit',async e=>{const f=e.target.closest('.rf');if(!f)return;e.preventDefault();
 const fd=new FormData(f),m=f.querySelector('.rmsg'),id=f.dataset.app,rt=+fd.get('rt'),body=(fd.get('body')||'').trim();
 if(!rt||body.length<3){m.textContent=t('rPick');return}
 if(fd.get('website')){f.outerHTML=`<p class="msg">${t('rThanks')}</p>`;return}
 if(Date.now()-(+localStorage.getItem('rv_last')||0)<60000){m.textContent=t('rWait');return}
 const btn=f.querySelector('.rbtn');btn.disabled=true;
 try{const r=await sb('reviews',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({app_id:id,author:(fd.get('author')||'').trim()||t('anon'),rating:rt,body,lang})});if(!r.ok)throw 0;
  localStorage.setItem('rv_'+id,'1');localStorage.setItem('rv_last',Date.now());f.outerHTML=`<p class="msg">${t('rThanks')}</p>`}catch{btn.disabled=false;m.textContent=t('rErr')}});
let tt;function toast(s){const e=$('#toast');e.textContent=s;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)}
function chrome(){document.documentElement.lang=lang;$('#q').placeholder=t('searchPh');$('#q').setAttribute('aria-label',t('searchPh'));$('#sb').setAttribute('aria-label',t('search'));$('#foot').textContent=t('footer');$('#adm').textContent=t('admin');$('#lang').setAttribute('aria-label',t('lang'))}
$('#lang').innerHTML=Object.entries(LANGS).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
$('#lang').onchange=e=>{lang=e.target.value;localStorage.setItem('lang',lang);chrome();route()};
$('#sf').onsubmit=e=>{e.preventDefault();const q=$('#q').value.trim();if(q)location.hash='#/search/'+encodeURIComponent(q)};
document.addEventListener('click',e=>{if(e.target.closest('[data-soon]'))toast(t('soon'))});
addEventListener('hashchange',route);
$('#lang').value=lang;chrome();
(async()=>{try{S=await(await fetch('data/store.json',{cache:'no-cache'})).json()}catch{$('#main').innerHTML='<p class="empty">data/store.json</p>';return}
 try{CFG=await(await fetch('data/config.json',{cache:'no-cache'})).json()}catch{}
 if(on()){try{const r=await sb('review_stats?select=*');if(r.ok){const st={};(await r.json()).forEach(x=>st[x.app_id]=x);S.apps.forEach(x=>{x.rating=st[x.id]?.avg||0;x.reviews=st[x.id]?.n||0})}}catch{}}
 route()})();
})();
