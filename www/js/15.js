function opts(a){return a.map(function(x,i){return[i,x.n]})}
function lst(a,fn){return a.length?a.slice(0,15).map(fn).join(''):'<small>لا يوجد</small>'}
function row(a,b){return'<div class="item"><span>'+a+'</span><b>'+b+'</b></div>'}
function fileOut(nm,txt,ty){var bl=new Blob([txt],{type:ty});
try{var fl=new File([bl],nm,{type:ty});if(navigator.canShare&&navigator.canShare({files:[fl]})){navigator.share({files:[fl],title:nm}).catch(function(){});return}}catch(x){}
var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=nm;document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},1000)}
MODS.ret=function(){return'<div class="card"><b>المرتجعات</b><br><button class="b" onclick="retN()">مرتجع جديد</button>'+lst(S.rt?S.rt:[],function(r){return'<div class="item"><span>'+e(r.n)+' ×'+r.q+' <small>'+r.d+'</small></span><b>'+r.a+'</b></div>'})+'</div>'};
function retN(){if(!S.items.length){alert('لا توجد مواد');return}
var cu=[['-1','بدون زبون']].concat(S.cus.map(function(x,i){return[i,x.n]}));
ask('مرتجع',[{k:'i',l:'المادة',o:opts(S.items)},{k:'q',l:'الكمية',t:'number'},{k:'p',l:'سعر الإرجاع للوحدة',t:'number'},{k:'m',l:'طريقة الاسترداد',o:[['cash','نقدا من الدرج'],['wal','من المحفظة'],['debt','خصم من دين الزبون']]},{k:'c',l:'الزبون',o:cu}],function(v){
var x=S.items[v.i],amt=f(v.q*v.p);if(!x||v.q<=0||v.p<=0)return;
var c=S.cus[v.c];if(v.m=='debt'&&!c){alert('اختر زبونا');return}
x.q=f(x.q+v.q);if(v.m=='debt')c.bal=f(c.bal-amt);else am(v.m,-amt,'مرتجع: '+x.n);
if(!S.rt)S.rt=[];S.rt.unshift({d:td(),n:x.n,q:v.q,a:amt,pf:f((v.p-ec(x))*v.q)});sv();rl()})}
var oldDS=dayStat;
dayStat=function(d){var s=oldDS(d);
(S.rt?S.rt:[]).forEach(function(r){if(r.d==d){s.sales=f(s.sales-r.a);s.pf=f(s.pf-r.pf);s.net=f(s.net-r.pf)}});
(S.sp?S.sp:[]).forEach(function(r){if(r.d==d){s.ex=f(s.ex+r.cost);s.net=f(s.net-r.cost)}});return s};
