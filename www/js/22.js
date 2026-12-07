function payLbl(v){var m=v.m,t=nz(v.tot),p=nz(v.pd),w=(m=='wal'?'من المحفظة':(m=='cash'?'من الدرج النقدي':''));
if(m=='credit'){return'الدفع: آجل (غير مدفوعة)'}
if(p<=0){return'الدفع: آجل (غير مدفوعة)'}
if(p<t){return'الدفع: جزئي '+p+' '+w+' والباقي دين'}
return'الدفع: كامل '+w}
function ptag(v){var p=nz(v.pd),t=nz(v.tot),s=(p<=0?'آجل':(p<t?'جزئي':(v.m=='wal'?'محفظة':'نقدي')));
return'<small style="color:'+(p<t?'#b32626':'#1b7a3a')+'">['+s+']</small> '}
var oldShowI=showInv;
showInv=function(k){oldShowI(k);var v=S.inv[k],mb=document.querySelector('#md .mb');if(!v){return}if(!mb){return}
mb.insertAdjacentHTML('afterbegin','<div><b>'+payLbl(v)+'</b></div>');
mb.insertAdjacentHTML('beforeend','<br><button class="b r" onclick="delInv('+k+')">حذف الفاتورة وعكس أثرها</button>')};
var oldInvV2=invV;
invV=function(){return oldInvV2().replace(/(<div class="item" onclick="showInv\((\d+)\)"><span>)/g,function(m,a,k){return a+ptag(S.inv[k])})};
V.iv=invV;
var oldSlV=slV;
slV=function(){var h=oldSlV(),r='';
S.inv.forEach(function(v,k){if(v.t=='s'&&v.d==td()){r+='<div class="item" onclick="showInv('+k+')"><span>#'+v.id+' '+ptag(v)+e(v.pn)+'</span><b>'+v.tot+'</b></div>'}});
return h+'<div class="card"><b>فواتير اليوم (اضغط للتفاصيل أو الحذف)</b>'+(r===''?'<br><small>لا توجد</small>':r)+'</div>'};
V.sl=slV;
var oldAm=am;
am=function(a,n,w){oldAm(a,n,String(w)+' ['+(a=='cash'?'درج':'محفظة')+']');S.mv=S.mv.slice(0,200)};
