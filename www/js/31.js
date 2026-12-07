MODS.rf=function(){var h='<div class="card"><b>كوبونات الإحالة</b><br>مكافأة كل طرف: <b>'+nz(S.rfv)+'</b><br><button class="b" onclick="rfV()">تحديد القيمة</button> <button class="b g" onclick="rfU()">استخدام كود</button></div>';
h+='<div class="card"><b>الزبائن</b>'+lst(S.cus,function(c){var i=S.cus.indexOf(c);
return'<div class="it"><b>'+e(c.n)+'</b> رصيد '+f(nz(c.pts))+'<br><button class="b" onclick="rfN('+i+')">كود إحالة</button> <button class="b g" onclick="ptU('+i+')">صرف الرصيد</button></div>'})+'</div>';
return h};
function rfV(){ask('قيمة المكافأة',[{k:'r',l:'المبلغ لكل من الطرفين',t:'number',v:nz(S.rfv)}],function(v){S.rfv=v.r;sv();rl()})}
function rfN(i){var c=S.cus[i];if(!S.rf)S.rf=[];
var r=S.rf.filter(function(q){return q.o==c.n})[0];
if(!r){r={c:'R'+String(Math.floor(Math.random()*900000)+100000),o:c.n};S.rf.push(r);sv()}
bc(r.c,'إحالة '+c.n)}
function rfU(){ask('استخدام كود إحالة',[{k:'c',l:'الكود'},{k:'f',l:'اسم الصديق صاحب الطلب'}],function(v){
if(nz(S.rfv)<=0){alert('حدد قيمة المكافأة أولا');return}
var r=(S.rf?S.rf:[]).filter(function(q){return q.c==v.c.trim().toUpperCase()})[0];
if(!r){alert('الكود غير موجود');return}
var fr=v.f.trim();if(fr===''){return}
if(fr==r.o){alert('لا يمكن استخدام كودك الخاص');return}
if(!S.rfu)S.rfu=[];
if(S.rfu.indexOf(fr)>=0){alert('هذا الزبون استخدم كود إحالة سابقا');return}
var ow=S.cus.filter(function(q){return q.n==r.o})[0];
var fc=S.cus.filter(function(q){return q.n==fr})[0];
if(!fc){fc={n:fr,ph:'',bal:0};S.cus.push(fc)}
if(ow){ow.pts=f(nz(ow.pts)+S.rfv)}
fc.pts=f(nz(fc.pts)+S.rfv);
S.rfu.push(fr);sv();rl();alert('تمت إضافة '+S.rfv+' لرصيد '+r.o+' و'+fr)})}
rl();
