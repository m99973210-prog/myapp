function admPw(){if(S.ah&&!isAdm()){alert('للمدير فقط');return}
ask('كلمة مرور المدير',[{k:'p',l:'الكلمة الجديدة',t:'password'},{k:'q',l:'تأكيد الكلمة',t:'password'}],function(v){
if(v.p===''){alert('اكتب كلمة');return}
if(v.p!==v.q){alert('الكلمتان مختلفتان');return}
S.ah=hsh(v.p);CU={n:'المدير',r:'a',t0:Date.now()};sv();rl()})}
function usrAdd(){if(!isAdm()&&S.ah){alert('للمدير فقط');return}
ask('مستخدم جديد',[{k:'n',l:'الاسم'},{k:'p',l:'كلمة المرور',t:'password'}],function(v){
var n=v.n.trim();if(n===''||v.p===''){alert('اكتب الاسم والكلمة');return}
if(usrs().some(function(x){return x.n===n})){alert('الاسم مستخدم');return}
if(S.ah&&hsh(v.p)===S.ah){alert('لا يجوز استخدام كلمة المدير');return}
usrs().push({n:n,h:hsh(v.p),sec:0});sv();rl()})}
function usrPw(i){if(!isAdm()){alert('للمدير فقط');return}
ask('كلمة جديدة لـ '+e(usrs()[i].n),[{k:'p',l:'الكلمة',t:'password'}],function(v){if(v.p==='')return;usrs()[i].h=hsh(v.p);sv();rl()})}
function usrDel(i){if(!isAdm()){alert('للمدير فقط');return}
if(confirm('حذف المستخدم؟')){usrs().splice(i,1);sv();rl()}}
function usrStat(n){var c=0,s=0,p=0;
S.inv.forEach(function(v){if(v.t!='s'||v.by!==n)return;c++;v.l.forEach(function(l){s+=l.p*l.q;p+=(l.p-l.c)*l.q})});
return{c:c,s:f(s),p:f(p)}}
function hm(sec){var m=Math.floor(nz(sec)/60);return Math.floor(m/60)+' ساعة و'+(m%60)+' دقيقة'}
function usrCard(){var h='<div class="card"><b>الأمان والمستخدمون</b><br>كلمة المدير: '+(S.ah?'محددة':'غير محددة')+'<br>';
h+='<button class="b" onclick="admPw()">'+(S.ah?'تغيير كلمة المدير':'تحديد كلمة المدير')+'</button>';
if(S.ah||isAdm()){h+=' <button class="b g" onclick="usrAdd()">+ مستخدم</button>'}
if(CU)h+=' <button class="b r" onclick="lgOut()">تسجيل الخروج</button>';
h+=lst(usrs(),function(u){var i=usrs().indexOf(u),st=usrStat(u.n);
return'<div class="it"><b>'+e(u.n)+'</b><br>فواتير '+st.c+' - مبيعات '+st.s+' - ربح '+st.p+'<br>مدة الاستخدام: '+hm(u.sec)+'<br>'+(isAdm()?'<button class="b g" onclick="usrPw('+i+')">كلمة</button> <button class="b r" onclick="usrDel('+i+')">حذف</button>':'')+'</div>'});
return h+'</div>'}
