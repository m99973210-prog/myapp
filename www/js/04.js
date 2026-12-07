var scart=[];
TB=[['home','الرئيسية'],['sl','المبيعات'],['it','المواد'],['iv','فاتورة'],['pa','الأطراف'],['cs','الصندوق'],['ex','مصاريف'],['rp','الجرد'],['st','إعدادات']];
function slM(v){return v.m=='credit'?'آجل '+e(v.pn):(v.m=='wal'?'محفظة':'نقدي')}
function slV(){var h='<div class="card"><b>بيع سريع</b><button class="b g" onclick="scanSl()">مسح باركود</button>';
h+='<select id="ss" onchange="slP()">'+S.items.map(function(x,i){return'<option value="'+i+'">'+e(x.n)+' ('+x.q+')</option>'}).join('')+'</select>';
h+='<input id="sp" type="number" inputmode="decimal" placeholder="السعر">';
h+='<input id="sa" type="number" inputmode="decimal" placeholder="المبلغ" oninput="slA()">';
h+='<input id="sq" type="number" inputmode="decimal" placeholder="الكمية" oninput="slQ()">';
h+='<button class="b" onclick="addS()">+ إضافة</button></div><div class="card" id="scx"></div>';
h+='<div class="card"><b>مبيعات اليوم</b>';
S.inv.forEach(function(v){if(v.t=='s'&&v.d==td())v.l.forEach(function(l){h+='<div class="item"><span>'+e(l.n)+' ×'+l.q+' @'+f(l.p)+' <small>'+slM(v)+'</small></span><b>'+f(l.p*l.q)+'</b></div>'})});
return h+'</div>'}
function slP(){var x=S.items[$('ss').value];if(x)$('sp').value=x.pr}
function slA(){var p=nz($('sp').value);if(p>0)$('sq').value=Math.round(nz($('sa').value)/p*1000)/1000}
function slQ(){$('sa').value=f(nz($('sq').value)*nz($('sp').value))}
function addS(){var i=$('ss').value,x=S.items[i],q=nz($('sq').value),p=nz($('sp').value);
if(!x||q<=0)return;
if(q>x.q){alert('الكمية المتوفرة '+x.q);return}
scart.push({i:+i,n:x.n,q:q,p:p,c:f(ec(x))});$('sa').value='';$('sq').value='';slR()}
function scanSl(){scanBC(function(c){var j=-1;S.items.forEach(function(x,i){if(x.code==String(c).trim())j=i});
if(j<0){alert('باركود غير موجود');return}$('ss').value=j;slP()})}
function slR(){var el=$('scx');if(!el)return;
if(!scart.length){el.innerHTML='<small>لا توجد بنود</small>';return}
var t=f(scart.reduce(function(s,l){return s+l.p*l.q},0));
var h=scart.map(function(l,k){return'<div class="item"><span>'+e(l.n)+' ×'+l.q+' @'+l.p+'</span><span>'+f(l.p*l.q)+' <button class="b r" onclick="scart.splice('+k+',1);slR()">✕</button></span></div>'}).join('');
h+='<h3>الإجمالي: '+t+'</h3>';
h+='<input id="sd" type="number" inputmode="decimal" placeholder="خصم على هذا البيع (مبلغ)">';
h+='<select id="sm"><option value="cash">نقدي</option><option value="wal">محفظة</option><option value="credit">آجل (دين)</option></select>';
h+='<select id="sk"><option value="-1">بدون زبون</option>'+S.cus.map(function(x,i){return'<option value="'+i+'">'+e(x.n)+'</option>'}).join('')+'</select>';
h+='<button class="b" onclick="recS()">تسجيل البيع</button> <button class="b g" onclick="wShow()">باركود المحفظة</button>';
el.innerHTML=h}
var oldRl2=rl;
rl=function(){oldRl2();if(T=='sl'){slP();slR()}};
V.sl=slV;
function recS(){var t=f(scart.reduce(function(s,l){return s+l.p*l.q},0)),d=nz($('sd').value),m=$('sm').value,pt=S.cus[parseInt($('sk').value)];
if(t<=0){alert('الإجمالي صفر');return}
if(d<0){alert('خصم خاطئ');return}
if(d>=t){alert('الخصم أكبر من الإجمالي');return}
if(m=='credit'&&!pt){alert('اختر زبونا للبيع الآجل');return}
var fac=(t-d)/t;
var lines=scart.map(function(l){return{i:l.i,n:l.n,q:l.q,p:l.p*fac,c:l.c}});
var tot=f(lines.reduce(function(s,l){return s+l.p*l.q},0));
lines.forEach(function(l){var x=S.items[l.i];x.q=f(x.q-l.q)});
var v={id:S.inv.length+1,t:'s',d:td(),pn:pt?pt.n:'',l:lines,tot:tot,pd:(m=='credit'?0:tot),m:m,disc:d};
S.inv.unshift(v);
if(m=='credit')pt.bal=f(pt.bal+tot);else am(m,tot,'بيع #'+v.id);
scart=[];sv();rl();showInv(0)}
function wShow(){if(S.wimg){M('<img src="'+S.wimg+'" style="max-width:100%"><br><button class="b g" onclick="cl()">إغلاق</button>')}
else if(S.wnum){bc(S.wnum,'wallet')}else{alert('أضف صورة الباركود من تبويب الصندوق')}}
function wLoad(inp){var fl=inp.files[0];if(!fl)return;var rd=new FileReader();
rd.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,500/im.width),cv=document.createElement('canvas');
cv.width=im.width*k;cv.height=im.height*k;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
S.wimg=cv.toDataURL('image/jpeg',0.85);sv();alert('تم حفظ الصورة');rl()};im.src=rd.result};rd.readAsDataURL(fl)}
var oldCash2=cashV;
function cashV2(){var st=0,cd=sum(S.cus),sd=sum(S.sup);
S.items.forEach(function(x){st+=x.q*x.c});st=f(st);
var net=f(S.cash+S.wal+st+cd-sd);
var h='<div class="card">';
h+='<div class="item"><span>النقد في الدرج</span><b>'+S.cash+'</b></div>';
h+='<div class="item"><span>المحفظة الإلكترونية</span><b>'+S.wal+'</b></div>';
h+='<div class="item"><span>قيمة البضاعة (بالكلفة)</span><b>'+st+'</b></div>';
h+='<div class="item"><span>ديون الزبائن لي</span><b>'+cd+'</b></div>';
h+='<div class="item"><span>ديون الموردين علي</span><b>'+sd+'</b></div>';
h+='<h3>صافي المحل: '+net+'</h3></div>';
h+='<div class="card"><b>ضبط الأرصدة</b><br><button class="b" onclick="setBal(\'cash\')">رصيد الدرج</button> <button class="b" onclick="setBal(\'wal\')">رصيد المحفظة</button></div>';
h+='<div class="card"><b>صورة باركود المحفظة</b><input id="wf" type="file" accept="image/*" onchange="wLoad(this)"><button class="b g" onclick="wShow()">عرض</button></div>';
h+='<div class="card"><button class="b" onclick="stAdj()">إضافة أو نقص من المخزون</button> <button class="b r" onclick="zAll()">تصفير مخزون كل المواد</button></div>';
h+='<div class="card"><b>المخزون</b>'+S.items.map(function(x){return'<div class="item"><span>'+e(x.n)+' <small>'+x.q+' × '+x.c+'</small></span><b>'+f(x.q*x.c)+'</b></div>'}).join('')+'</div>';
return h+oldCash2()}
function setBal(a){ask('ضبط الرصيد',[{k:'v',l:'الرصيد الصحيح',t:'number',v:S[a]}],function(v){am(a,f(v.v-S[a]),'ضبط رصيد');sv();rl()})}
function stAdj(){if(!S.items.length){alert('لا توجد مواد');return}
ask('تعديل المخزون',[{k:'i',l:'المادة',o:S.items.map(function(x,i){return[i,x.n]})},{k:'q',l:'الكمية (سالب للنقص)',t:'number'}],function(v){var x=S.items[v.i];x.q=f(x.q+v.q);sv();rl()})}
function zAll(){if(confirm('تصفير مخزون كل المواد؟')){S.items.forEach(function(x){x.q=0});sv();rl()}}
V.cs=cashV2;
rl();
