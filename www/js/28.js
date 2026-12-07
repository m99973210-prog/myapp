FT.push(['qri','فاتورة QR','البيع']);
FT.push(['sig','توقيع استلام الفاتورة','البيع']);
FT.push(['vault','الخزنة الرقمية للوثائق','أدوات']);
FT.push(['rf','كوبونات الإحالة','الزبائن']);
MR.push('vault','rf');
function qrImg(t){try{var q=qrcode(0,'M');q.addData(t);q.make();return q.createDataURL(4,2)}catch(x){return''}}
var oldShowQ=showInv;
showInv=function(k){oldShowQ(k);if(!on('qri'))return;
var v=S.inv[k],mb=document.querySelector('#md .mb');
if(!v)return;if(!mb)return;
var im=qrImg('ALH;'+v.id+';'+v.d+';'+v.tot);
if(im!=='')mb.insertAdjacentHTML('beforeend','<div style="text-align:center"><img src="'+im+'" style="width:140px"></div>')};
