function cuStat(c){var s=0,p=0,n=0;
S.inv.forEach(function(v){if(v.t!='s')return;if(v.pn!=c.n)return;n++;
v.l.forEach(function(l){s+=l.p*l.q;p+=(l.p-l.c)*l.q})});
return{s:f(s),p:f(p),n:n,age:debtAge(c)}}
function cuGrade(x,c){if(x.age>=60)return['متأخر في السداد','#b32626'];
if(x.n>0&&x.p<=0)return['غير مربح','#b32626'];
if(c.bal>0&&x.age>=30)return['يحتاج تذكير','#d97706'];
if(x.p>0)return['مربح','#1b7a3a'];
return['جديد','#555']}
function spStat(s){var t=0,n=0,ex=0,H=spHist();
S.inv.forEach(function(v){if(v.t!='b')return;if(v.pn!=s.n)return;n++;t+=nz(v.tot);
v.l.forEach(function(l){var a=H[l.n];if(!a)return;
var m=a.reduce(function(x,y){return y.p<x.p?y:x}).p;if(l.p>m)ex++})});
return{t:f(t),n:n,exp:ex}}
MODS.score=function(){var h='<div class="card"><b>تقييم الزبائن</b><br><small>الربح من الفواتير بعد الخصم، والدين المتأخر يظهر بعمره</small>';
var a=S.cus.map(function(c){return{c:c,x:cuStat(c)}});
a.sort(function(p,q){return q.x.p-p.x.p});
h+=lst(a,function(o){var g=cuGrade(o.x,o.c);
return'<div class="it"><b>'+e(o.c.n)+'</b> <small style="color:'+g[1]+'">'+g[0]+'</small><br>مبيعات '+o.x.s+' - ربح '+o.x.p+' - فواتير '+o.x.n+'<br>الدين الحالي '+o.c.bal+(o.x.age>0?' (عمره '+o.x.age+' يوم)':'')+'</div>'});
h+='</div><div class="card"><b>أداء الموردين</b>';
var b=S.sup.map(function(s){return{s:s,x:spStat(s)}});
b.sort(function(p,q){return q.x.t-p.x.t});
h+=lst(b,function(o){return'<div class="it"><b>'+e(o.s.n)+'</b><br>مشتريات '+o.x.t+' في '+o.x.n+' فاتورة<br>المتبقي له علينا '+o.s.bal+(o.x.exp>0?'<br><small style="color:#b32626">أغلى من أرخص سعر سابق في '+o.x.exp+' بند</small>':'')+'</div>'});
return h+'</div>'};
