var LEXP=null;
var oldUnl=unlock;
unlock=function(ex){oldUnl(ex);LEXP=ex};
var oldTrIn=trIn;
trIn=function(){oldTrIn();if(S.tmode){S.tst=Date.now();sv()}};
var oldHomeX=V.home;
V.home=function(){var h=oldHomeX(),a='';
if(LEXP&&LEXP<99991231){var d=dl(LEXP);
if(d<=5)a+='<div class="card" style="border:2px solid #d97706"><b>اشتراكك ينتهي خلال '+d+' يوم</b><br>تواصل مع المطور للتجديد قبل الانتهاء</div>'}
if(S.tmode){var old=Date.now()-nz(S.tst)>86400000;
a+='<div class="card" style="border:2px solid #b32626"><b>أنت في وضع التدريب'+(old?' منذ أكثر من يوم':'')+'</b><br><button class="b r" onclick="trOut()">إنهاء التدريب وإرجاع بياناتي</button></div>'}
return a+h};
rl();
