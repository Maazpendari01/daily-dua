import { D, R, PR } from "./data.js";
import { HAUSLA, HAUSLA_TOPICS, SOCHO } from "./hausla.js";
import { DUA_CATS, DUAS, HADITH, KIDS, SURAHS, JUZ, QURAN_DAILY, HIFZ, DUA_HOW, DUA_TIMES, TAWBAH_HOPE, hadithTopics, SUNNAH } from "./library.js";
import { SUBAH, SHOP_QURAN, KAHF, audioUrl, MASJID, TRADE_VERSES } from "./guide.js";
import { SEERAH, ERAS, SEERAH_MORE, seerahToday } from "./seerah.js";
import { STEPS, BEFORE, RAKAT, KINDS, LATER, WITR, SAHW, WOMEN, REFS, JANAZAH } from "./namaz.js";
import { items, key, dayTally, surahPlan, SLOTS, tasbih, TASBIH_GOALS } from "./today.js";
import { prayerTimes, dayPlan, hm, icsReminders, planStatus, planLabel, kahfTime } from "./times.js";
import { hijriOf, upcomingEvents, nextWeekday, addDays, MONTHS, MONTHS_AR, WEEKLY } from "./hijri.js";

/* ---------- STATE (every key starts with "ad3:"; other apps share this website's storage) ---------- */
const ld=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const today=()=>new Date().toLocaleDateString("en-CA");
// Saved data may be old or damaged: keep only the shapes the app expects.
const obj=v=>v&&typeof v==="object"&&!Array.isArray(v)?v:{};
const pick=(v,ok,d)=>ok.includes(v)?v:d;
const GOALS=[1,2,4,10,20],ADJ=[-2,-1,0,1],THEMES=["auto","light","dark"],ASR=["hanafi","shafi"];
const OPENS=[4,5,6,7,8,9,10,11].map(h=>h*60),CLOSES=[10,11,12,13,14,15,16,17,18,19,20,21,22,23].map(h=>h*60);
// Your city, for prayer times. Kept on this phone only.
const cleanLoc=v=>{v=obj(v);const la=v.lat,lo=v.lng;return typeof la==="number"&&typeof lo==="number"&&Number.isFinite(la)&&Number.isFinite(lo)&&
  Math.abs(la)<=48&&Math.abs(lo)<=180?{lat:Math.round(la*100)/100,lng:Math.round(lo*100)/100,name:String(v.name||"My location").slice(0,40)}:null};
let CFG=Object.assign({ar:32,ro:true,en:true,ur:true,prac:false,core:false,theme:"auto",vib:true,hadj:0,qgoal:4,asr:"hanafi",open:420,close:780,loc:
  null},obj(ld("ad3:cfg",{})));
if(!CFG.uv){CFG.en=false;CFG.ur=true;CFG.uv=1;sv("ad3:cfg",CFG)}
CFG.ar=Math.min(56,Math.max(22,Math.round(+CFG.ar)||32));CFG.qgoal=pick(+CFG.qgoal,GOALS,4);CFG.hadj=pick(+CFG.hadj,ADJ,0);CFG.theme=pick(CFG.theme,
  THEMES,"auto");
CFG.asr=pick(CFG.asr,ASR,"hanafi");CFG.open=pick(+CFG.open,OPENS,420);CFG.close=pick(+CFG.close,CLOSES,780);CFG.loc=cleanLoc(CFG.loc);
let DAY=obj(ld("ad3:day",{}));DAY.c=obj(DAY.c);
let MEM=obj(ld("ad3:mem",{}));
let HIST=obj(ld("ad3:hist",{}));
let QR=obj(ld("ad3:quran",{}));QR={juz:obj(QR.juz),log:obj(QR.log),khatm:Math.max(0,Math.floor(+QR.khatm)||0)};
let LRN=obj(ld("ad3:learn",{}));LRN={h:obj(LRN.h),k:obj(LRN.k),s:obj(LRN.s),sd:obj(LRN.sd)};
let HZ=obj(ld("ad3:hifz",{}));
let TB=tasbih(ld("ad3:tasbih",{}),today());
let SLOT="Fajr";let FI=0;
const fresh=()=>{if(DAY.d!==today())DAY={d:today(),c:{}}};
fresh();

function applyCfg(){const r=document.documentElement;r.style.setProperty("--ar",CFG.ar+"px");r.dataset.t=CFG.theme}
applyCfg();

/* ---------- HELPERS ---------- */
const $=s=>document.querySelector(s);
const H=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const isFri=()=>new Date().getDay()===5;
// Al-Kahf: from Thursday Maghrib to Friday Maghrib (Maghrib from your city, or about 6:30 pm).
function kahfNow(){const d=new Date();let mg=null;if(CFG.loc){mg=prayerTimes(d.getFullYear(),d.getMonth()+1,d.getDate(),CFG.loc.lat,CFG.loc.lng,-d.getTimezoneOffset()/60,CFG.asr).maghrib}
  return kahfTime(d.getDay(),d.getHours()*60+d.getMinutes(),mg)}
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
function persist(){HIST[today()]=Math.round(overall()*100);const ks=Object.keys(HIST).sort().slice(-30);const h={};ks.forEach(k=>h[k]=HIST[k]);HIST=h;
  sv("ad3:day",DAY);sv("ad3:hist",HIST)}
function saveQ(){const ks=Object.keys(QR.log).sort().slice(-60);const l={};ks.forEach(k=>l[k]=QR.log[k]);QR.log=l;sv("ad3:quran",QR)}
function vib(p){if(CFG.vib)try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
function nowRoutine(){const h=new Date().getHours();if(h>=4&&h<10)return"morning";if(h>=10&&h<15)return"day";if(h>=15&&h<20)return"evening";
  return"sleep"}
const hijriToday=()=>hijriOf(new Date(),CFG.hadj);
const hijriText=h=>`${h.d} ${MONTHS[h.m-1]} ${h.y} AH`;
const gDate=(d,o)=>d.toLocaleDateString("en-GB",o||{weekday:"short",day:"numeric",month:"short",year:"numeric"});
const daysText=n=>n===0?"Today":n===1?"Tomorrow":`in ${n} days`;
const dayNo=()=>Math.floor(new Date(today()+"T00:00:00Z").getTime()/864e5);
const gradeBadge=g=>`<span class="b ${/weak/i.test(g)?"wk":/debated/i.test(g)?"n":""}">${H(g)}</span>`;
const quranLink=n=>{n=String(n);return "https://quran.com/"+(n.includes(":")?n.replace(":","/"):n.split("-")[0])};

/* ---------- SHARED PIECES ---------- */
function phrases(ph){
  return ph.trim().split("\n").map(l=>{const [a,r,e,u]=l.split(" | ");return `<div class="ph"><div class="ar" lang="ar" dir="rtl">${H(a)}</div>
    <div class="ro">${H(r)}</div>${u?`<div class="ur">${H(u)}</div>`:""}<div class="en">${H(e)}</div></div>`}).join("");
}
const ytLink=q=>`<a class="yt" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(
  q)}">Listen on YouTube</a>`;
const memBtn=id=>{const m=!!MEM[id];return `<button class="sm ${m?"on":""}" style="min-height:36px" data-a="mem" data-id="${H(id)}">${m?"✓ Memorized":
  "Mark memorized"}</button>`};

/* ---------- ROUTINES (unchanged behaviour) ---------- */
function card(r,slot,x,no){
  if(x.act){const on=cnt(r,slot,x)>=1;return `<button class="act ${on?"on":""}" data-a="act" data-k="${H(key(r,slot,x.id))}"><i>${on?"✓":""}</i>
    <span>${H(x.text)}</span></button>`}
  const it=D[x.id],v=cnt(r,slot,x),d=v>=x.n,k=H(key(r,slot,x.id));
  return `<section class="card ${d?"done":""}" id="c-${H(x.id)}">
  <div class="bd">${no?`<span class="b no">Step ${no}</span>`:""}${x.core?'<span class="b core">Core</span>':'<span class="b">Extra</span>'}${it.p?
    `<span class="b p">Poster #${it.p}</span>`:""}<span class="b n">× ${x.n}</span></div>
  <div class="ct">${H(it.t)}</div>
  ${phrases(it.ph)}
  ${it.note?`<div class="note">${H(it.note)}</div>`:""}
  <p class="src">${H(it.s)} · ${H(it.g)}${it.chk?" · source checked ✓":""}</p>
  <div class="row">
   <button class="tap ${d?"d":""}" data-a="tap" data-k="${k}" data-n="${x.n}" aria-label="Count ${H(it.t)}, ${v} of ${x.n}"><b>${d?"✓":v}</b>
     <span>${d?"Done · "+v+" of "+x.n:v+" of "+x.n+" · tap to count"}</span></button>
   <div style="display:grid;gap:8px"><button class="sm" data-a="undo" data-k="${k}" aria-label="Undo one">−1</button>
     <button class="sm" data-a="reset" data-k="${k}">Reset</button></div>
  </div>
  <div class="links">${memBtn(x.id)}${(it.links||[]).map(([t,u])=>`<a class="yt" target="_blank" rel="noopener" href="${H(u)}">${H(t)}</a>`).join("")}${ytLink(it.yt)}</div>
  </section>`;
}
function shopExtra(){
  const g=DUAS.find(d=>d.id==="w_guest");
  return `<div class="h2">For your customers</div>${g?duaCard(g):""}
  <div class="h2">Quran verses for a trader</div>
  <p class="lead">No surah has an authentic hadith promising rizq. These verses guide how you trade: read them for their meaning (meanings in short).</p>
  ${TRADE_VERSES.map(v=>`<section class="card gd"><div class="ct">${H(v.t)}</div><p class="ur">${H(v.ur)}</p><p class="e">${H(v.en)}</p>
  <div class="note">${H(v.why)}</div><p class="src"><a href="${quranLink(v.ref)}" target="_blank" rel="noopener">Quran ${H(v.ref)}: read the Arabic</a></p></section>`).join("")}
  <div class="h2">Hadith for business &amp; rizq</div>${HADITH.filter(h=>h.topic==="Business").map(h=>hadithCard(h)).join("")}
  <div class="h2">Another surah people read for provision</div>
  ${SURAHS.filter(x=>x.id==="waqiah").map(x=>`<a class="sr" href="#quran/${x.id}"><div class="ar arname" lang="ar">${H(x.ar)}</div><div><b>${H(
    x.t)}</b><span>The hadith promising provision is weak, so do not rely on it as a promise. Reading any surah is rewarded. Tap for the honest note.</span></div>${gradeBadge(x.g)}</a>`).join("")}
  <div class="tip">More duas for provision and debt: Duas → Business &amp; rizq.</div>`;
}
function routineView(r){
  const def=R[r],pray=r==="pray";
  const l=list(r,SLOT);const p=pct(r,SLOT);const dn=l.filter(x=>isDone(r,SLOT,x)).length;
  return `${pray?`<div class="seg">${PR.map(s=>`<button class="chip ${s===SLOT?"on":""}" data-a="slot" data-s="${s}">${pct("pray",s)>=1?"✓ ":
    ""}${s}</button>`).join("")}</div>`:""}
  <div class="bar"><i style="width:${Math.round(p*100)}%"></i></div>
  <div class="meta"><span>${dn} of ${l.length} complete${CFG.core?" (Core only)":""}</span><span>${def.when}</span></div>
  <div class="row" style="margin:8px 0"><a class="go" style="margin:0;flex:1;text-align:center;text-decoration:none" href="#${r}-focus${pray?"/"+SLOT:
    ""}">Focus mode (one at a time)</a></div>
  <details class="tip"><summary>How and when</summary><ul>${def.tips.map(t=>`<li>${H(t)}</li>`).join("")}</ul></details>
  ${r==="shop"?shopPlayer():""}
  ${(()=>{let i=0;return l.map(x=>card(r,SLOT,x,x.act?0:++i)).join("")})()}
  <div class="row"><button class="sm" style="flex:1;min-height:44px" data-a="resetall" data-r="${r}">Reset this list</button></div>
  ${r==="shop"?shopExtra():r==="tawbah"?tawbahExtra():r==="pray"?`<a class="sr" href="#namaz"><div>
    <b>How to pray, step by step</b><span>Every position, and what to say in it, with Urdu meaning</span></div></a>`:""}`;
}
/* ---------- FORGIVENESS AND DUA ---------- */
const guide=x=>`<section class="card gd"><div class="ct">${H(x.t)}</div><p class="e">${H(x.en)}</p><p class="ur">${H(x.ur)}</p><p class="src">${H(
  x.s)}</p></section>`;
function tawbahExtra(){
  return `<div class="h2">How to talk to Allah (dua)</div>${DUA_HOW.map(guide).join("")}
  <div class="h2">Best times for dua</div>${DUA_TIMES.map(guide).join("")}
  <div class="h2">Allah's promise to the one who repents</div>${TAWBAH_HOPE.map(guide).join("")}`;
}
/* ---------- QURAN IN THE SHOP (one player for the whole app, so it keeps playing between pages) ---------- */
const AUD=new Audio();AUD.preload="none";let QI=-1,QERR="",QL=null; // QL: the list being played, fixed when play starts (Friday adds Al-Kahf)
const qlist=()=>QI>=0&&QL?QL:(isFri()?[KAHF,...SHOP_QURAN]:SHOP_QURAN);
const playErr=e=>{if(e&&e.name==="AbortError")return;QERR="Could not play. Check the internet connection.";render(true)};
function qplay(i,fresh){if(fresh||!QL)QL=isFri()?[KAHF,...SHOP_QURAN]:SHOP_QURAN;const L=QL;if(i<0||i>=L.length){QI=-1;AUD.pause();render(true);
  return}QI=i;QERR="";AUD.src=audioUrl(L[i].n);AUD.play().catch(playErr);render(true)}
