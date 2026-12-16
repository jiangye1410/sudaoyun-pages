(function(){
  var state={role:'student',view:'home'};
  var labels={"home":"首页","workbench":"工作台","mentor":"我的导师","satisfaction":"满意度测评","growth":"成长记录","growthDetail":"成长记录详情","scores":"我的成绩","messages":"消息中心","messageDetail":"消息详情","profile":"我的","personal":"个人信息","settings":"设置","feedback":"意见箱","problem":"问题反馈","password":"修改密码","about":"关于宿导云"};
  var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  var timer;
  function toast(m){var t=$('#toast');t.textContent=m||'操作已提交';t.classList.add('show');clearTimeout(timer);timer=setTimeout(function(){t.classList.remove('show')},1600)}
  function navigate(v){if(!labels[v])return;state.view=v;$$('.view').forEach(function(x){x.classList.toggle('active',x.dataset.view===v)});$$('.nav-item').forEach(function(x){x.classList.toggle('active',x.dataset.nav===v)});$('#crumb').textContent=labels[v];$('#content').scrollTop=0;$('#globalSearch').value=''}
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t.closest('[data-action="back"]')){window.location.href='../index.html';return}
    if(t.closest('[data-action="login"]')){$('#loginView').classList.add('hidden');$('#appView').classList.remove('hidden');navigate('home');return}
    if(t.closest('[data-action="logout"]')){$('#appView').classList.add('hidden');$('#loginView').classList.remove('hidden');return}
    var star=t.closest('.stars .star');if(star){var all=$$('.stars .star'),i=all.indexOf(star);all.forEach(function(s,j){s.classList.toggle('on',j<=i)});return}
    var nav=t.closest('[data-nav]');if(nav){navigate(nav.dataset.nav);return}
    if(t.closest('[data-action="close-modal"]')){$('#modalMask').classList.add('hidden');return}
    if(t.closest('[data-action="toast"]')){toast();$('#modalMask').classList.add('hidden');return}
    if(t.closest('[data-action="toggle-side"]')){$('#sidebar').classList.toggle('collapsed');return}
    if(t.id==='modalMask'){$('#modalMask').classList.add('hidden')}
  });
  document.addEventListener('input',function(e){if(!e.target.classList.contains('search-local'))return;var s=e.target.closest('.panel'),q=e.target.value.trim().toLowerCase();$$('tbody tr',s).forEach(function(r){r.classList.toggle('hidden',q!==''&&r.textContent.toLowerCase().indexOf(q)<0)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){$('#modalMask').classList.add('hidden')}});
})();
