function tkAdd(t,d){if(t==='')return;if(!S.tk)S.tk=[];S.tk.unshift({t:t,d:d,dn:false});sv();rl()}
MODS.tsk=function(){var h='<div class="card"><b>مهام وتذكيرات</b><br><button class="b" onclick="tkN()">+ مهمة</button> <button class="b g" onclick="tkV()">🎤 مهمة بالصوت</button></div><div class="card">';
h+=lst(OR(S.tk,[]),function(x){var i=S.tk.indexOf(x);
return'<div class="it"'+(x.dn?' style="opacity:.5"':'')+'><b>'+e(x.t)+'</b> <small>'+OR(x.d,'بدون موعد')+'</small><br>'+(x.dn?'':'<button class="b" onclick="tkDone('+i+')">تمت</button> ')+'<button class="b r" onclick="tkDel('+i+')">حذف</button></div>'});
return h+'</div>'};
function tkN(){ask('مهمة جديدة',[{k:'t',l:'المهمة'},{k:'d',l:'الموعد (اختياري)',t:'date'}],function(v){tkAdd(v.t.trim(),v.d)})}
function tkV(){var SR=OR(window.SpeechRecognition,window.webkitSpeechRecognition);
if(!SR){alert('التعرف على الصوت غير متاح. استخدم زر + مهمة');return}
try{var r=new SR();r.lang='ar-SA';
r.onresult=function(ev){var t=ev.results[0][0].transcript;
ask('تأكيد المهمة',[{k:'t',l:'النص',v:t},{k:'d',l:'الموعد (اختياري)',t:'date'}],function(v){tkAdd(v.t.trim(),v.d)})};
r.onerror=function(){alert('تعذر التسجيل')};
r.start()}catch(x){alert('تعذر تشغيل الميكروفون')}}
function tkDone(i){S.tk[i].dn=true;sv();rl()}
function tkDel(i){S.tk.splice(i,1);sv();rl()}
var oldHomeT=V.home;
V.home=function(){var h=oldHomeT();if(!on('tsk'))return h;
var a=OR(S.tk,[]).filter(function(x){return !x.dn&&x.d&&x.d<=td()});
if(!a.length)return h;
return'<div class="card" style="border:2px solid #2563eb"><b>مهام اليوم والمتأخرة</b>'+a.map(function(x){return row(e(x.t),x.d)}).join('')+'</div>'+h};
rl();
