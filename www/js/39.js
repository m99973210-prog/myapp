function vqAns(q){q=q.replace(/ة/g,'ه').replace(/أ/g,'ا').replace(/إ/g,'ا');
var t=dayStat(td()),m=monStat(mk());
if(q.indexOf('تاخر')>=0){var d=dueList();return d.length?'الزبائن المتأخرون: '+d.map(function(x){return x.n+' '+x.b}).join('، '):'لا يوجد متأخرون'}
if(q.indexOf('ديون')>=0){return'ديون الزبائن '+sum(S.cus)+' وديون الموردين '+sum(S.sup)}
if(q.indexOf('دين')>=0){return'ديون الزبائن '+sum(S.cus)+' وديون الموردين '+sum(S.sup)}
if(q.indexOf('ربح')>=0){return q.indexOf('شهر')>=0?'صافي ربح الشهر '+m.net:'صافي ربح اليوم '+t.net}
if(q.indexOf('مبيع')>=0){return q.indexOf('شهر')>=0?'مبيعات الشهر '+m.sales:'مبيعات اليوم '+t.sales}
if(q.indexOf('مصروف')>=0){return q.indexOf('شهر')>=0?'مصاريف الشهر '+m.ex:'مصاريف اليوم '+t.ex}
if(q.indexOf('صندوق')>=0){return'الدرج '+S.cash+' والمحفظة '+S.wal}
if(q.indexOf('درج')>=0){return'الدرج '+S.cash+' والمحفظة '+S.wal}
if(q.indexOf('مخزون')>=0){var st=0;S.items.forEach(function(x){st+=x.q*x.c});return'قيمة المخزون '+f(st)+' في '+S.items.length+' مادة'}
return'لم أفهم السؤال. جرّب: مبيعات اليوم، ربح الشهر، الديون، المتأخرون، الصندوق، المخزون'}
MODS.vq=function(){return'<div class="card"><b>المساعد الصوتي</b><br><small>اسأل بصوتك أو اكتب السؤال</small><input id="vqi" placeholder="مثلا: كم ربحت اليوم؟"><button class="b" onclick="vqGo()">اسأل</button> <button class="b g" onclick="vqMic()">🎤 تحدث</button><div id="vqo" style="margin-top:8px;font-weight:bold"></div></div>'};
function vqGo(){var a=vqAns($('vqi').value);$('vqo').textContent=a;
try{var u=new SpeechSynthesisUtterance(a);u.lang='ar';speechSynthesis.speak(u)}catch(x){}}
function vqMic(){var SR=OR(window.SpeechRecognition,window.webkitSpeechRecognition);
if(!SR){alert('التعرف على الصوت غير متاح على هذا الهاتف. اكتب السؤال');return}
try{var r=new SR();r.lang='ar-SA';
r.onresult=function(ev){$('vqi').value=ev.results[0][0].transcript;vqGo()};
r.onerror=function(){alert('تعذر التسجيل. اكتب السؤال')};
r.start()}catch(x){alert('تعذر تشغيل الميكروفون. اكتب السؤال')}}
rl();
