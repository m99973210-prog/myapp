function slT(){var r='',n=0;
S.inv.forEach(function(v,k){if(v.t!='s')return;if(v.d!=td())return;
v.l.forEach(function(l,j){n++;
r+='<tr><td>'+v.d+'</td><td>'+e(l.n)+'</td><td>'+l.q+'</td><td>'+f(l.p)+'</td><td>'+f(l.p*l.q)+'</td><td>'+f((l.p-l.c)*l.q)+'</td><td>'+slM(v)+'</td><td>'+(j==0?'<button class="b r" onclick="delInv('+k+')">حذف</button>':'')+'</td></tr>'})});
var h='<div class="card"><b>مبيعات اليوم</b>';
if(!n)return h+'<br><small>لا توجد مبيعات اليوم</small></div>';
return h+'<div class="tw"><table><tr><th>التاريخ</th><th>الصنف</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th><th>الربح</th><th>الدفع</th><th></th></tr>'+r+'</table></div></div>'}
function slS(){var t=dayStat(td()),m=monStat(mk()),as=0,ap=0,dd=0,dm=0,da=0;
S.inv.forEach(function(v){if(v.t!='s')return;var d=nz(v.disc);da+=d;if(v.d==td())dd+=d;if(v.d.slice(0,7)==mk())dm+=d;
v.l.forEach(function(l){as+=l.p*l.q;ap+=(l.p-l.c)*l.q})});
var h='<div class="card"><b>الملخص</b>';
h+=row('اليوم: مبيعات '+t.sales,'ربح '+t.pf);
h+=row('هذا الشهر: مبيعات '+m.sales,'ربح '+m.pf);
h+=row('الإجمالي: مبيعات '+f(as),'ربح '+f(ap));
h+=row('خصومات البيع','اليوم '+f(dd)+' - الشهر '+f(dm)+' - الإجمالي '+f(da));
h+=row('مصاريف ثابتة (تخصم تلقائيا)','اليوم '+t.fx+' - الشهر '+m.fx);
h+=row('صافي ربح اليوم',t.net)+row('صافي ربح الشهر',m.net);
return h+'</div>'}
rl();
