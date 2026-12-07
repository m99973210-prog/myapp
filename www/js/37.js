MODS.lost=function(){var h='<div class="card"><b>دفتر المفقودات والأمانات</b><br><small>سجّل أي غرض نسيه زبون في المحل</small>';
h+='<input id="ln" placeholder="وصف الغرض (مثلا: مفاتيح)"><input id="lw" placeholder="اسم أو هاتف صاحبه (إن عُرف)">';
h+='<label>صورة (اختياري)</label><input id="lf" type="file" accept="image/*">';
h+='<button class="b" onclick="loAdd()">حفظ</button></div>';
h+='<div class="card">'+lst(OR(S.lo,[]),function(x){var i=S.lo.indexOf(x);
return'<div class="it"><b>'+e(x.n)+'</b> <small>'+x.d+'</small><br>صاحبه: '+e(OR(x.w,'غير معروف'))+'<br>'
+(x.dn?'<small style="color:#1b7a3a">سُلّم بتاريخ '+x.dn+'</small>':'<button class="b" onclick="loDone('+i+')">تم التسليم</button>')
+(x.im?' <button class="b g" onclick="loImg('+i+')">الصورة</button>':'')+' <button class="b r" onclick="loDel('+i+')">حذف</button></div>'})+'</div>';
return h};
function loSave(n,w,im){if(!S.lo)S.lo=[];
S.lo.unshift({n:n,w:w,d:td(),im:im,dn:''});
try{localStorage.setItem('alh',JSON.stringify(S))}catch(er){S.lo.shift();alert('الذاكرة ممتلئة. احذف صورا قديمة');return}
rl()}
function loAdd(){var n=$('ln').value.trim(),w=$('lw').value.trim(),fl=$('lf').files[0];
if(n===''){alert('اكتب وصف الغرض');return}
if(!fl){loSave(n,w,'');return}
var rd=new FileReader();
rd.onload=function(){var im=new Image();
im.onload=function(){var k=Math.min(1,500/im.width),cv=document.createElement('canvas');
cv.width=im.width*k;cv.height=im.height*k;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
loSave(n,w,cv.toDataURL('image/jpeg',0.5))};
im.src=rd.result};
rd.readAsDataURL(fl)}
function loDone(i){S.lo[i].dn=td();sv();rl()}
function loImg(i){M('<img src="'+S.lo[i].im+'" style="max-width:100%"><br><button class="b g" onclick="cl()">إغلاق</button>')}
function loDel(i){if(confirm('حذف السجل؟')){S.lo.splice(i,1);sv();rl()}}
