(function(){
  var state={role:'teacher',view:'home'};
  var labels={"home":"首页","dorms":"我的宿舍","dormDetail":"宿舍详情","students":"学生查询","studentDetail":"学生详情","tasks":"任务中心","upload":"材料上传","traces":"我的留痕","traceDetail":"留痕详情","satisfaction":"满意度评价","assessment":"我的考核","messages":"消息中心","messageDetail":"消息详情","settings":"设置","feedback":"问题反馈","feedbackForm":"写反馈","selfEval":"导师自评","about":"关于宿导云"};
  var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  var timer;
  function toast(m){var t=$('#toast');t.textContent=m||'操作已提交';t.classList.add('show');clearTimeout(timer);timer=setTimeout(function(){t.classList.remove('show')},1600)}
  function navigate(v){if(!labels[v])return;state.view=v;$$('.view').forEach(function(x){x.classList.toggle('active',x.dataset.view===v)});$$('.nav-item').forEach(function(x){x.classList.toggle('active',x.dataset.nav===v)});$('#crumb').textContent=labels[v];$('#content').scrollTop=0;$('#globalSearch').value=''}
  var STUDENTS={
    "20260313114":{name:"蒋烨",major:"物联网工程（华为班）",from:"江苏常州",dorm:"18号楼 515 1号床",tag:"家庭经济困难",tagCls:"red",duty:"团支书、辅导员助理",phone:"15189724802",politics:"共青团员",counselor:"李老师",hobby:"打乒乓球",mentor:"王建国",photo:true,grades:["86 · 3.6","82 · 3.2","91 · 4.1","78 · 2.8","85 · 3.5"],gpa:"3.64",cum:"3.42",rank:"12 / 38"},
    "20260313115":{name:"刘子涵",major:"物联网工程（华为班）",from:"江苏南京",dorm:"18号楼 515 2号床",tag:"",tagCls:"",duty:"学习委员",phone:"15189724803",politics:"共青团员",counselor:"李老师",hobby:"羽毛球",mentor:"王建国",photo:false,grades:["78 · 2.8","85 · 3.5","88 · 3.8","82 · 3.2","79 · 2.9"],gpa:"3.24",cum:"3.15",rank:"18 / 38"},
    "20260313116":{name:"王浩然",major:"物联网工程（华为班）",from:"江苏徐州",dorm:"18号楼 515 3号床",tag:"",tagCls:"",duty:"体育委员",phone:"15189724804",politics:"群众",counselor:"李老师",hobby:"篮球",mentor:"王建国",photo:false,grades:["90 · 4.0","88 · 3.8","84 · 3.4","75 · 2.5","87 · 3.7"],gpa:"3.68",cum:"3.55",rank:"8 / 38"},
    "20260313117":{name:"陈静怡",major:"物联网工程（华为班）",from:"江苏苏州",dorm:"18号楼 515 4号床",tag:"重点关注",tagCls:"orange",duty:"文艺委员",phone:"15189724805",politics:"共青团员",counselor:"李老师",hobby:"绘画",mentor:"王建国",photo:false,grades:["72 · 2.2","68 · 1.8","80 · 3.0","85 · 3.5","70 · 2.0"],gpa:"2.50",cum:"2.66",rank:"30 / 38"},
    "20260321045":{name:"李明",major:"物联网工程（华为班）",from:"江苏盐城",dorm:"17号楼 302 1号床",tag:"学业困难",tagCls:"orange",duty:"班长",phone:"15189724806",politics:"共青团员",counselor:"李老师",hobby:"足球",mentor:"王建国",photo:false,grades:["65 · 1.5","70 · 2.0","76 · 2.6","72 · 2.2","68 · 1.8"],gpa:"2.02",cum:"2.31",rank:"35 / 38"},
    "20260322018":{name:"王芳",major:"物联网工程（华为班）",from:"江苏扬州",dorm:"17号楼 305 2号床",tag:"学业困难",tagCls:"orange",duty:"生活委员",phone:"15189724807",politics:"共青团员",counselor:"李老师",hobby:"阅读",mentor:"王建国",photo:false,grades:["74 · 2.4","76 · 2.6","82 · 3.2","80 · 3.0","73 · 2.3"],gpa:"2.70",cum:"2.84",rank:"26 / 38"}
  };
  function fillStudent(id){
    var s=STUDENTS[id];if(!s)return;
    $('#sdName').textContent=s.name;$('#sdMajor').textContent=s.major;$('#sdSid').textContent=id;
    $('#sdFrom').textContent=s.from;$('#sdDorm').textContent=s.dorm;
    $('#sdTag').innerHTML=s.tag?'<span class="tag '+s.tagCls+'">'+s.tag+'</span>':'';
    $('#sdDuty').textContent=s.duty;$('#sdPhone').textContent=s.phone;$('#sdPolitics').textContent=s.politics;
    $('#sdCounselor').textContent=s.counselor;$('#sdHobby').textContent=s.hobby;$('#sdMentor').textContent=s.mentor;
    for(var i=0;i<5;i++){$('#sdG'+(i+1)).textContent=s.grades[i]}
    $('#sdGpa').textContent=s.gpa;$('#sdCum').textContent=s.cum;$('#sdRank').textContent=s.rank;
    var img=$('#sdPortrait'),letter=$('#sdLetter');
    if(s.photo){img.classList.remove('hidden');letter.classList.add('hidden')}
    else{img.classList.add('hidden');letter.classList.remove('hidden');letter.textContent=s.name.charAt(0)}
  }
  function openModal(){ $('#modalTitle').textContent='详情';$('#modalBody').innerHTML='<div class="modal-detail"><b>记录编号：</b>2026-12-0601<br><b>当前状态：</b>正常<br><b>更新时间：</b>12-06 15:20</div>';$('#modalMask').classList.remove('hidden') }
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t.closest('[data-action="back"]')){window.location.href='../index.html';return}
    if(t.closest('[data-action="login"]')){$('#loginView').classList.add('hidden');$('#appView').classList.remove('hidden');navigate('home');return}
    if(t.closest('[data-action="logout"]')){$('#appView').classList.add('hidden');$('#loginView').classList.remove('hidden');return}
    var sdBtn=t.closest('[data-action="student-detail"]');if(sdBtn){fillStudent(sdBtn.dataset.student);navigate('studentDetail');return}
    var nav=t.closest('[data-nav]');if(nav){navigate(nav.dataset.nav);return}
    if(t.closest('[data-modal]')){openModal();return}
    if(t.closest('[data-action="close-modal"]')){$('#modalMask').classList.add('hidden');return}
    if(t.closest('[data-action="toast"]')){toast();$('#modalMask').classList.add('hidden');return}
    if(t.closest('[data-action="toggle-side"]')){$('#sidebar').classList.toggle('collapsed');return}
    var chip=t.closest('.chip');if(chip){$$('.chip',chip.parentNode).forEach(function(c){c.classList.toggle('active',c===chip)});return}
    var star=t.closest('.rating span');if(star){var all=$$('.rating span'),i=all.indexOf(star);all.forEach(function(s,j){s.classList.toggle('on',j<=i)});return}
    var tab=t.closest('[data-tab]');if(tab){var g=tab.closest('[data-tabgroup]');$$('[data-tab]',g).forEach(function(b){b.classList.toggle('active',b===tab)});$$('[data-tabpanel]',g.parentNode).forEach(function(p){p.classList.toggle('hidden',p.dataset.tabpanel!==tab.dataset.tab)});return}
    if(t.id==='modalMask'){$('#modalMask').classList.add('hidden')}
  });
  document.addEventListener('input',function(e){if(!e.target.classList.contains('search-local'))return;var s=e.target.closest('.panel'),q=e.target.value.trim().toLowerCase();$$('tbody tr',s).forEach(function(r){r.classList.toggle('hidden',q!==''&&r.textContent.toLowerCase().indexOf(q)<0)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){$('#modalMask').classList.add('hidden')}});
})();
