FT.push(['alk','قفل التطبيق بالرمز','الحماية']);
FT.push(['enc','تشفير النسخ الاحتياطية','الحماية']);
FT.push(['mor','ملخص الصباح','التقارير']);
FT.push(['stm','كشف حساب الزبون','الزبائن']);
MR.push('alk','enc','stm');
var LKT=60000;
function alkNeed(){return on('alk')&&!!S.alp}
function alkShow(){if(!alkNeed())return;var o=$('alo');
if(!o){o=document.createElement('div');o.id='alo';
o.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;background:#1e3a8a;color:#fff;z-index:95;padding:30px;text-align:center';
document.body.appendChild(o)}
o.innerHTML='<h2>alhasib</h2><p>أدخل رمز القفل</p><input id="alv" type="password" inputmode="numeric" placeholder="الرمز"><button class="b" onclick="alkGo()">فتح</button>';
o.style.display='block'}
function alkGo(){if(hsh($('alv').value)===S.alp){$('alo').style.display='none';lastOut=0}else{alert('الرمز غير صحيح')}}
var lastOut=0;
document.addEventListener('visibilitychange',function(){
if(document.hidden){lastOut=Date.now()}
else{if(alkNeed()&&lastOut>0&&Date.now()-lastOut>LKT)alkShow()}});
MODS.alk=function(){return'<div class="card"><b>قفل التطبيق</b><br>الحالة: '+(S.alp?'مفعّل':'غير محدد')+'<br><small>يُطلب الرمز عند فتح التطبيق وبعد دقيقة في الخلفية</small><br><button class="b" onclick="alkSet()">تحديد أو تغيير الرمز</button> <button class="b r" onclick="alkOff()">إلغاء الرمز</button></div>'};
function alkSet(){ask('رمز القفل',[{k:'p',l:'الرمز الجديد',t:'password'},{k:'q',l:'تأكيد الرمز',t:'password'}],function(v){
if(v.p===''){alert('اكتب رمزا');return}
if(v.p!==v.q){alert('الرمزان مختلفان');return}
S.alp=hsh(v.p);sv();rl();alert('تم حفظ الرمز')})}
function alkOff(){if(!S.alp)return;ask('أدخل الرمز الحالي',[{k:'p',l:'الرمز',t:'password'}],function(v){
if(hsh(v.p)===S.alp){S.alp='';sv();rl()}else{alert('الرمز غير صحيح')}})}
if(alkNeed())alkShow();
