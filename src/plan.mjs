export const START='2026-12-18', END='2028-06-30';
export const MINUTES=60, WEEKLY=420;
export const phases=[
 {name:'通用基础',start:START,end:'2027-03-31',goal:'优先完成职测与行测第一轮基础训练，形成错题记录；辅导员基本职责入门。',milestones:['掌握判断推理、言语理解、资料分析及数量关系的基础方法','进行各模块小测，建立真实正确率基线','完成辅导员岗位职责与常见工作情境的初步学习']},
 {name:'系统学习',start:'2027-04-01',end:'2027-06-30',goal:'通用能力继续练习，逐渐引入综应A类、申论和辅导员理论。',milestones:['完成职测基础回顾和针对性训练','掌握综应A类材料阅读、角色定位与任务处理','形成学生教育管理案例素材']},
 {name:'专项强化',start:'2027-07-01',end:'2027-09-30',goal:'专项真题、限时训练、主观题写作及岗位材料准备。',milestones:['完成限时套题和错题复测','练习申论及综应写作、辅导员案例分析','整理简历、任职证明、证书与岗位筛选条件']},
 {name:'秋季招聘',start:'2027-10-01',end:'2027-12-31',goal:'根据公告参与符合条件的招聘，安排笔面试专项训练。',milestones:['核查学历、专业代码、学生干部经历、应届要求及编制性质','参加符合条件的秋招、国考或事业单位考试','总结模拟及实际考试暴露的弱项']},
 {name:'春季招聘',start:'2028-01-01',end:END,goal:'集中参加事业编、高校辅导员及公务员招聘，兼顾毕业。',milestones:['根据真实招聘公告制定报考日历','开展针对性笔试及结构化面试模拟','及时完成材料审查并保障按期毕业']}
];
const foundation=[
 ['判断推理','图形推理：位置变化与叠加','定义与规律','选择典型图形，写出判断依据','规律辨识','图形推理混合题','辅导员岗位定位与主要职责','九大职责归类与任职条件'],
 ['判断推理','图形推理：数量规律与属性','数量和属性的判定','对易混规则整理反例','综合规律','图形推理小测','高校辅导员队伍建设基本要求','对照招聘公告提取资格条件'],
 ['判断推理','定义判断','关键词、主体与范围','拆解定义与选项对应关系','定义辨析','定义判断小测','思想理论教育与价值引领','设计一次主题教育活动'],
 ['判断推理','类比推理与逻辑判断','关系分类与条件推理','练习真假、充分必要条件','论证与削弱加强','判断模块小测','党团和班级建设','整理学生干部经历案例'],
 ['言语理解','选词填空基础','词义辨析与语境','搭配、照应和语义轻重','选词综合','选词填空小测','学风建设与学业指导','构思学业预警案例'],
 ['言语理解','片段阅读与主旨题','中心句与关键词','练习标题、意图及细节题','段落结构','片段阅读小测','学生日常事务管理','梳理日常管理常见流程'],
 ['言语理解','语句表达与排序','衔接线索与逻辑顺序','复盘高频错误类型','言语综合','言语模块小测','心理健康教育职责边界','练习识别、报告与转介思路'],
 ['资料分析','基期、现期与增长量','计算公式与单位','练习读表和快速定位数据','增长量与增长率','增长类小测','网络思想政治教育','设计网络文明教育活动'],
 ['资料分析','比重与平均数','分母识别、比重变化','估算与截位计算','比重平均数综合','比重类小测','校园突发事件应对','梳理报告、联动和后续支持'],
 ['资料分析','倍数与增长率综合','比较大小与合理估算','图表综合阅读','多材料定位','资料分析小测','职业规划与就业指导','构思就业帮扶案例'],
 ['资料分析','综合材料与限时训练','顺序、跳题与取数','复测前期错题','多指标综合','资料模块小测','理论与实践研究','提炼真实学生工作素材'],
 ['数量关系','基础方程与比例','设未知数、列式与检验','和差倍与比例问题','基础应用题','方程比例小测','辅导员工作案例分析入门','案例结构与问题定位'],
 ['数量关系','工程、行程与经济问题','常见关系式与单位','用代入、特值法验证','典型计算题','应用题小测','沟通协调与谈心谈话','练习一次谈话提纲'],
 ['数量关系','概率、排列与组合入门','分类讨论及计数','选择简单题练习','数量模块复查','数量关系小测','学生工作与党建成果','整理经历与可证明材料'],
 ['综合复习','四模块基础总结','检查常用方法和公式','从最弱模块选题补练','混合小测准备','第一阶段综合小测','辅导员基础知识综合复习','回顾九大职责与案例方法']
];
const later={
 '系统学习':[
 ['判断推理','逻辑判断专项'],['资料分析','速算与混合材料'],['言语理解','主旨、意图与选词'],['综应A类','材料阅读与角色任务'],['综应A类','沟通协调与事务处理'],['申论','归纳概括与对策'],['数量关系','基础应用题复测'],['综应A类','公文与活动策划']
 ],
 '专项强化':[['职测综合','混合限时训练'],['综应A类','案例分析与应用文'],['资料分析','限时材料和估算'],['判断推理','易错题复测'],['言语理解','限时阅读'],['申论','归纳与综合分析'],['职测综合','跨模块真题复盘']],
 '秋季招聘':[['职测综合','真题限时训练'],['综应A类','材料处理及写作'],['申论','归纳分析与对策'],['报岗准备','核查公告、资格和材料'],['职测综合','模拟题与弱项复测'],['结构化面试','岗位认知与应急应变']],
 '春季招聘':[['职测综合','真题限时训练'],['综应A类','实际岗位任务与文书'],['报岗准备','按公告核查报考和材料'],['结构化面试','模拟问答与复盘'],['申论','真题主观题练习'],['职测综合','薄弱模块与错题复测']]
};
export function chinaDate(now=new Date()){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(p=>[p.type,p.value]));return parts.year+'-'+parts.month+'-'+parts.day}
export const addDays=(d,n)=>{const x=new Date(d+'T00:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
export const dayDiff=(a,b)=>Math.round((new Date(a+'T00:00:00Z')-new Date(b+'T00:00:00Z'))/86400000);
export const weekOf=date=>Math.floor(dayDiff(date,START)/7);
export const weekStart=w=>addDays(START,w*7);
export const allDays=dayDiff(END,START)+1;
export const lastWeek=weekOf(END);
export const clampDate=d=>d<START?START:d>END?END:d;
export const phaseFor=d=>phases.find(p=>d>=p.start&&d<=p.end);
const task=(date,w,slot,phase,track,module,title,steps,target)=>({date,week:w,slot,phase:phase.name,track,module,title,steps,target,minutes:60});
export function planFor(date){
 if(date<START||date>END)return null;
 const w=weekOf(date),slot=dayDiff(date,weekStart(w)),phase=phaseFor(date);
 const counselor=slot===4||slot===6;
 if(phase.name==='通用基础'){
  const [m,topic,a,b,c,test,ct,cr]=foundation[Math.min(w,foundation.length-1)];
  if(counselor)return slot===4?task(date,w,slot,phase,'辅导员','辅导员理论',ct,['阅读相关基础理论或政策原文 25分钟','整理核心要点和岗位职责 20分钟','用自己的话复述 15分钟'],'输出一页以内笔记'):task(date,w,slot,phase,'辅导员','案例分析',cr,['复习本周理论 15分钟','围绕一个真实或模拟案例写出处理思路 30分钟','核对表述、保存不足 15分钟'],'产出1个案例提纲');
  const specs=[
   [topic,['基础课程或教材 35分钟（长课拆分）','例题 15分钟','记录核心方法 10分钟'],'掌握本节基础方法'],
   [a,['复习昨天知识 10分钟','观看剩余网课或教材 25分钟','练习例题 25分钟'],'完成8—12道基础题'],
   [b,['专项练习 35分钟','检查答案与解析 15分钟','整理错因 10分钟'],'完成约15道题'],
   [c,['专题学习或补课 25分钟','专项练习 25分钟','复盘与记录 10分钟'],'完成约10道题'],
   [test,['限时小测 30分钟','核对答案 15分钟','复盘错题 15分钟'],'建议20题，按实际记录正确率']
  ];
  const s=specs[[0,1,2,3,5].indexOf(slot)];return task(date,w,slot,phase,'事业编 / 公务员',m,s[0],s[1],s[2])
 }
 const phaseWeek=Math.floor(Math.max(0,dayDiff(date,phase.start))/7), [m,topic]=later[phase.name][phaseWeek%later[phase.name].length];
 if(counselor){const themes=['思想政治教育与价值引领','学风与学业指导','学生日常事务管理','心理健康与协同转介','班团建设与学生组织','校园突发事件应对','职业规划和就业指导','网络思政及案例表达'];const theme=themes[phaseWeek%themes.length];return task(date,w,slot,phase,'辅导员',slot===4?'辅导员理论':'案例与面试',slot===4?theme:theme+'：案例复盘',['学习相关职责与材料 20分钟','案例分析或模拟表达 25分钟','记录反馈和改进 15分钟'],'输出1份笔记或案例提纲')}
 const s=[
  [topic+'：知识回顾',['学习重点方法 30分钟','练习典型题或材料 20分钟','记录易错点 10分钟']],
  [topic+'：专项训练',['专项练习 35分钟','对照解析 15分钟','记录问题 10分钟']],
  [topic+'：实践练习',['完成限时题目、案例或材料 35分钟','复盘重点 15分钟','记录不足 10分钟']],
  [topic+'：查漏补缺',['复习错题及笔记 25分钟','复测关键题目 25分钟','总结方法 10分钟']],
  [topic+'：周测与复盘',['限时作答或模拟 30分钟','核对评分和解析 15分钟','更新周考核 15分钟']]
 ][[0,1,2,3,5].indexOf(slot)];
 return task(date,w,slot,phase,'事业编 / 公务员',m,s[0],s[1],['综应A类','申论','报岗准备','结构化面试'].includes(m)?'完成1份材料、作答或岗位筛选记录':'完成专项练习并记录实际结果')
}
export function plansForWeek(w){return Array.from({length:7},(_,i)=>planFor(addDays(weekStart(w),i))).filter(Boolean)}
export function statsFor(plans,records={}){
 const planned=plans.reduce((a,p)=>a+p.minutes,0), tracked=plans.map(p=>records[p.date]).filter(Boolean);
 const done=tracked.filter(r=>r.done).length, mins=tracked.reduce((a,r)=>a+(Number(r.minutes)||0),0);
 const tested=tracked.filter(r=>Number(r.questions)>0), questions=tested.reduce((a,r)=>a+Number(r.questions),0),correct=tested.reduce((a,r)=>a+Number(r.correct||0),0);
 return {planned,total:plans.length,done,mins,questions,correct,accuracy:questions?Math.round(correct/questions*100):null};
}
export function weakModule(plans,records){
 const metrics={};
 for(const p of plans){const r=records[p.date]; if(p.track==='辅导员'||!r||!Number(r.questions))continue; const m=metrics[p.module] ||= {q:0,c:0};m.q+=Number(r.questions);m.c+=Number(r.correct||0)}
 return Object.entries(metrics).filter(([,m])=>m.q>=10).map(([module,m])=>({module,accuracy:Math.round(m.c/m.q*100),questions:m.q})).sort((a,b)=>a.accuracy-b.accuracy)[0]||null
}
