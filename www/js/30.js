function vtDays(x){var t0=new Date();t0.setHours(0,0,0,0);return Math.round((new Date(x.x+'T00:00:00')-t0)/86400000)}
MODS.vault=function(){var h='<div class="card"><b>الخزنة الرقمية للوثائق</b><br><small>صور العقود والتراخيص مع تنبيه قبل الانتهاء</small>';
h+='<input id="vn" placeholder="اسم الوثيقة"><label>تاريخ الانتهاء (اختياري)</label><input id="vd" type="date">';
h+='<label>صورة الوثيقة</label><input id="vf" type="file" accept="image/*" onchange="vtAdd(this)"></div>';
h+='<div class="card">'+lst(S.vt?S.vt:[],function(x){var i=S.vt.indexOf(x),s='';
if(x.x){var d=vtDays(x);s='<small style="color:'+(d<=30?'#b32626':'#555')+'">'+(d<0?'منتهية':'باقي '+d+' يوم')+'</small>'}
return'<div class="it"><b>'+e(x.n)+'</b> '+s+'<br><button class="b" onclick="vtShow('+i+')">عرض</button><button class="b r" onclick="vtDel('+i+')">حذف</button></div>'})+'</div>';
return h};
function vtAdd(inp){var fl=inp.files[0];if(!fl)return;
var n=$('vn').value.trim(),d=$('vd').value;
if(n===''){alert('اكتب اسم الوثيقة أولا');inp.value='';return}
var rd=new FileReader();
rd.onload=function(){var im=new Image();
im.onload=function(){var k=Math.min(1,700/im.width),cv=document.createElement('canvas');
cv.width=im.width*k;cv.height=im.height*k;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
if(!S.vt)S.vt=[];
S.vt.unshift({n:n,x:d,im:cv.toDataURL('image/jpeg',0.6)});
try{localStorage.setItem('alh',JSON.stringify(S))}catch(er){S.vt.shift();alert('الذاكرة ممتلئة. احذف وثائق قديمة');return}
rl()};
im.src=rd.result};
rd.readAsDataURL(fl)}
function vtShow(i){var x=S.vt[i];M('<h3>'+e(x.n)+'</h3><img src="'+x.im+'" style="max-width:100%"><br><button class="b g" onclick="cl()">إغلاق</button>')}
function vtDel(i){if(confirm('حذف الوثيقة؟')){S.vt.splice(i,1);sv();rl()}}
var oldHomeV=V.home;
V.home=function(){var h=oldHomeV();if(!on('vault'))return h;
var a=(S.vt?S.vt:[]).filter(function(x){return x.x&&vtDays(x)<=30});
if(!a.length)return h;
return'<div class="card" style="border:2px solid #b32626"><b>وثائق تقترب من الانتهاء</b>'+a.map(function(x){var d=vtDays(x);return row(e(x.n),d<0?'منتهية':'باقي '+d+' يوم')}).join('')+'</div>'+h};
