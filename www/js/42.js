function logA(t){if(!on('aud'))return;if(!S.al)S.al=[];
S.al.unshift({d:new Date().toLocaleString(),t:t});S.al=S.al.slice(0,300);sv()}
MODS.aud=function(){var r=OR(S.al,[]).slice(0,60).map(function(x){return'<div class="it"><small>'+e(x.d)+'</small><br>'+e(x.t)+'</div>'}).join('');
return'<div class="card"><b>سجل العمليات الحساسة</b><br><small>الحذف والخصومات وضبط الأرصدة والبيع بأقل من الكلفة (آخر 60)</small><br><button class="b r" onclick="audClr()">مسح السجل</button>'+OR(r,'<br><small>لا يوجد</small>')+'</div>'};
function audClr(){if(confirm('مسح السجل؟')){S.al=[];sv();rl()}}
var oldDelI5=delInv;
delInv=function(k){var v=S.inv[k],n=S.inv.length;oldDelI5(k);
if(v&&S.inv.length<n)logA('حذف فاتورة '+(v.t=='s'?'بيع':'شراء')+' #'+v.id+' بقيمة '+v.tot)};
var oldDelIt5=delIt;
delIt=function(i){var x=S.items[i],n=S.items.length;oldDelIt5(i);
if(x&&S.items.length<n)logA('حذف مادة '+x.n)};
var oldRec5=recS;
recS=function(){var n=S.inv.length;oldRec5();
if(S.inv.length>n&&nz(S.inv[0].disc)>0)logA('خصم '+S.inv[0].disc+' على فاتورة #'+S.inv[0].id)};
setBal=function(a){ask('ضبط الرصيد',[{k:'v',l:'الرصيد الصحيح',t:'number',v:S[a]}],function(v){
var b=S[a];am(a,f(v.v-S[a]),'ضبط رصيد');
logA('ضبط رصيد '+(a=='cash'?'الدرج':'المحفظة')+' من '+b+' إلى '+v.v);sv();rl()})};
