FT.push(['ws','سعر الجملة','البيع']);
MR.push('ws');
function wsP(x){return x.wo>0?x.wo:f(ec(x)*(1+nz(S.wpc)/100))}
MODS.ws=function(){return'<div class="card"><b>سعر الجملة</b><br>نسبة ربح الجملة: <b>'+nz(S.wpc)+'%</b><br><small>يُحسب من الكلفة. ولكل مادة تعديل سعرها من قائمة المواد</small><br><button class="b" onclick="wsPc()">تحديد النسبة</button></div>'};
function wsPc(){ask('نسبة ربح الجملة',[{k:'r',l:'النسبة %',t:'number',v:nz(S.wpc)}],function(v){S.wpc=v.r;sv();rl()})}
function wsSet(i){var x=S.items[i];ask('سعر الجملة: '+e(x.n),[{k:'p',l:'السعر (صفر للعودة للحساب بالنسبة)',t:'number',v:wsP(x)}],function(v){if(v.p!==wsP(x))x.wo=v.p;sv();rl()})}
var oldItW=itemsV;
itemsV=function(){var h=oldItW();if(!on('ws'))return h;
return h.replace(/<button class="b r" onclick="delIt\((\d+)\)">/g,function(m,i){return'<button class="b g" onclick="wsSet('+i+')">جملة '+wsP(S.items[i])+'</button>'+m})};
V.it=itemsV;
var oldSlVW=slV;
slV=function(){var h=oldSlVW();if(!on('ws'))return h;
return h.replace('<input id="sp"','<select id="spt" onchange="slP()"><option value="r">سعر المفرق</option><option value="w">سعر الجملة</option></select><input id="sp"')};
V.sl=slV;
var oldSlPW=slP;
slP=function(){oldSlPW();if(!on('ws'))return;var t=$('spt'),x=S.items[$('ss').value];if(t&&x&&t.value=='w')$('sp').value=wsP(x)};
var oldInvVW=invV;
invV=function(){var h=oldInvVW();if(!on('ws')||!SL)return h;
return h.replace('<input id="ip"','<select id="ipt" onchange="fillP()"><option value="r">مفرق</option><option value="w">جملة</option></select><input id="ip"')};
V.iv=invV;
var oldFpW=fillP;
fillP=function(){oldFpW();if(!on('ws')||!SL)return;var t=$('ipt'),x=S.items[$('is').value];if(t&&x&&t.value=='w')$('ip').value=wsP(x)};
