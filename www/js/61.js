function b64Of(bl,cb){var r=new FileReader();r.onload=function(){cb(String(r.result).split(',')[1])};r.readAsDataURL(bl)}
function pdfOut(bl,nm){var P=window.Capacitor&&Capacitor.Plugins;
if(!(P && P.Filesystem && P.Share)){pdfMsg('الإضافات الأصلية غير موجودة');return}
b64Of(bl,function(b){
P.Filesystem.writeFile({path:nm,data:b,directory:'CACHE'}).then(function(r){
pdfMsg('6) كُتب الملف، فتح المشاركة');
return P.Share.share({title:nm,url:r.uri,dialogTitle:'مشاركة الفاتورة'})
}).catch(function(er){pdfMsg('فشلت المشاركة: '+(er&&er.message?er.message:er))})})}
rl();
