(function(){
  var state={role:'admin',view:'dashboard'};
  var labels={dashboard:'数据总览',users:'用户管理',roles:'角色权限',org:'组织架构',tasks:'任务管理',materials:'材料终审',evaluation:'满意度测评汇总',assessment:'考核管理',warning:'预警中心',notice:'消息公告',feedback:'意见反馈',settings:'系统设置',logs:'操作日志',about:'关于宿导云',dormbuild:'宿舍楼管理',classmgr:'班级管理',questionnaire:'问卷管理',backup:'数据备份',approval:'审批流程',studentDetail:'学生详情',academyEval:'学院评价',materialReview:'材料终审详情'};
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var toastTimer;
  function toast(msg){var t=$('#toast');t.textContent=msg||'操作已提交';t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('show')},1800)}

  function navigate(view){
    if(!labels[view])return;
    state.view=view;
    $$('.view').forEach(function(v){v.classList.toggle('active',v.dataset.view===view)});
    $$('.nav-item').forEach(function(n){n.classList.toggle('active',n.dataset.nav===view)});
    $('#crumb').textContent=labels[view];
    $('#content').scrollTop=0;
    $('#globalSearch').value='';
  }

  function openModal(kind,row){
    var title='详情',body='';
    var cells=row?$$('td',row).map(function(td){return td.textContent.trim()}):[];
    if(kind==='user'){
      title='新增账号';
      body='<div class="field"><label>姓名</label><input class="input" placeholder="请输入姓名"></div><div class="field"><label>账号</label><input class="input" placeholder="请输入工号或学号"></div><div class="field"><label>身份</label><select class="input"><option>宿舍导师</option><option>学生</option><option>辅导员</option><option>管理员</option></select></div><div class="field"><label>所属单位</label><input class="input" placeholder="请输入所属单位"></div>';
    }else if(kind==='task'){
      title='新建任务';
      body='<div class="field"><label>任务名称</label><input class="input" placeholder="请输入任务名称"></div><div class="field"><label>任务类型</label><select class="input"><option>走访任务</option><option>谈心谈话</option><option>育人活动</option></select></div><div class="field"><label>发布范围</label><select class="input"><option>全院 18 班</option><option>一年级 6 班</option><option>二年级 6 班</option></select></div><div class="field"><label>截止日期</label><input class="input" value="12-31"></div>';
    }else if(kind==='warn'){
      title='处理预警';
      body='<div class="modal-detail"><b>预警对象：</b>孙浩然，材料驳回率偏高<br><b>等级：</b>预警<br><b>触发时间：</b>12-03 14:40</div><div class="field" style="margin-top:var(--sp-4)"><label>处理意见</label><input class="input" placeholder="请输入处理意见"></div><div class="field"><label>处理结果</label><select class="input"><option>转交辅导员</option><option>约谈导师</option><option>关闭预警</option></select></div>';
    }else if(kind==='notice'){
      title='发布公告';
      body='<div class="field"><label>标题</label><input class="input" placeholder="请输入公告标题"></div><div class="field"><label>接收范围</label><select class="input"><option>全院</option><option>宿舍导师</option><option>全体学生</option><option>辅导员</option></select></div><div class="field"><label>正文</label><input class="input" placeholder="请输入公告正文"></div>';
    }else if(kind==='assess'){
      title='生成考核';
      body='<div class="field"><label>考核学期</label><input class="input" value="2026-2027 学年第一学期"></div>';
    }else if(kind==='import'){
      title='导入数据';
      body='<div class="field"><label>数据类型</label><select class="input"><option>学生信息</option><option>宿舍成员</option><option>导师与辅导员</option></select></div><div class="field"><label>文件</label><input class="input" type="file"></div>';
    }else if(kind==='survey'){
      title='测评详情';
      body='<div class="modal-detail"><b>学号：</b>'+(cells[0]||'20260313114')+'<br><b>姓名：</b>'+(cells[1]||'蒋烨')+'<br><b>评价导师：</b>'+(cells[2]||'王建国')+'<br><b>导师态度：</b>'+(cells[3]||'5')+' 星<br><b>走访频次：</b>'+(cells[4]||'5')+' 星<br><b>沟通效果：</b>'+(cells[5]||'4')+' 星<br><b>问题响应：</b>'+(cells[6]||'5')+' 星</div>';
    }else if(kind==='detail'&&state.view==='materials'&&cells.length){
      title='材料记录';
      body='<div class="modal-detail"><b>提交人：</b>'+cells[0]+'<br><b>材料名称：</b>'+cells[1]+'<br><b>关联任务：</b>'+cells[2]+'<br><b>宿舍：</b>'+(cells[3]||'无')+'<br><b>提交时间：</b>'+cells[4]+'<br><b>质量评分：</b>'+cells[5]+'</div>';
    }else{
      title='详情';
      body='<div class="modal-detail"><b>记录编号：</b>2026-12-0601<br><b>所属模块：</b>'+labels[state.view]+'<br><b>当前状态：</b>正常<br><b>更新时间：</b>12-06 15:20</div>';
    }
    $('#modalTitle').textContent=title;
    $('#modalBody').innerHTML=body;
    $('#modalMask').classList.remove('hidden');
  }
  function closeModal(){$('#modalMask').classList.add('hidden')}

  document.addEventListener('click',function(e){
    var t=e.target;
    if(t.closest('[data-action="back"]')){window.location.href='../index.html';return}
    if(t.closest('[data-action="login"]')){$('#loginView').classList.add('hidden');$('#appView').classList.remove('hidden');navigate('dashboard');return}
    if(t.closest('[data-action="logout"]')){$('#appView').classList.add('hidden');$('#loginView').classList.remove('hidden');closeModal();return}
        var rv=t.closest('[data-action="review-material"]');if(rv){var tr=rv.closest('tr'),tds=tr?tr.querySelectorAll('td'):[];function st(i){return tds[i]?tds[i].textContent.trim():''}var q=s=>document.querySelector(s);if(q('#rvSubmitter'))q('#rvSubmitter').textContent=st(0);if(q('#rvName'))q('#rvName').textContent=st(1);if(q('#rvTask'))q('#rvTask').textContent=st(2);if(q('#rvDorm'))q('#rvDorm').textContent=st(3);if(q('#rvTime'))q('#rvTime').textContent=st(4);if(q('#rvScore'))q('#rvScore').textContent=st(5);navigate('materialReview');return}
    var sd=t.closest('[data-action="student-detail"]');if(sd){navigate('studentDetail');return}
    var ae=t.closest('[data-action="academy-eval"]');if(ae){var tr=ae.closest('tr'),tds=tr?tr.querySelectorAll('td'):[];function gt(i){return tds[i]?tds[i].textContent.trim():''}var q=x=>document.querySelector(x);if(q('#aeName'))q('#aeName').textContent=gt(0);if(q('#aeTotal'))q('#aeTotal').textContent=gt(5);navigate('academyEval');return}
    var nav=t.closest('[data-nav]');if(nav){navigate(nav.dataset.nav);return}
    var modal=t.closest('[data-modal]');if(modal){openModal(modal.dataset.modal,t.closest('tr'));return}
    if(t.closest('[data-action="close-modal"]')){closeModal();return}
    if(t.closest('[data-action="toggle-side"]')){$('#sidebar').classList.toggle('collapsed');return}
    if(t.closest('[data-action="noti"]')){$('#notiMenu').classList.toggle('hidden');return}
    if(t.closest('[data-action="toast"]')){toast();closeModal();return}
    if(t.closest('[data-action="export"]')){toast('简报已生成');return}
    var tab=t.closest('[data-tab]');
    if(tab){
      var group=tab.closest('[data-tabgroup]');
      $$('[data-tab]',group).forEach(function(b){b.classList.toggle('active',b===tab)});
      $$('[data-tabpanel]',group.parentNode).forEach(function(p){p.classList.toggle('hidden',p.dataset.tabpanel!==tab.dataset.tab)});
      return;
    }
    var rs=t.closest('[data-role-select]');
    if(rs){$$('[data-role-select]').forEach(function(n){n.classList.toggle('active',n===rs)});$('#roleTitle').textContent=rs.textContent.trim().split(' ')[0]+' · 权限设置';return}
    var tree=t.closest('[data-tree]');
    if(tree){var kids=tree.nextElementSibling;if(kids&&kids.hasAttribute('data-tree-children'))kids.classList.toggle('hidden');return}
    var treeNode=t.closest('.tree-node');
    if(treeNode&&treeNode.closest('[data-view="org"]')){$$('[data-view="org"] .tree-node').forEach(function(n){n.classList.remove('active')});treeNode.classList.add('active');if(treeNode.dataset.class){$('#orgClassTitle').textContent=treeNode.dataset.class+' 宿舍分布';}return}
    var nt=t.closest('[data-notice]');
    if(nt){
      $$('[data-notice]').forEach(function(b){b.classList.toggle('active',b===nt)});
      var map={
        '1':['关于 12 月宿舍安全走访工作安排','发布人：系统管理员，范围：全院，时间：12-06 09:30','请各位宿舍导师于 12 月 31 日前完成所带宿舍的安全走访，并在平台上传走访记录与现场材料。走访重点包括用电安全、消防通道与宿舍卫生。辅导员可按班级查看完成情况。'],
        '2':['本学期导师考核材料提交提醒','发布人：院办管理员，范围：宿舍导师，时间：12-05 16:00','请各位导师于 12 月 20 日前核对本人考核材料，如有缺失请及时补充。考核结果将于学期结束后统一发布。'],
        '3':['学生满意度测评截止时间通知','发布人：系统管理员，范围：全体学生，时间：12-04 10:20','本学期满意度测评截止时间为 12 月 31 日，尚未提交的同学请登录学生端完成评价。'],
        '4':['宿舍调整结果公示','发布人：学生工作办公室，范围：全院，时间：12-02 14:45','本次宿舍调整结果已在平台公示，请相关同学登录学生端查看本人宿舍信息。'],
        '5':['平台功能更新说明','发布人：系统管理员，范围：全体用户，时间：11-28 08:00','本次更新优化了材料上传、消息通知与考核导出功能。']
      };
      var d=map[nt.dataset.notice];
      $('#noticeTitle').textContent=d[0];$('#noticeMeta').textContent=d[1];$('#noticeText').textContent=d[2];
      return;
    }
    if(t.id==='modalMask'){closeModal();return}
  });

  document.addEventListener('input',function(e){
    if(!e.target.classList.contains('search-local'))return;
    var scope=e.target.closest('[data-tabpanel]')||e.target.closest('.panel');
    var q=e.target.value.trim().toLowerCase();
    $$('tbody tr',scope).forEach(function(row){row.classList.toggle('hidden',q!==''&&row.textContent.toLowerCase().indexOf(q)<0)});
  });

  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){closeModal();$('#notiMenu').classList.add('hidden')}
  });
})();
