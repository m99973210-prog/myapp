var S=ld(),T='home',SP=1,SL=1,cart=[],ACC=[['cash','الدرج النقدي'],['wal','المحفظة الإلكترونية']];
function ld(){try{var d=JSON.parse(localStorage.getItem('alh'));if(d)return d}catch(e){}return{items:[],sup:[],cus:[],inv:[],fx:[],mv:[],cash:0,wal:0,wnum:'',tg:'',chat:'',mail:'',n:1}}
function sv(){try{localStorage.setItem('alh',JSON.stringify(S))}catch(e){}}
var $=function(i){return document.getElementById(i)};
function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function f(n){return Math.round(n*100)/100}
function td(){return new Date().toISOString().slice(0,10)}
function mk(){return td().slice(0,7)}
function am(a,n,w){S[a]=f(S[a]+n);S.mv.unshift({d:td(),a:a,n:n,w:w});S.mv=S.mv.slice(0,60)}
function M(h){$('md').innerHTML='<div class="mb">'+h+'</div>';$('md').style.display='block'}
function cl(){$('md').style.display='none'}
function ask(t,fs,cb){var h='<h3>'+t+'</h3>';fs.forEach(function(x){h+='<label>'+x.l+'</label>'+(x.o?'<select id="f_'+x.k+'">'+x.o.map(function(o){return'<option value="'+o[0]+'"'+(o[0]==x.v?' selected':'')+'>'+e(o[1])+'</option>'}).join('')+'</select>':'<input id="f_'+x.k+'" type="'+(x.t||'text')+'" '+(x.t=='number'?'inputmode="decimal" step="any" ':'')+'value="'+e(x.v==null?'':x.v)+'">')});
h+='<button class="b" id="ok">حفظ</button> <button class="b g" onclick="cl()">إلغاء</button>';M(h);
$('ok').onclick=function(){var v={};fs.forEach(function(x){var s=$('f_'+x.k).value;v[x.k]=x.t=='number'?(parseFloat(s)||0):s});cl();cb(v)}}
/* باركود Code39 */
var CH='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-. *';
var CP='nnnwwnwnn wnnwnnnnw nnwwnnnnw wnwwnnnnn nnnwwnnnw wnnwwnnnn nnwwwnnnn nnnwnnwnw wnnwnnwnn nnwwnnwnn wnnnnwnnw nnwnnwnnw wnwnnwnnn nnnnwwnnw wnnnwwnnn nnwnwwnnn nnnnnwwnw wnnnnwwnn nnwnnwwnn nnnnwwwnn wnnnnnnww nnwnnnnww wnwnnnnwn nnnnwnnww wnnnwnnwn nnwnwnnwn nnnnnnwww wnnnnnwwn nnwnnnwwn nnnnwnwwn wwnnnnnnw nwwnnnnnw wwwnnnnnn nwnnwnnnw wwnnwnnnn nwwnwnnnn nwnnnnwnw wwnnnnwnn nwwnnnwnn nwnnwnwnn'.split(' ');
function draw(cv,t){var s='*'+String(t).toUpperCase().replace(/[^0-9A-Z\-\. ]/g,'')+'*',x=10;cv.width=s.length*29+20;cv.height=110;var c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,110);c.fillStyle='#000';
for(var j=0;j<s.length;j++){var p=CP[CH.indexOf(s[j])];for(var k=0;k<9;k++){var w=p[k]=='w'?5:2;if(k%2==0)c.fillRect(x,8,w,70);x+=w}x+=2}
c.font='16px monospace';c.textAlign='center';c.fillText(s.slice(1,-1),cv.width/2,100)}
function bc(t,ti){M('<h3>'+e(ti)+'</h3><canvas id="bcv"></canvas><br><button class="b" onclick="window.print()">طباعة</button> <button class="b g" onclick="cl()">إغلاق</button>');draw($('bcv'),t)}
/* التنقل */
var TB=[['home','الرئيسية'],['it','المواد'],['iv','فاتورة'],['pa','الأطراف'],['cs','الصندوق'],['st','إعدادات']];
var V={home:home,it:itemsV,iv:invV,pa:parV,cs:cashV,st:setV};
function go(t){T=t;rl()}
function rl(){$('v').innerHTML=V[T]();$('nv').innerHTML=TB.map(function(t){return'<button class="'+(T==t[0]?'on':'')+'" onclick="go(\''+t[0]+'\')">'+t[1]+'</button>'}).join('');if(T=='iv'){fillP();rc()}}
function sum(a){return a.reduce(function(s,x){return s+x.bal},0)}
function bx(l,v){return'<div class="bx">'+l+'<b>'+f(v)+'</b></div>'}
function home(){var st=0,pf=0,fx=0;S.items.forEach(function(x){st+=x.q*x.c});
S.inv.forEach(function(v){if(v.t=='s'&&v.d==td())v.l.forEach(function(l){pf+=(l.p-l.c)*l.q})});
S.fx.forEach(function(x){if(x.m!=mk())fx+=x.a});
return'<div class="g2">'+bx('الدرج النقدي',S.cash)+bx('المحفظة',S.wal)+bx('قيمة المخزون',st)+bx('ربح اليوم',pf)+bx('ديون الزبائن',sum(S.cus))+bx('ديون الموردين',sum(S.sup))+bx('مصاريف ثابتة مستحقة',fx)+bx('عدد المواد',S.items.length)+'</div>'}
/* المواد */
function itemsV(){var h='<div class="card"><b>مادة جديدة</b><input id="n1" placeholder="الاسم"><input id="c1" placeholder="الكود (فارغ = تلقائي)"><input id="k1" type="number" inputmode="decimal" placeholder="سعر الكلفة"><input id="p1" type="number" inputmode="decimal" placeholder="نسبة الربح %"><input id="q1" type="number" inputmode="decimal" placeholder="الكمية"><button class="b" onclick="addIt()">إضافة</button></div><input placeholder="بحث بالاسم أو الكود..." oninput="flt(this.value)"><div class="card">';
h+=S.items.map(function(x,i){return'<div class="it" data-s="'+e((x.n+' '+x.code).toLowerCase())+'"><b>'+e(x.n)+'</b> <small>كود '+e(x.code)+'</small><br>الكمية: <b>'+x.q+'</b> | كلفة '+x.c+' | ربح '+x.p+'% | بيع <b>'+x.pr+'</b><br><button class="b" onclick="editIt('+i+')">تعديل الأسعار</button><button class="b" onclick="xfer('+i+')">تحويل</button><button class="b g" onclick="zero('+i+')">تصفير</button><button class="b g" onclick="bc(S.items['+i+'].code,S.items['+i+'].n)">باركود</button><button class="b r" onclick="delIt('+i+')">حذف</button></div>'}).join('')||'<small>لا توجد مواد</small>';
return h+'</div>'}
function flt(v){v=v.toLowerCase();var a=document.querySelectorAll('.it');for(var i=0;i<a.length;i++)a[i].style.display=a[i].getAttribute('data-s').indexOf(v)>=0?'':'none'}
function nz(x){x=parseFloat(x);return isNaN(x)?0:x}
function addIt(){var n=$('n1').value.trim(),k=nz($('k1').value),p=nz($('p1').value),q=nz($('q1').value),c=$('c1').value.trim();
if(c==='')c=String(S.n++).padStart(6,'0');
if(!n){alert('اكتب الاسم');return}
if(k<=0){alert('اكتب سعر الكلفة');return}
if(S.items.some(function(x){return x.code==c})){alert('هذا الكود مستخدم');return}
S.items.push({n:n,code:c,c:k,p:p,pr:f(k*(1+p/100)),q:q});sv();rl()}
function editIt(i){var x=S.items[i];ask('تعديل '+e(x.n),[{k:'n',l:'الاسم',v:x.n},{k:'c',l:'الكلفة',t:'number',v:x.c},{k:'p',l:'نسبة الربح %',t:'number',v:x.p},{k:'pr',l:'سعر البيع (غيّره لحساب النسبة تلقائياً)',t:'number',v:x.pr}],function(v){x.n=v.n||x.n;
if(v.pr>0&&v.pr!=x.pr){x.pr=v.pr;x.c=v.c;x.p=v.c>0?f((v.pr/v.c-1)*100):0}else{x.c=v.c;x.p=v.p;x.pr=f(v.c*(1+v.p/100))}sv();rl()})}
function xfer(i){var x=S.items[i],o=[];S.items.forEach(function(y,j){if(j!=i)o.push([j,y.n])});
if(!o.length){alert('أضف مادة ثانية');return}
ask('تحويل',[{k:'t',l:'إلى',o:o},{k:'a',l:'الكمية',t:'number'},{k:'b',l:'المستلمة',t:'number'}],function(v){
if(v.a<=0||v.a>x.q){alert('كمية خاطئة');return}
var y=S.items[v.t];x.q=f(x.q-v.a);y.q=f(y.q+(v.b||v.a));sv();rl()})}
function zero(i){if(confirm('تصفير الكمية؟')){S.items[i].q=0;sv();rl()}}
function delIt(i){if(confirm('حذف المادة؟')){S.items.splice(i,1);sv();rl()}}
/* الفواتير */
function setI(s){SL=s;cart=[];rl()}
function invV(){var L=SL?S.cus:S.sup;
var h='<div class="card"><div class="tabs">';
h+='<button class="'+(SL?'on':'')+'" onclick="setI(1)">بيع</button>';
h+='<button class="'+(!SL?'on':'')+'" onclick="setI(0)">شراء</button></div>';
h+='<select id="pt"><option value="-1">'+(SL?'زبون نقدي':'بدون مورد')+'</option>';
h+=L.map(function(x,i){return'<option value="'+i+'">'+e(x.n)+'</option>'}).join('')+'</select>';
h+='<input id="cd" placeholder="كود المادة" oninput="byCode(this.value)">';
h+='<select id="is" onchange="fillP()">'+S.items.map(function(x,i){return'<option value="'+i+'">'+e(x.n)+' ('+x.q+')</option>'}).join('')+'</select>';
h+='<input id="iq" type="number" inputmode="decimal" value="1" placeholder="الكمية">';
h+='<input id="ip" type="number" inputmode="decimal" placeholder="السعر">';
h+='<button class="b" onclick="addL()">+ إضافة للفاتورة</button></div><div class="card" id="ct"></div>';
h+='<div class="card"><b>آخر الفواتير</b>';
h+=S.inv.slice(0,30).map(function(v,k){return'<div class="item" onclick="showInv('+k+')"><span>'+(v.t=='s'?'بيع':'شراء')+' #'+v.id+' '+e(v.pn)+'</span><b>'+v.tot+'</b></div>'}).join('')+'</div>';
return h}
function fillP(){var x=S.items[$('is').value];if(x)$('ip').value=SL?x.pr:x.c}
function byCode(v){for(var j=0;j<S.items.length;j++)if(S.items[j].code==v.trim()){$('is').value=j;fillP();return}}
function addL(){var i=$('is').value,x=S.items[i],q=parseFloat($('iq').value)||0,p=parseFloat($('ip').value)||0;
if(!x||q<=0){return}
if(SL&&q>x.q){alert('الكمية المتوفرة '+x.q);return}
cart.push({i:+i,n:x.n,q:q,p:p,c:x.c});rc()}
function rc(){var t=f(cart.reduce(function(s,l){return s+l.p*l.q},0));
if(!cart.length){$('ct').innerHTML='<small>الفاتورة فارغة</small>';return}
var h=cart.map(function(l,k){return'<div class="item"><span>'+e(l.n)+' ×'+l.q+' @'+l.p+'</span><span>'+f(l.p*l.q)+' <button class="b r" onclick="cart.splice('+k+',1);rc()">✕</button></span></div>'}).join('');
h+='<h3>الإجمالي: '+t+'</h3>';
h+='<select id="pm"><option value="cash">الدرج النقدي</option><option value="wal">المحفظة الإلكترونية</option></select>';
h+='<input id="pd" type="number" inputmode="decimal" value="'+t+'" placeholder="المدفوع">';
h+='<button class="b" onclick="saveI()">حفظ الفاتورة</button>';
$('ct').innerHTML=h}
function saveI(){var t=f(cart.reduce(function(s,l){return s+l.p*l.q},0)),pd=parseFloat($('pd').value)||0,m=$('pm').value,L=SL?S.cus:S.sup,pt=L[parseInt($('pt').value)];
if(pd>t)pd=t;
if(pd<t&&!pt){alert('اختر طرفا لتسجيل الباقي دينا');return}
cart.forEach(function(l){var x=S.items[l.i];if(SL)x.q=f(x.q-l.q);else{x.q=f(x.q+l.q);x.c=l.p;x.pr=f(l.p*(1+x.p/100))}});
var v={id:S.inv.length+1,t:SL?'s':'b',d:td(),pn:pt?pt.n:'',l:cart,tot:t,pd:pd};S.inv.unshift(v);
if(pt)pt.bal=f(pt.bal+t-pd);
if(pd>0)am(m,SL?pd:-pd,(SL?'بيع':'شراء')+' #'+v.id);
cart=[];sv();rl();showInv(0)}
function invText(v){var s='alhasib\n'+(v.t=='s'?'بيع':'شراء')+' #'+v.id+' - '+v.d+'\n'+(v.pn||'')+'\n';
s+=v.l.map(function(l){return l.n+' x'+l.q+' @'+l.p+' = '+f(l.p*l.q)}).join('\n');
return s+'\nالإجمالي: '+v.tot+'\nالمدفوع: '+v.pd+'\nالمتبقي: '+f(v.tot-v.pd)}
function showInv(k){var v=S.inv[k];var h='<div id="pr"><h3 style="text-align:center">alhasib</h3>';
h+='<div>'+(v.t=='s'?'بيع':'شراء')+' رقم '+v.id+' - '+v.d+'</div><div>'+e(v.pn)+'</div><hr>';
h+=v.l.map(function(l){return'<div class="item"><span>'+e(l.n)+' ×'+l.q+' @'+l.p+'</span><b>'+f(l.p*l.q)+'</b></div>'}).join('');
h+='<h3>الإجمالي: '+v.tot+'</h3><div>المدفوع: '+v.pd+' - المتبقي: '+f(v.tot-v.pd)+'</div></div><br>';
h+='<button class="b" onclick="window.print()">طباعة</button> <button class="b" onclick="shI('+k+')">مشاركة</button> <button class="b g" onclick="cl()">إغلاق</button>';
M(h)}
function shI(k){var t=invText(S.inv[k]);if(navigator.share)navigator.share({text:t}).catch(function(){});else cp(t)}
function cp(t){try{navigator.clipboard.writeText(t).then(function(){alert('تم النسخ')})}catch(x){alert(t)}}
/* الأطراف */
function setP(s){SP=s;rl()}
function parV(){var L=SP?S.cus:S.sup;
var h='<div class="tabs">';
h+='<button class="'+(SP?'on':'')+'" onclick="setP(1)">الزبائن</button>';
h+='<button class="'+(!SP?'on':'')+'" onclick="setP(0)">الموردون</button></div>';
h+='<div class="card"><input id="pn" placeholder="الاسم"><input id="pph" placeholder="الهاتف">';
h+='<button class="b" onclick="addP()">إضافة</button></div><div class="card">';
h+=L.map(function(x,i){return'<div class="it"><b>'+e(x.n)+'</b> <small>'+e(x.ph)+'</small><br>'+(SP?'عليه دين: ':'له علينا: ')+'<b>'+x.bal+'</b><br><button class="b" onclick="pay('+i+')">'+(SP?'استلام دفعة':'تسديد')+'</button><button class="b g" onclick="hist('+i+')">الفواتير</button><button class="b r" onclick="delP('+i+')">حذف</button></div>'}).join('')||'<small>لا يوجد</small>';
return h+'</div>'}
function addP(){var n=$('pn').value.trim();if(!n)return;(SP?S.cus:S.sup).push({n:n,ph:$('pph').value,bal:0});sv();rl()}
function delP(i){if(confirm('حذف؟')){(SP?S.cus:S.sup).splice(i,1);sv();rl()}}
function pay(i){var x=(SP?S.cus:S.sup)[i];
ask(SP?'استلام دفعة':'تسديد',[{k:'a',l:'المبلغ',t:'number'},{k:'m',l:'الحساب',o:ACC}],function(v){
if(v.a<=0)return;x.bal=f(x.bal-v.a);am(v.m,SP?v.a:-v.a,(SP?'دفعة من ':'تسديد إلى ')+x.n);sv();rl()})}
function hist(i){var x=(SP?S.cus:S.sup)[i];var h='<h3>'+e(x.n)+'</h3>';
var r=S.inv.map(function(v,k){return v.pn==x.n?'<div class="item" onclick="showInv('+k+')"><span>'+(v.t=='s'?'بيع':'شراء')+' #'+v.id+' '+v.d+'</span><b>'+v.tot+'</b></div>':''}).join('');
h+=(r||'<small>لا فواتير</small>')+'<br><button class="b g" onclick="cl()">إغلاق</button>';
M(h)}
/* الصندوق */
function cashV(){var h='<div class="g2">'+bx('الدرج النقدي',S.cash)+bx('المحفظة',S.wal)+'</div>';
h+='<div class="card"><button class="b" onclick="cmov()">إيداع / سحب</button> <button class="b" onclick="ctr()">تحويل درج - محفظة</button></div>';
h+='<div class="card"><b>رقم المحفظة:</b> '+e(S.wnum||'غير محدد')+'<br><button class="b" onclick="wnm()">تعديل الرقم</button> ';
if(S.wnum)h+='<button class="b" onclick="bc(S.wnum,\'wallet\')">باركود المحفظة</button>';
h+='</div><div class="card"><b>المصاريف الثابتة الشهرية</b>';
h+=S.fx.map(function(x,i){return'<div class="it">'+e(x.n)+': <b>'+x.a+'</b> '+(x.m==mk()?'<small>(مدفوع)</small>':'<small style="color:#b32626">(مستحق)</small>')+'<br><button class="b" onclick="payFx('+i+')">دفع</button><button class="b r" onclick="S.fx.splice('+i+',1);sv();rl()">حذف</button></div>'}).join('');
h+='<br><button class="b" onclick="addFx()">+ مصروف ثابت</button></div>';
h+='<div class="card"><b>آخر الحركات</b>';
h+=S.mv.slice(0,30).map(function(m){return'<div class="item"><span>'+e(m.w||'')+' <small>'+m.d+'</small></span><b style="color:'+(m.n>0?'#1b7a3a':'#b32626')+'">'+(m.n>0?'+':'')+m.n+'</b></div>'}).join('')+'</div>';
return h}
function cmov(){ask('إيداع / سحب',[{k:'m',l:'الحساب',o:ACC},{k:'k',l:'العملية',o:[['1','إيداع'],['-1','سحب']]},{k:'a',l:'المبلغ',t:'number'},{k:'w',l:'ملاحظة'}],function(v){
if(v.a>0){am(v.m,v.a*v.k,v.w||'يدوي');sv();rl()}})}
function ctr(){ask('تحويل',[{k:'d',l:'الاتجاه',o:[['cw','من الدرج إلى المحفظة'],['wc','من المحفظة إلى الدرج']]},{k:'a',l:'المبلغ',t:'number'}],function(v){
if(v.a<=0)return;var a=v.d=='cw'?'cash':'wal',b=v.d=='cw'?'wal':'cash';
am(a,-v.a,'تحويل');am(b,v.a,'تحويل');sv();rl()})}
function wnm(){ask('رقم المحفظة',[{k:'w',l:'الرقم (أرقام وحروف إنجليزية)',v:S.wnum}],function(v){S.wnum=v.w.trim();sv();rl()})}
function addFx(){ask('مصروف ثابت شهري',[{k:'n',l:'الاسم'},{k:'a',l:'المبلغ',t:'number'}],function(v){
if(v.n&&v.a>0){S.fx.push({n:v.n,a:v.a,m:''});sv();rl()}})}
function payFx(i){var x=S.fx[i];ask('دفع '+e(x.n),[{k:'m',l:'من',o:ACC}],function(v){
am(v.m,-x.a,'مصروف ثابت: '+x.n);x.m=mk();sv();rl()})}
/* الإعدادات */
function setV(){var h='<div class="card"><b>النسخ الاحتياطي</b>';
h+='<input id="tg" placeholder="توكن بوت تيليجرام" value="'+e(S.tg)+'">';
h+='<input id="ch" placeholder="معرف المحادثة chat id" value="'+e(S.chat)+'">';
h+='<input id="ml" placeholder="البريد الإلكتروني" value="'+e(S.mail)+'">';
h+='<button class="b" onclick="svS()">حفظ الإعدادات</button><br>';
h+='<button class="b" onclick="tgS()">إرسال نسخة إلى تيليجرام</button> ';
h+='<button class="b" onclick="mlS()">إرسال نسخة بالبريد</button> ';
h+='<button class="b g" onclick="cp(B())">نسخ النسخة</button></div>';
h+='<div class="card"><b>استرجاع نسخة</b><textarea id="rs" style="width:100%;height:90px"></textarea>';
h+='<button class="b r" onclick="rst()">استرجاع</button></div>';
return h}
function B(){var o=JSON.parse(JSON.stringify(S));delete o.tg;delete o.chat;return JSON.stringify(o)}
function svS(){S.tg=$('tg').value.trim();S.chat=$('ch').value.trim();S.mail=$('ml').value.trim();sv();alert('تم الحفظ')}
function tgS(q){if(!S.tg||!S.chat){if(!q)alert('احفظ التوكن ومعرف المحادثة أولا');return}
var fd=new FormData();fd.append('chat_id',S.chat);
fd.append('document',new Blob([B()],{type:'application/json'}),'alhasib-'+td()+'.json');
fetch('https://api.telegram.org/bot'+S.tg+'/sendDocument',{method:'POST',body:fd}).then(function(r){return r.json()}).then(function(j){
if(j.ok){S.lb=td();sv();if(!q)alert('تم الإرسال')}else if(!q)alert('فشل: '+j.description)}).catch(function(){if(!q)alert('تعذر الاتصال')})}
function mlS(){var b=B();if(navigator.share)navigator.share({title:'alhasib backup',text:b}).catch(function(){});else location.href='mailto:'+S.mail+'?subject=alhasib%20backup&body='+encodeURIComponent(b)}
function rst(){var t=$('rs').value.trim();if(!t)return;try{var o=JSON.parse(t);if(!o.items)throw 1;
if(confirm('سيستبدل كل ما في البرنامج. متابعة؟')){o.tg=S.tg;o.chat=S.chat;S=o;sv();rl()}}catch(x){alert('النسخة غير صالحة')}}
rl();
