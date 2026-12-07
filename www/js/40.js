FT.push(['sav','عبارة التوفير على الفاتورة','البيع']);
FT.push(['cont','المسح المتواصل بالكاميرا','البيع']);
FT.push(['pin','رمز المدير للبيع بأقل من الكلفة','الحماية']);
FT.push(['aud','سجل العمليات الحساسة','الحماية']);
FT.push(['bin','موقع المادة في المستودع','أدوات']);
FT.push(['tsk','مهام وتذكيرات','أدوات']);
MR.push('pin','aud','tsk');
var oldShowSv=showInv;
showInv=function(k){oldShowSv(k);if(!on('sav'))return;
var v=S.inv[k],mb=document.querySelector('#md .mb');
if(!v)return;if(!mb)return;
if(v.t=='s'&&nz(v.disc)>0)mb.insertAdjacentHTML('beforeend','<div style="text-align:center;margin-top:8px"><b>مبارك! لقد وفرت اليوم '+f(v.disc)+' بفضل عروضنا</b></div>')};
function pinSet(){ask('رمز المدير',[{k:'c',l:'الرمز الجديد (فارغ للإلغاء)',t:'password'}],function(v){S.pin=v.c.trim();sv();rl()})}
MODS.pin=function(){return'<div class="card"><b>رمز المدير</b><br><small>يُطلب عند بيع مادة بسعر أقل من كلفتها</small><br>الحالة: '+(S.pin?'مفعّل':'غير محدد')+'<br><button class="b" onclick="pinSet()">تحديد أو تغيير الرمز</button></div>'};
var oldAddS5=addS;
addS=function(){if(on('pin')&&S.pin){
var x=S.items[$('ss').value],p=nz($('sp').value);
if(x&&p<ec(x)){
ask('بيع بأقل من الكلفة. أدخل رمز المدير',[{k:'c',l:'الرمز',t:'password'}],function(v){
if(v.c===S.pin){logA('بيع بأقل من الكلفة: '+x.n+' بسعر '+p);oldAddS5()}else{alert('الرمز غير صحيح')}});
return}}
oldAddS5()};
