/* 90: ترتيب الواجهة */
var MRALL=MR.slice();
BASE=[['home','الرئيسية'],['sl','المبيعات'],['it','المواد'],['cs','الصندوق'],['mx','المزيد']];
MR=[];
var SECS=[['iv','فاتورة متعددة الأصناف'],['pa','الزبائن والموردون'],['ex','المصاريف والسحوبات'],['rp','الجرد والتقارير'],['st','الإعدادات والميزات']];
function mxV(){var h='<div class="card"><b>الأقسام</b><div class="sg">';
SECS.forEach(function(s){h+='<button class="b g" onclick="go(\''+s[0]+'\')">'+s[1]+'</button>'});
h+='</div></div>';
MRALL.forEach(function(k){if(on(k)&&MODS[k])h+=MODS[k]()});
return h}
V.mx=mxV;
echo_done=1;
var DEFF=['hold','margin','ret','be','mor','sav'];
function firstRun(){if(S.dfs)return;
var fresh=S.items.length===0&&S.inv.length===0&&!(S.ft&&Object.keys(S.ft).length);
S.dfs=true;
if(fresh){S.ft={};DEFF.forEach(function(k){S.ft[k]=true})}
sv()}
firstRun();
var oldSetH90=setV;
setV=function(){var h=oldSetH90();
var t='<div class="card"><details><summary><b>تعليمات سريعة</b></summary>';
t+='<div>1) أضف موادك من تبويب المواد مع الكلفة ونسبة الربح.</div>';
t+='<div>2) بِع من تبويب المبيعات: اختر المادة والسعر والكمية ثم طريقة الدفع.</div>';
t+='<div>3) الدين: اختر آجل مع اسم الزبون، وسدّده من الزبائن والموردين.</div>';
t+='<div>4) الفاتورة المتعددة الأصناف وبقية الأقسام داخل تبويب المزيد.</div>';
t+='<div>5) فعّل ما تحتاجه فقط من الميزات في الإعدادات.</div>';
t+='<div>6) خذ نسخة احتياطية دورياً، وأرسلها لتيليجرام من الإعدادات.</div>';
t+='</details></div>';
return t+h};
V.st=setV;
rl();
