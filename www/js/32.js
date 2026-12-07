FT.push(['train','وضع التدريب','أدوات']);
FT.push(['score','تقييم الزبائن والموردين','التقارير']);
FT.push(['shr','تنبيه الهدر والتفاوت','التقارير']);
FT.push(['dark','الوضع الأسود لتوفير البطارية','أدوات']);
MR.push('train','score','shr','dark');
MODS.train=function(){var h='<div class="card"><b>وضع التدريب</b><br><small>يعمل على نسخة منفصلة من بياناتك. لا يؤثر على بياناتك الحقيقية، ويوقف النسخ الاحتياطي</small><br>';
if(S.tmode){h+='<b style="color:#b32626">أنت الآن في وضع التدريب</b><br><button class="b r" onclick="trOut()">خروج وإرجاع بياناتي الحقيقية</button>'}
else{h+='<button class="b" onclick="trIn()">دخول وضع التدريب</button>'}
return h+'</div>'};
function trIn(){if(!confirm('سيبدأ التدريب بنسخة من بياناتك الحالية، وما تفعله فيه لا يؤثر على الحقيقية. متابعة؟'))return;
try{localStorage.setItem('alh_real',JSON.stringify(S))}catch(x){alert('تعذر حفظ نسخة بياناتك فلن يبدأ التدريب');return}
S.tmode=true;sv();rl()}
function trOut(){if(!confirm('سيتم حذف بيانات التدريب وإرجاع بياناتك الحقيقية. متابعة؟'))return;
var r=null;try{r=localStorage.getItem('alh_real')}catch(x){}
if(!r){alert('لم أجد نسخة بياناتك الحقيقية');return}
var o=JSON.parse(r);o.tmode=false;S=o;
try{localStorage.removeItem('alh_real')}catch(x){}
sv();rl()}
var oldTgT=tgS;
tgS=function(q){if(S.tmode){if(!q)alert('الإرسال متوقف في وضع التدريب');return}oldTgT(q)};
var oldHkT=window.ftHook;
ftHook=function(){oldHkT();var b=$('trb');
if(S.tmode){if(!b){b=document.createElement('div');b.id='trb';
b.style.cssText='position:fixed;top:44px;left:0;right:0;z-index:6;background:#b32626;color:#fff;text-align:center;padding:4px;font-size:13px';
b.textContent='وضع التدريب - البيانات تجريبية';document.body.appendChild(b)}}
else{if(b)b.remove()}};
