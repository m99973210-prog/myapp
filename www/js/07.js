function tgS(q){if(!S.tg||!S.chat){if(!q)alert('احفظ التوكن ومعرف المحادثة أولا');return}
var fd=new FormData();fd.append('chat_id',S.chat);
var d=new Date(),nm='alhasib-'+td()+'-'+d.getHours()+'h'+d.getMinutes()+'.json';
fd.append('document',new Blob([B()],{type:'application/json'}),nm);
fetch('https://api.telegram.org/bot'+S.tg+'/sendDocument',{method:'POST',body:fd}).then(function(r){return r.json()}).then(function(j){
if(j.ok){S.lb=td();S.lbt=Date.now();sv();if(!q)alert('تم الإرسال')}else if(!q)alert('فشل: '+j.description)}).catch(function(){if(!q)alert('تعذر الاتصال')})}
function autoBk(){if(!S.tg||!S.chat)return;if(Date.now()-nz(S.lbt)>=10800000)tgS(1)}
autoBk();setInterval(autoBk,600000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)autoBk()});
