var pdfStep='';
function pdfMsg(t){pdfStep=t;var m=$('pdm');if(!m){var mb=document.querySelector('#md .mb');if(!mb)return;mb.insertAdjacentHTML('afterbegin','<div id="pdm" style="background:#fffbe6;padding:6px;font-size:13px"></div>');m=$('pdm')}if(m)m.textContent=t}
function pdfShare(){var el=document.querySelector('#md .mb');
if(!el){alert('لا توجد فاتورة مفتوحة');return}
var done=false;
pdfMsg('1) بدء التجهيز');
var tm=setTimeout(function(){if(!done)pdfMsg('توقف عند: '+pdfStep+' (أرسل لي هذا النص)')},12000);
needPdf(function(){
pdfMsg('2) المكتبات حملت: صورة='+(!!window.html2canvas)+' pdf='+(!!window.jspdf));
if(!window.html2canvas){return}
if(!window.jspdf){return}
html2canvas(el,{scale:1.2,backgroundColor:'#ffffff',logging:false}).then(function(cv){
pdfMsg('3) تم تصوير الفاتورة '+cv.width+'x'+cv.height);
try{var P=window.jspdf.jsPDF,w=cv.width,h=cv.height,d=new P({unit:'px',format:[w,h],orientation:w>h?'l':'p'});
d.addImage(cv.toDataURL('image/jpeg',0.9),'JPEG',0,0,w,h);
pdfMsg('4) تم إنشاء الملف، جاري المشاركة');
var bl=d.output('blob');done=true;clearTimeout(tm);
pdfOut(bl,'alhasib-'+td()+'.pdf');pdfMsg('5) أُرسل للمشاركة')}catch(er){pdfMsg('فشل الإنشاء: '+er.message)}
}).catch(function(er){pdfMsg('فشل التصوير: '+er)})})}
rl();
