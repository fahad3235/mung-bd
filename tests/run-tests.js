"use strict";
const C=require("../js/core.js");
let pass=0,fail=0;
const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);ok?pass++:fail++;console.log(ok?"ok":"FAIL",n,ok?"":`got ${JSON.stringify(a)} want ${JSON.stringify(b)}`);};
const ok=(n,v)=>eq(n,!!v,true);
// data integrity
eq("8 facts",C.FACTS.length,8);
ok("facts bilingual+sourced",C.FACTS.every(f=>f.tEn&&f.tBn&&f.bEn&&f.bBn&&f.src));
eq("8 varieties",C.VARIETIES.length,8);
ok("variety fields",C.VARIETIES.every(v=>v.name&&v.bn&&v.dEn&&v.dBn&&v.yieldLow<=v.yieldHigh&&v.daysLow<=v.daysHigh));
eq("2 traditional",C.VARIETIES.filter(v=>v.tag==="traditional").length,2);
eq("6 improved",C.VARIETIES.filter(v=>v.tag==="improved").length,6);
eq("8 quiz",C.QUIZ.length,8);
ok("quiz answers in range",C.QUIZ.every(q=>q.a>=0&&q.a<3&&q.oEn.length===3&&q.oBn.length===3));
// nutrition hand-verified (USDA FDC 174256 per 100g)
const n=C.nutrition(100);
eq("100g kcal",n.kcal,347);eq("100g protein",n.protein,23.9);
eq("100g fiber",n.fiber,16.3);eq("100g carb",n.carb,62.6);
eq("200g kcal",C.nutrition(200).kcal,694);
eq("200g protein",C.nutrition(200).protein,47.8);
eq("50g kcal",C.nutrition(50).kcal,174);
eq("0g error",C.nutrition(0).error,"grams");
eq("neg error",C.nutrition(-5).error,"grams");
eq("huge error",C.nutrition(99999).error,"grams");
eq("NaN error",C.nutrition(NaN).error,"grams");
// planner hand-verified: 1 acre BARI Mung-6 (1.8-2.0 t/ha) sown 2026-03-20
const p=C.planner(1,"acre",3,"2026-03-20");
eq("1 acre ha",p.ha,0.4047);
eq("seed range",[p.seedLowKg,p.seedHighKg],[8,10]);
eq("yield range kg",[p.yieldLowKg,p.yieldHighKg],[728,809]);
eq("national kg",p.nationalKg,444);
eq("maturity",[p.matureStart,p.matureEnd],["2026-05-14","2026-05-19"]);
eq("best window",p.season.best,true);
// 10 bigha BARI Mung-7 kharif-II: ha=1.33546, acres=3.3, seed 26.4-33
const p2=C.planner(10,"bigha",4,"2026-08-20");
eq("10 bigha ha",p2.ha,1.3355);
eq("10 bigha seed",[p2.seedLowKg,p2.seedHighKg],[26.4,33]);
eq("10 bigha yield",[p2.yieldLowKg,p2.yieldHighKg],[2671,2938]);
eq("10 bigha national",p2.nationalKg,1465);
eq("kharif2",p2.season.kharif2,true);
eq("bad area",C.planner(0,"acre",3,"2026-03-20").error,"area");
eq("bad unit",C.planner(1,"kantha",3,"2026-03-20").error,"unit");
eq("bad variety",C.planner(1,"acre",99,"2026-03-20").error,"variety");
eq("bad date",C.planner(1,"acre",3,"20/03/2026").error,"date");
// seasons
eq("kharif1 late Feb",C.seasonOf("2026-02-25").kharif1,true);
eq("kharif2 late Sep",C.seasonOf("2026-09-30").kharif2,true);
eq("Dec off-season",C.seasonOf("2026-12-25").inSeason,false);
eq("season bad date",C.seasonOf("nope").error,"date");
// log validation
eq("log ok",C.validateLog({place:" Patuakhali ",date:"2026-12-20",kg:444,variety:"BARI Mung-6"},"2026-12-25").entry.place,"Patuakhali");
eq("log no place",C.validateLog({place:"",date:"2026-12-20",kg:5},"2026-12-25").error,"place");
eq("log future",C.validateLog({place:"X",date:"2999-01-01",kg:5},"2026-12-25").error,"future");
eq("log bad kg",C.validateLog({place:"X",date:"2026-12-20",kg:-1},"2026-12-25").error,"kg");
eq("summary",C.logSummary([{place:"A",kg:10},{place:"B",kg:5.5},{place:"A",kg:2}]),{count:3,totalKg:17.5,places:2});
eq("summary empty",C.logSummary([]),{count:0,totalKg:0,places:0});
// quiz + digits
eq("quiz perfect",C.scoreQuiz(C.QUIZ.map(q=>q.a)).score,8);
eq("quiz zero",C.scoreQuiz(C.QUIZ.map(q=>(q.a+1)%3)).score,0);
eq("bn digits",C.bnDigits("744"),"৭৪৪");
eq("fmt bn",C.fmt(1465,"bn"),"১,৪৬৫");
eq("fmt en",C.fmt(1465,"en"),"1,465");
console.log(`UNIT ${pass}/${pass+fail}`);
process.exit(fail?1:0);
