"use strict";
const C=window.Core;
let lang=localStorage.getItem("mung-lang")||"en";
let tab="guide";
const T={
 en:{sub:"Moog dal (Vigna radiata) — Bangladesh's fast southern pulse, offline bilingual guide",
  tabs:{guide:"Guide",varieties:"Varieties",planner:"Planner",log:"Harvest log",quiz:"Quiz"},
  warn:"Yield figures come from different sources (CSISA variety trials vs BBS national average) and must not be averaged. This app is an educational guide, not agronomic or dietary advice — confirm sowing and variety with your local agriculture office (SAAO/DAE).",
  nutri:"Nutrition scaler (USDA dry seed, reference only)",grams:"Grams of dry mung",calc:"Calculate",
  search:"Search varieties…",all:"All",traditional:"Traditional",improved:"Improved",
  plan:"Sowing planner",area:"Area",unit:"Unit",variety:"Variety",sowDate:"Sowing date",
  planNote:"Seed 8–10 kg/acre (BBS crop calendar). Variety yield = CSISA 2016 typical range; national comparison = BBS 2024-25 average 444 kg/acre. Keep them separate — trial yields and national averages measure different things.",
  log:"Harvest log",place:"Place",date:"Date",kg:"Kg harvested",varietyField:"Variety (optional)",add:"Add entry",
  empty:"No harvest entries yet. Add your first one above.",exp:"Export JSON",imp:"Import JSON",erase:"Erase all",
  quiz:"Quiz — 8 questions from the verified facts",score:"Score",best:"Best",
  foot:"Mung BD · Factory run #744 · Sources labelled on every fact · Works fully offline, zero network requests.",
  err:"Please check the highlighted values and try again.",
  seed:"Seed needed (BBS 8–10 kg/acre)",yieldRange:"Expected yield (CSISA variety range)",
  national:"At BBS 2024-25 national average (444 kg/acre)",mature:"Maturity window",
  inK1:"Kharif-I sowing window (late Feb–mid Mar).",inK2:"Kharif-II sowing window (mid Aug–late Sep).",
  bestWin:"Inside the 15–25 March best window from the APSIM study.",
  offSeason:"Note: outside both Bangladesh sowing windows (kharif-I late Feb–mid Mar, kharif-II mid Aug–late Sep).",
  total:"entries",places:"places",del:"Delete",
  eraseConfirm:"Type DELETE to erase all log entries:",impBad:"Import failed — file is not a valid Mung BD log export."},
 bn:{sub:"মুগ ডাল (Vigna radiata) — বাংলাদেশের দ্রুত দক্ষিণাঞ্চলীয় ডাল, অফলাইন দ্বিভাষিক গাইড",
  tabs:{guide:"গাইড",varieties:"জাত",planner:"পরিকল্পনা",log:"ফসল খাতা",quiz:"কুইজ"},
  warn:"ফলনের সংখ্যাগুলো ভিন্ন ভিন্ন উৎসের (CSISA জাত-পরীক্ষা বনাম বিবিএস জাতীয় গড়) — গড় করা যাবে না। এই অ্যাপ শিক্ষামূলক গাইড, কৃষি বা খাদ্য-পরামর্শ নয় — বপন ও জাত স্থানীয় কৃষি অফিসে (SAAO/DAE) যাচাই করুন।",
  nutri:"পুষ্টি হিসাব (USDA শুকনো বীজ, শুধু রেফারেন্স)",grams:"শুকনো মুগ (গ্রাম)",calc:"হিসাব করুন",
  search:"জাত খুঁজুন…",all:"সব",traditional:"ঐতিহ্যবাহী",improved:"উন্নত",
  plan:"বপন পরিকল্পনা",area:"জমি",unit:"একক",variety:"জাত",sowDate:"বপনের তারিখ",
  planNote:"বীজ একরে ৮–১০ কেজি (বিবিএস ফসল-পঞ্জিকা)। জাতের ফলন = CSISA ২০১৬ সাধারণ পরিসর; জাতীয় তুলনা = বিবিএস ২০২৪-২৫ গড় একরে ৪৪৪ কেজি। আলাদা রাখুন — পরীক্ষার ফলন আর জাতীয় গড় এক জিনিস মাপে না।",
  log:"ফসল খাতা",place:"জায়গা",date:"তারিখ",kg:"তোলা কেজি",varietyField:"জাত (ঐচ্ছিক)",add:"যোগ করুন",
  empty:"এখনো কোনো এন্ট্রি নেই। উপরে প্রথমটি যোগ করুন।",exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব মুছুন",
  quiz:"কুইজ — যাচাই করা তথ্য থেকে ৮টি প্রশ্ন",score:"স্কোর",best:"সেরা",
  foot:"Mung BD · ফ্যাক্টরি রান #744 · প্রতিটি তথ্যে উৎস দেওয়া · সম্পূর্ণ অফলাইন, কোনো নেটওয়ার্ক অনুরোধ নয়।",
  err:"মানগুলো যাচাই করে আবার চেষ্টা করুন।",
  seed:"বীজ লাগবে (বিবিএস একরে ৮–১০ কেজি)",yieldRange:"প্রত্যাশিত ফলন (CSISA জাত-পরিসর)",
  national:"বিবিএস ২০২৪-২৫ জাতীয় গড়ে (একরে ৪৪৪ কেজি)",mature:"পাকার সময়",
  inK1:"খরিফ-১ বপন-সময় (ফেব্রুয়ারির শেষ–মার্চের মাঝামাঝি)।",inK2:"খরিফ-২ বপন-সময় (আগস্টের মাঝামাঝি–সেপ্টেম্বরের শেষ)।",
  bestWin:"APSIM গবেষণার ১৫–২৫ মার্চ সেরা সময়ের ভেতরে।",
  offSeason:"খেয়াল করুন: বাংলাদেশের দুই বপন-সময়েরই বাইরে (খরিফ-১ ফেব্রুয়ারির শেষ–মার্চের মাঝামাঝি, খরিফ-২ আগস্টের মাঝামাঝি–সেপ্টেম্বরের শেষ)।",
  total:"এন্ট্রি",places:"জায়গা",del:"মুছুন",
  eraseConfirm:"সব এন্ট্রি মুছতে DELETE লিখুন:",impBad:"আমদানি ব্যর্থ — ফাইলটি বৈধ Mung BD খাতা রপ্তানি নয়।"}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
function render(){
  const t=T[lang];
  document.documentElement.lang=lang;
  $("subtitle").textContent=t.sub;
  $("langBtn").textContent=lang==="en"?"বাংলা":"English";
  $("foot").textContent=t.foot;
  $("tabs").innerHTML=Object.keys(t.tabs).map(k=>
    `<button type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}">${t.tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  ({guide:renderGuide,varieties:renderVarieties,planner:renderPlanner,log:renderLog,quiz:renderQuiz})[tab]();
}
function renderGuide(){
  const t=T[lang];
  $("app").innerHTML=`<div class="card warn"><h2>⚠</h2><p>${esc(t.warn)}</p></div>
  <div class="grid">${C.FACTS.map(f=>`<article class="card"><h3>${esc(lang==="bn"?f.tBn:f.tEn)}</h3>
    <p>${esc(lang==="bn"?f.bBn:f.bEn)}</p><p class="src">${esc(f.src)}</p></article>`).join("")}</div>
  <div class="card"><h2>${esc(t.nutri)}</h2>
    <label for="grams">${esc(t.grams)}</label><input id="grams" type="number" value="100" min="1" max="5000">
    <button class="act" id="nutriBtn" type="button">${esc(t.calc)}</button><div id="nutriOut"></div></div>`;
  $("nutriBtn").onclick=()=>{
    const r=C.nutrition(Number($("grams").value));
    $("nutriOut").innerHTML=r.error?`<div class="error">${esc(t.err)}</div>`:
    `<div class="result">${C.fmt(r.kcal,lang)} kcal · ${C.fmt(r.protein,lang)} g protein · ${C.fmt(r.carb,lang)} g carb\n${C.fmt(r.fiber,lang)} g fibre · ${C.fmt(r.fat,lang)} g fat</div>`;
  };
}
let vFilter="all",vQuery="";
function renderVarieties(){
  const t=T[lang];
  const list=C.VARIETIES.filter(v=>(vFilter==="all"||v.tag===vFilter)&&
    (v.name+" "+v.bn).toLowerCase().includes(vQuery.toLowerCase()));
  $("app").innerHTML=`<div class="card"><label for="vSearch">${esc(t.search)}</label>
    <input id="vSearch" type="search" value="${esc(vQuery)}" placeholder="${esc(t.search)}">
    <div>${["all","traditional","improved"].map(f=>
      `<button type="button" class="chip" data-f="${f}" aria-pressed="${vFilter===f}">${esc(t[f])}</button>`).join("")}</div></div>
  <div class="grid">${list.map(v=>`<article class="card"><h3>${esc(lang==="bn"?v.bn:v.name)} — ${esc(lang==="bn"?v.name:v.bn)}</h3>
    <p>${esc(lang==="bn"?v.dBn:v.dEn)}</p>
    <p class="src">${C.fmt(v.yieldLow,lang)}–${C.fmt(v.yieldHigh,lang)} t/ha · ${C.fmt(v.daysLow,lang)}–${C.fmt(v.daysHigh,lang)} d · CSISA 2016</p></article>`).join("")}</div>
  ${list.length?"":`<p class="empty">${esc(t.empty)}</p>`}`;
  $("vSearch").oninput=e=>{vQuery=e.target.value;const p=e.target.selectionStart;renderVarieties();
    const el=$("vSearch");el.focus();el.setSelectionRange(p,p);};
  document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{vFilter=b.dataset.f;renderVarieties();});
}
function renderPlanner(){
  const t=T[lang];
  $("app").innerHTML=`<div class="card"><h2>${esc(t.plan)}</h2><p>${esc(t.planNote)}</p>
    <label for="pArea">${esc(t.area)}</label><input id="pArea" type="number" value="1" min="0" step="any">
    <label for="pUnit">${esc(t.unit)}</label><select id="pUnit">
      ${["decimal","bigha","acre","hectare"].map(u=>`<option value="${u}"${u==="acre"?" selected":""}>${u}</option>`).join("")}</select>
    <label for="pVar">${esc(t.variety)}</label><select id="pVar">
      ${C.VARIETIES.map((v,i)=>`<option value="${i}"${i===3?" selected":""}>${esc(lang==="bn"?v.bn:v.name)}</option>`).join("")}</select>
    <label for="pDate">${esc(t.sowDate)}</label><input id="pDate" type="date" value="2026-03-20">
    <button class="act" id="planBtn" type="button">${esc(t.calc)}</button><div id="planOut"></div></div>`;
  $("planBtn").onclick=()=>{
    const r=C.planner(Number($("pArea").value),$("pUnit").value,Number($("pVar").value),$("pDate").value);
    if(r.error){$("planOut").innerHTML=`<div class="error">${esc(t.err)}</div>`;return;}
    const seasonLine=r.season.best?t.bestWin:r.season.kharif1?t.inK1:r.season.kharif2?t.inK2:t.offSeason;
    $("planOut").innerHTML=`<div class="result">${esc(t.seed)}: ${C.fmt(r.seedLowKg,lang)}–${C.fmt(r.seedHighKg,lang)} kg
${esc(t.yieldRange)}: ${C.fmt(r.yieldLowKg,lang)}–${C.fmt(r.yieldHighKg,lang)} kg
${esc(t.national)}: ${C.fmt(r.nationalKg,lang)} kg
${esc(t.mature)}: ${r.matureStart} → ${r.matureEnd}
${esc(seasonLine)}</div>`;
  };
}
function loadLog(){try{return JSON.parse(localStorage.getItem("mung-log"))||[];}catch{return[];}}
function saveLog(l){localStorage.setItem("mung-log",JSON.stringify(l));}
function renderLog(){
  const t=T[lang],list=loadLog(),sum=C.logSummary(list);
  $("app").innerHTML=`<div class="card"><h2>${esc(t.log)}</h2>
    <label for="lPlace">${esc(t.place)}</label><input id="lPlace" type="text" maxlength="80">
    <label for="lDate">${esc(t.date)}</label><input id="lDate" type="date">
    <label for="lKg">${esc(t.kg)}</label><input id="lKg" type="number" min="0" step="any">
    <label for="lVar">${esc(t.varietyField)}</label><input id="lVar" type="text" maxlength="40">
    <button class="act" id="lAdd" type="button">${esc(t.add)}</button><div id="lOut"></div></div>
  <div class="card">${list.length?`<p>${C.fmt(sum.count,lang)} ${esc(t.total)} · ${C.fmt(sum.totalKg,lang)} kg · ${C.fmt(sum.places,lang)} ${esc(t.places)}</p>
    <table>${list.map((e,i)=>`<tr><td>${esc(e.place)}</td><td>${esc(e.date)}</td><td>${C.fmt(e.kg,lang)} kg</td><td>${esc(e.variety||"")}</td>
      <td><button type="button" class="ghost" data-del="${i}">${esc(t.del)}</button></td></tr>`).join("")}</table>`
    :`<p class="empty">${esc(t.empty)}</p>`}
    <button class="act" id="lExp" type="button">${esc(t.exp)}</button>
    <label for="lImpFile">${esc(t.imp)}</label><input id="lImpFile" type="file" accept="application/json">
    <button class="ghost" id="lErase" type="button">${esc(t.erase)}</button><div id="lImpOut"></div></div>`;
  $("lAdd").onclick=()=>{
    const today=new Date().toISOString().slice(0,10);
    const r=C.validateLog({place:$("lPlace").value,date:$("lDate").value,
      kg:Number($("lKg").value),variety:$("lVar").value},today);
    if(r.error){$("lOut").innerHTML=`<div class="error">${esc(t.err)}</div>`;return;}
    const l=loadLog();l.push(r.entry);saveLog(l);renderLog();
  };
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{
    const l=loadLog();l.splice(Number(b.dataset.del),1);saveLog(l);renderLog();});
  $("lExp").onclick=()=>{
    const blob=new Blob([JSON.stringify({app:"mung-bd",entries:loadLog()},null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);
    a.download="mung-bd-log.json";a.click();URL.revokeObjectURL(a.href);};
  $("lImpFile").onchange=e=>{
    const f=e.target.files[0];if(!f)return;
    f.text().then(txt=>{
      try{
        const data=JSON.parse(txt);
        if(data.app!=="mung-bd"||!Array.isArray(data.entries))throw new Error("bad");
        const today=new Date().toISOString().slice(0,10);
        const clean=data.entries.map(en=>C.validateLog(en,today));
        if(clean.some(c=>c.error))throw new Error("bad");
        saveLog(clean.map(c=>c.entry));renderLog();
      }catch{$("lImpOut").innerHTML=`<div class="error">${esc(t.impBad)}</div>`;}
    });};
  $("lErase").onclick=()=>{
    if(prompt(t.eraseConfirm)==="DELETE"){saveLog([]);renderLog();}};
}
let answers=[];
function renderQuiz(){
  const t=T[lang];
  answers=new Array(C.QUIZ.length).fill(null);
  $("app").innerHTML=`<div class="card"><h2>${esc(t.quiz)}</h2>
    <p>${esc(t.best)}: ${C.fmt(Number(localStorage.getItem("mung-quiz-best")||0),lang)}/${C.fmt(C.QUIZ.length,lang)}</p>
    ${C.QUIZ.map((q,i)=>`<div class="q"><p><strong>${C.fmt(i+1,lang)}.</strong> ${esc(lang==="bn"?q.qBn:q.qEn)}</p>
      ${(lang==="bn"?q.oBn:q.oEn).map((o,j)=>
        `<button type="button" class="opt" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join("")}
      <p class="src" id="why${i}"></p></div>`).join("")}
    <div id="quizOut"></div></div>`;
  document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{
    const i=Number(b.dataset.q),j=Number(b.dataset.o);
    if(answers[i]!==null)return;
    answers[i]=j;
    const q=C.QUIZ[i];
    document.querySelectorAll(`[data-q="${i}"]`).forEach(x=>{
      if(Number(x.dataset.o)===q.a)x.classList.add("right");
      else if(Number(x.dataset.o)===j)x.classList.add("wrong");});
    $("why"+i).textContent=lang==="bn"?q.eBn:q.eEn;
    if(answers.every(a=>a!==null)){
      const r=C.scoreQuiz(answers);
      const best=Math.max(r.score,Number(localStorage.getItem("mung-quiz-best")||0));
      localStorage.setItem("mung-quiz-best",String(best));
      $("quizOut").innerHTML=`<div class="result">${esc(t.score)}: ${C.fmt(r.score,lang)}/${C.fmt(r.total,lang)} · ${esc(t.best)}: ${C.fmt(best,lang)}</div>`;
    }});
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("mung-lang",lang);render();};
render();
