function unitsOf(x){return OR(x.un,[])}
var oldSlV2=slV;
slV=function(){var h=oldSlV2();
if(!on('units'))return h;
return h.replace('<input id="sq"','<select id="su" onchange="slU()"><option value="1">وحدة الأساس</option></select><input id="sq"')};
V.sl=slV;
function slU(){slQ()}
var oldSlP=slP;
slP=function(){oldSlP();if(!on('units'))return;var x=S.items[$('ss').value],u=$('su');if(!u||!x)return;
var h='<option value="1">'+(x.ub?e(x.ub):'وحدة الأساس')+'</option>';
unitsOf(x).forEach(function(q){h+='<option value="'+q.f+'">'+e(q.n)+' ('+q.f+')</option>'});u.innerHTML=h};
var oldAddS2=addS;
addS=function(){if(!on('units')){oldAddS2();return}
var u=$('su'),fc=u?nz(u.value):1,q=$('sq'),p=$('sp'),oq=nz(q.value),op=nz(p.value);
if(fc>1){q.value=f(oq*fc);p.value=f(op/fc)}
oldAddS2();if(fc>1){$('sp').value=op;$('sq').value=''}};
MODS.units=function(){return'<div class="card"><b>الوحدات المتعددة</b><br><small>مثال: علبة = 12 قطعة. السعر المكتوب في البيع هو سعر الوحدة المختارة.</small><br><button class="b" onclick="unN()">إضافة وحدة لمادة</button>'+lst(S.items.filter(function(x){return unitsOf(x).length}),function(x){return'<div class="it"><b>'+e(x.n)+'</b><br>'+unitsOf(x).map(function(q){return e(q.n)+' = '+q.f}).join(' - ')+'</div>'})+'</div>'};
MR.push('units');
function unN(){if(!S.items.length){alert('لا توجد مواد');return}
ask('وحدة جديدة',[{k:'i',l:'المادة',o:opts(S.items)},{k:'n',l:'اسم الوحدة (علبة، كرتونة)'},{k:'f',l:'تساوي كم من وحدة الأساس',t:'number'}],function(v){
if(v.n===''){return}if(v.f<=1){alert('الرقم يجب أن يكون أكبر من 1');return}
var x=S.items[v.i];if(!x.un){x.un=[]}x.un.push({n:v.n,f:v.f});sv();rl()})}
