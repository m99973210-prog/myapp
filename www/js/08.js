function tgS(q){if(!S.tg){if(!q)alert('احفظ التوكن ومعرف المحادثة أولا');return}
if(!S.chat){if(!q)alert('احفظ التوكن ومعرف المحادثة أولا');return}
var u='https://api.telegram.org/bot'+S.tg+'/';
var fd=new FormData();fd.append('chat_id',S.chat);
var d=new Date(),nm='alhasib-'+td()+'-'+d.getHours()+'h'+d.getMinutes()+'.json';
fd.append('document',new Blob([B()],{type:'application/json'}),nm);
fetch(u+'sendDocument',{method:'POST',body:fd}).then(function(r){return r.json()}).then(function(j){
if(j.ok){S.lb=td();S.lbt=Date.now();sv();
var p=new FormData();p.append('chat_id',S.chat);p.append('message_id',j.result.message_id);p.append('disable_notification','true');
fetch(u+'pinChatMessage',{method:'POST',body:p});
if(!q)alert('تم الإرسال')}else{if(!q)alert('فشل: '+j.description)}}).catch(function(){if(!q)alert('تعذر الاتصال')})}
function rstTg(){if(!S.tg){alert('اكتب التوكن ومعرف المحادثة في الإعدادات واحفظهما أولا');return}
if(!S.chat){alert('اكتب التوكن ومعرف المحادثة في الإعدادات واحفظهما أولا');return}
var u='https://api.telegram.org/bot'+S.tg+'/';
fetch(u+'getChat?chat_id='+encodeURIComponent(S.chat)).then(function(r){return r.json()}).then(function(j){
var pm=j.ok?j.result.pinned_message:null;
if(!pm){alert('لا توجد نسخة مثبتة في المحادثة');return}
if(!pm.document){alert('الرسالة المثبتة ليست نسخة');return}
return fetch(u+'getFile?file_id='+pm.document.file_id).then(function(r){return r.json()}).then(function(g){
if(!g.ok){alert('تعذر جلب الملف');return}
return fetch('https://api.telegram.org/file/bot'+S.tg+'/'+g.result.file_path).then(function(r){return r.text()}).then(function(t){
var o=JSON.parse(t);if(!o.items){alert('النسخة غير صالحة');return}
if(confirm('سيتم استبدال كل بيانات البرنامج بآخر نسخة. متابعة؟')){o.tg=S.tg;o.chat=S.chat;S=o;sv();rl();alert('تمت الاستعادة')}})})}).catch(function(er){alert('فشل: '+er.message)})}
var oldSetV2=setV;
setV=function(){return oldSetV2()+'<div class="card"><button class="b r" onclick="rstTg()">استعادة آخر نسخة من تيليجرام</button></div>'};
V.st=setV;
rl();
