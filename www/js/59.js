function sfNew(){return OR(S.sf,[]).filter(function(x){return !x.seen})}
function sfSeen(){OR(S.sf,[]).forEach(function(x){x.seen=true});sv();rl()}
var oldHomeS2=V.home;
V.home=function(){var h=oldHomeS2();if(!isAdm())return h;
var a=sfNew();if(!a.length)return h;
var r=a.map(function(x){return'<div class="item"><span>'+e(x.u)+' '+x.d+'<br><small>عد '+x.c+' والمتوقع '+x.e+'</small></span><b style="color:'+(x.df<0?'#b32626':'#1b7a3a')+'">'+(x.df<0?'عجز ':'زيادة ')+Math.abs(x.df)+'</b></div>'}).join('');
return'<div class="card" style="border:2px solid #b32626"><b>فروق إغلاق الدرج</b>'+r+'<button class="b g" onclick="sfSeen()">تمت المراجعة</button></div>'+h};
