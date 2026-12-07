function bkText(cb){var t=B();if(!encOn()){cb(t);return}
encTxt(t,encPw()).then(cb).catch(function(){cb(t)})}
tgS=function(q){if(S.tmode){if(!q)alert('الإرسال متوقف في وضع التدريب');return}
if(!S.tg){if(!q)alert('احفظ التوكن ومعرف المحادثة أولا');return}
if(!S.chat){if(!q)alert('احفظ التوكن ومعرف المحادثة أولا');return}
bkText(function(txt){var u='https://api.telegram.org/bot'+S.tg+'/',fd=new FormData(),d=new Date();
fd.append('chat_id',S.chat);
fd.append('document',new Blob([txt],{type:'application/json'}),'alhasib-'+td()+'-'+d.getHours()+'h'+d.getMinutes()+'.json');
fetch(u+'sendDocument',{method:'POST',body:fd}).then(function(r){return r.json()}).then(function(j){
if(j.ok){S.lb=td();S.lbt=Date.now();sv();
var p=new FormData();p.append('chat_id',S.chat);p.append('message_id',j.result.message_id);p.append('disable_notification','true');
fetch(u+'pinChatMessage',{method:'POST',body:p});
if(!q)alert('تم الإرسال')}else{if(!q)alert('فشل: '+j.description)}}).catch(function(){if(!q)alert('تعذر الاتصال')})})};
function badBk(o){if(!o)return true;if(!Array.isArray(o.items))return true;if(!Array.isArray(o.inv))return true;if(!Array.isArray(o.cus))return true;return false}
function applyBk(t){var o;try{o=JSON.parse(t)}catch(x){alert('الملف تالف');return}
if(o.alhenc){ask('النسخة مشفرة. أدخل كلمة السر',[{k:'p',l:'الكلمة',t:'password'}],function(v){
decTxt(o,v.p).then(function(pt){applyBk(pt)}).catch(function(){alert('كلمة السر خاطئة أو الملف تالف')})});return}
if(badBk(o)){alert('النسخة غير صالحة ولن تُستبدل بياناتك');return}
if(!confirm('نسخة بتاريخ مختلف قد تمسح بياناتك الحالية. عدد الفواتير فيها: '+o.inv.length+'. متابعة؟'))return;
o.tg=S.tg;o.chat=S.chat;S=o;sv();rl();alert('تمت الاستعادة')}
rsFile=function(inp){var fl=inp.files[0];if(!fl)return;var rd=new FileReader();rd.onload=function(){applyBk(String(rd.result))};rd.readAsText(fl)};
bkFile=function(){bkText(function(txt){fileOut('alhasib-'+td()+'.json',txt,'application/json')})};
