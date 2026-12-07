var oldSlR3=slR;
slR=function(){var w=$('smw')?$('smw').value:'';oldSlR3();
if(!on('mix'))return;var sd=$('sd');if(!sd)return;
sd.insertAdjacentHTML('afterend','<input id="smw" type="number" inputmode="decimal" placeholder="مبلغ يدفع من المحفظة (والباقي حسب الطريقة)">');
if(w!==''){$('smw').value=w}};
var oldRecS3=recS;
recS=function(){if(!on('mix')){oldRecS3();return}
var w=nz($('smw')?$('smw').value:0);
if(w<=0){oldRecS3();return}
var m=$('sm').value;if(m=='wal'){oldRecS3();return}
var n=S.inv.length;oldRecS3();
if(S.inv.length>n){var v=S.inv[0],mv=Math.min(w,nz(v.pd));
if(mv>0){am('cash',-mv,'تعديل دفع مختلط #'+v.id);am('wal',mv,'دفع مختلط محفظة #'+v.id);v.mw=mv;sv();rl()}}};
