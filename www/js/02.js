function nz(x){x=parseFloat(x);return isNaN(x)?0:x}
function ec(x){var s=nz(x.s);return s>0&&s<100?x.c/(1-s/100):x.c}
function pr2(x){return f(ec(x)*(1+nz(x.p)/100))}
function exs(){if(!S.ex)S.ex=[];return S.ex}
function dsh(){var t=0;S.fx.forEach(function(x){t+=x.a});return f(t/30)}
TB=[['home','الرئيسية'],['it','المواد'],['iv','فاتورة'],['pa','الأطراف'],['cs','الصندوق'],['ex','مصاريف'],['rp','الجرد'],['st','إعدادات']];
function itemsV(){var h='<div class="card"><b>مادة جديدة</b><input id="n1" placeholder="الاسم"><input id="c1" placeholder="الكود (فارغ = تلقائي)"><input id="k1" type="number" inputmode="decimal" placeholder="سعر الكلفة"><input id="s1" type="number" inputmode="decimal" placeholder="نسبة النقص %"><input id="p1" type="number" inputmode="decimal" placeholder="نسبة الربح %"><input id="q1" type="number" inputmode="decimal" placeholder="الكمية"><button class="b" onclick="addIt()">إضافة</button></div><input placeholder="بحث بالاسم أو الكود" oninput="flt(this.value)"><div class="card">';
h+=S.items.map(function(x,i){var r='<div class="it" data-s="'+e((x.n+' '+x.code).toLowerCase())+'"><b>'+e(x.n)+'</b> <small>كود '+e(x.code)+'</small><br>الكمية: <b>'+x.q+'</b> - كلفة '+x.c+' - نقص '+nz(x.s)+'% - ربح '+x.p+'% - بيع <b>'+x.pr+'</b><br>';
r+='<button class="b" onclick="editIt('+i+')">تعديل</button><button class="b" onclick="xfer('+i+')">تحويل</button><button class="b g" onclick="zero('+i+')">تصفير</button>';
r+='<button class="b g" onclick="bc(S.items['+i+'].code,S.items['+i+'].n)">باركود</button><button class="b r" onclick="delIt('+i+')">حذف</button></div>';return r}).join('');
return h+'</div>'}
function addIt(){try{var n=$('n1').value.trim(),c=$('c1').value.trim(),k=nz($('k1').value),s=nz($('s1').value),p=nz($('p1').value),q=nz($('q1').value);
if(n===''){alert('اكتب الاسم');return}
if(k<=0){alert('اكتب سعر الكلفة');return}
if(c==='')c=String(S.n++).padStart(6,'0');
if(S.items.some(function(x){return x.code==c})){alert('هذا الكود مستخدم');return}
var it={n:n,code:c,c:k,s:s,p:p,q:q};it.pr=pr2(it);S.items.push(it);sv();rl()}catch(err){alert('خطأ: '+err.message)}}
function editIt(i){var x=S.items[i];ask('تعديل '+e(x.n),[{k:'n',l:'الاسم',v:x.n},{k:'c',l:'الكلفة',t:'number',v:x.c},{k:'s',l:'نسبة النقص %',t:'number',v:nz(x.s)},{k:'p',l:'نسبة الربح %',t:'number',v:x.p},{k:'pr',l:'سعر البيع (غيّره لحساب النسبة)',t:'number',v:x.pr}],function(v){
if(v.n!=='')x.n=v.n;x.c=v.c;x.s=v.s;
if(v.pr>0&&v.pr!=x.pr){x.pr=v.pr;var b=ec(x);x.p=b>0?f((v.pr/b-1)*100):0}else{x.p=v.p;x.pr=pr2(x)}
sv();rl()})}
function addL(){var i=$('is').value,x=S.items[i],q=nz($('iq').value),p=nz($('ip').value);
if(!x||q<=0)return;
if(SL&&q>x.q){alert('الكمية المتوفرة '+x.q);return}
cart.push({i:+i,n:x.n,q:q,p:p,c:f(ec(x))});rc()}
var oldSave=saveI;
saveI=function(){var ids=cart.map(function(l){return l.i}),buy=!SL;oldSave();if(buy){ids.forEach(function(i){var x=S.items[i];if(x)x.pr=pr2(x)});sv();rl()}};
function exV(){var h='<div class="card"><b>مصروف أو سحب</b>';
h+='<select id="xk"><option value="e">مصروف (يخصم من الربح)</option><option value="w">سحب شخصي (لا يخصم من الربح)</option></select>';
h+='<input id="xn" placeholder="البيان">';
h+='<input id="xa" type="number" inputmode="decimal" placeholder="المبلغ">';
h+='<select id="xm"><option value="cash">الدرج النقدي</option><option value="wal">المحفظة</option></select>';
h+='<button class="b" onclick="addEx()">حفظ</button></div>';
h+='<div class="card"><b>آخر العمليات</b>';
h+=exs().slice(0,40).map(function(x,i){return'<div class="item"><span>'+(x.k=='e'?'مصروف':'سحب')+': '+e(x.n)+' <small>'+x.d+'</small></span><span><b>'+x.a+'</b> <button class="b r" onclick="delEx('+i+')">✕</button></span></div>'}).join('')+'</div>';
return h}
function addEx(){var a=nz($('xa').value),k=$('xk').value,m=$('xm').value,n=$('xn').value.trim();
if(a<=0){alert('اكتب المبلغ');return}
if(n==='')n=(k=='e'?'مصروف':'سحب');
exs().unshift({d:td(),k:k,n:n,a:a,m:m});am(m,-a,(k=='e'?'مصروف: ':'سحب: ')+n);sv();rl()}
function delEx(i){var x=exs()[i];if(confirm('حذف وإرجاع المبلغ للحساب؟')){am(x.m,x.a,'إلغاء: '+x.n);exs().splice(i,1);sv();rl()}}
function dayStat(d){var sales=0,pf=0,ex=0,wd=0;
S.inv.forEach(function(v){if(v.t=='s'&&v.d==d)v.l.forEach(function(l){sales+=l.p*l.q;pf+=(l.p-l.c)*l.q})});
exs().forEach(function(x){if(x.d==d){if(x.k=='e')ex+=x.a;else wd+=x.a}});
var fx=dsh();return{sales:f(sales),pf:f(pf),ex:f(ex),wd:f(wd),fx:fx,net:f(pf-ex-fx)}}
function monStat(m){var y=+m.slice(0,4),mo=+m.slice(5,7),n=(m==mk()?+td().slice(8,10):new Date(y,mo,0).getDate());
var r={sales:0,pf:0,ex:0,wd:0,fx:0,net:0,rows:[]};
for(var d=1;d<=n;d++){var ds=m+'-'+(d<10?'0':'')+d,s=dayStat(ds);r.sales+=s.sales;r.pf+=s.pf;r.ex+=s.ex;r.wd+=s.wd;r.fx+=s.fx;r.net+=s.net;r.rows.push({d:ds,s:s})}
['sales','pf','ex','wd','fx','net'].forEach(function(k){r[k]=f(r[k])});return r}
function homeV(){var t=dayStat(td()),m=monStat(mk()),st=0;S.items.forEach(function(x){st+=x.q*x.c});
return'<div class="g2">'+bx('الدرج النقدي',S.cash)+bx('المحفظة',S.wal)+bx('مبيعات اليوم',t.sales)+bx('ربح اليوم قبل الخصم',t.pf)+bx('خصم ثابت يومي',t.fx)+bx('مصاريف اليوم',t.ex)+bx('صافي ربح اليوم',t.net)+bx('صافي ربح الشهر',m.net)+bx('ديون الزبائن',sum(S.cus))+bx('ديون الموردين',sum(S.sup))+bx('قيمة المخزون',st)+bx('عدد المواد',S.items.length)+'</div>'}
function rpV(){var m=mk(),r=monStat(m);
var h='<div class="g2">'+bx('مبيعات الشهر',r.sales)+bx('ربح قبل الخصم',r.pf)+bx('مصاريف',r.ex)+bx('ثابت (÷30)',r.fx)+bx('صافي الربح',r.net)+bx('سحوبات',r.wd)+'</div>';
h+='<div class="card"><b>الجرد اليومي '+m+'</b>';
h+=r.rows.slice().reverse().map(function(x){var s=x.s;return'<div class="it"><b>'+x.d+'</b><br>مبيعات '+s.sales+' - ربح '+s.pf+' - مصاريف '+s.ex+' - ثابت '+s.fx+'<br>الصافي: <b style="color:'+(s.net>=0?'#1b7a3a':'#b32626')+'">'+s.net+'</b></div>'}).join('')+'</div>';
return h}
V.home=homeV;V.it=itemsV;V.ex=exV;V.rp=rpV;
rl();
