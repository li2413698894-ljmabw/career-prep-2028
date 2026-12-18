'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const KEY='career-prep-2028:v1', days=['日','一','二','三','四','五','六'];
const dayText=d=>{const x=new Date(d+'T00:00:00Z');return '周'+days[x.getUTCDay()]};
const short=d=>d.slice(5).replace('-','/');
const fmt=d=>d.slice(0,4)+'年'+Number(d.slice(5,7))+'月'+Number(d.slice(8))+'日';
const pct=(a,b)=>b? Math.min(100,Math.round(100*a/b)):0;
const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&d>=START&&d<=END&&Number.isFinite(Date.parse(d+'T00:00:00Z'))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
const fresh=()=>({version:1,records:{},errors:[],reviews:{},overrides:{},months:{}});
function clean(raw){
 if(!raw||typeof raw!=='object'||raw.version!==1)throw Error('备份格式不匹配，请选择本工作台导出的 JSON 文件。');
 const obj=fresh(), str=(v,n=5000)=>typeof v==='string'?v.slice(0,n):'', number=(v,max)=>Math.max(0,Math.min(max,Math.floor(Number(v)||0)));
 for(const [d,r] of Object.entries(raw.records||{})){if(!validDate(d)||!r||typeof r!=='object')continue; const questions=number(r.questions,9999), minutes=number(r.minutes,1440); obj.records[d]={minutes,questions,correct:Math.min(questions,number(r.correct,9999)),done:!!r.done&&minutes>0,note:str(r.note),steps:[...new Set((Array.isArray(r.steps)?r.steps:[]).filter(s=>Number.isInteger(s)&&s>=0&&s<3))]}}
 for(const r of Array.isArray(raw.errors)?raw.errors:[]){if(!r||!validDate(r.date)||!str(r.id,100)||!str(r.title,300))continue;obj.errors.push({id:str(r.id,100),date:r.date,module:str(r.module,100),title:str(r.title,300),reason:str(r.reason),fix:str(r.fix),reviewed:!!r.reviewed})}
 for(const [k,v] of Object.entries(raw.reviews||{})){if(/^\d+$/.test(k)&&Number(k)<=lastWeek&&v&&typeof v==='object')obj.reviews[k]={note:str(v.note),next:str(v.next)}}
 for(const [k,v] of Object.entries(raw.months||{})){if(/^202[678]-(0[1-9]|1[0-2])$/.test(k)&&v&&typeof v==='object')obj.months[k]={note:str(v.note)}}
 for(const [d,r] of Object.entries(raw.overrides||{})){if(validDate(d)&&planFor(d).track!=='辅导员'&&r&&str(r.module,100))obj.overrides[d]={module:str(r.module,100)}}
 return obj;
}
let store=fresh(), storageOK=true;
try{const raw=localStorage.getItem(KEY);if(raw)store=clean(JSON.parse(raw))}catch(e){storageOK=false}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(store));storageOK=true;return true}catch(e){storageOK=false;toast('保存失败：请导出 JSON 备份，避免丢失。');return false}}
let realToday=chinaDate(), selected=clampDate(realToday), view='home', activeWeek=weekOf(selected), month=selected.slice(0,7), filter='all', errFilter='all';
const names={home:'今日总览',week:'周计划与考核',history:'学习记录',errors:'错题本',roadmap:'阶段路线',settings:'备份与设置'};
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),3000)}
function getPlan(d){const p=planFor(d), o=store.overrides[d];if(!p||!o)return p;return {...p,module:o.module,title:o.module+'：补弱复测',steps:['回看相关错题及基础知识 20分钟','针对性练习 25分钟','复测与整理错误原因 15分钟'],target:'复测至少10道相关题并记录正确率'}}
function getWeek(w){return plansForWeek(w).map(p=>getPlan(p.date))}
function show(viewName,goDate){view=viewName;if(goDate){selected=clampDate(goDate);activeWeek=weekOf(selected);month=selected.slice(0,7)};render();window.scrollTo({top:0,behavior:'instant'})}
function dateUpdate(d){if(!validDate(d))return;selected=clampDate(d);activeWeek=weekOf(selected);month=selected.slice(0,7);render()}
function metric(label,value,unit,sub,progress){return '<article class="card stat"><div class="caption">'+esc(label)+'</div><div class="value">'+esc(value)+(unit?'<small>'+esc(unit)+'</small>':'')+'</div><div class="sub">'+esc(sub)+'</div>'+(progress!=null?'<div class="mini-progress"><i style="width:'+progress+'%"></i></div>':'')+'</article>'}
function top(title,subtitle,actions=''){return '<div class="pagehead"><div><h1>'+esc(title)+'</h1><p>'+esc(subtitle)+'</p></div>'+actions+'</div>'}
function tag(p){return '<span class="badge '+(p.track==='辅导员'?'gold':'')+'">'+esc(p.track)+'</span>'}
function datePicker(){return '<div class="date-pick"><button class="btn ghost small" data-action="prev-day" '+(selected===START?'disabled':'')+' aria-label="前一天">‹</button><input type="date" id="day-select" aria-label="学习日期" min="'+START+'" max="'+END+'" value="'+selected+'"><button class="btn ghost small" data-action="next-day" '+(selected===END?'disabled':'')+' aria-label="后一天">›</button></div>'}
function weekTable(plans){return '<div class="section-table"><table><thead><tr><th>日期</th><th>科目</th><th>学习任务</th><th>记录</th><th>状态</th></tr></thead><tbody>'+plans.map(p=>{const r=store.records[p.date], status=r?.done?'已完成':r?.minutes?'进行中':'待学习';return '<tr><td>'+short(p.date)+' '+dayText(p.date)+'</td><td>'+tag(p)+'</td><td class="wrap"><button class="linkbtn" data-date="'+p.date+'">'+esc(p.title)+'</button><div class="quiet">'+esc(p.module)+'</div></td><td>'+(r?.minutes?esc(r.minutes)+' 分钟':'—')+'</td><td><span class="badge '+(r?.done?'ok':'gray')+'">'+status+'</span></td></tr>'}).join('')+'</tbody></table></div>'}
function strip(plans){return '<div class="week-strip">'+plans.map(p=>'<button class="day-chip '+(p.date===selected?'selected ':'')+(store.records[p.date]?.done?'done ':'')+(p.track==='辅导员'?'gold':'')+'" data-date="'+p.date+'" aria-label="'+p.date+' '+esc(p.title)+'">'+dayText(p.date)+'<strong>'+Number(p.date.slice(8))+'</strong><em>'+(store.records[p.date]?.done?'已完成':p.track==='辅导员'?'辅导员':'职测等')+'</em></button>').join('')+'</div>'}
function weekMetrics(plans,s){
 const future=plans.filter(p=>p.date>=realToday).length;return '<div class="metric-row"><span>任务完成率</span><div class="progress-track"><i style="width:'+pct(s.done,s.total)+'%"></i></div><strong>'+pct(s.done,s.total)+'%</strong></div><div class="metric-row"><span>学习时间</span><div class="progress-track"><i style="width:'+pct(s.mins,s.planned)+'%"></i></div><strong>'+s.mins+'/'+s.planned+'</strong></div><div class="metric-row"><span>客观题正确率</span><div class="progress-track"><i style="width:'+ (s.accuracy??0) +'%"></i></div><strong>'+(s.accuracy===null?'暂无':s.accuracy+'%')+'</strong></div><div class="quiet">本周正确率按实际记录的题数加权汇总，未录入题数不参与计算。'+(future?' 尚有 '+future+' 天（含当天）可学习。':'')+'</div>'
}
function renderHome(){
 const p=getPlan(selected), r=store.records[selected]||{}, w=getWeek(weekOf(selected)), s=statsFor(w,store.records), phase=phaseFor(selected), completed=Object.entries(store.records).filter(([d,o])=>o.done&&d>=START&&d<=END).length;
 const phaseDays=dayDiff(phase.end,phase.start)+1, phaseDone=dayDiff(selected,phase.start)+1, day=dayDiff(selected,START)+1;
 const phaseNumber=phases.indexOf(phase)+1;
 return top(selected===realToday?'今日学习':'学习计划',fmt(selected)+' · '+dayText(selected)+' · 第 '+day+' 天',datePicker())+
 '<section class="banner"><div class="banner-content"><div class="eyebrow">阶段 '+String(phaseNumber).padStart(2,'0')+' / 05</div><h2>'+esc(phase.name)+'</h2><p>'+esc(phase.goal)+'</p></div><div class="banner-action"><button class="btn ghost small" data-view="roadmap">查看完整路线 ›</button></div></section>'+
 '<div class="stats">'+metric('今日计划',60,'分钟','与教资备考分开')+metric('本周学习',s.mins,'分钟','目标 '+s.planned+' 分钟',pct(s.mins,s.planned))+metric('本周已完成',s.done,'/ '+w.length+' 天','任务完成率 '+pct(s.done,w.length)+'%',pct(s.done,w.length))+metric('累计完成',completed,'/ '+allDays+' 天','按实际打卡统计',pct(completed,allDays))+'</div>'+
 '<div class="columns"><section class="card"><div class="card-head"><h2>学习任务</h2><span class="badge '+(r.done?'ok':'gray')+'">'+(r.done?'已完成':r.minutes?'进行中':'待完成')+'</span></div><div class="task-top">'+tag(p)+'<span class="pill">'+esc(p.module)+'</span>'+(store.overrides[p.date]?'<span class="pill">补弱任务</span>':'')+'</div><div class="task-title">'+esc(p.title)+'</div><p class="task-target">'+esc(p.target)+'</p><ul class="steps">'+p.steps.map((st,i)=>'<li><label><input type="checkbox" class="step-check" data-step="'+i+'" '+((r.steps||[]).includes(i)?'checked':'')+'><span>'+esc(st)+'</span></label></li>').join('')+'</ul>'+
 '<form id="daily-form"><div class="split"><strong>记录学习结果</strong><span class="quiet">实际值，不预填数据</span></div><div class="fields"><label class="field">学习时长（分钟）<input type="number" name="minutes" min="0" max="1440" step="1" placeholder="如 60" value="'+(r.minutes??'')+'"></label><label class="field">实际题数<input type="number" name="questions" min="0" max="9999" step="1" placeholder="选填" value="'+(r.questions??'')+'"></label><label class="field">答对题数<input type="number" name="correct" min="0" max="9999" step="1" placeholder="选填" value="'+(r.correct??'')+'"></label></div><label class="field">学习笔记 / 今日不足<textarea name="note" maxlength="5000" placeholder="记录知识点、错因或未完成项目">'+esc(r.note)+'</textarea></label><div class="form-tail"><label class="checks"><input type="checkbox" name="done" '+(r.done?'checked':'')+'>标记任务完成</label><button class="btn" type="submit">保存学习记录</button><button type="button" class="btn ghost" data-view="errors">记错题</button></div><div class="quiet" style="margin-top:9px">时间紧张可本周内补学，回到对应日期补记实际时长。不必为了完成打卡而虚填。</div></form></section>'+
 '<div class="stack"><section class="card"><div class="card-head"><div><h2>本周节奏</h2><p>第 '+(weekOf(selected)+1)+' 周 · '+short(w[0].date)+'–'+short(w.at(-1).date)+'</p></div><button class="linkbtn" data-view="week">周考核 ›</button></div>'+strip(w)+'<div class="week-rows">'+w.map(q=>'<div class="week-row" role="button" tabindex="0" data-date="'+q.date+'"><div class="left"><i class="dot '+(q.track==='辅导员'?'gold':'')+'"></i><div><div class="daytitle">'+esc(q.title)+'</div><small>'+short(q.date)+' · '+dayText(q.date)+'</small></div></div><span class="result '+(store.records[q.date]?.done?'done':'')+'">'+(store.records[q.date]?.done?'✓ 已完成':'60 分钟')+'</span></div>').join('')+'</div></section>'+
 '<section class="card"><div class="card-head"><h2>本周考核</h2><span class="quiet">实时统计</span></div>'+weekMetrics(w,s)+'<div class="helper">优先完成本周职测训练，再复习辅导员理论。临时事务导致少学时，可在周内灵活补足。</div></section>'+
 '<section class="card"><div class="card-head"><h2>阶段时间进度</h2><span class="quiet">'+phaseDone+' / '+phaseDays+' 天</span></div><div class="progress-track"><i style="width:'+pct(phaseDone,phaseDays)+'%"></i></div><p class="quiet">阶段时间进度只反映日历经过情况，不代表学习成果。</p></section></div></div>'
}
function renderWeek(){
 const plans=getWeek(activeWeek), s=statsFor(plans,store.records), weak=weakModule(plans,store.records), review=store.reviews[activeWeek]||{}, next=activeWeek<lastWeek?getWeek(activeWeek+1):[];
 const rec=weak&&weak.accuracy<70?weak.module+'本周正确率 '+weak.accuracy+'%，建议下一周替换一个事业编学习日为补弱复测。':s.questions<10?'目前题数不足，建议先记录至少10道客观题的实际答题结果，再判断是否需要补弱。':s.done<plans.length?'本周还有任务未完成。优先补学未完成的任务，并保存实际记录。':'基础任务完成情况较好，建议按原计划推进。';
 const nextTask=next.some(p=>store.overrides[p.date])?null:next.find(p=>p.track!=='辅导员'&&!store.records[p.date]?.minutes&&p.date>=realToday);
 return top('周计划与考核','滚动7天为一周 · 每周事业编及公务员5小时，辅导员2小时（最后一周按实际天数）','<div class="date-pick"><button class="btn ghost small" data-action="prev-week" '+(!activeWeek?'disabled':'')+'>‹ 上周</button><strong>第 '+(activeWeek+1)+' 周</strong><button class="btn ghost small" data-action="next-week" '+(activeWeek===lastWeek?'disabled':'')+'>下周 ›</button></div>')+
 '<div class="stats">'+metric('学习时长',s.mins,'/ '+s.planned+' 分钟','实际学习时长',pct(s.mins,s.planned))+metric('任务完成',s.done,'/ '+s.total+' 天','完成率 '+pct(s.done,s.total)+'%',pct(s.done,s.total))+metric('实际练习',s.questions,'道','答对 '+s.correct+' 道')+metric('客观题正确率',s.accuracy===null?'—':s.accuracy,s.accuracy===null?'':'%','按实际练习计算',s.accuracy)+'</div>'+
 '<section class="card"><div class="card-head"><div><h2>'+fmt(plans[0].date)+'—'+fmt(plans.at(-1).date)+'</h2><p>点击任务进入该日记录</p></div><span class="badge">周计划</span></div>'+weekTable(plans)+'</section>'+
 '<div class="columns section-gap"><section class="card"><div class="card-head"><h2>周复盘</h2><span class="quiet">每周一次</span></div><form id="review-form"><label class="field">本周完成情况与问题<textarea name="note" placeholder="如：判断推理逻辑题不熟，实际完成5天……" maxlength="5000">'+esc(review.note)+'</textarea></label><label class="field" style="margin-top:12px">下周调整与目标<textarea name="next" placeholder="如：增加逻辑判断错题复测，不增加总时长" maxlength="5000">'+esc(review.next)+'</textarea></label><div class="form-tail"><button class="btn" type="submit">保存周考核</button></div></form></section><section class="card"><div class="card-head"><h2>学习建议</h2><span class="quiet">基于记录</span></div>'+weekMetrics(plans,s)+'<div class="reco" style="margin-top:16px"><p>'+esc(rec)+'</p>'+(weak&&weak.accuracy<70&&nextTask?'<button class="btn soft small" data-action="remediate">将补弱任务加入 '+short(nextTask.date)+'</button><div class="quiet" style="margin-top:6px">替换一个未来事业编任务，保持每周总时长不变。</div>':'')+'</div><div class="helper">70%仅为初期诊断参考线，不是招聘考试合格线；题数较少时不应据此判断整体水平。</div></section></div>'
}
function getMonth(m){const start=m+'-01',end=addDays(new Date(Date.UTC(Number(m.slice(0,4)),Number(m.slice(5,7)),1)).toISOString().slice(0,10),-1);const b=start<START?START:start,e=end>END?END:end;return b>e?[]:Array.from({length:dayDiff(e,b)+1},(_,i)=>getPlan(addDays(b,i)))}
function renderHistory(){
 const plans=getMonth(month),s=statsFor(plans,store.records),shown=filter==='all'?plans:plans.filter(p=>filter==='done'?store.records[p.date]?.done:filter==='tracked'?store.records[p.date]?.minutes:!store.records[p.date]?.done), note=store.months[month]?.note||'';
 return top('学习记录','按月汇总实际学习结果，支持回填对应日期的任务。','<div class="date-pick"><label class="quiet" for="month-select">月份</label><input type="month" id="month-select" min="2026-12" max="2028-06" value="'+month+'"></div>')+
 '<div class="stats">'+metric('本月学习时长',s.mins,'分钟','目标 '+s.planned+' 分钟',pct(s.mins,s.planned))+metric('本月完成',s.done,'/ '+s.total+' 天','完成率 '+pct(s.done,s.total)+'%',pct(s.done,s.total))+metric('本月练习',s.questions,'道','答对 '+s.correct+' 道')+metric('实际正确率',s.accuracy===null?'—':s.accuracy,s.accuracy===null?'':'%','按已记录的客观题汇总',s.accuracy)+'</div>'+
 '<section class="card"><div class="card-head"><h2>每日记录</h2><button class="btn ghost small" data-action="export-csv">导出 CSV</button></div><div class="table-controls"><label>筛选 <select id="record-filter"><option value="all">全部计划</option><option value="done" '+(filter==='done'?'selected':'')+'>已完成</option><option value="tracked" '+(filter==='tracked'?'selected':'')+'>有学习时长</option><option value="incomplete" '+(filter==='incomplete'?'selected':'')+'>未完成</option></select></label><span class="quiet">显示 '+shown.length+' 项</span></div>'+(shown.length?weekTable(shown):'<div class="empty">没有符合条件的记录</div>')+'</section><section class="card section-gap"><div class="card-head"><h2>月度复盘</h2></div><form id="month-form"><label class="field">阶段测试、薄弱模块与下月目标<textarea name="note" maxlength="5000" placeholder="记录本月测试成绩、最需要加强的科目及下月计划。">'+esc(note)+'</textarea></label><div class="form-tail"><button class="btn" type="submit">保存月度复盘</button></div></form></section>'
}
const modules=['判断推理','言语理解','资料分析','数量关系','职测综合','综应A类','申论','辅导员理论','案例分析','结构化面试','其他'];
function renderErrors(){
 const entries=[...store.errors].reverse().filter(e=>errFilter==='all'||(errFilter==='reviewed'?e.reviewed:!e.reviewed)),pending=store.errors.filter(e=>!e.reviewed).length;
 return top('错题本','优先记录错因与改进方法，而不是复制整套试卷。')+
 '<div class="columns"><section class="card"><div class="card-head"><h2>新增错题</h2></div><form id="error-form" class="error-form"><label class="field">日期<input type="date" name="date" value="'+selected+'" min="'+START+'" max="'+END+'" required></label><label class="field">模块<select name="module">'+modules.map(m=>'<option '+(getPlan(selected).module===m?'selected':'')+'>'+esc(m)+'</option>').join('')+'</select></label><label class="field wide">错题 / 知识点<input name="title" maxlength="300" placeholder="例：增长率同类比较忽略基期" required></label><label class="field wide">错因<textarea name="reason" maxlength="5000" placeholder="知识盲区、审题错误、计算错误、超时……" required></textarea></label><label class="field wide">正确方法与复测结果<textarea name="fix" maxlength="5000" placeholder="记录正确思路，或复习后补充（选填）"></textarea></label><div class="form-tail wide"><button class="btn" type="submit">加入错题本</button></div></form></section><section class="card"><div class="card-head"><h2>复习队列</h2><span class="badge gold">'+pending+' 项待复习</span></div><div class="table-controls"><label>筛选<select id="err-filter"><option value="all">全部</option><option value="pending" '+(errFilter==='pending'?'selected':'')+'>待复习</option><option value="reviewed" '+(errFilter==='reviewed'?'selected':'')+'>已复习</option></select></label></div>'+(entries.length?entries.map(e=>'<article class="record-card"><div class="record-head"><h3>'+esc(e.title)+'</h3><span class="badge '+(e.reviewed?'ok':'gold')+'">'+(e.reviewed?'已复习':'待复习')+'</span></div><div class="quiet">'+e.date+' · '+esc(e.module)+'</div><p><strong>错因</strong> '+esc(e.reason)+'</p>'+(e.fix?'<p><strong>改进</strong> '+esc(e.fix)+'</p>':'')+'<button class="btn ghost small" data-review-error="'+esc(e.id)+'">'+(e.reviewed?'设为待复习':'标记已复习')+'</button></article>').join(''):'<div class="empty">暂无错题记录<br>完成练习后，记下值得复习的问题。</div>')+'</section></div>'
}
function renderRoadmap(){
 return top('阶段路线','2026.12.18 — 2028.06.30 · 面向2028年硕士毕业求职')+
 '<div class="banner"><div class="banner-content"><h2>事业编 70% · 辅导员 30%</h2><p>事业编不限岗位类型，公务员为辅；地域优先全国省会及经济较好的城市。</p></div></div><div class="roadmap">'+phases.map((p,i)=>{const active=phaseFor(selected)===p;return '<section class="card phase '+(active?'active':'')+'"><div class="phase-index"><span class="number">'+String(i+1).padStart(2,'0')+'</span>'+esc(p.start)+'<br>'+esc(p.end)+'</div><div><div class="split"><h2>'+esc(p.name)+'</h2>'+(active?'<span class="badge">所选日期阶段</span>':'')+'</div><p>'+esc(p.goal)+'</p><ul>'+p.milestones.map(m=>'<li>'+esc(m)+'</li>').join('')+'</ul><button class="linkbtn" data-date="'+p.start+'">查看阶段首日 ›</button></div></section>'}).join('')+'</div><section class="card section-gap"><div class="card-head"><h2>报考筛选与履历任务</h2></div><p>每月结合真实公告核查岗位专业、学历、应届要求、政治面貌、学生干部经历与聘用性质，不默认不同专业代码可以互认。</p><ul class="quiet"><li>稳定完成研究生学业，保留学业及科研成果证明。</li><li>整理党支部、学生干部任职和可核查工作成果，争取符合条件的荣誉。</li><li>高校、综合管理、水利专业技术岗位都纳入筛选；遇到事业单位C类或其他招聘形式时，按公告转向专项准备。</li><li>教师资格证仍按原有独立学习计划推进，不重复计算在此处的每周7小时内。</li></ul><div class="notice">考试时间、招聘资格与考试类别以当时的官方公告为准。远期任务是通用训练安排，不是确定的考试大纲或招聘日期。</div></section>'
}
function renderSettings(){
 const data=Object.keys(store.records).length, build=JSON.parse($('#build-data').textContent||'{}');
 return top('备份与设置','规划与打卡数据分离，GitHub 更新不会覆盖当前浏览器记录。')+
 '<div class="settings-grid"><section class="card"><h2>导出学习备份</h2><p>将打卡、错题、周/月复盘与补弱任务导出到一个 JSON 文件。建议每周备份一次，更换设备前也应备份。</p><button class="btn" data-action="export-json">导出完整备份</button><div class="helper">当前保存 '+data+' 个日期的记录、'+store.errors.length+' 条错题。</div></section><section class="card"><h2>恢复学习备份</h2><p>选择此前导出的 JSON。系统将按记录日期合并，同一天的导入记录覆盖本机同日记录，其他记录保留；请先备份当前数据。</p><label class="field">选择备份文件<input id="import-file" type="file" accept=".json,application/json"></label><div class="quiet" style="margin-top:8px">错题按唯一编号合并；现有周/月复盘在相同周期时被导入值覆盖。</div></section><section class="card"><h2>自动运行状态</h2><p>每日任务按照北京时间计算，无需等待服务器更新。GitHub Actions 可每天构建计划快照、验证并部署页面。</p><div class="helper"><strong>最近构建日期</strong> '+esc(build.generatedDate||'本地离线版')+'<br><strong>计划周期</strong> '+START+' 至 '+END+'</div></section><section class="card"><h2>数据保存方式</h2><p>本工作台不使用登录、第三方统计或服务器数据库，不上传你的打卡数据。不同浏览器、设备、无痕窗口及网站地址之间不会自动同步。</p><div class="helper"><strong>存储状态</strong> '+(storageOK?'当前浏览器可用':'浏览器本地存储不可用，请立即导出备份')+'</div></section></div><div class="notice max-note">GitHub Pages 公开发布时，网页源码和通用计划可能被其他人查看，因此源码不包含姓名、学校、个人履历或实际成绩。任何实际记录都只保存在本地浏览器，除非你主动导出或上传。</div>'
}
function render(){
 $$('#nav button').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);if(b.dataset.view===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 $('#breadcrumb').textContent=names[view];$('#clock-date').textContent=fmt(realToday)+' · 北京时间';
 $('#main').innerHTML=({home:renderHome,week:renderWeek,history:renderHistory,errors:renderErrors,roadmap:renderRoadmap,settings:renderSettings}[view])();
 const build=JSON.parse($('#build-data').textContent||'{}');$('#build-state').textContent=build.generatedDate?'最近构建 '+build.generatedDate+' · 北京时间计划':'计划按北京时间自动切换';
}
function download(filename,content,type){const url=URL.createObjectURL(new Blob([content],{type})),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function exportCSV(){const plans=getMonth(month),cell=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};const rows=[['日期','方向','模块','任务','目标分钟','实际分钟','题数','正确数','完成','笔记'],...plans.map(p=>{const r=store.records[p.date]||{};return [p.date,p.track,p.module,p.title,p.minutes,r.minutes??'',r.questions??'',r.correct??'',r.done?'是':r.minutes?'否':'',r.note||'']})];download('学习记录_'+month+'.csv','\ufeff'+rows.map(row=>row.map(cell).join(',')).join('\r\n'),'text/csv;charset=utf-8')}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-view],[data-date],[data-action],[data-review-error]');if(!el)return;
 if(el.dataset.view){show(el.dataset.view);return}
 if(el.dataset.date){show('home',el.dataset.date);return}
 if(el.dataset.reviewError){const r=store.errors.find(x=>x.id===el.dataset.reviewError);if(r){r.reviewed=!r.reviewed;persist();render();toast(r.reviewed?'已标记复习完成':'已返回待复习队列')}return}
 switch(el.dataset.action){
 case 'prev-day':dateUpdate(addDays(selected,-1));break;
 case 'next-day':dateUpdate(addDays(selected,1));break;
 case 'prev-week':activeWeek=Math.max(0,activeWeek-1);render();break;
 case 'next-week':activeWeek=Math.min(lastWeek,activeWeek+1);render();break;
 case 'export-json':download('就业备考备份_'+chinaDate()+'.json',JSON.stringify(store,null,2),'application/json');toast('已生成备份文件');break;
 case 'export-csv':exportCSV();toast('已生成 CSV');break;
 case 'remediate':{const weak=weakModule(getWeek(activeWeek),store.records),next=getWeek(activeWeek+1),p=next.some(p=>store.overrides[p.date])?null:next.find(p=>p.track!=='辅导员'&&!store.records[p.date]?.minutes&&p.date>=realToday);if(p&&weak){store.overrides[p.date]={module:weak.module};persist();toast('已添加 '+short(p.date)+' 补弱复测任务');render()}break}
 }
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.week-row[role=button]')){e.preventDefault();show('home',e.target.dataset.date)}});
$('#back-today').addEventListener('click',()=>show('home',clampDate(chinaDate())));
document.addEventListener('change',async e=>{
 const el=e.target;
 if(el.id==='day-select')dateUpdate(el.value);
 if(el.id==='month-select'&&el.value){month=el.value<START.slice(0,7)?START.slice(0,7):el.value>END.slice(0,7)?END.slice(0,7):el.value;render()}
 if(el.id==='record-filter'){filter=el.value;render()}
 if(el.id==='err-filter'){errFilter=el.value;render()}
 if(el.classList.contains('step-check')){const r=store.records[selected]||{minutes:0,questions:0,correct:0,done:false,note:''};r.steps=$$('.step-check').filter(x=>x.checked).map(x=>Number(x.dataset.step));store.records[selected]=r;persist()}
 if(el.id==='import-file'&&el.files[0]){try{if(el.files[0].size>15*1024*1024)throw Error('文件过大，请选择有效备份。');const imported=clean(JSON.parse(await el.files[0].text()));if(!window.confirm('将导入 '+Object.keys(imported.records).length+' 个日期和 '+imported.errors.length+' 条错题；重复日期将覆盖本机记录。继续吗？')){el.value='';return}const errors=new Map(store.errors.map(x=>[x.id,x]));imported.errors.forEach(x=>errors.set(x.id,x));store={version:1,records:{...store.records,...imported.records},reviews:{...store.reviews,...imported.reviews},months:{...store.months,...imported.months},overrides:{...store.overrides,...imported.overrides},errors:[...errors.values()]};if(persist())toast('备份已合并恢复');render()}catch(err){toast(err.message);el.value=''}}
});
document.addEventListener('submit',e=>{
 if(!['daily-form','review-form','month-form','error-form'].includes(e.target.id))return;
 e.preventDefault();const f=new FormData(e.target),val=k=>String(f.get(k)||'').trim();
 if(e.target.id==='daily-form'){
 const minutes=Number(val('minutes')),questions=Number(val('questions')),correct=Number(val('correct')),done=f.has('done');
 if(!Number.isInteger(minutes)||minutes<0||minutes>1440||!Number.isInteger(questions)||questions<0||questions>9999||!Number.isInteger(correct)||correct<0||correct>questions){toast('请检查分钟数、题数与正确数；答对题数不能大于总题数。');return}
 if(questions>0&&val('correct')===''){toast('填写题数后，请填写实际答对题数。');return}
 if(done&&minutes<=0){toast('标记完成前请填写实际学习时长。');return}
 store.records[selected]={minutes,questions,correct,done,note:val('note'),steps:$$('.step-check').filter(x=>x.checked).map(x=>Number(x.dataset.step))}
 }else if(e.target.id==='review-form'){store.reviews[activeWeek]={note:val('note'),next:val('next')}}
 else if(e.target.id==='month-form'){store.months[month]={note:val('note')}}
 else if(e.target.id==='error-form'){if(!validDate(val('date'))||!val('title')||!val('reason')){toast('请填写有效日期、知识点和错因。');return}store.errors.push({id:globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(16).slice(2),date:val('date'),module:val('module'),title:val('title'),reason:val('reason'),fix:val('fix'),reviewed:false});errFilter='all'}
 if(persist())toast('记录已保存');render()
});
render();
if(!storageOK)toast('当前浏览器本地存储可能不可用，请及时导出备份。');
setInterval(()=>{const now=chinaDate();if(now!==realToday){const wasToday=selected===realToday;realToday=now;if(wasToday&&view==='home'){selected=clampDate(now);activeWeek=weekOf(selected);month=selected.slice(0,7);render()}else $('#clock-date').textContent=fmt(now)+' · 北京时间'}},60000);
