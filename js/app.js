import { D, R, PR } from "./data.js";
import { DUA_CATS, DUAS, HADITH, KIDS, SURAHS, JUZ, QURAN_DAILY, HIFZ } from "./library.js";
import { items, key, dayTally, surahPlan, SLOTS } from "./today.js";
import { hijriOf, upcomingEvents, nextWeekday, addDays, MONTHS, MONTHS_AR, WEEKLY } from "./hijri.js";

/* ---------- STATE (every key starts with "ad3:"; other apps share this website's storage) ---------- */
const ld=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const today=()=>new Date().toLocaleDateString("en-CA");
// Saved data may be old or damaged: keep only the shapes the app expects.
const obj=v=>v&&typeof v==="object"&&!Array.isArray(v)?v:{};
const pick=(v,ok,d)=>ok.includes(v)?v:d;
const GOALS=[1,2,4,10,20],ADJ=[-2,-1,0,1],THEMES=["auto","light","dark"];
let CFG=Object.assign({ar:32,ro:true,en:true,prac:false,core:false,theme:"auto",vib:true,hadj:0,qgoal:4},obj(ld("ad3:cfg",{})));
CFG.ar=Math.min(56,Math.max(22,Math.round(+CFG.ar)||32));CFG.qgoal=pick(+CFG.qgoal,GOALS,4);CFG.hadj=pick(+CFG.hadj,ADJ,0);CFG.theme=pick(CFG.theme,THEMES,"auto");
let DAY=obj(ld("ad3:day",{}));DAY.c=obj(DAY.c);
let MEM=obj(ld("ad3:mem",{}));
let HIST=obj(ld("ad3:hist",{}));
let QR=obj(ld("ad3:quran",{}));QR={juz:obj(QR.juz),log:obj(QR.log),khatm:Math.max(0,Math.floor(+QR.khatm)||0)};
let LRN=obj(ld("ad3:learn",{}));LRN={h:obj(LRN.h),k:obj(LRN.k)};
let HZ=obj(ld("ad3:hifz",{}));
let SLOT="Fajr";let FI=0;
const fresh=()=>{if(DAY.d!==today())DAY={d:today(),c:{}}};
fresh();

function applyCfg(){const r=document.documentElement;r.style.setProperty("--ar",CFG.ar+"px");r.dataset.t=CFG.theme}
applyCfg();

