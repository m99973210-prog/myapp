MODS.sp=function(){return'<div class="card"><b>التالف والتبرعات</b><br><button class="b" onclick="spN()">تسجيل تالف أو تبرع</button>'+lst(S.sp?S.sp:[],function(x){return'<div class="item"><span>'+(x.k=='t'?'تالف':'تبرع')+': '+e(x.n)+' ×'+x.q+' <small>'+x.d+'</small></span><b>'+x.cost+'</b></div>'})+'</div>'};
function spN(){if(!S.items.length){alert('لا توجد مواد');return}
ask('تالف أو تبرع',[{k:'i',l:'المادة',o:opts(S.items)},{k:'q',l:'الكمية',t:'number'},{k:'k',l:'النوع',o:[['t','تالف'],['d','تبرع']]}],function(v){
var x=S.items[v.i];if(!x||v.q<=0||v.q>x.q){alert('كمية غير صحيحة');return}
x.q=f(x.q-v.q);if(!S.sp)S.sp=[];S.sp.unshift({d:td(),n:x.n,q:v.q,k:v.k,cost:f(ec(x)*v.q)});sv();rl()})}
MODS.fx=function(){return'<div class="card"><b>تعديل الأسعار بنسبة</b><br><small>يرفع أو يخفض كلفة وسعر كل المواد (مثلا عند تغير الصرف)</small><br><button class="b" onclick="fxA()">تطبيق نسبة</button></div>'};
function fxA(){ask('تعديل الأسعار',[{k:'r',l:'النسبة % (سالب للتخفيض)',t:'number'}],function(v){if(v.r===0)return;
if(!confirm('تعديل أسعار كل المواد بنسبة '+v.r+'%؟'))return;S.items.forEach(function(x){x.c=f(x.c*(1+v.r/100));x.pr=f(x.pr*(1+v.r/100))});sv();rl()})}
MODS.sim=function(){return'<div class="card"><b>محاكي الأرباح</b><br><small>بناء على أرقام هذا الشهر</small><br><button class="b" onclick="smR()">جرّب سيناريو</button></div>'};
function smR(){var m=monStat(mk());ask('سيناريو',[{k:'dm',l:'تغيير هامش الربح (نقطة مئوية، مثلا -2)',t:'number'},{k:'ds',l:'تغيير المبيعات %',t:'number'}],function(v){
var gm=m.sales>0?m.pf/m.sales:0,ns=m.sales*(1+v.ds/100),np=ns*(gm+v.dm/100),net=f(np-m.ex-m.fx);
M('<h3>النتيجة</h3>'+row('صافي الربح الحالي',m.net)+row('المبيعات المتوقعة',f(ns))+row('الربح الإجمالي المتوقع',f(np))+row('الصافي المتوقع',net)+'<button class="b g" onclick="cl()">إغلاق</button>')})}
rl();
