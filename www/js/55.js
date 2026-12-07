function needAdm(cb){if(!S.ah){alert('حدد كلمة المدير أولا من الإعدادات');return}
ask('كلمة مرور المدير',[{k:'p',l:'الكلمة',t:'password'}],function(v){if(hsh(v.p)===S.ah)cb();else alert('كلمة المدير غير صحيحة')})}
function resetAll(){needAdm(function(){
if(!confirm('سيتم مسح كل المبيعات والمواد والأرصدة والزبائن. لا رجعة في ذلك. متابعة؟'))return;
ask('تأكيد نهائي: اكتب كلمة مسح',[{k:'t',l:'اكتب: مسح'}],function(v){
if(v.t.trim()!=='مسح'){alert('لم يتم المسح');return}
var K={ah:S.ah,us:S.us,lk:S.lk,tg:S.tg,chat:S.chat,mail:S.mail,pin:S.pin,ft:S.ft};
var N=ld();try{localStorage.removeItem('alh')}catch(x){}
var B=ld();Object.keys(K).forEach(function(k){if(K[k]!==undefined)B[k]=K[k]});
S=B;sv();rl();alert('تمت التهيئة')})})}
function audClr(){needAdm(function(){S.al=[];sv();rl()})}
var oldSetR=setV;
setV=function(){var h=oldSetR();return h+(isAdm()||!S.ah?'<div class="card"><b>التهيئة</b><br><small>تصفير كل البيانات مع بقاء الترخيص والمستخدمين والإعدادات</small><br><button class="b r" onclick="resetAll()">تهيئة البرنامج</button></div>':'')};
V.st=setV;
