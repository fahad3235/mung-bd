"use strict";
/* Mung BD core: data + pure functions. No DOM, no network.
   Facts verified 2026-12-25 (Banglapedia 'Mungbean' entry; BBS Yearbook of
   Agricultural Statistics 2025 tables via Agro News Today feature 2026-12;
   CSISA 2016 'Easy to use methods to improve mungbean production in
   Bangladesh' variety table; Ahmed et al. PLOS Climate 2023 APSIM study;
   GAU Digital Herbarium of Crop Plants; USDA FDC 174256).
   Yield figures from different sources are kept separate, never averaged. */
const FACTS=[
{tEn:"Moog dal, green gram, golden gram",tBn:"মুগ ডাল, সবুজ মুগ, সোনা মুগ",
 bEn:"Mungbean is Vigna radiata (family Fabaceae), called moog / mug dal in Bangla and green gram or golden gram in English. Banglapedia describes two types: aureus, the yellow/golden gram (sonamung) with yellow seed, and typica, the green gram with green seed grown mostly for grain.",
 bBn:"মুগ ডাল Vigna radiata (Fabaceae পরিবার), ইংরেজিতে green gram বা golden gram। বাংলাপিডিয়ায় দুই ধরন: aureus অর্থাৎ হলুদ/সোনা মুগ (হলুদ বীজ) এবং typica অর্থাৎ সবুজ মুগ, যা মূলত দানার জন্য চাষ হয়।",
 src:"Banglapedia, 'Mungbean' entry; GAU Digital Herbarium"},
{tEn:"A short, fast pulse",tBn:"স্বল্পমেয়াদি দ্রুত ডাল",
 bEn:"Modern Bangladeshi varieties mature in about 55–67 days, while traditional Sona mung and the Barishal local type take 90–100 days. That speed makes mungbean a catch, intercrop and relay crop between main seasons — a roughly 60-day legume that also fixes nitrogen.",
 bBn:"আধুনিক বাংলাদেশি জাত ৫৫–৬৭ দিনে পাকে, অথচ ঐতিহ্যবাহী সোনা মুগ ও বরিশাল স্থানীয় জাত লাগে ৯০–১০০ দিন। এই গতির কারণেই মুগ প্রধান মৌসুমের ফাঁকে ধরা-ফসল, আন্তঃফসল ও রিলে ফসল হিসেবে চলে — প্রায় ৬০ দিনের ডাল, মাটিতে নাইট্রোজেনও যোগ করে।",
 src:"CSISA 2016 variety table; Bangladesh Agron. J. 26(2) 2024"},
{tEn:"Two sowing seasons",tBn:"দুই বপন মৌসুম",
 bEn:"In Bangladesh mungbean is grown in kharif-I (last week of February to mid-March, the major season) and kharif-II (mid-August to last week of September). The BBS crop calendar lists sowing mid-August to mid-September, harvest mid-November to mid-December, with 8–10 kg seed per acre; CSISA notes late-January to mid-February sowing as soil warms in the south.",
 bBn:"বাংলাদেশে মুগ খরিফ-১ (ফেব্রুয়ারির শেষ সপ্তাহ থেকে মার্চের মাঝামাঝি, প্রধান মৌসুম) ও খরিফ-২ (আগস্টের মাঝামাঝি থেকে সেপ্টেম্বরের শেষ সপ্তাহ) মৌসুমে হয়। বিবিএস ফসল-পঞ্জিকায় বপন আগস্টের মাঝামাঝি–সেপ্টেম্বরের মাঝামাঝি, ফসল তোলা নভেম্বরের মাঝামাঝি–ডিসেম্বরের মাঝামাঝি, বীজ একরে ৮–১০ কেজি; দক্ষিণে মাটি গরম হলে জানুয়ারির শেষ–ফেব্রুয়ারির মাঝামাঝি বপনের কথা CSISA বলেছে।",
 src:"Ahmed et al., PLOS Climate 2023; BBS Yearbook 2025 Table 1.8; CSISA 2016"},
{tEn:"Southern coast heartland",tBn:"দক্ষিণ উপকূলের প্রাণকেন্দ্র",
 bEn:"Banglapedia notes mungbean is widely cultivated in Barishal and Patuakhali. BBS counted 138 thousand tonnes in 2024-25 (311 thousand acres at 444 kg/acre), up from 45–46 thousand tonnes in the two previous years, with Patuakhali, Barguna and Bhola at the top of the district table — a sharp jump worth reading carefully, not a smooth trend.",
 bBn:"বাংলাপিডিয়া অনুযায়ী বরিশাল ও পটুয়াখালীতে মুগ ব্যাপকভাবে চাষ হয়। বিবিএসের হিসাব: ২০২৪-২৫ সালে ১৩৮ হাজার টন (৩১১ হাজার একর, একরে ৪৪৪ কেজি), আগের দুই বছরের ৪৫–৪৬ হাজার টন থেকে হঠাৎ বেশি; জেলা তালিকার শীর্ষে পটুয়াখালী, বরগুনা ও ভোলা — এই লাফ সতর্কভাবে পড়তে হবে, মসৃণ ধারা নয়।",
 src:"Banglapedia; BBS Yearbook 2025 Table 2.1.1 via Agro News Today"},
{tEn:"Best sowing window (model study)",tBn:"সেরা বপন-সময় (মডেল গবেষণা)",
 bEn:"An APSIM crop-model study for south-central Bangladesh (BARI Mung-6, 1981–2021 weather) found the best sowing window 15–25 March, with the highest mean yields and least variability; very early or late sowing gave lower yields. A Sylhet trial also found 20 March sowing best there (693 kg/ha vs 196 kg/ha on 5 June).",
 bBn:"দক্ষিণ-মধ্য বাংলাদেশের APSIM ফসল-মডেল গবেষণায় (বারি মুগ-৬, ১৯৮১–২০২১ আবহাওয়া) সেরা বপন-সময় ১৫–২৫ মার্চ — সর্বোচ্চ গড় ফলন, সবচেয়ে কম ওঠানামা; খুব আগে বা পরে বুনলে ফলন কমে। সিলেটের পরীক্ষায়ও ২০ মার্চ বপন সেরা (৬৯৩ কেজি/হেক্টর, ৫ জুনে মাত্র ১৯৬)।",
 src:"Ahmed et al., PLOS Climate 2023; J. Sylhet Agril. Univ. 4(2) 2017"},
{tEn:"Pods, seeds, diseases",tBn:"শুঁটি, বীজ, রোগ",
 bEn:"Pods are linear, 5–9 cm long, dark brown or black when ripe, holding 5–15 small globular seeds. The two big disease threats are mungbean yellow mosaic virus (YMV) and Cercospora leaf spot (CLS); modern BARI, BINA and BU varieties are bred resistant or tolerant, while Sona mung and Barishal local are susceptible.",
 bBn:"শুঁটি সরু, ৫–৯ সেমি লম্বা, পাকলে গাঢ় বাদামি বা কালো, ভেতরে ৫–১৫টি ছোট গোল বীজ। দুই বড় রোগ: হলুদ মোজাইক ভাইরাস (YMV) ও সারকোস্পোরা পাতার দাগ (CLS); আধুনিক বারি, বিনা ও বাকৃবি জাত প্রতিরোধী/সহনশীল করে তৈরি, সোনা মুগ ও বরিশাল স্থানীয় সংবেদনশীল।",
 src:"Banglapedia, 'Mungbean' entry; CSISA 2016"},
{tEn:"On the plate",tBn:"খাবারের থালায়",
 bEn:"Seeds are eaten whole or split into dal (ghono muger dal is the classic thick soup, often dry-toasted first), ground with rice or wheat flour for bread, fried as a snack, or sprouted as a vegetable; green pods, fodder and green manure use the rest of the plant, and dried stems feed cattle.",
 bBn:"বীজ গোটা বা ভাঙা ডাল হিসেবে খাওয়া হয় (ঘন মুগের ডাল বিখ্যাত, প্রায়ই আগে শুকনো ভাজা হয়), চাল/গমের আটার সঙ্গে মিশিয়ে রুটি, ভাজা নাস্তা, কিংবা অঙ্কুরিত সবজি; কাঁচা শুঁটি, পশুখাদ্য ও সবুজ সারেও গাছ কাজে লাগে, শুকনো ডাঁটা গরুর খাদ্য।",
 src:"Banglapedia; GAU Digital Herbarium"},
{tEn:"Nutrition (USDA, dry seed)",tBn:"পুষ্টি (USDA, শুকনো বীজ)",
 bEn:"USDA FoodData Central raw mature mung seeds per 100 g: 347 kcal, 23.9 g protein, 62.6 g carbohydrate, 16.3 g fibre and 1.15 g fat. Split, skinned dal differs slightly; these are reference numbers only, not dietary advice.",
 bBn:"USDA FoodData Central অনুযায়ী শুকনো মুগ বীজ প্রতি ১০০ গ্রামে: ৩৪৭ কিলোক্যালরি, ২৩.৯ গ্রাম প্রোটিন, ৬২.৬ গ্রাম শর্করা, ১৬.৩ গ্রাম আঁশ ও ১.১৫ গ্রাম চর্বি। খোসা-ছাড়া ভাঙা ডালে মান কিছুটা আলাদা; এগুলো শুধু রেফারেন্স সংখ্যা, খাদ্য-পরামর্শ নয়।",
 src:"USDA FoodData Central, SR Legacy FDC 174256"}];
