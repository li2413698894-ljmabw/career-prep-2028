import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const src=await readFile(new URL('../src/plan.mjs',import.meta.url),'utf8'), app=await readFile(new URL('../src/app.js',import.meta.url),'utf8');
function fixture(backup=null){
 const events={},els=new Map(),data=new Map(),steps=[0,1,2].map(i=>({dataset:{step:String(i)},checked:false}));
 function el(selector){if(!els.has(selector))els.set(selector,{textContent:selector==='#build-data'?'{}':'',innerHTML:'',dataset:{},classList:{add(){},remove(){},toggle(){}},setAttribute(){},removeAttribute(){},addEventListener(){}});return els.get(selector)}
 class FixedDate extends Date {constructor(...args){super(...(args.length?args:['2026-12-18T03:00:00Z']))}static now(){return Date.parse('2026-12-18T03:00:00Z')}}
 class FakeFormData{constructor(el){this.data=el.data}get(k){return this.data[k]??null}has(k){return Object.hasOwn(this.data,k)}}
 if(backup)data.set('career-prep-2028:v1',JSON.stringify(backup));
 const document={querySelector:el,querySelectorAll:q=>q==='.step-check'?steps:[],addEventListener:(name,fn)=>events[name]=fn};
 const context=vm.createContext({document,localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},Date:FixedDate,Intl,FormData:FakeFormData,window:{scrollTo(){}},setTimeout:()=>0,clearTimeout(){},setInterval(){},console,crypto:{randomUUID:()=>String(Math.random())}});
 vm.runInContext(src.replace(/^export\s+/gm,'')+'\n'+app,context);
 return {context,events,els,steps,render:()=>el('#main').innerHTML,run:s=>vm.runInContext(s,context),save:()=>JSON.parse(data.get('career-prep-2028:v1')),submit:(id,p)=>events.submit({target:{id,data:p},preventDefault(){}})}
}
test('dashboard renders, actual record persists, and all pages render',()=>{
 const f=fixture(); assert.match(f.render(),/今日学习/);assert.match(f.render(),/图形推理/);assert.match(f.render(),/本周已完成/);assert.match(f.render(),/name="minutes"/);
 f.steps[0].checked=true;
 f.submit('daily-form',{minutes:'60',questions:'20',correct:'10',note:'图形叠加需要复测',done:'on'});
 const saved=f.save();assert.deepEqual(saved.records['2026-12-18'],{minutes:60,questions:20,correct:10,done:true,note:'图形叠加需要复测',steps:[0]});
 assert.match(f.render(),/data-step="0" checked/);assert.match(f.render(),/60<small>分钟/);assert.match(f.render(),/已完成/);
 f.run("show('week')");assert.match(f.render(),/50<small>%/);assert.match(f.render(),/data-action="remediate"/);
 f.submit('review-form',{note:'需补弱',next:'复测'});assert.equal(f.save().reviews['0'].next,'复测');
 f.events.click({target:{closest:()=>({dataset:{action:'remediate'}})}});assert.equal(f.save().overrides['2026-12-25'].module,'判断推理');
 f.run('activeWeek=1;render()');assert.match(f.render(),/补弱复测/);
 f.run("show('history')");assert.match(f.render(),/按月汇总/);
 f.submit('month-form',{note:'月度总结'});assert.equal(f.save().months['2026-12'].note,'月度总结');
 f.run("show('errors')");f.submit('error-form',{date:'2026-12-18',module:'判断推理',title:'错题1',reason:'审题错误',fix:'复测'});const id=f.save().errors[0].id;assert.match(f.render(),/错题1/);
 f.events.click({target:{closest:()=>({dataset:{reviewError:id}})}});assert.equal(f.save().errors[0].reviewed,true);
 f.run("show('roadmap')");assert.match(f.render(),/春季招聘/);
 f.run("show('settings')");assert.match(f.render(),/完整备份/);
 const reloaded=fixture(f.save());assert.match(reloaded.render(),/data-step="0" checked/);
});
test('invalid and incomplete answers do not produce fake completed records',()=>{
 const f=fixture();
 f.submit('daily-form',{minutes:'10',questions:'5',correct:'6',done:'on'});assert.equal(f.run('Object.keys(store.records).length'),0);
 f.submit('daily-form',{minutes:'0',questions:'0',correct:'0',done:'on'});assert.equal(f.run('Object.keys(store.records).length'),0);
 f.submit('daily-form',{minutes:'10',questions:'5',correct:''});assert.equal(f.run('Object.keys(store.records).length'),0);
 assert.equal(f.run("validDate('2027-02-31')"),false);
});
