function rptBody(){var m=monStat(mk()),st=0;
S.items.forEach(function(x){st+=x.q*x.c});
var h='<h2 style="text-align:center">'+e(OR(S.sn,'alhasib'))+'</h2><h3 style="text-align:center">تقرير شهر '+mk()+'</h3>';
h+=row('المبيعات',m.sales)+row('الربح قبل الخصم',m.pf)+row('المصاريف',m.ex)+row('الثابت (÷30)',m.fx)+row('صافي الربح',m.net)+row('السحوبات',m.wd);
h+='<hr>'+row('النقد في الدرج',S.cash)+row('المحفظة',S.wal)+row('قيمة البضاعة بالكلفة',f(st))+row('ديون الزبائن',sum(S.cus))+row('ديون الموردين',sum(S.sup));
h+='<hr><b>اليومي</b>';
h+=m.rows.slice().reverse().map(function(r){var s=r.s;return row(r.d,'مبيعات '+s.sales+' - صافي '+s.net)}).join('');
return h}
MODS.prt=function(){return'<div class="card"><b>تقرير الشهر</b><br><small>اسم المحل يظهر في رأس التقرير</small><br><button class="b g" onclick="rpN()">اسم المحل</button> <button class="b" onclick="rpShow()">عرض وطباعة</button><br><button class="b" onclick="rpFile()">تصدير ملف يفتح بالمتصفح</button> <button class="b" onclick="rpTxt()">مشاركة كنص</button></div>'};
function rpN(){ask('اسم المحل',[{k:'n',l:'الاسم',v:OR(S.sn,'')}],function(v){S.sn=v.n.trim();sv();rl()})}
function rpShow(){M('<div id="pr">'+rptBody()+'</div><br><button class="b" onclick="window.print()">طباعة</button> <button class="b g" onclick="cl()">إغلاق</button>')}
function rpFile(){fileOut('report-'+mk()+'.html','<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><style>.item{display:flex;justify-content:space-between;border-bottom:1px solid #ccc;padding:4px}body{font-family:sans-serif;max-width:700px;margin:auto}</style></head><body>'+rptBody()+'','text/html')}
function rpTxt(){var m=monStat(mk());
var t=OR(S.sn,'alhasib')+'\nتقرير '+mk()+'\nالمبيعات: '+m.sales+'\nالربح: '+m.pf+'\nالمصاريف: '+m.ex+'\nصافي الربح: '+m.net+'\nالنقد: '+S.cash+'\nالمحفظة: '+S.wal+'\nديون الزبائن: '+sum(S.cus)+'\nديون الموردين: '+sum(S.sup);
if(navigator.share){navigator.share({text:t}).catch(function(){})}else{cp(t)}}