const VARIETIES=[
{name:"Sona mung (traditional)",bn:"সোনা মুগ (ঐতিহ্যবাহী)",tag:"traditional",yieldLow:0.5,yieldHigh:0.6,daysLow:90,daysHigh:100,
 dEn:"Golden/yellow-seeded traditional type. CSISA table: 0.5–0.6 t/ha, 90–100 days, susceptible to YMV and CLS.",
 dBn:"সোনালি/হলুদ বীজের ঐতিহ্যবাহী জাত। CSISA তালিকা: ০.৫–০.৬ টন/হেক্টর, ৯০–১০০ দিন, YMV ও CLS-এ সংবেদনশীল।"},
{name:"Barishal local",bn:"বরিশাল স্থানীয়",tag:"traditional",yieldLow:0.5,yieldHigh:0.6,daysLow:90,daysHigh:95,
 dEn:"Southern local type from the Barishal–Patuakhali heartland. CSISA table: 0.5–0.6 t/ha, 90–95 days, susceptible to YMV and CLS.",
 dBn:"বরিশাল–পটুয়াখালী অঞ্চলের স্থানীয় জাত। CSISA তালিকা: ০.৫–০.৬ টন/হেক্টর, ৯০–৯৫ দিন, YMV ও CLS-এ সংবেদনশীল।"},
{name:"BARI Mung-5",bn:"বারি মুগ-৫",tag:"improved",yieldLow:1.5,yieldHigh:1.7,daysLow:55,daysHigh:60,
 dEn:"BARI Pulses Research Centre variety (released late 1990s; sources differ 1997 vs 1999). CSISA: 1.5–1.7 t/ha, 55–60 days, resistant/tolerant to YMV and CLS.",
 dBn:"বারি ডাল গবেষণা কেন্দ্রের জাত (১৯৯০-এর শেষে ছাড়া; উৎসে ১৯৯৭ বনাম ১৯৯৯ মতভেদ)। CSISA: ১.৫–১.৭ টন/হেক্টর, ৫৫–৬০ দিন, YMV ও CLS প্রতিরোধী/সহনশীল।"},
{name:"BARI Mung-6",bn:"বারি মুগ-৬",tag:"improved",yieldLow:1.8,yieldHigh:2.0,daysLow:55,daysHigh:60,
 dEn:"Released 2003 by BARI. CSISA: 1.8–2.0 t/ha, 55–60 days, resistant/tolerant. The variety used in the PLOS Climate sowing-window model study.",
 dBn:"বারি থেকে ২০০৩ সালে ছাড়া। CSISA: ১.৮–২.০ টন/হেক্টর, ৫৫–৬০ দিন, প্রতিরোধী/সহনশীল। PLOS Climate বপন-সময় মডেল গবেষণায় এই জাতই ব্যবহার হয়েছে।"},
{name:"BARI Mung-7",bn:"বারি মুগ-৭",tag:"improved",yieldLow:2.0,yieldHigh:2.2,daysLow:60,daysHigh:62,
 dEn:"Released 2015 by BARI. CSISA: 2.0–2.2 t/ha — the highest yield range in the table — 60–62 days, resistant/tolerant.",
 dBn:"বারি থেকে ২০১৫ সালে ছাড়া। CSISA: ২.০–২.২ টন/হেক্টর — তালিকার সর্বোচ্চ ফলন-পরিসর — ৬০–৬২ দিন, প্রতিরোধী/সহনশীল।"},
{name:"BARI Mung-8",bn:"বারি মুগ-৮",tag:"improved",yieldLow:1.6,yieldHigh:1.7,daysLow:60,daysHigh:62,
 dEn:"Released 2015 by BARI. CSISA: 1.6–1.7 t/ha, 60–62 days, resistant/tolerant to YMV and CLS.",
 dBn:"বারি থেকে ২০১৫ সালে ছাড়া। CSISA: ১.৬–১.৭ টন/হেক্টর, ৬০–৬২ দিন, YMV ও CLS প্রতিরোধী/সহনশীল।"},
{name:"Binamoog-8",bn:"বিনামুগ-৮",tag:"improved",yieldLow:1.8,yieldHigh:1.8,daysLow:64,daysHigh:67,
 dEn:"Bangladesh Institute of Nuclear Agriculture (BINA) variety. CSISA: about 1.8 t/ha, 64–67 days — the slowest of the improved set here.",
 dBn:"বাংলাদেশ পরমাণু কৃষি গবেষণা ইনস্টিটিউটের (বিনা) জাত। CSISA: প্রায় ১.৮ টন/হেক্টর, ৬৪–৬৭ দিন — এখানকার উন্নত জাতগুলোর মধ্যে সবচেয়ে ধীর।"},
{name:"BU Mung-4",bn:"বাকৃবি মুগ-৪",tag:"improved",yieldLow:1.8,yieldHigh:2.0,daysLow:55,daysHigh:60,
 dEn:"Bangabandhu Sheikh Mujibur Rahman Agricultural University variety. CSISA: 1.8–2.0 t/ha, 55–60 days, resistant/tolerant.",
 dBn:"বঙ্গবন্ধু শেখ মুজিবুর রহমান কৃষি বিশ্ববিদ্যালয়ের জাত। CSISA: ১.৮–২.০ টন/হেক্টর, ৫৫–৬০ দিন, প্রতিরোধী/সহনশীল।"}];
