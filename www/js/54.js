function pdfPrint(){var el=document.querySelector('#md .mb');if(!el){alert('لا توجد فاتورة مفتوحة');return}
var w=window.open('','_blank');
if(!w){window.print();return}
w.document.write('<html dir="rtl"><head><meta charset="utf-8"></head><body>'+el.innerHTML+'');w.document.close();w.print()}
function pdfShare(){var el=document.querySelector('#md .mb');
if(!el){alert('لا توجد فاتورة مفتوحة');return}
alert('جاري تجهيز PDF...');
needPdf(function(){
if(!window.html2canvas){alert('مكتبة الصورة لم تحمل');return}
if(!window.jspdf){alert('مكتبة PDF لم تحمل');return}
html2canvas(el,{scale:1.5,backgroundColor:'#ffffff'}).then(function(cv){
try{var P=window.jspdf.jsPDF,w=cv.width,h=cv.height,d=new P({unit:'px',format:[w,h],orientation:w>h?'l':'p'});
d.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,w,h);
pdfOut(d.output('blob'),'alhasib-'+td()+'.pdf')}catch(er){alert('فشل إنشاء الملف: '+er.message);pdfPrint()}
}).catch(function(er){alert('فشل تصوير الفاتورة: '+er);pdfPrint()})})}
