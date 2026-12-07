function scanBC(cb){var P=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.BarcodeScanner;
if(!P){var m=prompt('اكتب الباركود');if(m)cb(m);return}
P.scan().then(function(r){if(r.barcodes.length)cb(r.barcodes[0].rawValue)}).catch(function(er){alert('تعذر المسح: '+er.message)})}
var oldItems=itemsV;
itemsV=function(){var h=oldItems();
return h.replace('<button class="b" onclick="addIt()">','<select id="u1"><option value="k">يباع بالكيلو</option><option value="p">يباع بالقطعة</option></select><button class="b g" onclick="scanFor()">مسح باركود</button> <button class="b" onclick="addIt()">')};
function scanFor(){scanBC(function(c){$('c1').value=c})}
var oldAdd=addIt;
addIt=function(){var u=$('u1').value,n=S.items.length;oldAdd();
if(S.items.length>n){S.items[S.items.length-1].u=u;sv();rl()}};
var oldInv=invV;
invV=function(){var h=oldInv();
return h.replace('placeholder="الكمية">','placeholder="الكمية"><input id="ia" type="number" inputmode="decimal" placeholder="أو المبلغ (تحسب الكمية)" oninput="byAmt()"><button class="b g" onclick="scanInv()">مسح باركود</button>')};
function byAmt(){var p=nz($('ip').value);if(p>0)$('iq').value=Math.round(nz($('ia').value)/p*1000)/1000}
function scanInv(){scanBC(function(c){c=String(c).trim();$('cd').value=c;
var j=-1;S.items.forEach(function(x,i){if(x.code==c)j=i});
if(j>=0){$('is').value=j;fillP();return}
if(SL){alert('هذا الباركود غير موجود');return}
if(!confirm('باركود جديد. إضافته كمادة جديدة؟'))return;
ask('مادة جديدة',[{k:'n',l:'الاسم'},{k:'k',l:'الكلفة',t:'number'},{k:'p',l:'نسبة الربح %',t:'number'}],function(v){
if(v.n===''||v.k<=0){alert('الاسم والكلفة مطلوبان');return}
var it={n:v.n,code:c,c:v.k,s:0,p:v.p,q:0,u:'k'};it.pr=pr2(it);S.items.push(it);sv();rl();
$('is').value=S.items.length-1;fillP()})})}
V.it=itemsV;V.iv=invV;
rl();