AUD.addEventListener("ended",()=>qplay(QI+1));
AUD.addEventListener("error",()=>{if(QI>=0){QERR="Could not load the recitation. Check the internet connection.";render(true)}});
AUD.addEventListener("play",()=>render(true));AUD.addEventListener("pause",()=>render(true));
function shopPlayer(){
  const L=qlist(),cur=QI>=0?L[QI]:null,on=cur&&!AUD.paused;
  return `<section class="card qp"><div class="ct">Quran in the shop</div>
  <p class="lead" style="margin:4px 0 8px">${cur?`${on?"Playing":"Paused"}: <b>${H(cur.t)}</b> (${QI+
    1} of ${L.length}), then the next one plays by itself.`:"Plays the surahs below one after another, recited by Mishary Alafasy."}</p>
  ${QERR?`<div class="note">${H(QERR)}</div>`:""}
  <div class="row">${cur?`<button class="tap" data-a="qtoggle"><b>${on?"Pause":"Play"}</b><span>${H(cur.t)}</span></button>
    <div style="display:grid;gap:8px"><button class="sm" data-a="qnext">Next</button><button class="sm" data-a="qstop">Stop</button></div>`:
    `<button class="tap" data-a="qplay" data-i="0"><b>Play</b><span>all in order</span></button>`}</div>
  <details class="tip"><summary>Choose a surah (${L.length})</summary>${L.map((s,i)=>`<button class="qrow ${i===QI?"on":
    ""}" data-a="qplay" data-i="${i}"><b>${i+1}. ${H(s.t)}</b> ${gradeBadge(s.g)}<small>${H(s.why)} · ${s.mb} MB</small></button>`).join(
    "")}</details>
  <p class="src">Uses mobile data: Al-Baqarah is about 116 MB, so use Wi-Fi if you can. Listen when the Quran is recited (Quran 7:204): play it in the quiet opening hour, keep it low, and pause it at rush time or while you talk.</p></section>`;
}
function miniPlayer(p){
  if(QI<0||AUD.paused||p.r==="shop")return "";
  return `<button class="mini" data-a="qtoggle">${H(qlist()[QI].t)} is playing · tap to pause</button>`;
}
/* ---------- FAJR TO SHOP ---------- */
function subahView(){
  const t=tally(),p=hz();const rows=Object.fromEntries(t.rows.map(x=>[x.r,x]));
  const done=s=>s.r==="pray"?t.pray[0].full:s.r?!!(rows[s.r]&&rows[s.r].full):s.id==="hifz"?(!p.cur||p.practised):false;
  let at=null;if(CFG.loc){const d=new Date();at=prayerTimes(d.getFullYear(),d.getMonth()+1,d.getDate(),CFG.loc.lat,CFG.loc.lng,-d.getTimezoneOffset(
    )/60,CFG.asr).fajr}
  const total=SUBAH.reduce((s,x)=>s+x.mins,0);

  return `<p class="lead">Fajr se dukaan tak, isi tarteeb se. Kul taqreeban ${total} minute.${at!=null?` Aaj Fajr ka waqt ${hm(
    at)} se shuru, aur dukaan ${hm(CFG.open)} par.`:" Apna shehar My day mein chunein to waqt bhi dikhega."}</p>
  ${SUBAH.map((s,i)=>{const d=done(s);const when=s.id==="fajr"&&at!=null?hm(at):s.id==="shop"?hm(CFG.open):"";
    return `<a class="tk ${d?"on":""}" href="${H(s.href)}"><i aria-hidden="true">${d?"✓":i+1}</i><div><b>${H(s.t)}</b><span>${H(s.ur)}</span></div>
      <em>${s.mins?s.mins+" min":""}${when?`<small>${when}</small>`:""}</em></a>`}).join("")}
  <div class="tip">Jis din der ho jaye: namaz ke baad ke azkaar aur subah ke azkaar ka "Core only" padh lein (Settings), aur dukaan ki duaen wahan baith kar.</div>`;
}
/* ---------- DUA IN THE MASJID (Urdu) ---------- */
function masjidView(){
  return `<p class="lead">Namaz ke baad Allah se is tarteeb se baat karein: pehle tareef, phir durood, phir maafi, phir apni aur apne pyaaron ki zaroorat, aur aakhir mein durood aur Aameen. Har qadam par ek Arabi dua hai aur Urdu mein ek misaal, jise apne alfaaz mein kahein.</p>
  ${MASJID.map(s=>{const ph=s.ref?D[s.ref].ph:s.dua?(DUAS.find(d=>d.id===s.dua)||{}).ph:s.ph;
    return `<section class="card md" id="m-${H(s.id)}"><div class="ct">${H(s.t)}</div><p class="mh">${H(s.how)}</p>
    ${ph?phrases(ph):""}
    <div class="say">Apne alfaaz mein (misaal)</div><blockquote class="ex">${H(s.say)}</blockquote>
    ${s.link?`<a class="sr" href="${H(s.link)}"><div><b>Maafi ki aur duaen</b>
      <span>Forgiveness list, tauba ka tareeqa aur dua ke behtareen auqaat</span></div></a>`:""}
    <p class="src">${H(s.s)}</p></section>`}).join("")}
  <div class="tip">Dua ke baad chehre par haath pherna bahut log karte hain; is ki riwayaten kamzor hain, is liye yeh zaroori nahin; karne mein harj bhi nahin.</div>`;
}
/* ---------- HOW TO PRAY (Hanafi) ---------- */
const NSEG=[["","Step by step"],["rakat","Rakat of each prayer"],["more","Witr and more"]];
const twoLists=(en,ur)=>`<ul class="how">${en.map((x,i)=>`<li><span class="${ur[i]?"e":""}">${H(x)}</span>${ur[i]?`<span class="ur">${H(ur[
  i])}</span>`:""}</li>`).join("")}</ul>`;
function stepCard(s){
  const ph=s.ref?D[s.ref].ph:s.ph;
  return `<section class="card step" id="n-${H(s.id)}">
  <div class="ct">${H(s.t)}</div>
  ${twoLists(s.how,s.ur)}
  ${ph?`<div class="say">Say${s.n?` · ${s.n} times or more`:""}</div>${phrases(ph)}`:""}
  <p class="src">${H(s.s)}</p></section>`;
}
function namazView(sub){
  const seg=`<div class="seg">${NSEG.map(([k,t])=>`<a class="chip ${(sub||"")===k?"on":""}" href="#namaz${k?"/"+k:""}">${t}</a>`).join("")}</div>`;
  if(sub==="rakat")return `${seg}<p class="lead">How many rakat in each prayer, in order. The Hanafi way, as most masjids in India pray.</p>
  ${RAKAT.map(r=>`<section class="card rk"><div class="ct">${H(r.p)}</div><div class="rkp">${r.parts.map(x=>`<span class="k-${x.k}"><b>${x.n}</b>${H(
    KINDS[x.k][0])}</span>`).join("")}</div></section>`).join("")}
  <section class="card">${Object.values(KINDS).map(([a,b],i)=>`<p class="lg"><span class="k-${Object.keys(KINDS)[i]}">${H(a)}</span> ${H(
    b)}</p>`).join("")}</section>
  <div class="h2">The 3rd and 4th rakat</div><section class="card">${twoLists(LATER.map(x=>x.en),LATER.map(x=>x.ur))}</section>`;
  if(sub==="more")return `${seg}<div class="h2">Witr (3 rakat after Isha)</div>
  <section class="card step"><div class="ct">Dua al-Qunut in the 3rd rakat</div>${twoLists(WITR.how,
    WITR.ur)}<div class="say">Say</div>${phrases(WITR.ph)}<div class="say">After the salam of witr, 3 times</div>${phrases(D[WITR.after].ph)}<p class="src">${H(WITR.s)}</p></section>
  <div class="h2">Janazah prayer</div>
  <section class="card">${twoLists(JANAZAH.how,JANAZAH.ur)}<a class="sr" href="#duas/janazah"><div><b>Janazah duas</b>
    <span>For the deceased, adult and child, burial, graves, condolence</span></div></a><p class="src">${H(JANAZAH.s)}</p></section>
  <div class="h2">If you make a mistake: sajdah sahw</div><section class="card">${twoLists(SAHW.how,SAHW.ur)}<p class="src">${H(SAHW.s)}</p></section>
  <div class="h2">For women</div><section class="card">${twoLists(WOMEN.map(x=>x.en),WOMEN.map(x=>x.ur))}<p class="src">Hanafi fiqh</p></section>
  <div class="h2">References</div><section class="card">${REFS.map(x=>`<p>${H(x)}</p>`).join("")}</section>`;
  return `${seg}<p class="lead">A 2 rakat prayer from start to end, the Hanafi way. Each step shows the position, what to do, and what to say with its meaning in English and Urdu.</p>
  <section class="card"><div class="ct">Before you start</div>${twoLists(BEFORE.map(x=>x.en),BEFORE.map(x=>x.ur))}</section>
  ${STEPS.map(stepCard).join("")}
  <a class="sr" href="#pray"><div><b>After the salam</b><span>Open the after-prayer dhikr</span></div></a>
  <div class="tip">For 3 and 4 rakat prayers see "Rakat of each prayer". Witr and sajdah sahw are in "Witr and more".</div>`;
}
function focusView(r){
  const l=list(r,SLOT).filter(x=>!x.act);
  if(!l.length)return `<div class="card fin">Nothing to show here.</div>`;
  if(FI>=l.length)FI=l.length-1;if(FI<0)FI=0;
  const allDone=l.every(x=>isDone(r,SLOT,x));
  const x=l[FI];
  return `${r==="pray"?`<div class="seg">${PR.map(s=>`<button class="chip ${s===SLOT?"on":
    ""}" data-a="slot" data-s="${s}" data-f="1">${s}</button>`).join("")}</div>`:""}
  <div class="dots">${l.map((y,i)=>`<i class="${isDone(r,SLOT,y)?"d":""} ${i===FI?"c":""}"></i>`).join("")}</div>
  <div class="meta"><span>${FI+1} of ${l.length}</span><span>${R[r].t}${r==="pray"?" · "+SLOT:""}</span></div>
  <div class="fx">${card(r,SLOT,x)}</div>
  ${allDone?`<div class="card fin"><div class="ar" lang="ar">بَارَكَ اللّٰهُ فِيكَ</div><p><b>All done.</b> May Allah accept it from you.</p></div>`:
    ""}
  <div class="nav"><button class="ib" style="padding:0 18px" data-a="prev">← Back</button>
    <button class="ib" style="padding:0 18px" data-a="skip">Skip</button><button class="ib" style="padding:0 18px" data-a="next">Next →</button>
    </div>`;
}

/* ---------- TODAY ---------- */
const fmt=n=>n.toLocaleString("en-IN");
function tkRow(href,ic,title,sub,full,pct){return `<a class="tk ${full?"on":""}" href="${href}"><i aria-hidden="true">${full?"✓":""}</i><div>
  <b>${H(title)}</b><span>${sub}</span></div><em>${full?"Done":Math.round(pct*100)+"%"}</em></a>`}
function homeView(){
  const t=tally(),p=hz(),tbx=tb();
  const sh=t.rows.find(x=>x.r==="shop"),mo=t.rows.find(x=>x.r==="morning");
  let nr=nowRoutine();const hr=new Date().getHours();
  if(sh&&!sh.full&&hr>=4&&hr<13&&(nr!=="morning"||(mo&&mo.full)))nr="shop";
  const def=R[nr];
  const next=upcomingEvents(new Date(),CFG.hadj,60).find(e=>e.id!=="white"&&e.days<=45);
  const hd=HADITH[dayNo()%HADITH.length];
  const pg=QR.log[today()]||0,g=CFG.qgoal;
  const rowsBy=Object.fromEntries(t.rows.map(x=>[x.r,x]));
  const rr=r=>{const x=rowsBy[r];if(!x)return "";const L=R[r];return tkRow("#"+r,L.ic,L.t,`${x.done} of ${x.items}${x.dt?` · ${fmt(x.dz)} / ${fmt(
    x.dt)} dhikr`:""}`,x.full,x.pct)};
  const prz=t.pray.reduce((s,x)=>s+x.dz,0),prt=t.pray.reduce((s,x)=>s+x.dt,0),prd=t.pray.filter(x=>x.full).length;
  return `${kahfNow()?`<div class="note" style="margin:0 0 12px">${isFri()?"It is Friday":"It is the night of Friday"}: read Surah Al-Kahf and send extra durood. Its time lasts until Friday Maghrib.</div>`:""}
  <a class="now" href="#${nr}"><div><b>Now: ${def.t}</b><span>${def.when}</span></div><span class="go">Start</span>
    </a>
  <div class="quick">
   <a class="qb" href="#subah"><b>Fajr to shop</b><small>In order</small></a>
   <a class="qb ${sh&&sh.full?"on":""}" href="#shop"><b>Business &amp; rizq</b><small>${sh?(sh.full?"✓ Done":sh.done+" of "+sh.items):
     ""}</small></a>
   <a class="qb" href="#tasbih"><b>Tasbih</b><small>${fmt(tbx.total)} today</small></a>
  </div>
  ${hauslaToday()}
  <section class="card tl" aria-label="Today's list">
   <div class="tsum"><div><b>${t.done} of ${t.total}</b><span>done today</span></div><div><b>${fmt(t.dz)}</b><span>of ${fmt(t.dt)} dhikr${tbx.total?
     ` · +${fmt(tbx.total)} tasbih`:""}</span></div></div>
   <div class="bar"><i style="width:${Math.round(t.pct*100)}%"></i></div>
   <a class="dayl" href="#plan">My day: <b>${(()=>{const P=todayPlan();return P?H(P.label):"set your city for prayer times"})()}</b> ›</a>
   ${rr("morning")}
   ${p.cur?tkRow("#quran/hifz","","Learn: "+p.cur.t,`Surah ${p.idx+1} of ${p.total} · day ${p.day}${p.practised?" · practised":p.missed?
     " · carried over":""}`,p.practised,p.practised?1:0):""}
   ${rr("shop")}${rr("day")}
   ${tkRow("#quran","","Quran reading",`${pg} of ${g} ${g===1?"page":"pages"}`,pg>=g,Math.min(1,pg/g))}
   ${rr("evening")}${rr("father")}${rr("sleep")}
  </section>
  <div class="h2">After each prayer · ${prd} of 5 · ${fmt(prz)} / ${fmt(prt)} dhikr</div>
  <div class="pgrid">${t.pray.map(x=>`<a class="pb ${x.full?"on":
    ""}" href="#pray/${x.slot}" aria-label="After ${x.slot}: ${x.done} of ${x.items} done"><b>${x.slot}</b><span>${x.full?"✓ Done":x.done+" / "+
    x.items}</span><i style="width:${Math.round(x.pct*100)}%"></i></a>`).join("")}</div>
  <p class="src" style="margin:6px 2px 0">Counted on their own, once per prayer. Nothing from this list is repeated in "Through the day".</p>
  ${next?`<a class="now ev-now" style="margin-top:14px" href="#cal"><div><b>${H(next.title)}</b><span>${daysText(
    next.days)} · ${gDate(next.date,{day:"numeric",month:"short"})} · tap to prepare</span></div></a>`:""}
  <div class="h2">Hadith of the day</div>
  ${hadithCard(hd,true)}
