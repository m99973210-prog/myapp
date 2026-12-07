function hideP(){return !!S.hp&&!isAdm()}
function blocked(){return '<div class="card"><b>هذا القسم للمدير فقط</b></div>'}
['rp','zk','hl'].forEach(function(k){var o=MODS[k];if(o){MODS[k]=function(){return hideP()?blocked():o()}}});
var oldRpV=V.rp;
V.rp=function(){return hideP()?blocked():oldRpV()};
var oldCsV=V.cs;
V.cs=function(){var h=oldCsV();if(!hideP())return h;
h=h.replace(/<h3>صافي المحل[^<]*<\/h3>/,'').replace(/<div class="item"><span>(قيمة البضاعة|ديون الزبائن|ديون الموردين)[^]*?<\/div>/g,'');
return h};
var oldHomeH=V.home;
V.home=function(){var h=oldHomeH();return hideP()?h.replace(/<div class="bx">(صافي|ربح|قيمة المخزون|خصم)[^]*?<\/div>/g,''):h};
var oldSlTH=slT;
slT=function(){var h=oldSlTH();if(!hideP())return h;
return h.replace(/<th>الربح<\/th>/,'<th class="hp"></th>')};
