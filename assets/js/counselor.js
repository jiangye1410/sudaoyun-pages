(function(){
  var labels={"home":"首页","workbench":"工作台","mentors":"导师管理","mentorDetail":"导师详情","tasks":"任务监控","assessment":"考核管理","evaluation":"评价汇总","warning":"预警处理","search":"搜索结果","messages":"消息中心","messageDetail":"消息详情","profile":"我的","personal":"个人信息","settings":"设置","password":"修改密码","feedback":"意见箱","problem":"问题反馈","about":"关于宿导云"};
  var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  var timer;
  function toast(m){var t=$('#toast');t.textContent=m||'操作已提交';t.classList.add('show');clearTimeout(timer);timer=setTimeout(function(){t.classList.remove('show')},1600)}
  function navigate(v){if(!labels[v])return;$$('.view').forEach(function(x){x.classList.toggle('active',x.dataset.view===v)});$$('.nav-item').forEach(function(x){x.classList.toggle('active',x.dataset.nav===v)});$('#crumb').textContent=labels[v];$('#content').scrollTop=0;$('#globalSearch').value=''}
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t.closest('[data-action="back"]')){window.location.href='../index.html';return}
    if(t.closest('[data-action="login"]')){$('#loginView').classList.add('hidden');$('#appView').classList.remove('hidden');navigate('home');return}
    if(t.closest('[data-action="logout"]')){$('#appView').classList.add('hidden');$('#loginView').classList.remove('hidden');return}
    var nav=t.closest('[data-nav]');if(nav){navigate(nav.dataset.nav);return}
    if(t.closest('[data-action="toast"]')){toast();return}
    if(t.closest('[data-action="toggle-side"]')){$('#sidebar').classList.toggle('collapsed');return}
    var tab=t.closest('[data-tab]');if(tab){var g=tab.closest('[data-tabgroup]');$$('[data-tab]',g).forEach(function(b){b.classList.toggle('active',b===tab)});$$('[data-tabpanel]',g.parentNode).forEach(function(p){p.classList.toggle('hidden',p.dataset.tabpanel!==tab.dataset.tab)});return}
  });
  document.addEventListener('input',function(e){if(!e.target.classList.contains('search-local'))return;var s=e.target.closest('.panel'),q=e.target.value.trim().toLowerCase();$$('tbody tr',s).forEach(function(r){r.classList.toggle('hidden',q!==''&&r.textContent.toLowerCase().indexOf(q)<0)})});
})();