/* ---------- HELPERS ---------- */
const $=s=>document.querySelector(s);
const H=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const isFri=()=>new Date().getDay()===5;
const list=(r,slot)=>items(R,r,slot,{core:CFG.core,fri:isFri()});
const cnt=(r,slot,x)=>DAY.c[key(r,slot,x.id)]||0;
const isDone=(r,slot,x)=>cnt(r,slot,x)>=x.n;
function pct(r,slot){const l=list(r,slot);if(!l.length)return 0;return l.filter(x=>isDone(r,slot,x)).length/l.length}
function rpct(r){return r==="pray"?PR.reduce((s,p)=>s+pct("pray",p),0)/PR.length:pct(r,"")}
// Surah to learn: one at a time, it stays until marked learned (logic in today.js).
function hz(){const p=surahPlan(HIFZ,HZ,today());if(JSON.stringify(p.st)!==JSON.stringify(HZ)){HZ=p.st;sv("ad3:hifz",HZ)}return p}
// The whole day once: each list, each prayer, Quran pages and the surah practice.
function tally(){
  const pg=QR.log[today()]||0,g=CFG.qgoal,p=hz();
  const extra=[{id:"quran",pct:Math.min(1,pg/g),full:pg>=g}];
  if(p.cur)extra.push({id:"hifz",pct:p.practised?1:0,full:p.practised});
  return dayTally(R,D,DAY.c,{core:CFG.core,fri:isFri()},extra);
}
function overall(){return tally().pct}
function persist(){HIST[today()]=Math.round(overall()*100);const ks=Object.keys(HIST).sort().slice(-30);const h={};ks.forEach(k=>h[k]=HIST[k]);HIST=h;sv("ad3:day",DAY);sv("ad3:hist",HIST)}
function saveQ(){const ks=Object.keys(QR.log).sort().slice(-60);const l={};ks.forEach(k=>l[k]=QR.log[k]);QR.log=l;sv("ad3:quran",QR)}
function vib(p){if(CFG.vib)try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
function ring(p,ic){const C=2*Math.PI*20;return `<div class="ring"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="none" stroke="var(--soft)" stroke-width="5"/><circle cx="24" cy="24" r="20" fill="none" stroke="var(--br)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(C*p).toFixed(1)} ${C.toFixed(1)}"/></svg><i>${ic}</i></div>`}
function nowRoutine(){const h=new Date().getHours();if(h>=4&&h<10)return"morning";if(h>=10&&h<15)return"day";if(h>=15&&h<20)return"evening";return"sleep"}
const hijriToday=()=>hijriOf(new Date(),CFG.hadj);
const hijriText=h=>`${h.d} ${MONTHS[h.m-1]} ${h.y} AH`;
const gDate=(d,o)=>d.toLocaleDateString("en-GB",o||{weekday:"short",day:"numeric",month:"short",year:"numeric"});
const daysText=n=>n===0?"Today":n===1?"Tomorrow":`in ${n} days`;
const dayNo=()=>Math.floor(new Date(today()+"T00:00:00Z").getTime()/864e5);
const gradeBadge=g=>`<span class="b ${/weak/i.test(g)?"wk":/debated/i.test(g)?"n":""}">${H(g)}</span>`;
const quranLink=n=>{n=String(n);return "https://quran.com/"+(n.includes(":")?n.replace(":","/"):n.split("-")[0])};

/* ---------- SHARED PIECES ---------- */
function phrases(ph){
  return ph.trim().split("\n").map(l=>{const [a,r,e]=l.split(" | ");return `<div class="ph"><div class="ar" lang="ar" dir="rtl">${H(a)}</div><div class="ro">${H(r)}</div><div class="en">${H(e)}</div></div>`}).join("");
}
const ytLink=q=>`<a class="yt" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}">▶ Listen on YouTube</a>`;
const memBtn=id=>{const m=!!MEM[id];return `<button class="sm ${m?"on":""}" style="min-height:36px" data-a="mem" data-id="${H(id)}">${m?"✓ Memorized":"Mark memorized"}</button>`};

/* ---------- ROUTINES (unchanged behaviour) ---------- */
function card(r,slot,x){
  if(x.act){const on=cnt(r,slot,x)>=1;return `<button class="act ${on?"on":""}" data-a="act" data-k="${H(key(r,slot,x.id))}"><i>${on?"✓":""}</i><span>${H(x.text)}</span></button>`}
  const it=D[x.id],v=cnt(r,slot,x),d=v>=x.n,k=H(key(r,slot,x.id));
  return `<section class="card ${d?"done":""}" id="c-${H(x.id)}">
  <div class="bd">${x.core?'<span class="b core">Core</span>':'<span class="b">Extra</span>'}${it.p?`<span class="b p">Poster #${it.p}</span>`:""}<span class="b n">× ${x.n}</span></div>
  <div class="ct">${H(it.t)}</div>
  ${phrases(it.ph)}
  ${it.note?`<div class="note">${H(it.note)}</div>`:""}
  <p class="src">${H(it.s)} · ${H(it.g)}${it.chk?" · source checked ✓":""}</p>
  <div class="row">
   <button class="tap ${d?"d":""}" data-a="tap" data-k="${k}" data-n="${x.n}" aria-label="Count ${H(it.t)}, ${v} of ${x.n}"><b>${d?"✓":v}</b><span>${d?"Done · "+v+" of "+x.n:v+" of "+x.n+" · tap to count"}</span></button>
   <div style="display:grid;gap:8px"><button class="sm" data-a="undo" data-k="${k}" aria-label="Undo one">−1</button><button class="sm" data-a="reset" data-k="${k}">Reset</button></div>
  </div>
  <div class="links">${memBtn(x.id)}${ytLink(it.yt)}</div>
  </section>`;
}
function routineView(r){
  const def=R[r],pray=r==="pray";
  const l=list(r,SLOT);const p=pct(r,SLOT);const dn=l.filter(x=>isDone(r,SLOT,x)).length;
  return `${pray?`<div class="seg">${PR.map(s=>`<button class="chip ${s===SLOT?"on":""}" data-a="slot" data-s="${s}">${pct("pray",s)>=1?"✓ ":""}${s}</button>`).join("")}</div>`:""}
  <div class="bar"><i style="width:${Math.round(p*100)}%"></i></div>
  <div class="meta"><span>${dn} of ${l.length} complete${CFG.core?" (Core only)":""}</span><span>${def.when}</span></div>
  <div class="row" style="margin:8px 0"><a class="go" style="margin:0;flex:1;text-align:center;text-decoration:none" href="#${r}-focus${pray?"/"+SLOT:""}">▶ Focus mode (one at a time)</a></div>
  <details class="tip"><summary>How and when</summary><ul>${def.tips.map(t=>`<li>${H(t)}</li>`).join("")}</ul></details>
  ${l.map(x=>card(r,SLOT,x)).join("")}
  <div class="row"><button class="sm" style="flex:1;min-height:44px" data-a="resetall" data-r="${r}">Reset this list</button></div>`;
}
function focusView(r){
  const l=list(r,SLOT).filter(x=>!x.act);
  if(!l.length)return `<div class="card fin">Nothing to show here.</div>`;
  if(FI>=l.length)FI=l.length-1;if(FI<0)FI=0;
  const allDone=l.every(x=>isDone(r,SLOT,x));
  const x=l[FI];
  return `${r==="pray"?`<div class="seg">${PR.map(s=>`<button class="chip ${s===SLOT?"on":""}" data-a="slot" data-s="${s}" data-f="1">${s}</button>`).join("")}</div>`:""}
  <div class="dots">${l.map((y,i)=>`<i class="${isDone(r,SLOT,y)?"d":""} ${i===FI?"c":""}"></i>`).join("")}</div>
  <div class="meta"><span>${FI+1} of ${l.length}</span><span>${R[r].t}${r==="pray"?" · "+SLOT:""}</span></div>
  <div class="fx">${card(r,SLOT,x)}</div>
  ${allDone?`<div class="card fin"><div class="ar" lang="ar">بَارَكَ اللّٰهُ فِيكَ</div><p><b>All done.</b> May Allah accept it from you.</p></div>`:""}
  <div class="nav"><button class="ib" style="padding:0 18px" data-a="prev">← Back</button><button class="ib" style="padding:0 18px" data-a="skip">Skip</button><button class="ib" style="padding:0 18px" data-a="next">Next →</button></div>`;
}

/* ---------- TODAY ---------- */
const fmt=n=>n.toLocaleString("en-IN");
function tkRow(href,ic,title,sub,full,pct){return `<a class="tk ${full?"on":""}" href="${href}"><i aria-hidden="true">${full?"✓":""}</i><div><b>${ic} ${H(title)}</b><span>${sub}</span></div><em>${full?"Done":Math.round(pct*100)+"%"}</em></a>`}
function homeView(){
  const nr=nowRoutine(),def=R[nr];
  const t=tally(),p=hz();
  const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=d.toLocaleDateString("en-CA");days.push([d.toLocaleDateString(undefined,{weekday:"narrow"}),HIST[k]||0,k===today()])}
  const next=upcomingEvents(new Date(),CFG.hadj,60).find(e=>e.id!=="white"&&e.days<=45);
  const hd=HADITH[dayNo()%HADITH.length];
  const pg=QR.log[today()]||0,g=CFG.qgoal;
  const rowsBy=Object.fromEntries(t.rows.map(x=>[x.r,x]));
  const rr=r=>{const x=rowsBy[r];if(!x)return "";const L=R[r];return tkRow("#"+r,L.ic,L.t,`${x.done} of ${x.items}${x.dt?` · ${fmt(x.dz)} / ${fmt(x.dt)} dhikr`:""}`,x.full,x.pct)};
  const prz=t.pray.reduce((s,x)=>s+x.dz,0),prt=t.pray.reduce((s,x)=>s+x.dt,0),prd=t.pray.filter(x=>x.full).length;
  return `${isFri()?`<div class="note" style="margin:0 0 12px">🕌 It is Friday: read Surah Al-Kahf and send extra durood.</div>`:""}
  <a class="now" href="#${nr}"><span class="big">${def.ic}</span><div><b>Now: ${def.t}</b><span>${def.when}</span></div><span class="go">Start</span></a>
  <section class="card tl" aria-label="Today's list">
   <div class="tsum"><div><b>${t.done} of ${t.total}</b><span>done today</span></div><div><b>${fmt(t.dz)}</b><span>of ${fmt(t.dt)} dhikr</span></div></div>
   <div class="bar"><i style="width:${Math.round(t.pct*100)}%"></i></div>
   ${rr("morning")}${rr("day")}${rr("evening")}${rr("sleep")}
   ${tkRow("#quran","📖","Quran reading",`${pg} of ${g} ${g===1?"page":"pages"}`,pg>=g,Math.min(1,pg/g))}
   ${p.cur?tkRow("#quran/hifz","🧠","Learn: "+p.cur.t,`Surah ${p.idx+1} of ${p.total} · day ${p.day}${p.practised?" · practised":p.missed?" · carried over":""}`,p.practised,p.practised?1:0):""}
   ${rr("father")}
  </section>
  <div class="h2">After each prayer · ${prd} of 5 · ${fmt(prz)} / ${fmt(prt)} dhikr</div>
  <div class="pgrid">${t.pray.map(x=>`<a class="pb ${x.full?"on":""}" href="#pray/${x.slot}" aria-label="After ${x.slot}: ${x.done} of ${x.items} done"><b>${x.slot}</b><span>${x.full?"✓ Done":x.done+" / "+x.items}</span><i style="width:${Math.round(x.pct*100)}%"></i></a>`).join("")}</div>
  <p class="src" style="margin:6px 2px 0">Counted on their own, once per prayer. Nothing from this list is repeated in "Through the day".</p>
  ${next?`<a class="now ev-now" style="margin-top:14px" href="#cal"><span class="big">${next.ic}</span><div><b>${H(next.title)}</b><span>${daysText(next.days)} · ${gDate(next.date,{day:"numeric",month:"short"})} · tap to prepare</span></div></a>`:""}
  <div class="h2">Hadith of the day</div>
  ${hadithCard(hd,true)}
  <div class="hero"><div class="ar" lang="ar">وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ</div><p>"And when I am ill, it is He who cures me." (26:80)</p></div>
  <a class="tile" href="#sick" style="margin:0 0 12px">${ring(rpct("sick"),R.sick.ic)}<div><b>${R.sick.t}</b><span>Only when needed, not counted in today's list</span></div></a>
  <div class="h2">Last 7 days (today's list)</div>
  <div class="card" style="margin-top:0"><div class="hist">${days.map(([l,v,t])=>`<div><i style="height:${Math.max(4,v*0.5)}px;${t?"background:var(--gold)":""}"></i>${l}</div>`).join("")}</div></div>
  <div class="h2">Learning</div>
  <div class="card" style="margin-top:0"><b>${p.learned} of ${p.total} surahs learned · ${Object.keys(MEM).length} duas memorized · ${Object.keys(LRN.h).length} of ${HADITH.length} hadith learned · ${Object.keys(LRN.k).length} of ${KIDS.length} kids cards done</b><div class="meta" style="margin-top:4px"><span>Open Settings and turn on <b>Practice mode</b> to blur the Roman and English lines. Say it from memory, then tap the line to check yourself.</span></div></div>
  <p class="foot">Counts start fresh every day and are saved on this device only. The surah you are learning stays until you mark it learned. Everything here is recommended (sunnah), not obligatory, except the five daily prayers and the fast of Ramadan.</p>`;
}

/* ---------- DUAS ---------- */
function duaShape(d){const base=d.ref?D[d.ref]:d;return{id:d.ref||d.id,t:d.t,ph:base.ph,note:d.note||base.note,s:d.s,g:d.g,yt:base.yt||(d.t+" dua "+d.ph.trim().split("\n")[0].split(" | ")[1])}}
function duaCard(d){
  const x=duaShape(d);
  return `<section class="card" id="d-${H(d.id)}">
  <div class="ct">${H(x.t)}</div>
  ${phrases(x.ph)}
  ${x.note?`<div class="note">${H(x.note)}</div>`:""}
  <p class="src">${H(x.s)} · ${gradeBadge(x.g)}</p>
  <div class="links">${memBtn(x.id)}${ytLink(x.yt)}</div></section>`;
}
function duasView(cat){
  if(cat){const c=DUA_CATS.find(c=>c.id===cat);if(!c)return duasView();
    return `<p class="lead">${H(c.sub)}</p>${DUAS.filter(d=>d.cat===cat).map(duaCard).join("")}
    <p class="foot">Learn one at a time. Say it at its moment for a week, then mark it memorized.</p>`}
  return `<p class="lead">Short duas for the moments of every day, from the Quran and authentic hadith. Learn them so you say them without the app.</p>
  <div class="grid">${DUA_CATS.map(c=>{const ds=DUAS.filter(d=>d.cat===c.id);const m=ds.filter(d=>MEM[d.ref||d.id]).length;
    return `<a class="tile" href="#duas/${c.id}"><span class="big" style="font-size:30px">${c.ic}</span><div><b>${H(c.t)}</b><span>${m} of ${ds.length} memorized</span></div></a>`}).join("")}</div>
  <div class="tip">The adhkar for morning, evening, after prayer and sleep are on the Today tab, with counters.</div>`;
}

/* ---------- QURAN ---------- */
function qStreak(){let n=0;for(let i=0;i<400;i++){const k=addDays(new Date(),-i).toLocaleDateString("en-CA");if(QR.log[k]>0)n++;else if(i>0)break}return n}
function quranView(sub){
  if(sub==="hifz")return hifzView();
  if(sub){const s=SURAHS.find(x=>x.id===sub);if(s)return surahView(s)}
  const pg=QR.log[today()]||0,g=CFG.qgoal,done=Object.keys(QR.juz).length,left=30-done;
  const wd=new Date().getDay();
  const todayList=QURAN_DAILY.filter(q=>(q.days==="all"||q.days.includes(wd))&&(!q.k||list(q.k.split("|")[0],"").some(x=>x.id===q.id)));
  const est=left?Math.ceil(left*20/g):0;
  const goals=[[1,"1 page"],[2,"2 pages"],[4,"4 pages"],[10,"10 pages"],[20,"1 para"]];
  return `<div class="card">
   <div class="ct">Today's reading</div>
   <div class="qrow"><button class="sm big2" data-a="qpg" data-d="-1" aria-label="One page less">−</button>
    <div class="qnum"><b>${pg}</b><span>of ${g} pages today</span></div>
    <button class="tap" style="min-height:64px;flex:0 0 96px" data-a="qpg" data-d="1" aria-label="I read one more page"><b style="font-size:28px">+1</b><span>page</span></button></div>
   <div class="bar" style="margin-top:10px"><i style="width:${Math.min(100,Math.round(pg/g*100))}%"></i></div>
   <div class="meta"><span>${qStreak()} day streak</span><span>${pg>=g?"Goal done ✓":""}</span></div>
   <div class="h3">Daily goal</div>
   <div class="seg wrap">${goals.map(([n,t])=>`<button class="chip ${g===n?"on":""}" data-a="qgoal" data-n="${n}">${t}</button>`).join("")}</div>
   <p class="src">Al-Mulk, the end of Al-Baqarah and Al-Kahf share one tick with the Before sleep and Through the day lists, so they count once. About 20 pages make one para. 4 pages after each of the 5 prayers is 1 para a day: the whole Quran in a month (a good Ramadan plan). 2 pages a day finishes it in about 10 months.</p>
  </div>
  <div class="h2">Learn a surah for your prayers</div>
  ${(()=>{const p=hz();return p.cur?`<a class="now" href="#quran/hifz"><span class="big">🧠</span><div><b>${H(p.cur.t)} · day ${p.day}</b><span>Surah ${p.idx+1} of ${p.total}${p.practised?" · practised today ✓":" · stays until you learn it"}</span></div><span class="go">Learn</span></a>`:`<a class="now" href="#quran/hifz"><span class="big">🧠</span><div><b>All ${p.total} surahs learned</b><span>Review them</span></div></a>`})()}
  <div class="h2">Special reading for today</div>
  ${todayList.map(q=>{const k=q.k||"quran||"+q.id,on=!!DAY.c[k];return `<div class="qd"><button class="act ${on?"on":""}" data-a="act" data-k="${H(k)}"><i>${on?"✓":""}</i><span>${H(q.t)}</span></button><a class="yt" href="#quran/${q.surah}">Why</a></div>`}).join("")}
  <div class="h2">Khatm (whole Quran) · ${done} of 30 paras${QR.khatm?` · ${QR.khatm} completed before`:""}</div>
  <div class="card" style="margin-top:0">
   <div class="bar"><i style="width:${Math.round(done/30*100)}%"></i></div>
   <p class="src">Tap a para when you finish it.${left?` About ${est} days left at ${g} ${g===1?"page":"pages"} a day.`:""}</p>
   <div class="juz">${JUZ.map((j,i)=>{const n=i+1,on=!!QR.juz[n];return `<button class="${on?"on":""}" data-a="juz" data-n="${n}" aria-pressed="${on}" aria-label="Para ${n}, ${H(j.name)}"><b>${n}</b><span class="arj" lang="ar">${H(j.ar)}</span><small>${H(j.name)}</small></button>`}).join("")}</div>
   ${left===0?`<div class="card fin" style="margin:12px 0 0"><div class="ar" lang="ar">الْحَمْدُ لِلّٰهِ</div><p><b>Khatm complete!</b> Make dua now, it is a time of acceptance.</p><button class="tap" style="min-height:52px;width:100%" data-a="khatm"><b style="font-size:17px">Start a new khatm</b></button></div>`:""}
  </div>
  <div class="h2">What to read and when</div>
  ${SURAHS.map(s=>`<a class="sr" href="#quran/${s.id}"><div class="ar arname" lang="ar">${H(s.ar)}</div><div><b>${H(s.t)}</b><span>${H(s.when)}</span></div>${gradeBadge(s.g)}</a>`).join("")}
  <p class="foot">Grades: Quran and Sahih are certain. Hasan is good and reliable. Weak means the special reward is not proven, but reading the Quran is always good.</p>`;
}
function hifzView(){
  const p=hz();
  const all=`<div class="h2">All ${p.total} surahs · ${p.learned} learned</div>
  <div class="hl">${HIFZ.map((h,i)=>{const on=!!p.st.done[h.n],c=!!p.cur&&p.cur.n===h.n;return `<button class="hz ${on?"on":""} ${c?"c":""}" data-a="hzt" data-n="${H(h.n)}" aria-pressed="${on}"><i aria-hidden="true">${on?"✓":i+1}</i><span>${H(h.t)}${c?" · learning now":""}</span><span class="arj" lang="ar">${H(h.ar)}</span></button>`}).join("")}</div>
  <p class="src">Already know some? Tap them to mark them learned and the next one comes up. Tap again to learn it again.</p>`;
  if(!p.cur)return `<div class="card fin"><div class="ar" lang="ar">مَا شَاءَ اللّٰهُ</div><p><b>All ${p.total} learned.</b> Keep them fresh: recite a different one in each prayer.</p></div>${all}`;
  const c=p.cur;
  return `<section class="card">
   <div class="bd" style="justify-content:center"><span class="b core">Surah ${p.idx+1} of ${p.total}</span><span class="b n">Day ${p.day}</span><span class="b n">Quran ${H(c.n)}</span></div>
   <div class="ar" lang="ar" style="font-size:calc(var(--ar) + 4px);line-height:1.7">${H(c.ar)}</div>
   <div class="ct" style="text-align:center;margin-top:0">${H(c.t)}</div>
   ${p.missed?`<div class="note">Not practised yesterday. It is still here, so just carry on today. No need to start again.</div>`:""}
   <details class="tip"><summary>How to learn it (10 minutes a day)</summary><ol>
    <li>Listen to it 3 times while reading along.</li>
    <li>Take one line. Read it 5 times, then say it without looking.</li>
    <li>Add the next line and say both together. Keep going to the end.</li>
    <li>Say the whole surah from memory once, then recite it in a sunnah prayer today.</li>
    <li>Turn on Practice mode in Settings to blur the reading and meaning while you test yourself.</li></ol></details>
   ${phrases(c.ph)}
   <div class="row"><button class="tap ${p.practised?"d":""}" data-a="hzp" aria-pressed="${p.practised}"><b style="font-size:20px">${p.practised?"✓ ":""}I practised today</b><span>${p.practised?"Done for today":"Not done today? It stays for tomorrow"}</span></button></div>
   <div class="row"><button class="sm" style="flex:1;min-height:48px" data-a="hzl">I know it by heart · next surah →</button></div>
   <div class="links">${ytLink("surah "+c.t+" recitation slow")}<a class="yt" target="_blank" rel="noopener" href="${quranLink(c.n)}">📖 Read on quran.com</a></div>
  </section>
  <div class="tip"><b>In your prayer:</b> in the first two rakat, after Al-Fatiha, recite a surah you know. The Prophet ﷺ recited Al-Fatiha and a surah in each of the first two rakat of Dhuhr (Bukhari 776). Use the one you are learning in your sunnah prayers so it sticks.</div>
  ${all}`;
}
function surahView(s){
  const ph=s.ph||(s.ref?D[s.ref].ph:s.refs?s.refs.map(r=>D[r].ph.trim()).join("\n"):"");
  return `<section class="card">
   <div class="ar" lang="ar" style="font-size:calc(var(--ar) + 6px)">${H(s.ar)}</div>
   <div class="bd" style="justify-content:center">${gradeBadge(s.g)}<span class="b n">Surah ${H(s.n)}</span></div>
   <p><b>When:</b> ${H(s.when)}</p>
   <div class="note ${s.g==="Weak"?"weak":""}">${s.g==="Weak"?"<b>Honest note:</b> ":""}${H(s.why)}</div>
   <p class="src">${H(s.s)}</p></section>
  ${ph?`<section class="card">${phrases(ph)}</section>`:""}
  <div class="links"><a class="yt" target="_blank" rel="noopener" href="${quranLink(s.n)}">📖 Read on quran.com</a>${ytLink("surah "+s.t+" recitation")}</div>`;
}

/* ---------- CALENDAR ---------- */
function calView(){
  const now=new Date(),h=hijriToday();
  const ev=upcomingEvents(now,CFG.hadj);
  const fri=nextWeekday(now,5),mon=nextWeekday(now,1),thu=nextWeekday(now,4),mt=mon<thu?mon:thu;
  const weekly=[[WEEKLY[0],fri],[WEEKLY[1],mt]];
  const evCard=(e,date,days,sub)=>`<details class="ev ${days<=14?"soon":""}"><summary><span class="big">${e.ic}</span><div><b>${H(e.title)}</b><span>${gDate(date)}${sub?" · "+H(sub):""}</span></div><em>${daysText(days)}</em></summary>
    <div class="evb"><div class="h3">How to prepare</div><ul>${e.tips.map(t=>`<li>${H(t)}</li>`).join("")}</ul><p class="src">${H(e.src)}</p></div></details>`;
  return `<div class="card hcal">
   <div class="ar" lang="ar" style="font-size:calc(var(--ar) - 2px);line-height:1.6">${H(MONTHS_AR[h.m-1])}</div>
   <div class="hd">${h.d} ${MONTHS[h.m-1]} ${h.y}</div>
   <div class="meta" style="justify-content:center">${gDate(now,{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div>
   <div class="h3" style="text-align:center">Moon sighting adjustment</div>
   <div class="seg wrap" style="justify-content:center">${[-2,-1,0,1].map(n=>`<button class="chip ${CFG.hadj===n?"on":""}" data-a="hadj" data-n="${n}">${n>0?"+":""}${n===0?"0 (Saudi)":n} ${Math.abs(n)===1?"day":n?"days":""}</button>`).join("")}</div>
   <p class="src" style="text-align:center">This date is calculated (Umm al-Qura, Saudi). In India the new moon is often seen a day later, so the date can be one day behind. Follow your local masjid and set −1 if needed. An Islamic day starts at Maghrib, so its night comes before its day.</p>
  </div>
  <div class="h2">Coming up</div>
  ${ev.map(e=>evCard(e,e.date,e.days,e.id==="white"?`${MONTHS[e.h.m-1]} 13 to 15`:`${e.h.d} ${MONTHS[e.h.m-1]}`)).join("")}
  <div class="h2">Every week</div>
  ${weekly.map(([e,d])=>evCard(e,d,Math.round((d-addDays(now,0))/864e5),"")).join("")}
  <div class="tip">At the start of each month, look for the new moon with the children and say the new moon dua (Duas → Manners and moments).</div>`;
}

/* ---------- LEARN ---------- */
function hadithCard(h,short){
  const on=!!LRN.h[h.id];
  return `<section class="card">
   <div class="bd"><span class="b">${H(h.topic)}</span>${gradeBadge(h.g)}</div>
   <div class="ph"><div class="ar" lang="ar" dir="rtl">${H(h.ar)}</div><div class="ro">${H(h.ro)}</div><div class="en">${H(h.en)}</div></div>
   <div class="note"><b>Live it today:</b> ${H(h.do)}</div>
   <p class="src">${H(h.s)}</p>
   <div class="links"><button class="sm ${on?"on":""}" style="min-height:36px" data-a="lh" data-id="${H(h.id)}">${on?"✓ Learned":"Mark learned"}</button><button class="sm" style="min-height:36px" data-a="share" data-id="${H(h.id)}">Share</button>${short?`<a class="yt" href="#learn">All hadith →</a>`:""}</div></section>`;
}
function kidCard(k,i){
  const on=!!LRN.k[i];
  return `<section class="card kid">
   <div class="ct">${H(k.q)}</div>
   <p class="ask">Ask: ${H(k.ask)}</p>
   <details><summary>Show the answer</summary>
    <p>${H(k.a)}</p>
    <div class="ph"><div class="ar" lang="ar" dir="rtl">${H(k.ar)}</div><div class="ro">${H(k.ro)}</div></div>
    <p class="src">${H(k.s)}</p></details>
   <div class="links"><button class="sm ${on?"on":""}" style="min-height:36px" data-a="lk" data-i="${i}">${on?"✓ Taught":"Mark taught"}</button></div></section>`;
}
function learnView(sub){
  const kids=sub==="kids";
  const seg=`<div class="seg"><a class="chip ${kids?"":"on"}" href="#learn">Hadith for daily life</a><a class="chip ${kids?"on":""}" href="#learn/kids">Teach your kids</a></div>`;
  if(kids)return `${seg}<p class="lead">One card a day, at dinner or bedtime. Ask the question, let them try, then open the answer and read the Arabic together. ${Object.keys(LRN.k).length} of ${KIDS.length} taught.</p>${KIDS.map(kidCard).join("")}`;
  return `${seg}<p class="lead">Short authentic hadith with one thing to do today. Learn one, live it, then teach it to someone: whoever points to good gets the same reward (Muslim 1893). ${Object.keys(LRN.h).length} of ${HADITH.length} learned.</p>${HADITH.map(h=>hadithCard(h)).join("")}`;
}

/* ---------- FRAME ---------- */
const TABS=[["home","🏠","Today"],["duas","🤲","Duas"],["quran","📖","Quran"],["cal","🌙","Calendar"],["learn","💡","Learn"]];
const TITLES={duas:"Duas",quran:"Quran",cal:"Islamic calendar",learn:"Learn"};
const isR=r=>Object.hasOwn(R,r);
function parse(){const h=location.hash.slice(1)||"home";const [main,sub]=h.split("/");const [r,f]=main.split("-");return{h,main,sub,r,f}}
function parentOf(p){if(isR(p.r))return p.f?"#"+p.r+(p.sub?"/"+p.sub:""):"#home";if(p.sub)return "#"+p.main;return "#home"}
function topBar(p){
  const set=`<button class="ib" data-a="settings" aria-label="Settings">⚙️</button>`;
  if(isR(p.r))return `<button class="ib" data-a="back" aria-label="Back">←</button><h1>${R[p.r].ic} ${R[p.r].t}${p.f?" · Focus":""}<small>${R[p.r].when}</small></h1>${set}`;
  if(Object.hasOwn(TITLES,p.main)){
    let t=TITLES[p.main],s="";
    if(p.main==="duas"&&p.sub){const c=DUA_CATS.find(c=>c.id===p.sub);if(c){t=c.ic+" "+c.t;s="Duas"}}
    if(p.main==="quran"&&p.sub){const x=SURAHS.find(x=>x.id===p.sub);if(x){t=x.t;s="Quran"}if(p.sub==="hifz"){t="Learn a surah";s="For your prayers · one at a time"}}
    if(p.main==="learn")s=p.sub==="kids"?"Teach your kids":"Hadith for daily life";
    if(p.main==="cal")s=hijriText(hijriToday());
    return `${p.sub?`<button class="ib" data-a="back" aria-label="Back">←</button>`:""}<h1>${H(t)}<small>${H(s)}</small></h1>${set}`;
  }
  return `<div style="flex:1"><h1>Daily Dua<small>${new Date().toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"})} · ${hijriText(hijriToday())}</small></h1></div>${set}`;
}
function render(keepScroll){
  fresh();
  const y=scrollY;const p=parse();
  const app=$("#app");
  // Same screen redrawn: keep open sections, revealed lines and the focused button (phones with TalkBack, keyboards).
  let open=[],shown=[],foc=null;
  if(keepScroll){
    open=[...app.querySelectorAll("details")].map(d=>d.open);
    shown=[...app.querySelectorAll(".ph")].map(x=>x.classList.contains("rv"));
    const a=document.activeElement;
    if(a&&a.dataset&&a.dataset.a&&app.contains(a))foc=["a","k","id","i","n","d","s"].filter(k=>a.dataset[k]!=null).map(k=>`[data-${k}="${CSS.escape(a.dataset[k])}"]`).join("");
  }
  $("#top").innerHTML=topBar(p);
  app.className="w"+(CFG.prac?" prac":"")+(CFG.ro?"":" hide-ro")+(CFG.en?"":" hide-en");
  app.innerHTML=isR(p.r)?(p.f==="focus"?focusView(p.r):routineView(p.r))
    :p.main==="duas"?duasView(p.sub):p.main==="quran"?quranView(p.sub):p.main==="cal"?calView():p.main==="learn"?learnView(p.sub):homeView();
  if(keepScroll){
    app.querySelectorAll("details").forEach((d,i)=>{if(open[i])d.open=true});
    app.querySelectorAll(".ph").forEach((x,i)=>{if(shown[i])x.classList.add("rv")});
    if(foc){const el=app.querySelector(foc);if(el)el.focus({preventScroll:true})}
  }
  if(CFG.prac)app.querySelectorAll(".ph").forEach(x=>{x.tabIndex=0;x.setAttribute("role","button");x.setAttribute("aria-label","Tap to show the reading and meaning")});
  const cur=isR(p.r)||!Object.hasOwn(TITLES,p.main)?"home":p.main;
  const tabs=$("#tabs");tabs.hidden=p.f==="focus";
  tabs.innerHTML=TABS.map(([id,ic,t])=>`<a href="#${id}" class="${id===cur?"on":""}" ${id===cur?'aria-current="page"':""}><span>${ic}</span>${t}</a>`).join("");
  if(keepScroll)scrollTo(0,y);
}
function openSheet(){const s=$("#sheet");s.innerHTML=settingsView();s.hidden=false;const d=s.querySelector("[data-a=closeset]");if(d)d.focus()}
function closeSheet(){const s=$("#sheet");if(s.hidden)return;s.hidden=true;render(true);const g=$("[data-a=settings]");if(g)g.focus()}
function settingsView(){
  return `<div role="dialog" aria-modal="true" aria-label="Settings"><h2>Settings</h2>
  <div class="set"><div>Arabic size<small>Make the Arabic easier to read</small></div><input type="range" min="22" max="56" value="${CFG.ar}" data-i="ar" aria-label="Arabic size"></div>
  <div class="pv"><div class="ar" lang="ar" id="pvA">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ</div></div>
  ${[["ro","Roman reading","Show the English-letter reading"],["en","English meaning","Show what it means"],["prac","Practice mode","Blur Roman and meaning. Tap a line to reveal it"],["core","Core only (short mode)","Hide extras on busy days"],["vib","Vibration on tap","Android phones"]].map(([k,a,b])=>`<label class="set"><div>${a}<small>${b}</small></div><input class="sw" type="checkbox" data-i="${k}" ${CFG[k]?"checked":""}></label>`).join("")}
  <div class="set"><div>Theme</div><select data-i="theme" aria-label="Theme"><option value="auto" ${CFG.theme==="auto"?"selected":""}>Match phone</option><option value="light" ${CFG.theme==="light"?"selected":""}>Light</option><option value="dark" ${CFG.theme==="dark"?"selected":""}>Dark</option></select></div>
  <div class="set"><div>Hijri date<small>Set −1 if your masjid is a day behind</small></div><select data-i="hadj" aria-label="Hijri date adjustment">${[-2,-1,0,1].map(n=>`<option value="${n}" ${CFG.hadj===n?"selected":""}>${n>0?"+":""}${n} ${Math.abs(n)===1?"day":"days"}</option>`).join("")}</select></div>
  <div class="links" style="margin-top:14px"><button class="sm" style="min-height:44px" data-a="resettoday">Reset today's counts</button><button class="sm" style="min-height:44px" data-a="resetmem">Clear memorized marks</button></div>
  <div class="row"><button class="tap" style="min-height:52px" data-a="closeset"><b style="font-size:18px">Done</b></button></div></div>`;
}

/* ---------- EVENTS ---------- */
async function share(h){
  const text=`${h.en}\n\n${h.ro}\n\n(${h.s})`;
  try{if(navigator.share){await navigator.share({text});return "Shared"}await navigator.clipboard.writeText(text);return "Copied"}catch(e){return "Share"}
}
document.addEventListener("click",e=>{
  const ph=e.target.closest(".ph");if(ph&&CFG.prac&&!e.target.closest("button,a")){ph.classList.toggle("rv");return}
  const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;const p=parse(),r=p.r,f=p.f;
  if(DAY.d!==today()){fresh();render(true);if(["tap","undo","reset","act","resetall","hzp","qpg"].includes(a))return} // midnight passed: start the new day first
  if(a==="tap"){const k=b.dataset.k,n=+b.dataset.n,v=DAY.c[k]||0;if(v<n){DAY.c[k]=v+1;persist();const fin=v+1>=n;vib(fin?[40,60,40]:12);render(true);
      if(fin&&f==="focus"){const l=list(r,SLOT).filter(x=>!x.act);if(FI<l.length-1)setTimeout(()=>{{const q=parse();if(q.r===r&&q.f==="focus"){FI++;render();scrollTo(0,0)}}},550)}}return}
  if(a==="undo"){const k=b.dataset.k;if((DAY.c[k]||0)>0){DAY.c[k]--;persist();render(true)}return}
  if(a==="reset"){delete DAY.c[b.dataset.k];persist();render(true);return}
  if(a==="act"){const k=b.dataset.k;if(DAY.c[k])delete DAY.c[k];else{DAY.c[k]=1;vib(15)}persist();render(true);return}
  if(a==="mem"){const id=b.dataset.id;if(MEM[id])delete MEM[id];else MEM[id]=1;sv("ad3:mem",MEM);render(true);return}
  if(a==="slot"){SLOT=b.dataset.s;FI=0;render();return}
  if(a==="resetall"){list(b.dataset.r,SLOT).forEach(x=>delete DAY.c[key(b.dataset.r,SLOT,x.id)]);persist();render(true);return}
  if(a==="prev"){FI=Math.max(0,FI-1);render();scrollTo(0,0);return}
  if(a==="next"||a==="skip"){FI++;render();scrollTo(0,0);return}
  if(a==="back"){const to=parentOf(p);if(PREV===to.slice(1)||(PREV===""&&to==="#home"))history.back();else location.replace(to);return}
  if(a==="settings"){openSheet();return}
  if(a==="closeset"){closeSheet();return}
  if(a==="resettoday"){if(b.dataset.c){DAY={d:today(),c:{}};persist();closeSheet()}else{b.dataset.c=1;b.textContent="Tap again to confirm"}return}
  if(a==="resetmem"){if(b.dataset.c){MEM={};sv("ad3:mem",MEM);b.textContent="Cleared"}else{b.dataset.c=1;b.textContent="Tap again to confirm"}return}
  if(a==="qpg"){const v=Math.max(0,(QR.log[today()]||0)+(+b.dataset.d));if(v)QR.log[today()]=v;else delete QR.log[today()];saveQ();persist();vib(12);render(true);return}
  if(a==="hzp"){hz();const d=today();if(HZ.log[d])delete HZ.log[d];else{HZ.log[d]=1;vib(15)}sv("ad3:hifz",HZ);persist();render(true);return}
  if(a==="hzl"){if(!b.dataset.c){b.dataset.c=1;b.textContent="Sure? Tap again to move to the next surah";return}const q=hz();if(q.cur){HZ.done[q.cur.n]=1;sv("ad3:hifz",HZ);vib([40,60,40])}persist();render();scrollTo(0,0);return}
  if(a==="hzt"){hz();const n=b.dataset.n;if(!HIFZ.some(h=>h.n===n))return;if(HZ.done[n])delete HZ.done[n];else HZ.done[n]=1;sv("ad3:hifz",HZ);persist();render(true);return}
  if(a==="qgoal"){CFG.qgoal=pick(+b.dataset.n,GOALS,4);sv("ad3:cfg",CFG);persist();render(true);return}
  if(a==="juz"){const n=b.dataset.n;if(QR.juz[n])delete QR.juz[n];else{QR.juz[n]=1;vib(15)}saveQ();render(true);return}
  if(a==="khatm"){QR.khatm=(QR.khatm||0)+1;QR.juz={};saveQ();render(true);return}
  if(a==="hadj"){CFG.hadj=pick(+b.dataset.n,ADJ,0);sv("ad3:cfg",CFG);render(true);return}
  if(a==="lh"){const id=b.dataset.id;if(LRN.h[id])delete LRN.h[id];else LRN.h[id]=1;sv("ad3:learn",LRN);render(true);return}
  if(a==="lk"){const i=b.dataset.i;if(LRN.k[i])delete LRN.k[i];else LRN.k[i]=1;sv("ad3:learn",LRN);render(true);return}
  if(a==="share"){const h=HADITH.find(x=>x.id===b.dataset.id);if(h)share(h).then(t=>{b.textContent=t});return}
});
$("#sheet").addEventListener("click",e=>{if(e.target.id==="sheet")closeSheet()});
document.addEventListener("input",e=>{const i=e.target.dataset&&e.target.dataset.i;if(!i)return;
  if(i==="ar")CFG.ar=Math.min(56,Math.max(22,+e.target.value||32));
  else if(i==="hadj")CFG.hadj=pick(+e.target.value,ADJ,0);
  else if(i==="theme")CFG.theme=pick(e.target.value,THEMES,"auto");
  else if(e.target.type==="checkbox")CFG[i]=e.target.checked;
  else return;
  applyCfg();sv("ad3:cfg",CFG);if(i==="core")persist()});
document.addEventListener("keydown",e=>{
  if(!$("#sheet").hidden){if(e.key==="Escape")closeSheet();return}
  const ph=e.target.closest&&e.target.closest(".ph");if(ph&&CFG.prac&&(e.key==="Enter"||e.key===" ")){e.preventDefault();ph.classList.toggle("rv");return}
  const {f}=parse();if(f==="focus"){if(e.key==="ArrowRight"){FI++;render()}if(e.key==="ArrowLeft"){FI=Math.max(0,FI-1);render()}}});
function pickSlot(){const p=parse();if(p.r!=="pray")return;if(SLOTS.includes(p.sub))SLOT=p.sub;else{const i=tally().pray.findIndex(x=>!x.full);SLOT=SLOTS[i<0?0:i]}}
let PREV="",CUR=location.hash.slice(1);
window.addEventListener("hashchange",()=>{PREV=CUR;CUR=location.hash.slice(1);FI=0;pickSlot();$("#sheet").hidden=true;render();scrollTo(0,0);keepAwake()});
let WL=null;
async function keepAwake(){const fm=parse().f==="focus";try{if(fm&&navigator.wakeLock&&!WL){WL=await navigator.wakeLock.request("screen");WL.addEventListener("release",()=>{WL=null})}else if(!fm&&WL){await WL.release();WL=null}}catch(e){WL=null}}
// A new day while the app sat open in the background: refresh counts and dates.
// Coming back to the app: the screen lock was released by Android, ask again.
document.addEventListener("visibilitychange",()=>{if(document.hidden)return;if(DAY.d!==today())render();keepAwake()});
pickSlot();render();keepAwake();
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
