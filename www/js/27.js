function spHist(){var m={};S.inv.forEach(function(v){if(v.t!='b')return;v.l.forEach(function(l){
if(!m[l.n])m[l.n]=[];m[l.n].push({d:v.d,p:l.p,s:OR(v.pn,'بدون مورد')})})});return m}
MODS.spx=function(){var m=spHist(),ks=Object.keys(m),h='<div class="card"><b>أسعار الموردين</b>';
if(!ks.length){return h+'<br><small>لا توجد فواتير شراء</small></div>'}
ks.forEach(function(k){var a=m[k],best=a.reduce(function(x,y){return y.p<x.p?y:x}),last=a[0];
h+='<div class="it"><b>'+e(k)+'</b><br>آخر سعر: '+last.p+' ('+e(last.s)+')<br>الأرخص: <b>'+best.p+'</b> ('+e(best.s)+' '+best.d+')'+(last.p>best.p?'<br><small style="color:#b32626">يوجد مورد أرخص بـ '+Math.round((last.p-best.p)/last.p*100)+'%</small>':'')+'</div>'});
return h+'</div>'};
var oldAddL3=addL;
addL=function(){oldAddL3();if(!on('spx')||SL)return;var l=cart[cart.length-1];if(!l)return;
var a=spHist()[l.n];if(!a)return;var b=a.reduce(function(x,y){return y.p<x.p?y:x});
if(l.p>b.p)alert('تنبيه: '+l.n+' اشتريته سابقا بـ '+b.p+' من '+b.s)};
MODS.net=function(){var h='<div class="card"><b>مقاصة الديون</b><br><small>شخص زبون ومورد معا بنفس الاسم</small>',n=0;
S.cus.forEach(function(c){var s=S.sup.filter(function(q){return q.n==c.n})[0];if(!s||c.bal<=0||s.bal<=0)return;n++;
var a=Math.min(c.bal,s.bal);h+='<div class="item"><span>'+e(c.n)+' عليه '+c.bal+' وله '+s.bal+'</span><button class="b" onclick="netDo(\''+c.n.replace(/'/g,'')+'\')">مقاصة '+a+'</button></div>'});
if(!n){h+='<br><small>لا توجد حالات</small>'}return h+'</div>'};
function netDo(nm){var c=S.cus.filter(function(q){return q.n==nm})[0],s=S.sup.filter(function(q){return q.n==nm})[0];if(!c||!s)return;
var a=Math.min(c.bal,s.bal);if(!confirm('مقاصة '+a+' بين حسابي الزبون والمورد؟'))return;c.bal=f(c.bal-a);s.bal=f(s.bal-a);sv();rl()}
rl();
