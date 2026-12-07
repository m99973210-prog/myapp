function scanBC(cb){var o=document.createElement('div');
o.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;background:#000;z-index:200;text-align:center;padding:12px';
o.innerHTML='<div id="scr" style="width:100%;max-width:420px;margin:30px auto"></div><button class="b r" id="scx2">إغلاق</button>';
document.body.appendChild(o);
var q=new Html5Qrcode('scr'),done=false;
var stop=function(){q.stop().catch(function(){}).then(function(){try{q.clear()}catch(x){}o.remove()})};
$('scx2').onclick=stop;
q.start({facingMode:'environment'},{fps:10,qrbox:{width:250,height:150}},function(t){if(done)return;done=true;stop();cb(String(t).trim())},function(){}).catch(function(er){alert('تعذر تشغيل الكاميرا: '+er);o.remove()})}
function saveNow(){try{sv();localStorage.setItem('alh_bak',JSON.stringify(S))}catch(x){}}
document.addEventListener('visibilitychange',function(){if(document.hidden)saveNow()});
window.addEventListener('pagehide',saveNow);
var EXD=60;
var oldIt3=itemsV;
itemsV=function(){var h=oldIt3();
h=h.replace('<button class="b" onclick="addIt()">','<label>تاريخ انتهاء الصلاحية (اختياري)</label><input id="x1" type="date"><button class="b" onclick="addIt()">');
h=h.replace(/<button class="b r" onclick="delIt\((\d+)\)">/g,function(m,i){return'<button class="b g" onclick="setExp('+i+')">صلاحية '+(S.items[i].x?S.items[i].x:'')+'</button>'+m});
return h};
V.it=itemsV;
var oldAdd2=addIt;
addIt=function(){var n=S.items.length,xv=$('x1')?$('x1').value:'';oldAdd2();
if(S.items.length>n&&xv){S.items[S.items.length-1].x=xv;sv();rl()}};
function setExp(i){var x=S.items[i];ask('انتهاء الصلاحية: '+e(x.n),[{k:'d',l:'التاريخ (اتركه فارغا للحذف)',t:'date',v:x.x}],function(v){x.x=v.d;sv();rl()})}
function expList(){var r=[],t0=new Date();t0.setHours(0,0,0,0);
S.items.forEach(function(x){if(!x.x||x.q<=0)return;var d=Math.round((new Date(x.x+'T00:00:00')-t0)/86400000);if(d<=EXD)r.push({n:x.n,d:d})});
r.sort(function(a,b){return a.d-b.d});return r}
var oldSlR=slR;
slR=function(){var p=$('skp')?$('skp').value:'';oldSlR();var n=$('skn');
if(n){n.insertAdjacentHTML('afterend','<input id="skp" type="tel" inputmode="tel" placeholder="هاتف الزبون الجديد (اختياري)">');$('skp').value=p}};
V.sl=slV;
var oldRec=recS;
recS=function(){var ph=$('skp')?$('skp').value.trim():'',kn=$('skn')?$('skn').value.trim():'',n=S.cus.length;oldRec();
if(kn!==''&&ph!==''&&S.cus.length>n){S.cus[S.cus.length-1].ph=ph;sv()}};
var oldPar=parV;
parV=function(){var h=oldPar();
if(SP)h=h.replace(/<button class="b r" onclick="delP\((\d+)\)">/g,function(m,i){return'<button class="b g" onclick="setPh('+i+')">الهاتف</button>'+m});
return h};
V.pa=parV;
function setPh(i){var c=S.cus[i];ask('هاتف '+e(c.n),[{k:'p',l:'الرقم',t:'tel',v:c.ph}],function(v){c.ph=v.p.trim();sv();rl()})}
function debtAge(c){if(c.bal<=0)return 0;var rem=c.bal,old=null;
for(var i=0;i<S.inv.length;i++){var v=S.inv[i];if(v.t!=='s'||v.pn!==c.n)continue;var due=v.tot-nz(v.pd);if(due<=0)continue;old=v.d;rem-=due;if(rem<=0)break}
if(!old)return 0;return Math.floor((new Date()-new Date(old+'T00:00:00'))/86400000)}
function dueList(){var r=[];S.cus.forEach(function(c,i){var a=debtAge(c);if(a>=30)r.push({i:i,n:c.n,b:c.bal,a:a})});return r}
function remind(i){var c=S.cus[i];if(!c.ph){alert('لا يوجد رقم لهذا الزبون. أضفه من تبويب الأطراف');return}
var m='السيد '+c.n+' نذكركم بوجود مبلغ مستحق '+c.bal+' نرجو التسديد. شكرا';
ask('رسالة التذكير',[{k:'m',l:'نص الرسالة',v:m}],function(v){location.href='sms:'+c.ph+'?body='+encodeURIComponent(v.m)})}
var oldHome=V.home;
V.home=function(){var h=oldHome(),l=expList(),dl=dueList(),a='';
if(l.length){a+='<div class="card" style="border:2px solid #b32626"><b>مواد تقترب صلاحيتها</b>'+l.map(function(x){return'<div class="item"><span>'+e(x.n)+'</span><b>'+(x.d<0?'منتهية منذ '+(-x.d)+' يوم':'باقي '+x.d+' يوم')+'</b></div>'}).join('')+'</div>'}
if(dl.length){a+='<div class="card" style="border:2px solid #d97706"><b>ديون مضى عليها شهر</b>'+dl.map(function(x){return'<div class="item"><span>'+e(x.n)+' - '+x.b+' ('+x.a+' يوم)</span><button class="b" onclick="remind('+x.i+')">تذكير</button></div>'}).join('')+'</div>'}
return a+h};
setTimeout(function(){var l=expList(),dl=dueList();
if((l.length>0||dl.length>0)&&S.xw!==td()){S.xw=td();sv();alert('تنبيه: '+l.length+' مادة تقترب صلاحيتها، و'+dl.length+' زبون عليه دين مضى عليه شهر. راجع الرئيسية')}},2500);
rl();
