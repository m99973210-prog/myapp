function lastSale(){var m={},qt={};S.inv.forEach(function(v){if(v.t!='s')return;v.l.forEach(function(l){if(!m[l.n]||v.d>m[l.n])m[l.n]=v.d;
if(Date.now()-new Date(v.d+'T00:00:00')<=30*86400000)qt[l.n]=nz(qt[l.n])+l.q})});return{m:m,qt:qt}}
function deadList(){var ls=lastSale(),r=[];S.items.forEach(function(x){if(x.q<=0||!ls.m[x.n])return;
var d=Math.floor((Date.now()-new Date(ls.m[x.n]+'T00:00:00'))/86400000);if(d>=30)r.push({n:x.n,d:d,v:f(x.q*x.c)})});return r}
MODS.dead=function(){var l=deadList(),ls=lastSale(),top='',b=0;Object.keys(ls.qt).forEach(function(k){if(ls.qt[k]>b){b=ls.qt[k];top=k}});
var h='<div class="card"><b>منتجات راكدة (30 يوما)</b>';
h+=lst(l,function(x){return'<div class="item"><span>'+e(x.n)+' <small>منذ '+x.d+' يوم</small></span><b>'+x.v+'</b></div>'});
if(l.length&&top)h+='<small>اقتراح: قدّمها هدية أو حزمة مع الصنف الأسرع "'+e(top)+'"</small>';return h+'</div>'};
var oldHome9=V.home;
V.home=function(){var h=oldHome9(),a='';
if(on('be')){var t=dayStat(td()),c=f(t.fx+t.ex),p=c>0?Math.round(t.pf/c*100):100;
a+='<div class="card"><b>نقطة التعادل اليوم</b><div style="background:#ddd;border-radius:8px;height:16px;margin:8px 0"><div style="background:'+(p>=100?'#1b7a3a':'#d97706')+';width:'+Math.max(0,Math.min(100,p))+'%;height:16px;border-radius:8px"></div></div>'+(p>=100?'غطيت تكاليف اليوم. الصافي '+t.net:'باقي '+f(c-t.pf)+' للتعادل ('+p+'%)')+'</div>'}
if(on('hl')){var n=S.items.length,o=S.items.filter(function(x){return x.q<=0}).length,d=deadList().length,xp=expList().length,s=n?Math.round(100-40*o/n-30*d/n-30*xp/n):100;s=Math.max(0,Math.min(100,s));
a+='<div class="card"><b>صحة المخزون: '+s+' / 100</b><br><small>نفاد '+o+' - راكدة '+d+' - تقترب صلاحيتها '+xp+'</small></div>'}
return a+h};
