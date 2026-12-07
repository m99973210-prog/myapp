FT.push(['war','سجل الضمان والرقم التسلسلي','أدوات']);
FT.push(['lost','دفتر المفقودات والأمانات','أدوات']);
FT.push(['prt','تقرير للطباعة والتصدير','التقارير']);
FT.push(['vq','المساعد الصوتي','أدوات']);
MR.push('war','lost','prt','vq');
function wDays(x){var t0=new Date();t0.setHours(0,0,0,0);return Math.round((new Date(x.e+'T00:00:00')-t0)/86400000)}
function wRow(x,i){var d=wDays(x);
return'<div class="it"><b>'+e(x.n)+'</b> <small>رقم '+e(x.s)+'</small><br>الزبون: '+e(x.c)+' - من '+x.d+' إلى '+x.e+'<br><small style="color:'+(d<0?'#b32626':'#1b7a3a')+'">'+(d<0?'انتهى الضمان':'باقي '+d+' يوم')+'</small> <button class="b r" onclick="waD('+i+')">حذف</button></div>'}
MODS.war=function(){var h='<div class="card"><b>سجل الضمان</b><br><button class="b" onclick="waN()">+ تسجيل ضمان</button> <button class="b g" onclick="waS()">بحث بالرقم التسلسلي</button></div>';
h+='<div class="card">'+lst(OR(S.wr,[]),function(x){return wRow(x,S.wr.indexOf(x))})+'</div>';
return h};
function waN(){ask('ضمان جديد',[{k:'n',l:'الجهاز'},{k:'s',l:'الرقم التسلسلي'},{k:'c',l:'اسم الزبون'},{k:'m',l:'مدة الضمان بالأشهر',t:'number'}],function(v){
if(v.n===''){return}
if(v.m<=0){alert('اكتب مدة الضمان');return}
var d=new Date();d.setMonth(d.getMonth()+Math.round(v.m));
var en=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
if(!S.wr)S.wr=[];
S.wr.unshift({n:v.n,s:v.s,c:v.c,d:td(),e:en});sv();rl()})}
function waD(i){if(confirm('حذف هذا السجل؟')){S.wr.splice(i,1);sv();rl()}}
function waS(){ask('بحث',[{k:'q',l:'الرقم التسلسلي أو جزء منه'}],function(v){
var q=v.q.trim().toLowerCase();if(q===''){return}
var r=OR(S.wr,[]).filter(function(x){return String(x.s).toLowerCase().indexOf(q)>=0});
M('<h3>نتيجة البحث</h3>'+lst(r,function(x){return wRow(x,S.wr.indexOf(x))})+'<br><button class="b g" onclick="cl()">إغلاق</button>')})}
