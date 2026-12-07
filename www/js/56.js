function hideP(){return !!S.hp&&!isAdm()}
function togHp(){if(!isAdm()&&S.ah){alert('للمدير فقط');return}S.hp=!S.hp;sv();rl()}
function stripP(h){return h.replace(/<div class="bx">(ربح|صافي|قيمة المخزون|ربح اليوم|خصم|مصاريف)[^]*?<\/div>/g,'').replace(/<div class="item"><span>(ربح|صافي|قيمة)[^]*?<\/div>/g,'')}
['home','sl','cs','rp','mr','it'].forEach(function(k){var o=V[k];if(!o)return;
V[k]=function(){var h=o();return hideP()?stripP(h):h}});
var oldTP=slT;
slT=function(){var h=oldTP();if(!hideP())return h;return h.replace(/<th>الربح<\/th>/,'').replace(/<td>-?\d+(\.\d+)?<\/td><td>(نقدي|محفظة|آجل)/g,'<td>$2')};
slS=function(){if(hideP())return'';var t=dayStat(td()),m=monStat(mk());
return'<div class="card"><b>الملخص</b>'+row('اليوم: مبيعات '+t.sales,'ربح '+t.pf)+row('الشهر: مبيعات '+m.sales,'ربح '+m.pf)+row('صافي ربح اليوم',t.net)+row('صافي ربح الشهر',m.net)+'</div>'};
var oldSetH=setV;
setV=function(){var h=oldSetH();return h+((isAdm()||!S.ah)?'<div class="card"><label><input type="checkbox" style="width:auto" '+(S.hp?'checked ':'')+'onchange="togHp()"> إخفاء الأرباح والمخزون عن المستخدمين</label></div>':'')};
V.st=setV;
rl();