`;
}

/* ---------- MY DAY (timetable) ---------- */
const CITIES=[["Hyderabad",17.39,78.49],["Mumbai",19.08,72.88],["Delhi",28.61,77.21],["Bengaluru",12.97,77.59],["Chennai",13.08,80.27],["Kolkata",
  22.57,88.36],["Lucknow",26.85,80.95],["Pune",18.52,73.86],["Ahmedabad",23.02,72.57],["Aurangabad",19.88,75.34],["Bhopal",23.26,77.41],["Jaipur",
  26.91,75.79],["Nagpur",21.15,79.09],["Patna",25.59,85.14],["Malegaon",20.56,74.53],["Kozhikode",11.26,75.78],["Srinagar",34.08,74.8]];
function todayPlan(){
  const L=CFG.loc;if(!L)return null;
  const d=new Date(),t=prayerTimes(d.getFullYear(),d.getMonth()+1,d.getDate(),L.lat,L.lng,-d.getTimezoneOffset()/60,CFG.asr);
  const T=tally(),st={};
  T.rows.forEach(x=>st[x.r]=x.full);T.pray.forEach(x=>st[x.slot.toLowerCase()]=x.full);T.extra.forEach(x=>st[x.id]=x.full);
  st.kahf=!!DAY.c["day||kahf"];
  const rows=dayPlan(t,{open:CFG.open,close:CFG.close,wd:d.getDay()}).filter(r=>r.id!=="hifz"||"hifz" in st);
  const now=d.getHours()*60+d.getMinutes();
  const S=planStatus(rows,st,now);
  return{t,rows,st,next:S.next,label:planLabel(S),S};
}
const planSub=()=>CFG.loc?CFG.loc.name+" · "+(CFG.asr==="hanafi"?"Hanafi Asr":"Shafi'i Asr"):"Choose your city";
function planView(){
  const L=CFG.loc,P=todayPlan();
  const hrs=(list,v)=>list.map(m=>`<option value="${m}" ${m===v?"selected":""}>${hm(m)}</option>`).join("");
  const setup=`<details class="tip" ${L?"":"open"}><summary>${L?"Change city, Asr or shop hours":"Choose your city for exact times"}</summary>
   <div class="seg wrap" style="margin-top:8px">${CITIES.map((c,i)=>`<button class="chip ${L&&L.name===c[0]?"on":""}" data-a="city" data-n="${i}">${c[
     0]}</button>`).join("")}<button class="chip ${L&&L.name==="My location"?"on":""}" data-a="geo">Use my location</button></div>
   <div class="set"><div>Asr time<small>Most masjids in India follow Hanafi</small></div><select data-i="asr" aria-label="Asr time">
     <option value="hanafi" ${CFG.asr==="hanafi"?"selected":""}>Hanafi</option><option value="shafi" ${CFG.asr==="shafi"?"selected":
     ""}>Shafi'i</option></select></div>
   <div class="set"><div>Shop hours from</div><select data-i="open" aria-label="Shop hours from">${hrs(OPENS,CFG.open)}</select></div>
   <div class="set"><div>Shop hours until</div><select data-i="close" aria-label="Shop hours until">${hrs(CLOSES,CFG.close)}</select></div>
   <p class="src">Prayer times are worked out on your phone (Karachi method, 18 degrees). Your location never leaves the phone. Pray with your masjid: its jamaat is usually a little after these start times.</p></details>`;
  if(!P)return `<p class="lead">Pick your city once. Then this page shows every prayer time and exactly when to do each list of duas, from Fajr to sleep.</p>${setup}`;
  const {t,rows,st,next}=P;
  return `<div class="pt">${[["Fajr","fajr"],["Sunrise","sunrise"],["Dhuhr","dhuhr"],["Asr","asr"],["Maghrib","maghrib"],["Isha","isha"]].map(([n,
    k])=>`<div><small>${n}</small><b>${hm(t[k]).replace(/ (am|pm)$/,"")}</b></div>`).join("")}</div>
  ${next?`<p class="lead" style="margin-top:10px"><b>Next:</b> ${H(next.t)} at ${hm(next.at)}</p>`:
    `<p class="lead" style="margin-top:10px">${P.S.done===P.S.total?"All done for today. Alhamdulillah.":!P.S.over?`${P.S.done} of ${P.S.total} done. What is left can still be done now.`:
      `The day's times are over: ${P.S.done} of ${P.S.total} done. Whatever is left, you can still do now: it is not lost.`}</p>`}
  <div class="plist">${rows.map(r=>{const on=!!st[r.id],nx=next&&next.id===r.id;return `<a class="pl ${on?"on":""} ${nx?"nx":""}" href="${r.href}">
    <time>${hm(r.at)}${r.to?`<small>to ${hm(r.to)}</small>`:""}</time><div><b>${H(r.t)}</b><span>${H(r.sub)}</span></div><i aria-label="${on?"done":
    "not done"}">${on?"✓":""}</i></a>`}).join("")}</div>
  <section class="card"><div class="ct">Reminders on your phone</div>
  <p class="mh">Agle 30 din ke liye har namaz aur dukaan ki duaon ka alarm apne phone ke calendar mein daal lein. Phone ka calendar yaad dilayega, app band ho tab bhi. Calendar ki notification on rakhein.</p>
  <div class="row"><button class="tap" data-a="ics"><b>Add</b><span>30 days of reminders</span></button></div>
  <p class="src">A file downloads: open it and choose Google Calendar (or your calendar app), then Save. Do it again after 30 days, or after changing city.</p></section>
  ${setup}
  <div class="h2">Last 7 days (today's list)</div>
  <div class="card" style="margin-top:0"><div class="hist">${(()=>{const o=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);
    const k=d.toLocaleDateString("en-CA");o.push(`<div><i style="height:${Math.max(4,(HIST[k]||0)*0.5)}px;${k===today()?"background:var(--gold)":""}"></i>${
    d.toLocaleDateString(undefined,{weekday:"narrow"})}</div>`)}return o.join("")})()}</div></div>
  <p class="foot">Times for duas are guides from the sunnah (morning after Fajr, evening after Asr, sleep at bedtime). If you miss a time, still do it later: it is not lost.</p>`;
}

/* ---------- TASBIH ---------- */
function tb(){TB=tasbih(TB,today());return TB}
const TB_SAY=[["سُبْحَانَ اللّٰهِ","SubhanAllah"],["الْحَمْدُ لِلّٰهِ","Alhamdulillah"],["اللّٰهُ أَكْبَرُ","Allahu Akbar"],[
  "لَا إِلٰهَ إِلَّا اللّٰهُ","La ilaha illallah"],["أَسْتَغْفِرُ اللّٰهَ","Astaghfirullah"],["اللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ","Durood"]];
let TBS=0;
function tasbihView(){
  const x=tb(),[ar,ro]=TB_SAY[TBS]||TB_SAY[0];
  return `<p class="lead">A free counter for any dhikr, any time: while cooking, serving or walking. It does not change your lists.</p>
  <div class="seg wrap">${TB_SAY.map(([,r],i)=>`<button class="chip ${i===TBS?"on":""}" data-a="tbsay" data-n="${i}">${H(r)}</button>`).join(
    "")}</div>
  <div class="ar" lang="ar">${H(ar)}</div>
  <button class="tbb" data-a="tb" aria-label="Count. ${x.n} of ${x.goal} this round"><b>${x.n}</b><span>of ${x.goal} · tap the circle</span></button>
  <div class="meta" style="justify-content:center;gap:18px"><span>Today: <b>${fmt(x.total)}</b></span><span>Rounds: <b>${Math.floor(
    x.total/x.goal)}</b></span></div>
  <div class="h3">Round size</div>
  <div class="seg wrap">${TASBIH_GOALS.map(g=>`<button class="chip ${g===x.goal?"on":""}" data-a="tbgoal" data-n="${g}">${g}</button>`).join(
    "")}</div>
  <div class="row"><button class="sm" style="flex:1;min-height:48px" data-a="tbundo">−1</button>
    <button class="sm" style="flex:1;min-height:48px" data-a="tbreset">Reset today</button></div>
  <p class="foot">The screen stays on while this page is open. Counts start fresh each day.</p>`;
}

/* ---------- DUAS ---------- */
function duaShape(d){const base=d.ref?D[d.ref]:d;return{id:d.ref||d.id,t:d.t,ph:base.ph,note:d.note||base.note,s:d.s,g:d.g,yt:base.yt||(d.t+" dua "+
  d.ph.trim().split("\n")[0].split(" | ")[1])}}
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
    return `<p class="lead">${H(c.sub)}</p>${cat==="forgive"?`<a class="sr" href="#tawbah"><div>
      <b>Forgiveness list for the masjid</b><span>Duas with Urdu meaning, how to make dua and the best times</span></div></a>`:""}${DUAS.filter(d=>
      d.cat===cat).map(duaCard).join("")}
    <p class="foot">Learn one at a time. Say it at its moment for a week, then mark it memorized.</p>`}
  return `<div class="h2" style="margin-top:4px">Guides</div>
  <a class="sr" href="#masjid"><div><b>Dua in the masjid</b><span>Allah se kaise maangein: tareef se Aameen tak, Urdu mein</span></div></a>
  <a class="sr" href="#tawbah"><div><b>Forgiveness (tawbah)</b><span>Maafi ki duaen, dua ke behtareen auqaat</span></div></a>
  <a class="sr" href="#namaz"><div><b>How to pray</b><span>Namaz step by step, rakat, witr, janazah</span></div></a>
  <a class="sr" href="#sick"><div><b>When sick or in pain</b><span>Ruqya and healing duas, with counters</span></div></a>
  <div class="h2">Duas for every moment</div>
  <p class="lead">Short duas from the Quran and authentic hadith. Learn them so you say them without the app.</p>
  <div class="grid">${DUA_CATS.map(c=>{const ds=DUAS.filter(d=>d.cat===c.id);const m=ds.filter(d=>MEM[d.ref||d.id]).length;
    return `<a class="tile" href="#duas/${c.id}"><div><b>${H(c.t)}</b>
      <span>${m} of ${ds.length} memorized</span></div></a>`}).join("")}</div>
  <div class="tip">Your daily lists (morning, evening, after prayer, sleep, business &amp; rizq) are on Today, with counters.</div>`;
}

/* ---------- QURAN ---------- */
function qStreak(){let n=0;for(let i=0;i<400;i++){const k=addDays(new Date(),-i).toLocaleDateString("en-CA");if(QR.log[k]>0)n++;else if(
  i>0)break}return n}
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
    <button class="tap" style="min-height:64px;flex:0 0 96px" data-a="qpg" data-d="1" aria-label="I read one more page">
      <b style="font-size:28px">+1</b><span>page</span></button></div>
   <div class="bar" style="margin-top:10px"><i style="width:${Math.min(100,Math.round(pg/g*100))}%"></i></div>
   <div class="meta"><span>${qStreak()} day streak</span><span>${pg>=g?"Goal done ✓":""}</span></div>
   <div class="h3">Daily goal</div>
   <div class="seg wrap">${goals.map(([n,t])=>`<button class="chip ${g===n?"on":""}" data-a="qgoal" data-n="${n}">${t}</button>`).join("")}</div>
   <p class="src">Al-Mulk, As-Sajdah, the end of Al-Baqarah and Al-Kahf share one tick with the Before sleep and Through the day lists, so they count once. About 20 pages make one para. 4 pages after each of the 5 prayers is 1 para a day: the whole Quran in a month (a good Ramadan plan). 2 pages a day finishes it in about 10 months.</p>
  </div>
  <div class="h2">Learn a surah for your prayers</div>
  ${(()=>{const p=hz();return p.cur?`<a class="now" href="#quran/hifz"><div><b>${H(p.cur.t)} · day ${p.day}</b>
    <span>Surah ${p.idx+1} of ${p.total}${p.practised?" · practised today ✓":" · stays until you learn it"}</span></div><span class="go">Learn</span>
    </a>`:`<a class="now" href="#quran/hifz"><div><b>All ${p.total} surahs learned</b><span>Review them</span></div>
    </a>`})()}
  <div class="h2">Special reading for today</div>
  ${todayList.map(q=>{const k=q.k||"quran||"+q.id,on=!!DAY.c[k];return `<div class="qd"><button class="act ${on?"on":""}" data-a="act" data-k="${H(
    k)}"><i>${on?"✓":""}</i><span>${H(q.t)}</span></button><a class="yt" href="#quran/${q.surah}">Why</a></div>`}).join("")}
  <div class="h2">Khatm (whole Quran) · ${done} of 30 paras${QR.khatm?` · ${QR.khatm} completed before`:""}</div>
  <div class="card" style="margin-top:0">
   <div class="bar"><i style="width:${Math.round(done/30*100)}%"></i></div>
   <p class="src">Tap a para when you finish it.${left?` About ${est} days left at ${g} ${g===1?"page":"pages"} a day.`:""}</p>
   <div class="juz">${JUZ.map((j,i)=>{const n=i+1,on=!!QR.juz[n];return `<button class="${on?"on":
     ""}" data-a="juz" data-n="${n}" aria-pressed="${on}" aria-label="Para ${n}, ${H(j.name)}"><b>${n}</b><span class="arj" lang="ar">${H(
     j.ar)}</span><small>${H(j.name)}</small></button>`}).join("")}</div>
   ${left===0?`<div class="card fin" style="margin:12px 0 0"><div class="ar" lang="ar">الْحَمْدُ لِلّٰهِ</div><p>
     <b>Khatm complete!</b> Make dua now, it is a time of acceptance.</p><button class="tap" style="min-height:52px;width:100%" data-a="khatm">
     <b style="font-size:17px">Start a new khatm</b></button></div>`:""}
  </div>
  <div class="h2">What to read and when</div>
  ${SURAHS.map(s=>`<a class="sr" href="#quran/${s.id}"><div class="ar arname" lang="ar">${H(s.ar)}</div><div><b>${H(s.t)}</b><span>${H(s.when)}</span>
    </div>${gradeBadge(s.g)}</a>`).join("")}
  <p class="foot">Grades: Quran and Sahih are certain. Hasan is good and reliable. Weak means the special reward is not proven, but reading the Quran is always good.</p>`;
}
function hifzView(){
  const p=hz();
  const all=`<div class="h2">All ${p.total} surahs · ${p.learned} learned</div>
  <div class="hl">${HIFZ.map((h,i)=>{const on=!!p.st.done[h.n],c=!!p.cur&&p.cur.n===h.n;return `<button class="hz ${on?"on":""} ${c?"c":
    ""}" data-a="hzt" data-n="${H(h.n)}" aria-pressed="${on}"><i aria-hidden="true">${on?"✓":i+1}</i><span>${H(h.t)}${c?" · learning now":""}</span>
    <span class="arj" lang="ar">${H(h.ar)}</span></button>`}).join("")}</div>
  <p class="src">Already know some? Tap them to mark them learned and the next one comes up. Tap again to learn it again.</p>`;
  if(!p.cur)return `<div class="card fin"><div class="ar" lang="ar">مَا شَاءَ اللّٰهُ</div><p>
    <b>All ${p.total} learned.</b> Keep them fresh: recite a different one in each prayer.</p></div>${all}`;
  const c=p.cur;
  return `<section class="card">
   <div class="bd" style="justify-content:center"><span class="b core">Surah ${p.idx+1} of ${p.total}</span><span class="b n">Day ${p.day}</span>
     <span class="b n">Quran ${H(c.n)}</span></div>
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
   <div class="row"><button class="tap ${p.practised?"d":""}" data-a="hzp" aria-pressed="${p.practised}"><b style="font-size:20px">${p.practised?"✓ ":
     ""}I practised today</b><span>${p.practised?"Done for today":"Not done today? It stays for tomorrow"}</span></button></div>
   <div class="row"><button class="sm" style="flex:1;min-height:48px" data-a="hzl">I know it by heart · next surah →</button></div>
   <div class="links">${ytLink("surah "+c.t+" recitation slow")}<a class="yt" target="_blank" rel="noopener" href="${quranLink(
     c.n)}">Read on quran.com</a></div>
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
  <div class="links"><a class="yt" target="_blank" rel="noopener" href="${quranLink(s.n)}">Read on quran.com</a>${ytLink("surah "+s.t+
    " recitation")}</div>`;
}

/* ---------- CALENDAR ---------- */
function calView(){
  const now=new Date(),h=hijriToday();
  const ev=upcomingEvents(now,CFG.hadj);
  const fri=nextWeekday(now,5),mon=nextWeekday(now,1),thu=nextWeekday(now,4),mt=mon<thu?mon:thu;
  const weekly=[[WEEKLY[0],fri],[WEEKLY[1],mt]];
  const evCard=(e,date,days,sub)=>`<details class="ev ${days<=14?"soon":""}"><summary><div><b>${H(e.title)}</b>
    <span>${gDate(date)}${sub?" · "+H(sub):""}</span></div><em>${daysText(days)}</em></summary>
    <div class="evb"><div class="h3">How to prepare</div><ul>${e.tips.map(t=>`<li>${H(t)}</li>`).join("")}</ul><p class="src">${H(e.src)}</p></div>
      </details>`;
  return `<div class="card hcal">
   <div class="ar" lang="ar" style="font-size:calc(var(--ar) - 2px);line-height:1.6">${H(MONTHS_AR[h.m-1])}</div>
   <div class="hd">${h.d} ${MONTHS[h.m-1]} ${h.y}</div>
   <div class="meta" style="justify-content:center">${gDate(now,{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div>
   <div class="h3" style="text-align:center">Moon sighting adjustment</div>
   <div class="seg wrap" style="justify-content:center">${[-2,-1,0,1].map(n=>`<button class="chip ${CFG.hadj===n?"on":
     ""}" data-a="hadj" data-n="${n}">${n>0?"+":""}${n===0?"0 (Saudi)":n} ${Math.abs(n)===1?"day":n?"days":""}</button>`).join("")}</div>
   <p class="src" style="text-align:center">This date is calculated (Umm al-Qura, Saudi). In India the new moon is often seen a day later, so the date can be one day behind. Follow your local masjid and set −1 if needed. An Islamic day starts at Maghrib, so its night comes before its day.</p>
  </div>
  <div class="h2">Coming up</div>
  ${ev.map(e=>evCard(e,e.date,e.days,e.id==="white"?`${MONTHS[e.h.m-1]} 13 to 15`:`${e.h.d} ${MONTHS[e.h.m-1]}`)).join("")}
  <div class="h2">Every week</div>
  ${weekly.map(([e,d])=>evCard(e,d,Math.round((d-addDays(now,0))/864e5),"")).join("")}
  <div class="tip">At the start of each month, look for the new moon with the children and say the new moon dua (Duas → Manners and moments).</div>`;
}

/* ---------- LEARN ---------- */
const topicName=x=>x==="Business"?"Business & rizq":x;
function hadithCard(h,short){
  const on=!!LRN.h[h.id];
  return `<section class="card">
   <div class="bd"><span class="b">${H(topicName(h.topic))}</span>${gradeBadge(h.g)}</div>
   <div class="ph"><div class="ar" lang="ar" dir="rtl">${H(h.ar)}</div><div class="ro">${H(h.ro)}</div><div class="en">${H(h.en)}</div></div>
   <div class="note"><b>Live it today:</b> ${H(h.do)}</div>
   <p class="src">${H(h.s)}</p>
   <div class="links"><button class="sm ${on?"on":""}" style="min-height:36px" data-a="lh" data-id="${H(h.id)}">${on?"✓ Learned":
     "Mark learned"}</button><button class="sm" style="min-height:36px" data-a="share" data-id="${H(h.id)}">Share</button>${short?
     `<a class="yt" href="#learn">All hadith →</a>`:""}</div></section>`;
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
   <div class="links"><button class="sm ${on?"on":""}" style="min-height:36px" data-a="lk" data-i="${i}">${on?"✓ Taught":"Mark taught"}</button></div>
     </section>`;
}
// Hausla (motivation): one card at a time per topic, from js/hausla.js
const hzItem=it=>it.from?Object.assign({},HADITH.find(h=>h.id===it.from),it):it;
const hTopic=id=>HAUSLA_TOPICS.find(x=>x.id===id);
let HZ_T="",HZ_I=0,SO_I=null;
function hauslaCard(it){
  const x=hzItem(it),tp=hTopic(x.topic);
  return `<section class="card hsl">
   <div class="bd"><span class="b">${H(tp.t)}</span>${gradeBadge(x.g)}</div>
   <div class="ph"><div class="ar" lang="ar" dir="rtl">${H(x.ar)}</div><div class="ro">${H(x.ro)}</div><div class="ur">${H(x.ur)}</div>
    <div class="en">${H(x.en)}</div></div>
   <div class="note"><b>Dil ke liye:</b> ${H(x.dil)}</div>
   <p class="src">${H(x.s)}</p>
   <div class="links"><button class="sm" style="min-height:36px" data-a="hshare" data-id="${H(x.id)}">Share</button></div></section>`;
}
const hauslaPick=()=>HAUSLA[(dayNo()*7+3)%HAUSLA.length];
const sochoDay=()=>(dayNo()*11+5)%SOCHO.length;
function hauslaToday(){
  const r=SOCHO[sochoDay()];
  return `<a class="hq" href="#hausla/socho" data-a="sday"><div><b>Socho</b><span>${H(r.ur)}</span></div><span class="go">Padhein</span></a>`;
}
function sochoCard(r){
  const x=hzItem(HAUSLA.find(h=>h.id===r.ref)),tp=hTopic(x.topic);
  return `<section class="card sch">
   <div class="bd"><span class="b">Socho</span><span class="b n">Reflection, not a quote</span></div>
   <p class="big ur">${H(r.ur)}</p><p class="big en">${H(r.en)}</p>
   <div class="proof"><div class="lbl">Daleel · proof</div>
    <div class="ar" lang="ar" dir="rtl">${H(x.ar)}</div><div class="ur">${H(x.ur)}</div><div class="en">${H(x.en)}</div>
    <p class="src">${H(x.s)}${x.g==="Quran"?"":" · "+H(x.g)}</p><button class="yt" data-a="hgo" data-id="${H(x.id)}">${H(tp.t)} →</button></div>
   <div class="links"><button class="sm" style="min-height:36px" data-a="sshare" data-id="${H(r.id)}">Share</button></div></section>`;
}
function hauslaView(sub){
  const tp=hTopic(sub),chips=`<div class="seg"><a class="chip ${sub==="socho"?"on":""}" href="#hausla/socho">Socho</a>${HAUSLA_TOPICS.map(t=>
    `<a class="chip ${tp&&t.id===tp.id?"on":""}" href="#hausla/${t.id}">${H(t.t)}</a>`).join("")}</div>`;
  if(sub==="socho"){
    if(SO_I===null)SO_I=sochoDay();
    SO_I=(SO_I%SOCHO.length+SOCHO.length)%SOCHO.length;
    return `${chips}<div class="meta"><span>${SO_I+1} of ${SOCHO.length}</span><span>Ek baat jo dil ko lage</span></div>${sochoCard(SOCHO[SO_I])}
     <div class="nav"><button class="ib" data-a="hprev">← Pichhla</button><button class="ib" data-a="hnext">Agla →</button></div>`;
  }
  if(!tp){
    return `<p class="lead">Jab dil chhota ho ya himmat kam ho, ek button dabaiye. Har baat Quran ya sahih hadith se hai, Urdu matlab ke saath.</p>
    <a class="now" href="#hausla/socho"><div><b>Socho</b><span>${SOCHO.length} chhoti baatein jo dil ko lagti hain, har ek ke saath Quran ya hadith ki daleel</span></div><span class="go">Kholein</span></a>
    <div class="h2">Aaj ki baat</div>${hauslaCard(hauslaPick())}
    <div class="h2">Kya padhna hai?</div>
    <div class="grid">${HAUSLA_TOPICS.map(t=>`<a class="tile" href="#hausla/${t.id}"><div><b>${H(t.t)}</b><span>${H(t.en)} · ${
      HAUSLA.filter(x=>x.topic===t.id).length}</span></div></a>`).join("")}</div>
    <button class="sm wide" data-a="hrand">Koi bhi ek baat dikhaiye</button>`;
  }
  const l=HAUSLA.filter(x=>x.topic===tp.id);
  if(HZ_T!==tp.id){HZ_T=tp.id;HZ_I=0}
  HZ_I=(HZ_I%l.length+l.length)%l.length;
  return `${chips}
   <div class="meta"><span>${HZ_I+1} of ${l.length}</span><span>${H(tp.en)}</span></div>
   ${hauslaCard(l[HZ_I])}
   <div class="nav"><button class="ib" data-a="hprev">← Pichhla</button><button class="ib" data-a="hnext">Agla →</button></div>`;
}
function learnView(sub){
  const kids=sub==="kids",sun=sub==="sunnah",sir=sub==="seerah";
  const seg=`<div class="seg"><a class="chip ${kids||sun||sir?"":"on"}" href="#learn">Hadith</a><a class="chip ${sir?"on":""}" href="#learn/seerah">Seerah</a><a class="chip ${sun?"on":""}" href="#learn/sunnah">Sunnah of daily life</a><a class="chip ${kids?"on":
    ""}" href="#learn/kids">Teach your kids</a><a class="chip" href="#hausla">Hausla</a></div>`;
  if(sir)return seg+seerahView();
  if(sun){const groups=[...new Set(SUNNAH.map(x=>x.when))];
    return `${seg}<p class="lead">Nabi ﷺ ki chhoti chhoti sunnatein, roz ki zindagi ke liye. Ek ek karke apnayen: har sunnat par amal karne ka sawaab hai.</p>
    ${groups.map(g=>`<div class="h2">${H(g)}</div>${SUNNAH.filter(x=>x.when===g).map(x=>`<section class="card gd"><div class="ct">${H(x.t)}</div><p class="ur">${H(x.ur)}</p><p class="e">${H(x.en)}</p><p class="src">${H(x.s)}</p></section>`).join("")}`).join("")}`}
  if(kids)return `${seg}<p class="lead">One card a day, at dinner or bedtime. Ask the question, let them try, then open the answer and read the Arabic together. ${Object.keys(LRN.k).length} of ${KIDS.length} taught.</p>${KIDS.map(kidCard).join("")}`;
  const slug=x=>x.toLowerCase().replace(/[^a-z]+/g,"-"),tops=hadithTopics(HADITH),cur=sub?tops.find(x=>slug(x)===sub):null;
  const list=cur?HADITH.filter(h=>h.topic===cur):HADITH;
  const chips=`<div class="seg wrap"><a class="chip ${cur?"":"on"}" href="#learn">All ${HADITH.length}</a>${tops.map(x=>`<a class="chip ${x===cur?"on":""}" href="#learn/${slug(x)}">${H(topicName(x))}</a>`).join("")}</div>`;
  return `${seg}<p class="lead">Short authentic hadith with one thing to do today. Learn one, live it, then teach it to someone: whoever points to good gets the same reward (Muslim 1893). ${Object.keys(LRN.h).length} of ${HADITH.length} learned.</p>${chips}${list.map(h=>hadithCard(h)).join("")}`;
}

/* ---------- SEERAH: the life of the Prophet ﷺ, one chapter a day ---------- */
function seerahCh(c,i,open){
  const on=!!LRN.s[c.id];
  return `<details class="card sc" ${open?"open":""} id="s-${H(c.id)}"><summary><b>${i+1}. ${H(c.t)}</b><span>${H(c.yr)}${on?" · ✓ read":""}</span></summary>
  <p class="ur">${H(c.ur)}</p><p class="e">${H(c.en)}</p>
  <div class="note"><b>Aap ke liye:</b> ${H(c.lessonUr)}<span class="e"><br>${H(c.lesson)}</span></div>
  <p class="src">${H(c.s)}</p>
  <div class="links"><button class="sm ${on?"on":""}" style="min-height:40px" data-a="sr" data-id="${H(c.id)}">${on?"✓ Read":"Mark as read"}</button></div></details>`;
}
function seerahView(){
  const read=SEERAH.filter(c=>LRN.s[c.id]).length,T=seerahToday(SEERAH,LRN.s,LRN.sd,today()),ni=T.idx;
  return `<p class="lead">Nabi ﷺ ki zindagi, paidaish se wafaat tak, ${SEERAH.length} hisson mein. Roz ek hissa padhein (aage padhna chahein to padh sakte hain): har hisse ke aakhir mein aap ki zindagi (dukaan, ghar, namaz) ke liye sabaq hai.</p>
  <div class="bar"><i style="width:${Math.round(read/SEERAH.length*100)}%"></i></div>
  <div class="meta"><span>${read} of ${SEERAH.length} read</span><span>${ni<0?"All read, Alhamdulillah":T.doneToday?"Today's chapter done · next one tomorrow":"Today: chapter "+(ni+1)}</span></div>
  ${ni<0?"":`<div class="h2">Today</div>${seerahCh(SEERAH[ni],ni,!T.doneToday)}${T.doneToday?`<p class="lead">Done for today, Alhamdulillah. Kal agla hissa. Aage padhna chahein to neeche se padh sakte hain.</p>`:""}`}
  ${ERAS.map(e=>`<div class="h2">${H(e)}</div>${SEERAH.map((c,i)=>c.era===e&&i!==ni?seerahCh(c,i,false):"").join("")}`).join("")}
  <div class="h2">Go deeper</div>
  ${SEERAH_MORE.map(x=>`<section class="card gd"><div class="ct">${H(x.t)}</div><p class="ur">${H(x.ur)}</p><p class="e">${H(x.en)}</p>${x.url?`<div class="links"><a class="yt" target="_blank" rel="noopener" href="${H(x.url)}">Open</a></div>`:""}</section>`).join("")}`;
}

/* ---------- FRAME ---------- */
const TABS=[["home","","Today"],["duas","","Duas"],["quran","","Quran"],["cal","","Calendar"],["learn","","Learn"]];
const TITLES={duas:"Duas",quran:"Quran",cal:"Islamic calendar",learn:"Learn",tasbih:"Tasbih counter",plan:"My day",namaz:"How to pray",subah:
  "Fajr to shop",masjid:"Dua in the masjid",hausla:"Hausla"};
const SOLO=["tasbih","plan","namaz","subah","masjid","hausla"]; // pages opened from Today, with a back arrow
const isR=r=>Object.hasOwn(R,r);
function parse(){const h=location.hash.slice(1)||"home";const [main,sub]=h.split("/");const [r,f]=main.split("-");return{h,main,sub,r,f}}
function parentOf(p){if(isR(p.r))return p.f?"#"+p.r+(p.sub?"/"+p.sub:""):"#home";if(p.sub)return "#"+p.main;return "#home"}
function topBar(p){
  const set=`<button class="ib" data-a="settings" aria-label="Settings">Settings</button>`;
  if(isR(p.r))return `<button class="ib" data-a="back" aria-label="Back">←</button><h1>${R[p.r].t}${p.f?" · Focus":""}<small>${R[
    p.r].when}</small></h1>${set}`;
  if(Object.hasOwn(TITLES,p.main)){
    let t=TITLES[p.main],s="";
    if(p.main==="duas"&&p.sub){const c=DUA_CATS.find(c=>c.id===p.sub);if(c){t=c.t;s="Duas"}}
    if(p.main==="quran"&&p.sub){const x=SURAHS.find(x=>x.id===p.sub);if(x){t=x.t;s="Quran"}if(p.sub==="hifz"){t="Learn a surah";
      s="For your prayers · one at a time"}}
    if(p.main==="learn")s=p.sub==="kids"?"Teach your kids":p.sub==="sunnah"?"Sunnah of daily life":p.sub==="seerah"?"Seerah: the life of the Prophet ﷺ":p.sub?(()=>{const x=hadithTopics(HADITH).find(x=>x.toLowerCase().replace(/[^a-z]+/g,"-")===p.sub);return x?topicName(x):"Hadith"})():"Hadith for daily life";
    if(p.main==="cal")s=hijriText(hijriToday());
    if(p.main==="tasbih")s="Count any dhikr";
    if(p.main==="plan")s=planSub();
    if(p.main==="namaz")s="Namaz step by step · Hanafi";
    if(p.main==="subah")s="The morning in order";
    if(p.main==="masjid")s="Allah se kaise maangein";
    if(p.main==="hausla"){const tp=HAUSLA_TOPICS.find(x=>x.id===p.sub);s=p.sub==="socho"?"Socho · Ek baat jo dil ko lage":tp?tp.t+" · "+tp.en:"Himmat aur sukoon · Motivation"}
    return `${p.sub||SOLO.includes(p.main)?`<button class="ib" data-a="back" aria-label="Back">←</button>`:""}<h1>${H(t)}<small>${H(s)}</small>
      </h1>${set}`;
  }
  return `<div style="flex:1"><h1>Daily Dua<small>${new Date().toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:
    "short"})} · ${hijriText(hijriToday())}</small></h1></div>${set}`;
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
    if(a&&a.dataset&&a.dataset.a&&app.contains(a))foc=["a","k","id","i","n","d","s"].filter(k=>a.dataset[k]!=null).map(k=>`[data-${k}="${CSS.escape(
      a.dataset[k])}"]`).join("");
  }
  $("#top").innerHTML=topBar(p);
  app.className="w"+(CFG.prac?" prac":"")+(CFG.ro?"":" hide-ro")+(CFG.en||!CFG.ur?"":" hide-en")+(CFG.ur?"":" hide-ur");
  app.innerHTML=isR(p.r)?(p.f==="focus"?focusView(p.r):routineView(p.r))
    :p.main==="duas"?duasView(p.sub):p.main==="quran"?quranView(p.sub):p.main==="cal"?calView():p.main==="learn"?learnView(p.sub):p.main==="tasbih"?
      tasbihView():p.main==="plan"?planView():p.main==="namaz"?namazView(p.sub):p.main==="subah"?subahView():p.main==="masjid"?masjidView():p.main==="hausla"?hauslaView(p.sub):homeView(
      );
  app.insertAdjacentHTML("afterbegin",miniPlayer(p));
  if(p.main==="hausla"){const c=app.querySelector(".seg .chip.on");if(c)c.parentElement.scrollLeft=c.offsetLeft-c.parentElement.offsetLeft-14}
  if(keepScroll){
    app.querySelectorAll("details").forEach((d,i)=>{if(open[i])d.open=true});
    app.querySelectorAll(".ph").forEach((x,i)=>{if(shown[i])x.classList.add("rv")});
    if(foc){const el=app.querySelector(foc);if(el)el.focus({preventScroll:true})}
  }
  if(CFG.prac)app.querySelectorAll(".ph").forEach(x=>{x.tabIndex=0;x.setAttribute("role","button");x.setAttribute("aria-label",
    "Tap to show the reading and meaning")});
  const cur=isR(p.r)||!Object.hasOwn(TITLES,p.main)?"home":p.main;
  const tabs=$("#tabs");tabs.hidden=p.f==="focus";
  tabs.innerHTML=TABS.map(([id,ic,t])=>`<a href="#${id}" class="${id===cur?"on":""}" ${id===cur?'aria-current="page"':""}>
    ${t}</a>`).join("");
  if(keepScroll)scrollTo(0,y);
}
function openSheet(){const s=$("#sheet");s.innerHTML=settingsView();s.hidden=false;const d=s.querySelector("[data-a=closeset]");if(d)d.focus()}
function closeSheet(){const s=$("#sheet");if(s.hidden)return;s.hidden=true;render(true);const g=$("[data-a=settings]");if(g)g.focus()}
function settingsView(){
  return `<div role="dialog" aria-modal="true" aria-label="Settings"><h2>Settings</h2>
  <div class="set"><div>Arabic size<small>Make the Arabic easier to read</small></div>
    <input type="range" min="22" max="56" value="${CFG.ar}" data-i="ar" aria-label="Arabic size"></div>
  <div class="pv"><div class="ar" lang="ar" id="pvA">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ</div></div>
  ${[["ro","Roman reading","Show the English-letter reading"],["en","English meaning","Show what it means"],["ur","Urdu",
    "Show Urdu (in English letters) in duas and the namaz guide"],["prac","Practice mode","Blur Roman and meaning. Tap a line to reveal it"],["core",
    "Core only (short mode)","Hide extras on busy days"],["vib","Vibration on tap","Android phones"]].map(([k,a,b])=>`<label class="set">
    <div>${a}<small>${b}</small></div><input class="sw" type="checkbox" data-i="${k}" ${CFG[k]?"checked":""}></label>`).join("")}
  <div class="set"><div>Theme</div><select data-i="theme" aria-label="Theme"><option value="auto" ${CFG.theme==="auto"?"selected":
    ""}>Match phone</option><option value="light" ${CFG.theme==="light"?"selected":""}>Light</option><option value="dark" ${CFG.theme==="dark"?
    "selected":""}>Dark</option></select></div>
  <div class="set"><div>Hijri date<small>Set −1 if your masjid is a day behind</small></div>
    <select data-i="hadj" aria-label="Hijri date adjustment">${[-2,-1,0,1].map(n=>`<option value="${n}" ${CFG.hadj===n?"selected":""}>${n>0?"+":
    ""}${n} ${Math.abs(n)===1?"day":"days"}</option>`).join("")}</select></div>
  <div class="links" style="margin-top:14px"><button class="sm" style="min-height:44px" data-a="resettoday">Reset today's counts</button>
    <button class="sm" style="min-height:44px" data-a="resetmem">Clear memorized marks</button></div>
  <div class="row"><button class="tap" style="min-height:52px" data-a="closeset"><b style="font-size:18px">Done</b></button></div></div>`;
}

/* ---------- EVENTS ---------- */
async function share(h){
  const text=`${h.en}\n\n${h.ro}\n\n(${h.s})`;
  try{if(navigator.share){await navigator.share({text});return "Shared"}await navigator.clipboard.writeText(text);return "Copied"}catch(e){
    return "Share"}
}
document.addEventListener("click",e=>{
  const ph=e.target.closest(".ph");if(ph&&CFG.prac&&!e.target.closest("button,a")){ph.classList.toggle("rv");return}
  const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;const p=parse(),r=p.r,f=p.f;
  if(DAY.d!==today()){fresh();render(true);if(["tap","undo","reset","act","resetall","hzp","qpg"].includes(
    a))return} // midnight passed: start the new day first
  if(a==="ics"){if(!CFG.loc)return;const d=new Date();const s=icsReminders(d.getFullYear(),d.getMonth()+1,d.getDate(),30,CFG.loc.lat,CFG.loc.lng,
    -d.getTimezoneOffset()/60,CFG.asr,CFG.open);
    const u=URL.createObjectURL(new Blob([s],{type:"text/calendar;charset=utf-8"}));const l=document.createElement("a");l.href=u;
      l.download="daily-dua-reminders.ics";document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);return}
  if(a==="qplay"){qplay(+b.dataset.i||0,true);return}
  if(a==="qtoggle"){if(QI<0)qplay(0,true);else if(AUD.paused)AUD.play().catch(playErr);else AUD.pause();return}
  if(a==="qnext"){qplay(QI+1);return}
  if(a==="qstop"){AUD.pause();AUD.removeAttribute("src");QI=-1;render(true);return}
  if(a==="tap"){const k=b.dataset.k,n=+b.dataset.n,v=DAY.c[k]||0;if(v<n){DAY.c[k]=v+1;persist();const fin=v+1>=n;vib(fin?[40,60,40]:12);render(true);
      if(fin&&f==="focus"){const l=list(r,SLOT).filter(x=>!x.act);if(FI<l.length-1)setTimeout(()=>{{const q=parse();if(q.r===r&&q.f==="focus"){FI++;
        render();scrollTo(0,0)}}},550)}}return}
  if(a==="undo"){const k=b.dataset.k;if((DAY.c[k]||0)>0){DAY.c[k]--;persist();render(true)}return}
  if(a==="reset"){delete DAY.c[b.dataset.k];persist();render(true);return}
  if(a==="act"){const k=b.dataset.k;if(DAY.c[k])delete DAY.c[k];else{DAY.c[k]=1;vib(15)}persist();render(true);return}
  if(a==="mem"){const id=b.dataset.id;if(MEM[id])delete MEM[id];else MEM[id]=1;sv("ad3:mem",MEM);render(true);return}
  if(a==="slot"){SLOT=b.dataset.s;FI=0;render();return}
  if(a==="resetall"){list(b.dataset.r,SLOT).forEach(x=>delete DAY.c[key(b.dataset.r,SLOT,x.id)]);persist();render(true);return}
  if(a==="prev"){FI=Math.max(0,FI-1);render();scrollTo(0,0);return}
  if(a==="next"||a==="skip"){FI++;render();scrollTo(0,0);return}
  if(a==="back"){const to=parentOf(p);if(PREV&&((SOLO.includes(p.main)&&!p.sub)||(p.r==="tawbah"&&!p.f))){history.back();return}if(PREV===to.slice(
    1)||(PREV===""&&to==="#home"))history.back();else location.replace(to);return}
  if(a==="settings"){openSheet();return}
  if(a==="closeset"){closeSheet();return}
  if(a==="resettoday"){if(b.dataset.c){DAY={d:today(),c:{}};persist();closeSheet()}else{b.dataset.c=1;b.textContent="Tap again to confirm"}return}
  if(a==="resetmem"){if(b.dataset.c){MEM={};sv("ad3:mem",MEM);b.textContent="Cleared"}else{b.dataset.c=1;b.textContent="Tap again to confirm"}return}
  if(a==="qpg"){const v=Math.max(0,(QR.log[today()]||0)+(+b.dataset.d));if(v)QR.log[today()]=v;else delete QR.log[today()];saveQ();persist();vib(12);
    render(true);return}
  if(a==="hzp"){hz();const d=today();if(HZ.log[d])delete HZ.log[d];else{HZ.log[d]=1;vib(15)}sv("ad3:hifz",HZ);persist();render(true);return}
  if(a==="hzl"){if(!b.dataset.c){b.dataset.c=1;b.textContent="Sure? Tap again to move to the next surah";return}const q=hz();if(q.cur){HZ.done[
    q.cur.n]=1;sv("ad3:hifz",HZ);vib([40,60,40])}persist();render();scrollTo(0,0);return}
  if(a==="hzt"){hz();const n=b.dataset.n;if(!HIFZ.some(h=>h.n===n))return;if(HZ.done[n])delete HZ.done[n];else HZ.done[n]=1;sv("ad3:hifz",HZ);persist(
    );render(true);return}
  if(a==="city"){const c=CITIES[+b.dataset.n];if(c){CFG.loc={name:c[0],lat:c[1],lng:c[2]};sv("ad3:cfg",CFG)}render();return}
  if(a==="geo"){if(!navigator.geolocation){b.textContent="Location not available";return}b.textContent="Finding you…";
    navigator.geolocation.getCurrentPosition(pos=>{const l=cleanLoc({lat:pos.coords.latitude,lng:pos.coords.longitude,name:"My location"});if(!l){
      b.textContent="Times work up to 48° latitude: choose a city";return}CFG.loc=l;sv("ad3:cfg",CFG);if(parse().main==="plan")render()},()=>{
      b.textContent="Location blocked: choose a city"},{timeout:15000,maximumAge:864e5});return}
  if(a==="tb"){const x=tb();x.total++;x.n++;if(x.n>=x.goal){x.n=0;vib([60,80,60])}else vib(10);sv("ad3:tasbih",x);render(true);return}
  if(a==="tbundo"){const x=tb();if(x.total>0){x.total--;x.n=x.n>0?x.n-1:x.goal-1;if(x.total<x.n)x.n=x.total;sv("ad3:tasbih",x)}render(true);return}
  if(a==="tbreset"){if(b.dataset.c){TB={d:today(),n:0,goal:tb().goal,total:0};sv("ad3:tasbih",TB);render(true)}else{b.dataset.c=1;
    b.textContent="Tap again to confirm"}return}
  if(a==="tbgoal"){const x=tb(),g=+b.dataset.n;if(TASBIH_GOALS.includes(g)){x.goal=g;x.n=Math.min(x.n,g-1);sv("ad3:tasbih",x)}render(true);return}
  if(a==="tbsay"){const i=+b.dataset.n;if(i>=0&&i<TB_SAY.length)TBS=i;render(true);return}
  if(a==="qgoal"){CFG.qgoal=pick(+b.dataset.n,GOALS,4);sv("ad3:cfg",CFG);persist();render(true);return}
  if(a==="juz"){const n=b.dataset.n;if(QR.juz[n])delete QR.juz[n];else{QR.juz[n]=1;vib(15)}saveQ();render(true);return}
  if(a==="khatm"){QR.khatm=(QR.khatm||0)+1;QR.juz={};saveQ();render(true);return}
  if(a==="hadj"){CFG.hadj=pick(+b.dataset.n,ADJ,0);sv("ad3:cfg",CFG);render(true);return}
  if(a==="lh"){const id=b.dataset.id;if(LRN.h[id])delete LRN.h[id];else LRN.h[id]=1;sv("ad3:learn",LRN);render(true);return}
  if(a==="sr"){const id=b.dataset.id;if(LRN.s[id]){delete LRN.s[id];if(LRN.sd.id===id)LRN.sd={}}else{LRN.s[id]=1;if(LRN.sd.d!==today())LRN.sd={d:today(),id}}sv("ad3:learn",LRN);render(true);return}
  if(a==="lk"){const i=b.dataset.i;if(LRN.k[i])delete LRN.k[i];else LRN.k[i]=1;sv("ad3:learn",LRN);render(true);return}
  if(a==="hnext"||a==="hprev"){const d=a==="hnext"?1:-1;if(p.sub==="socho")SO_I+=d;else HZ_I+=d;render();scrollTo(0,0);return}
  if(a==="hgo"){const x=HAUSLA.find(y=>y.id===b.dataset.id);if(x){HZ_T=x.topic;HZ_I=HAUSLA.filter(y=>y.topic===x.topic).indexOf(x);location.hash="#hausla/"+x.topic}
    return}
  if(a==="hrand"){const x=HAUSLA[Math.floor(Math.random()*HAUSLA.length)];HZ_T=x.topic;HZ_I=HAUSLA.filter(y=>y.topic===x.topic).indexOf(x);
    if(location.hash==="#hausla/"+x.topic){render();scrollTo(0,0)}else location.hash="#hausla/"+x.topic;return}
  if(a==="sday"){SO_I=sochoDay();return}
  if(a==="sshare"){const r=SOCHO.find(x=>x.id===b.dataset.id);if(r){const x=hzItem(HAUSLA.find(h=>h.id===r.ref));share({en:r.ur+"\n"+r.en+"\n\nDaleel: "+x.ur,
    ro:x.ro,s:x.s}).then(t=>{b.textContent=t})}return}
  if(a==="hshare"){const it=HAUSLA.find(x=>x.id===b.dataset.id);if(it){const x=hzItem(it);share({en:x.ur+"\n\n"+x.en,ro:x.ro,s:x.s}).then(t=>{
    b.textContent=t})}return}
  if(a==="share"){const h=HADITH.find(x=>x.id===b.dataset.id);if(h)share(h).then(t=>{b.textContent=t});return}
});
$("#sheet").addEventListener("click",e=>{if(e.target.id==="sheet")closeSheet()});
document.addEventListener("input",e=>{const i=e.target.dataset&&e.target.dataset.i;if(!i)return;
  if(i==="ar")CFG.ar=Math.min(56,Math.max(22,+e.target.value||32));
  else if(i==="hadj")CFG.hadj=pick(+e.target.value,ADJ,0);
  else if(i==="theme")CFG.theme=pick(e.target.value,THEMES,"auto");
  else if(i==="asr"||i==="open"||i==="close"){if(i==="asr")CFG.asr=pick(e.target.value,ASR,"hanafi");else if(i==="open")CFG.open=pick(+e.target.value,
    OPENS,420);else CFG.close=pick(+e.target.value,CLOSES,780);sv("ad3:cfg",CFG);render(true);return}
  else if(e.target.type==="checkbox")CFG[i]=e.target.checked;
  else return;
  applyCfg();sv("ad3:cfg",CFG);if(i==="core")persist()});
