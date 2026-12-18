import test from 'node:test';
import assert from 'node:assert/strict';
import {START,END,allDays,weekOf,lastWeek,addDays,planFor,plansForWeek,statsFor,weakModule,chinaDate,phaseFor,phases} from '../src/plan.mjs';
test('Beijing day rollover and inclusive plan range',()=>{
 assert.equal(chinaDate(new Date('2026-12-17T15:59:59Z')),'2026-12-17');
 assert.equal(chinaDate(new Date('2026-12-17T16:00:00Z')),'2026-12-18');
 assert.equal(planFor(addDays(START,-1)),null);assert.equal(planFor(addDays(END,1)),null);
 assert.equal(weekOf(START),0);
 for(let i=0;i<allDays;i++){const d=addDays(START,i),p=planFor(d);assert.ok(p);assert.equal(p.date,d);assert.equal(p.minutes,60);assert.equal(p.steps.length,3);assert.ok(p.title&&p.target&&p.phase);assert.equal(p.phase,phaseFor(d).name)}
 for(const p of phases){assert.equal(phaseFor(p.start),p);assert.equal(phaseFor(p.end),p)}
});
test('five general days and two counselor days per full week',()=>{
 for(let w=0;w<=lastWeek;w++){const ps=plansForWeek(w);assert.ok(ps.length>=1);if(ps.length===7){assert.equal(ps.filter(p=>p.track==='辅导员').length,2);assert.equal(ps.filter(p=>p.track!=='辅导员').length,5);assert.equal(ps.reduce((a,p)=>a+p.minutes,0),420)}}
});
test('foundation includes all four modules, later phases cover written work',()=>{
 const modules=new Set();for(let i=0;i<105;i++){const p=planFor(addDays(START,i));if(p.phase==='通用基础')modules.add(p.module)}
 for(const module of ['判断推理','言语理解','资料分析','数量关系'])assert.ok(modules.has(module));
 assert.equal(planFor(START).title,'图形推理：位置变化与叠加');
});
test('actual records determine results, not planned hours',()=>{
 const ps=plansForWeek(0), blank=statsFor(ps,{});
 assert.equal(blank.mins,0);assert.equal(blank.accuracy,null);assert.equal(blank.planned,420);
 const rs={[ps[0].date]:{done:true,minutes:60,questions:10,correct:6},[ps[1].date]:{done:false,minutes:30,questions:20,correct:16}};
 assert.deepEqual(statsFor(ps,rs),{planned:420,total:7,done:1,mins:90,questions:30,correct:22,accuracy:73});
 assert.deepEqual(weakModule(ps,rs),{module:'判断推理',accuracy:73,questions:30});
});
