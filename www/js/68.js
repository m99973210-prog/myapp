function demoOn(){return S.items.some(function(x){return x.dm})}
MODS.demo=function(){return'<div class="card"><b>عرض تجريبي</b><br><small>يضيف 4 مواد نموذجية لتجربة البيع</small><br><button class="b" onclick="demoAdd()">إضافة مواد تجريبية</button> <button class="b r" onclick="demoDel()">حذف المواد التجريبية</button></div>'};
function demoAdd(){if(demoOn()){alert('المواد التجريبية موجودة');return}
if(S.inv.length>0&&!S.tmode){if(!confirm('عندك فواتير حقيقية. ستضاف مواد تجريبية للمخزون. متابعة؟'))return}
var d=[['أرز',1000,20,50],['سكر',900,15,40],['زيت',3000,10,20],['شاي',2500,25,15]];
d.forEach(function(a,i){var it={n:a[0],code:'D'+(i+1),c:a[1],s:0,p:a[2],q:a[3],dm:true};it.pr=pr2(it);S.items.push(it)});
sv();rl();alert('تمت الإضافة')}
function demoDel(){if(!confirm('حذف المواد التجريبية؟'))return;S.items=S.items.filter(function(x){return !x.dm});sv();rl()}
function wlHide(){S.wst=true;sv();rl()}
function wlDemo(){S.wst=true;demoAdd()}
var oldHomeW=V.home;
V.home=function(){var h=oldHomeW();if(S.wst)return h;if(S.items.length>0)return h;
return'<div class="card" style="border:2px solid #1b7a3a"><b>مرحبا بك في alhasib</b><br>ابدأ بثلاث خطوات:<br>1) أضف أول مادة من تبويب المواد<br>2) بِع من تبويب المبيعات<br>3) فعّل ما تحتاجه من الإعدادات ثم الميزات<br><button class="b g" onclick="wlHide()">إخفاء</button> <button class="b" onclick="wlDemo()">تجربة بمواد نموذجية</button></div>'+h};
