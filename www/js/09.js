function slR(){var el=$('scx');if(!el)return;
var g=function(i){var x=$(i);return x?x.value:''};
var od=g('sd'),om=g('sm'),ok=g('sk'),on=g('skn');
var t=f(scart.reduce(function(s,l){return s+l.p*l.q},0));
var h=scart.length?scart.map(function(l,k){return'<div class="item"><span>'+e(l.n)+' ×'+l.q+' @'+l.p+'</span><span>'+f(l.p*l.q)+' <button class="b r" onclick="scart.splice('+k+',1);slR()">✕</button></span></div>'}).join(''):'<small>لا توجد بنود</small>';
h+='<h3>الإجمالي: '+t+'</h3>';
h+='<input id="sd" type="number" inputmode="decimal" placeholder="خصم على هذا البيع (مبلغ)">';
h+='<select id="sm"><option value="cash">نقدي</option><option value="wal">محفظة إلكترونية</option><option value="credit">آجل (دين)</option></select>';
h+='<select id="sk"><option value="-1">بدون زبون</option>'+S.cus.map(function(x,i){return'<option value="'+i+'">'+e(x.n)+'</option>'}).join('')+'</select>';
h+='<input id="skn" placeholder="أو اكتب اسم زبون جديد">';
h+='<button class="b" onclick="recS()">تسجيل البيع</button> <button class="b g" onclick="wShow()">باركود المحفظة</button>';
el.innerHTML=h;
if(od!=='')$('sd').value=od;
if(om!=='')$('sm').value=om;
if(ok!=='')$('sk').value=ok;
if(on!=='')$('skn').value=on}
function recS(){
if(!scart.length){alert('أضف بنداً أولا');return}
var t=f(scart.reduce(function(s,l){return s+l.p*l.q},0)),d=nz($('sd').value),m=$('sm').value,kn=$('skn').value.trim(),pt=S.cus[parseInt($('sk').value)];
if(kn!==''){var ex=S.cus.filter(function(c){return c.n===kn});pt=ex.length?ex[0]:null}
if(t<=0){alert('الإجمالي صفر');return}
if(d<0){alert('خصم خاطئ');return}
if(d>=t){alert('الخصم أكبر من الإجمالي');return}
if(m==='credit'&&kn===''&&!pt){alert('اختر زبونا أو اكتب اسمه للبيع الآجل');return}
if(kn!==''&&!pt){pt={n:kn,ph:'',bal:0};S.cus.push(pt)}
var fac=(t-d)/t;
var lines=scart.map(function(l){return{i:l.i,n:l.n,q:l.q,p:l.p*fac,c:l.c}});
var tot=f(lines.reduce(function(s,l){return s+l.p*l.q},0));
lines.forEach(function(l){var x=S.items[l.i];x.q=f(x.q-l.q)});
var v={id:S.inv.length+1,t:'s',d:td(),pn:pt?pt.n:'',l:lines,tot:tot,pd:(m==='credit'?0:tot),m:m,disc:d};
S.inv.unshift(v);
if(m==='credit')pt.bal=f(pt.bal+tot);else am(m,tot,'بيع #'+v.id);
scart=[];sv();rl();showInv(0)}
rl();
