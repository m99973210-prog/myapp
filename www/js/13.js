var FT=[['hold','تعليق الفاتورة','البيع'],['margin','تنبيه البيع بأقل من الكلفة','البيع'],['scale','باركود الميزان','البيع'],['ret','المرتجعات','البيع'],['pts','نقاط الزبائن','الزبائن'],['vch','قسيمة هدية','الزبائن'],['mis','طلبات غير متوفرة','الزبائن'],['be','نقطة التعادل','التقارير'],['dead','المنتجات الراكدة','التقارير'],['zk','رأس المال والزكاة','التقارير'],['hl','صحة المخزون','التقارير'],['csv','تصدير CSV','التقارير'],['blur','إخفاء الأرقام بالهز','الحماية'],['blind','إغلاق اليومية الأعمى','الحماية'],['env','صناديق الادخار','المصاريف'],['par','الشركاء وتوزيع الأرباح','المصاريف'],['sp','التالف والتبرعات','المصاريف'],['fx','تعديل الأسعار بنسبة','أدوات'],['sim','محاكي الأرباح','أدوات']];
var MR=['ret','pts','vch','mis','dead','zk','csv','blind','env','par','sp','fx','sim'];
function on(k){return !!(S.ft&&S.ft[k])}
function tgF(k,c){if(!S.ft)S.ft={};S.ft[k]=c;sv();rl()}
var BASE=TB.slice(),MODS={};
var oldRl9=rl;
rl=function(){TB=BASE.slice();if(MR.some(function(k){return on(k)}))TB.splice(TB.length-1,0,['mr','المزيد']);
if(T=='mr'&&TB.every(function(t){return t[0]!='mr'}))T='home';
oldRl9();if(window.ftHook)ftHook()};
V.mr=function(){var h='';MR.forEach(function(k){if(on(k)&&MODS[k])h+=MODS[k]()});return h};
var oldSetF=setV;
setV=function(){var h='<div class="card"><b>الميزات</b><br><small>فعّل ما تحتاجه فقط ليبقى البرنامج خفيفا</small>',g='';
FT.forEach(function(x){if(x[2]!=g){g=x[2];h+='<div style="margin-top:8px"><b>'+g+'</b></div>'}
h+='<label style="display:block;padding:6px 0"><input type="checkbox" style="width:auto" '+(on(x[0])?'checked ':'')+'onchange="tgF(\''+x[0]+'\',this.checked)"> '+x[1]+'</label>'});
return h+'</div>'+oldSetF()};
V.st=setV;
