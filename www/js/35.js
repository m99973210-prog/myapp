var dkB=null;
function dkSet(x){document.body.classList.toggle('dk',!!x)}
function dkAuto(){if(!on('dark')){dkSet(false);return}
if(S.dkm){dkSet(true);return}
dkSet(false);
if(dkB){dkSet(dkB.level<=0.15&&!dkB.charging);return}
try{if(navigator.getBattery){navigator.getBattery().then(function(b){dkB=b;
var u=function(){if(on('dark')&&!S.dkm)dkSet(b.level<=0.15&&!b.charging)};
b.onlevelchange=u;b.onchargingchange=u;u()})}}catch(x){}}
MODS.dark=function(){return'<div class="card"><b>الوضع الأسود</b><br><small>يتحول تلقائيا عندما ينزل الشحن عن 15 بالمئة، ويوفر بطارية الشاشات من نوع أموليد</small><br><button class="b" onclick="dkT()">'+(S.dkm?'إيقاف الوضع الأسود':'تشغيل الوضع الأسود الآن')+'</button></div>'};
function dkT(){S.dkm=!S.dkm;sv();rl()}
var oldHkD=ftHook;
ftHook=function(){oldHkD();dkAuto()};
rl();
