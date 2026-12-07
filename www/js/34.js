var SHT=3;
function shrRows(){var B=S.sb;if(!B)return[];var r=[];
S.items.forEach(function(x){var b=B.q[x.n];if(b===undefined)return;
var buy=0,sold=0,ret=0,sp=0,d0=B.d;
S.inv.forEach(function(v){if(v.d<d0)return;v.l.forEach(function(l){if(l.n!=x.n)return;if(v.t=='s')sold+=l.q;else buy+=l.q})});
(S.rt?S.rt:[]).forEach(function(q){if(q.d>=d0&&q.n==x.n)ret+=q.q});
(S.sp?S.sp:[]).forEach(function(q){if(q.d>=d0&&q.n==x.n)sp+=q.q});
var ex=f(b+buy+ret-sold-sp),df=f(ex-x.q),base=b+buy;
var pc=base>0?f(df/base*100):0;
r.push({n:x.n,df:df,pc:pc,exp:ex,q:x.q})});
return r}
MODS.shr=function(){var B=S.sb,h='<div class="card"><b>تنبيه الهدر والتفاوت</b><br><small>اعتمد الجرد في بداية يوم قبل أي حركة، فيقارن البرنامج المتوقع بالموجود فعلا. التنبيه عند تجاوز '+SHT+'%</small><br><button class="b" onclick="shrB()">اعتماد الجرد الحالي</button>';
if(B)h+='<br><small>نقطة البداية: '+B.d+'</small>';
h+=lst(shrRows(),function(o){var bad=o.pc>SHT;
return'<div class="item"><span>'+e(o.n)+' <small>متوقع '+o.exp+' فعلي '+o.q+'</small></span><b style="color:'+(bad?'#b32626':'#000')+'">'+(o.df>0?'نقص ':(o.df<0?'زيادة ':'سليم '))+Math.abs(o.df)+' ('+Math.abs(o.pc)+'%)</b></div>'});
return h+'</div>'};
function shrB(){if(!confirm('اعتماد كميات المواد الحالية كنقطة بداية للمقارنة؟'))return;
var q={};S.items.forEach(function(x){q[x.n]=x.q});S.sb={d:td(),q:q};sv();rl()}
var oldHomeS=V.home;
V.home=function(){var h=oldHomeS();if(!on('shr'))return h;
var a=shrRows().filter(function(o){return o.pc>SHT});
if(!a.length)return h;
return'<div class="card" style="border:2px solid #b32626"><b>تنبيه هدر: فوق '+SHT+'%</b>'+a.slice(0,5).map(function(o){return row(e(o.n),'نقص '+o.df+' ('+o.pc+'%)')}).join('')+'</div>'+h};