const NUTRI={kcal:347,protein:23.9,carb:62.6,fiber:16.3,fat:1.15};
const AREA_HA={decimal:0.00404686,bigha:0.133546,acre:0.404686,hectare:1};
function isNum(x){return typeof x==="number"&&isFinite(x);}
function nutrition(grams){
  if(!isNum(grams)||grams<1||grams>5000)return{error:"grams"};
  const f=grams/100,r={grams};
  for(const k in NUTRI)r[k]=Math.round(NUTRI[k]*f*10)/10;
  r.kcal=Math.round(NUTRI.kcal*f);
  return r;
}
function addDays(iso,days){
  const d=new Date(iso+"T00:00:00Z");
  if(isNaN(d))return null;
  d.setUTCDate(d.getUTCDate()+days);
  return d.toISOString().slice(0,10);
}
function seasonOf(iso){
  if(typeof iso!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(iso)||isNaN(new Date(iso)))return{error:"date"};
  const m=Number(iso.slice(5,7)),d=Number(iso.slice(8,10));
  const kharif1=(m===2&&d>=22)||(m===3&&d<=15);
  const kharif2=(m===8&&d>=15)||(m===9&&d<=30);
  const best=m===3&&d>=15&&d<=25;
  return{kharif1,kharif2,best,inSeason:kharif1||kharif2};
}
function planner(area,unit,varietyIdx,sowISO){
  if(!isNum(area)||area<=0||area>100000)return{error:"area"};
  if(!(unit in AREA_HA))return{error:"unit"};
  const v=VARIETIES[varietyIdx];
  if(!v)return{error:"variety"};
  const s=seasonOf(sowISO);
  if(s.error)return{error:"date"};
  const ha=area*AREA_HA[unit];
  const acres=ha/AREA_HA.acre;
  const r2=x=>Math.round(x*100)/100;
  return{ha:Math.round(ha*10000)/10000,
    seedLowKg:r2(acres*8),seedHighKg:r2(acres*10),
    yieldLowKg:Math.round(ha*v.yieldLow*1000),
    yieldHighKg:Math.round(ha*v.yieldHigh*1000),
    nationalKg:Math.round(acres*444),
    matureStart:addDays(sowISO,v.daysLow),
    matureEnd:addDays(sowISO,v.daysHigh),
    season:s};
}
function validateLog(e,todayISO){
  if(!e||typeof e.place!=="string"||!e.place.trim()||e.place.trim().length>80)return{error:"place"};
  if(typeof e.date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||isNaN(new Date(e.date)))return{error:"date"};
  if(todayISO&&e.date>todayISO)return{error:"future"};
  if(!isNum(e.kg)||e.kg<=0||e.kg>100000)return{error:"kg"};
  if(e.variety&&String(e.variety).length>40)return{error:"variety"};
  return{ok:true,entry:{place:e.place.trim(),date:e.date,kg:e.kg,variety:(e.variety||"").trim()}};
}
function logSummary(list){
  if(!Array.isArray(list)||!list.length)return{count:0,totalKg:0,places:0};
  const total=list.reduce((s,e)=>s+(isNum(e.kg)?e.kg:0),0);
  return{count:list.length,totalKg:Math.round(total*10)/10,
    places:new Set(list.map(e=>e.place)).size};
}
const QUIZ=[
{qEn:"Mungbean's scientific name?",qBn:"মুগ ডালের বৈজ্ঞানিক নাম?",oEn:["Vigna radiata","Lens culinaris","Cicer arietinum"],oBn:["Vigna radiata","Lens culinaris","Cicer arietinum"],a:0,
 eEn:"Vigna radiata, family Fabaceae. Lens is lentil, Cicer is chickpea.",eBn:"Vigna radiata, Fabaceae পরিবার। Lens মসুর, Cicer ছোলা।"},
{qEn:"Which type is sonamung?",qBn:"সোনা মুগ কোন ধরনের?",oEn:["Green gram (typica)","Golden gram (aureus)","Black gram"],oBn:["সবুজ মুগ (typica)","সোনালি মুগ (aureus)","মাষকলাই"],a:1,
 eEn:"Banglapedia: aureus is the yellow/golden gram, sonamung.",eBn:"বাংলাপিডিয়া: aureus হলো হলুদ/সোনালি মুগ, সোনা মুগ।"},
{qEn:"How fast do modern varieties mature?",qBn:"আধুনিক জাত কত দিনে পাকে?",oEn:["55–67 days","90–100 days","150 days"],oBn:["৫৫–৬৭ দিন","৯০–১০০ দিন","১৫০ দিন"],a:0,
 eEn:"55–67 days (CSISA); 90–100 days is the traditional types.",eBn:"৫৫–৬৭ দিন (CSISA); ৯০–১০০ দিন ঐতিহ্যবাহী জাতের।"},
{qEn:"Highest yield range in the CSISA table?",qBn:"CSISA তালিকায় সর্বোচ্চ ফলন-পরিসর কার?",oEn:["BARI Mung-5","Sona mung","BARI Mung-7 (2.0–2.2 t/ha)"],oBn:["বারি মুগ-৫","সোনা মুগ","বারি মুগ-৭ (২.০–২.২ টন/হেক্টর)"],a:2,
 eEn:"BARI Mung-7, released 2015, 2.0–2.2 t/ha.",eBn:"বারি মুগ-৭, ২০১৫ সালে ছাড়া, ২.০–২.২ টন/হেক্টর।"},
{qEn:"Best sowing window in the APSIM study?",qBn:"APSIM গবেষণায় সেরা বপন-সময়?",oEn:["15–25 March","5 June","December"],oBn:["১৫–২৫ মার্চ","৫ জুন","ডিসেম্বর"],a:0,
 eEn:"15–25 March for south-central Bangladesh (Ahmed et al. 2023).",eBn:"দক্ষিণ-মধ্য বাংলাদেশে ১৫–২৫ মার্চ (Ahmed et al. 2023)।"},
{qEn:"BBS seed rate per acre?",qBn:"বিবিএস অনুযায়ী একরে বীজের হার?",oEn:["2–3 kg","8–10 kg","25 kg"],oBn:["২–৩ কেজি","৮–১০ কেজি","২৫ কেজি"],a:1,
 eEn:"8–10 kg per acre (BBS Yearbook 2025 crop calendar).",eBn:"একরে ৮–১০ কেজি (বিবিএস ইয়ারবুক ২০২৫ ফসল-পঞ্জিকা)।"},
{qEn:"Top mungbean districts (BBS 2024-25)?",qBn:"শীর্ষ মুগ জেলা (বিবিএস ২০২৪-২৫)?",oEn:["Patuakhali, Barguna, Bhola","Dhaka, Gazipur, Narayanganj","Sylhet, Moulvibazar, Habiganj"],oBn:["পটুয়াখালী, বরগুনা, ভোলা","ঢাকা, গাজীপুর, নারায়ণগঞ্জ","সিলেট, মৌলভীবাজার, হবিগঞ্জ"],a:0,
 eEn:"The southern coast: Patuakhali, Barguna and Bhola.",eBn:"দক্ষিণ উপকূল: পটুয়াখালী, বরগুনা ও ভোলা।"},
{qEn:"Protein in 100 g dry mung (USDA)?",qBn:"১০০ গ্রাম শুকনো মুগে প্রোটিন (USDA)?",oEn:["7 g","23.9 g","1.5 g"],oBn:["৭ গ্রাম","২৩.৯ গ্রাম","১.৫ গ্রাম"],a:1,
 eEn:"23.9 g protein, 347 kcal, 16.3 g fibre (FDC 174256).",eBn:"২৩.৯ গ্রাম প্রোটিন, ৩৪৭ কিলোক্যালরি, ১৬.৩ গ্রাম আঁশ (FDC 174256)।"}];
function scoreQuiz(answers){
  if(!Array.isArray(answers))return{error:"answers"};
  let score=0;
  QUIZ.forEach((q,i)=>{if(answers[i]===q.a)score++;});
  return{score,total:QUIZ.length};
}
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
function fmt(n,lang){
  const s=Number(n).toLocaleString("en-IN",{maximumFractionDigits:2});
  return lang==="bn"?bnDigits(s):s;
}
const Core={FACTS,VARIETIES,NUTRI,AREA_HA,QUIZ,nutrition,planner,seasonOf,
  validateLog,logSummary,scoreQuiz,bnDigits,fmt};
if(typeof module!=="undefined"&&module.exports)module.exports=Core;
if(typeof window!=="undefined")window.Core=Core;
