function payChg(keep){var pm=$('pm'),pd=$('pd');if(!pm){return}if(!pd){return}
var t=f(cart.reduce(function(s,l){return s+l.p*l.q},0));
if(pm.value=='credit'){pd.value=0}else{if(!keep){pd.value=t}}}
var oldRcP=rc;
rc=function(){var pv=$('pm')?$('pm').value:'';oldRcP();
if(SL){return}var pm=$('pm');if(!pm){return}
pm.innerHTML='<option value="credit">غير مدفوعة (دين على المورد)</option><option value="cash">مدفوعة نقدا من الدرج</option><option value="wal">مدفوعة من المحفظة</option>';
pm.value=(pv===''?'credit':pv);
if(pm.value===''){pm.value='credit'}
pm.onchange=function(){payChg(false)};payChg(true)};
var oldSaveP=saveI;
saveI=function(){var pmE=$('pm'),m=pmE?pmE.value:'cash';
if(!SL&&m=='credit'){$('pd').value=0}
var n=S.inv.length;oldSaveP();
if(S.inv.length>n){S.inv[0].m=m;sv();showInv(0)}};
