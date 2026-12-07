MODS.pts=function(){var h='<div class="card"><b>نقاط الزبائن (كاش باك)</b><br>النسبة الحالية: '+nz(S.pcr)+'%<br><button class="b" onclick="ptR()">تحديد النسبة</button>';
h+=lst(S.cus.filter(function(c){return nz(c.pts)>0}),function(c){var i=S.cus.indexOf(c);return'<div class="item"><span>'+e(c.n)+'</span><span><b>'+f(c.pts)+'</b> <button class="b" onclick="ptU('+i+')">صرف</button></span></div>'});return h+'</div>'};
function ptR(){ask('نسبة الكاش باك %',[{k:'r',l:'النسبة',t:'number',v:nz(S.pcr)}],function(v){S.pcr=v.r;sv();rl()})}
function ptU(i){var c=S.cus[i];ask('صرف نقاط '+e(c.n),[{k:'a',l:'المبلغ (الرصيد '+f(c.pts)+')',t:'number'}],function(v){if(v.a<=0||v.a>c.pts)return;c.pts=f(c.pts-v.a);sv();alert('اخصم '+v.a+' من مشتريات الزبون القادمة');rl()})}
var oldRecP=recS;
recS=function(){var n=S.inv.length;oldRecP();if(on('pts')&&nz(S.pcr)>0&&S.inv.length>n){var v=S.inv[0];
S.cus.forEach(function(c){if(v.pn!==''&&c.n==v.pn)c.pts=f(nz(c.pts)+v.tot*S.pcr/100)});sv()}};
MODS.vch=function(){var h='<div class="card"><b>قسائم الهدايا</b><br><button class="b" onclick="vcN()">إنشاء قسيمة</button> <button class="b g" onclick="vcU()">استخدام قسيمة</button>';
h+=lst(S.vc?S.vc:[],function(x){return'<div class="item"><span>'+x.c+' '+(x.u?'(مستخدمة)':'')+'</span><span><b>'+x.a+'</b> <button class="b g" onclick="bc(\''+x.c+'\',\'قسيمة '+x.a+'\')">باركود</button></span></div>'});return h+'</div>'};
function vcN(){ask('قسيمة جديدة',[{k:'a',l:'القيمة',t:'number'},{k:'m',l:'استلام الثمن في',o:ACC}],function(v){if(v.a<=0)return;
var c='V'+String(Math.floor(Math.random()*900000)+100000);if(!S.vc)S.vc=[];S.vc.unshift({c:c,a:v.a,u:false});am(v.m,v.a,'بيع قسيمة '+c);sv();rl();bc(c,'قسيمة '+v.a)})}
function vcU(){ask('استخدام قسيمة',[{k:'c',l:'رقم القسيمة'}],function(v){var x=(S.vc?S.vc:[]).filter(function(q){return q.c==v.c.trim().toUpperCase()})[0];
if(!x){alert('القسيمة غير موجودة');return}if(x.u){alert('هذه القسيمة مستخدمة');return}x.u=true;sv();rl();alert('اخصم '+x.a+' من مشتريات الزبون')})}
MODS.mis=function(){var m=S.ms?S.ms:{},ks=Object.keys(m).sort(function(a,b){return m[b]-m[a]});
var h='<div class="card"><b>طلبات غير متوفرة</b><br><button class="b" onclick="msN()">+ طلب غير متوفر</button>';
h+=lst(ks,function(k){return'<div class="item"><span>'+e(k)+'</span><b style="color:'+(m[k]>=5?'#b32626':'#000')+'">'+m[k]+'</b></div>'});return h+'</div>'};
function msN(){ask('صنف مطلوب',[{k:'n',l:'اسم الصنف'}],function(v){var n=v.n.trim();if(n==='')return;if(!S.ms)S.ms={};S.ms[n]=nz(S.ms[n])+1;sv();rl();
if(S.ms[n]>=5)alert('الصنف "'+n+'" مطلوب '+S.ms[n]+' مرات. أضفه للمشتريات')})}
