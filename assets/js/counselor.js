(function(){
  var labels={"home":"首页","workbench":"工作台","mentors":"导师管理","mentorDetail":"导师详情","tasks":"任务监控","assessment":"考核管理","evaluation":"评价汇总","warning":"预警处理","search":"学生查询","studentDetail":"学生详情","materials":"材料初审","materialReview":"材料审核详情","messages":"消息中心","messageDetail":"消息详情","profile":"我的","personal":"个人信息","settings":"设置","password":"修改密码","problem":"问题反馈","about":"关于宿导云"};
  var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  var timer;
  function toast(m){var t=$('#toast');t.textContent=m||'操作已提交';t.classList.add('show');clearTimeout(timer);timer=setTimeout(function(){t.classList.remove('show')},1600)}
  var STUDENT_INFO={
    "20260313114":{name:"蒋烨",major:"物联网工程（华为班）",from:"江苏常州",dorm:"18号楼 515 1号床",duty:"团支书、辅导员助理",phone:"15189724802",politics:"共青团员",counselor:"李老师",hobby:"打乒乓球",mentor:"王建国",grades:["86 · 3.6","82 · 3.2","91 · 4.1","78 · 2.8","85 · 3.5"],gpa:"3.64",cum:"3.42",rank:"12 / 38",tag:"家庭经济困难",tagCls:"red"},
    "20260313115":{name:"刘子涵",major:"物联网工程（华为班）",from:"江苏南京",dorm:"18号楼 515 2号床",duty:"学习委员",phone:"15189724803",politics:"共青团员",counselor:"李老师",hobby:"羽毛球",mentor:"王建国",grades:["78 · 2.8","85 · 3.5","88 · 3.8","82 · 3.2","79 · 2.9"],gpa:"3.24",cum:"3.15",rank:"18 / 38",tag:"",tagCls:""},
    "20260313116":{name:"王浩然",major:"物联网工程（华为班）",from:"江苏徐州",dorm:"18号楼 515 3号床",duty:"体育委员",phone:"15189724804",politics:"群众",counselor:"李老师",hobby:"篮球",mentor:"王建国",grades:["90 · 4.0","88 · 3.8","84 · 3.4","75 · 2.5","87 · 3.7"],gpa:"3.68",cum:"3.55",rank:"8 / 38",tag:"",tagCls:""},
    "20260313117":{name:"陈静怡",major:"物联网工程（华为班）",from:"江苏苏州",dorm:"18号楼 515 4号床",duty:"文艺委员",phone:"15189724805",politics:"共青团员",counselor:"李老师",hobby:"绘画",mentor:"王建国",grades:["72 · 2.2","68 · 1.8","80 · 3.0","85 · 3.5","70 · 2.0"],gpa:"2.50",cum:"2.66",rank:"30 / 38",tag:"重点关注",tagCls:"orange"},
    "20260321045":{name:"李明",major:"物联网工程（华为班）",from:"江苏盐城",dorm:"17号楼 302 1号床",duty:"班长",phone:"15189724806",politics:"共青团员",counselor:"李老师",hobby:"足球",mentor:"王建国",grades:["65 · 1.5","70 · 2.0","76 · 2.6","72 · 2.2","68 · 1.8"],gpa:"2.02",cum:"2.31",rank:"35 / 38",tag:"学业困难",tagCls:"orange"},
    "20260322018":{name:"王芳",major:"物联网工程（华为班）",from:"江苏扬州",dorm:"17号楼 305 2号床",duty:"生活委员",phone:"15189724807",politics:"共青团员",counselor:"李老师",hobby:"阅读",mentor:"王建国",grades:["74 · 2.4","76 · 2.6","82 · 3.2","80 · 3.0","73 · 2.3"],gpa:"2.70",cum:"2.84",rank:"26 / 38",tag:"学业困难",tagCls:"orange"}
  };
  function setTxt(s,v){var el=$(s);if(el)el.textContent=v}
  function fillStudent(id){
    var s=STUDENT_INFO[id];if(!s)return;
    setTxt('#sdName',s.name);setTxt('#sdMajor',s.major);setTxt('#sdSid',id);setTxt('#sdFrom',s.from);
    setTxt('#sdDorm',s.dorm);setTxt('#sdDuty',s.duty);setTxt('#sdPhone',s.phone);setTxt('#sdPolitics',s.politics);
    setTxt('#sdCounselor',s.counselor);setTxt('#sdHobby',s.hobby);setTxt('#sdMentor',s.mentor);
    var tag=$('#sdTag');if(tag)tag.innerHTML=s.tag?'<span class="tag '+s.tagCls+'">'+s.tag+'</span>':'';
    for(var i=0;i<5;i++)setTxt('#sdG'+(i+1),s.grades[i]);
    setTxt('#sdGpa',s.gpa);setTxt('#sdCum',s.cum);setTxt('#sdRank',s.rank);
    var img=$('#sdPortrait'),letter=$('#sdLetter');
    if(img)img.classList.toggle('hidden',id!=='20260313114');
    if(letter){letter.classList.toggle('hidden',id==='20260313114');letter.textContent=s.name.charAt(0)}
  }
  function navigate(v){if(!labels[v])return;$$('.view').forEach(function(x){x.classList.toggle('active',x.dataset.view===v)});$$('.nav-item').forEach(function(x){x.classList.toggle('active',x.dataset.nav===v)});$('#crumb').textContent=labels[v];$('#content').scrollTop=0;$('#globalSearch').value=''}
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t.closest('[data-action="back"]')){window.location.href='../index.html';return}
    if(t.closest('[data-action="login"]')){$('#loginView').classList.add('hidden');$('#appView').classList.remove('hidden');navigate('home');return}
    if(t.closest('[data-action="logout"]')){$('#appView').classList.add('hidden');$('#loginView').classList.remove('hidden');return}
    var sd=t.closest('[data-action="student-detail"]');if(sd){fillStudent(sd.dataset.student);navigate('studentDetail');return}
    var rv=t.closest('[data-action="review-material"]');if(rv){var tr=rv.closest('tr'),tds=tr?tr.querySelectorAll('td'):[];function st(i){return tds[i]?tds[i].textContent.trim():''}setTxt('#rvSubmitter',st(0));setTxt('#rvName',st(1));setTxt('#rvTask',st(2));setTxt('#rvDorm',st(3));setTxt('#rvTime',st(4));setTxt('#rvScore',st(5));navigate('materialReview');return}
    var nav=t.closest('[data-nav]');if(nav){navigate(nav.dataset.nav);return}
    if(t.closest('[data-action="toast"]')){toast();return}
    if(t.closest('[data-action="toggle-side"]')){$('#sidebar').classList.toggle('collapsed');return}
    var tab=t.closest('[data-tab]');if(tab){var g=tab.closest('[data-tabgroup]');$$('[data-tab]',g).forEach(function(b){b.classList.toggle('active',b===tab)});$$('[data-tabpanel]',g.parentNode).forEach(function(p){p.classList.toggle('hidden',p.dataset.tabpanel!==tab.dataset.tab)});return}
  });
  document.addEventListener('input',function(e){if(!e.target.classList.contains('search-local'))return;var s=e.target.closest('.panel'),q=e.target.value.trim().toLowerCase();$$('tbody tr',s).forEach(function(r){r.classList.toggle('hidden',q!==''&&r.textContent.toLowerCase().indexOf(q)<0)})});
})();