document.addEventListener("keydown",e=>{
  if(!$("#sheet").hidden){if(e.key==="Escape")closeSheet();return}
  const ph=e.target.closest&&e.target.closest(".ph");if(ph&&CFG.prac&&(e.key==="Enter"||e.key===" ")){e.preventDefault();ph.classList.toggle("rv");
    return}
  const {f}=parse();if(f==="focus"){if(e.key==="ArrowRight"){FI++;render()}if(e.key==="ArrowLeft"){FI=Math.max(0,FI-1);render()}}});
function pickSlot(){const p=parse();if(p.r!=="pray")return;if(SLOTS.includes(p.sub))SLOT=p.sub;else{const i=tally().pray.findIndex(x=>!x.full);
  SLOT=SLOTS[i<0?0:i]}}
let PREV="",CUR=location.hash.slice(1);
window.addEventListener("hashchange",()=>{PREV=CUR;CUR=location.hash.slice(1);FI=0;pickSlot();$("#sheet").hidden=true;render();scrollTo(0,0);
  keepAwake()});
let WL=null;
async function keepAwake(){const fm=parse().f==="focus"||parse().main==="tasbih";try{if(fm&&navigator.wakeLock&&!WL){
  WL=await navigator.wakeLock.request("screen");WL.addEventListener("release",()=>{WL=null})}else if(!fm&&WL){await WL.release();WL=null}}catch(e){
  WL=null}}
// A new day while the app sat open in the background: refresh counts and dates.
// Coming back to the app: the screen lock was released by Android, ask again.
document.addEventListener("visibilitychange",()=>{if(document.hidden)return;if(DAY.d!==today())render();keepAwake()});
pickSlot();render();keepAwake();
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
