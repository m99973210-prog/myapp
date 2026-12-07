MODS.zk=function(){var st=0;S.items.forEach(function(x){st+=x.q*x.c});var cd=sum(S.cus),sd=sum(S.sup),eq=f(S.cash+S.wal+st+cd-sd),z=eq>0?f(eq*0.025):0;
return'<div class="card"><b>رأس المال والزكاة</b>'+row('النقد',S.cash)+row('المحفظة',S.wal)+row('البضاعة (بالكلفة)',f(st))+row('ديون الزبائن',cd)+row('ديون الموردين (تخصم)',sd)+'<h3>صافي رأس المال: '+eq+'</h3><h3>الزكاة 2.5%: '+z+'</h3><small>تحقق من النصاب وحولان الحول</small></div>'};
function cq(s){return'"'+String(s).replace(/"/g,'""')+'"'}
MODS.csv=function(){return'<div class="card"><b>تصدير</b><br><button class="b" onclick="csvI()">تصدير المواد</button> <button class="b" onclick="csvV()">تصدير الفواتير</button></div>'};
function csvI(){var r=['الاسم,الكود,الكلفة,النقص,الربح,السعر,الكمية,الصلاحية'];S.items.forEach(function(x){r.push([cq(x.n),cq(x.code),x.c,nz(x.s),x.p,x.pr,x.q,x.x?x.x:''].join(','))});fileOut('items-'+td()+'.csv','\uFEFF'+r.join('\n'),'text/csv')}
function csvV(){var r=['الرقم,النوع,التاريخ,الطرف,الإجمالي,المدفوع'];S.inv.forEach(function(v){r.push([v.id,v.t=='s'?'بيع':'شراء',v.d,cq(v.pn),v.tot,v.pd].join(','))});fileOut('invoices-'+td()+'.csv','\uFEFF'+r.join('\n'),'text/csv')}
var BL=false,lastSh=0;
function setBl(b){BL=b;document.body.classList.toggle('bl',b)}
(function(){var st=document.createElement('style');st.textContent='.bl .bx b,.bl .item b,.bl h3{filter:blur(9px)}#blb{position:fixed;left:8px;bottom:70px;z-index:8;border:0;border-radius:20px;padding:8px 12px;background:#1e3a8a;color:#fff;opacity:.8}';document.head.appendChild(st)})();
window.addEventListener('devicemotion',function(ev){if(!on('blur'))return;var a=ev.accelerationIncludingGravity;if(!a)return;
var m=Math.abs(a.x)+Math.abs(a.y)+Math.abs(a.z);if(m>38&&Date.now()-lastSh>1200){lastSh=Date.now();setBl(!BL)}});
function ftHook(){var b=$('blb');if(on('blur')){if(!b){b=document.createElement('button');b.id='blb';b.textContent='👁';b.onclick=function(){setBl(!BL)};document.body.appendChild(b)}}else{if(b)b.remove();setBl(false)}}
