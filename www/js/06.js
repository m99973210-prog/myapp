function waitMod(P,n,ok){P.isGoogleBarcodeScannerModuleAvailable().then(function(r){
if(r.available){ok();return}
if(n<=0){alert('لم يكتمل التنزيل. أعد المحاولة بعد قليل');return}
setTimeout(function(){waitMod(P,n-1,ok)},2000)})}
function scanBC(cb){var P=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.BarcodeScanner;
if(!P){var m=prompt('اكتب الباركود');if(m)cb(m);return}
var run=function(){P.scan().then(function(r){
if(r.barcodes.length)cb(String(r.barcodes[0].rawValue).trim())}).catch(function(er){
var s=String(er.message);if(s.indexOf('cancel')<0)alert('تعذر المسح: '+s)})};
P.isGoogleBarcodeScannerModuleAvailable().then(function(r){
if(r.available){run();return}
alert('سيتم تنزيل مكوّن الماسح لمرة واحدة. اضغط موافق وانتظر قليلاً');
P.installGoogleBarcodeScannerModule().then(function(){waitMod(P,30,run)}).catch(function(er){alert('فشل التنزيل: '+er.message)})
}).catch(function(){run()})}
