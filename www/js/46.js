function loadJs(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;s.onerror=function(){alert('تعذر تحميل مكتبة PDF')};document.head.appendChild(s)}
function needPdf(cb){if(window.html2canvas&&window.jspdf){cb();return}
loadJs('h2c.js',function(){loadJs('jspdf.js',cb)})}
function pdfOut(bl,nm){try{var fl=new File([bl],nm,{type:'application/pdf'});
if(navigator.canShare&&navigator.canShare({files:[fl]})){navigator.share({files:[fl],title:nm}).catch(function(){});return}}catch(x){}
var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=nm;document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},1000)}
function pdfShare(){var el=document.querySelector('#md .mb');if(!el)return;
needPdf(function(){html2canvas(el,{scale:1.5,backgroundColor:'#ffffff',ignoreElements:function(n){return n.tagName=='BUTTON'}}).then(function(cv){
var w=cv.width,h=cv.height,P=window.jspdf.jsPDF,d=new P({unit:'px',format:[w,h],orientation:w>h?'l':'p'});
d.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,w,h);
pdfOut(d.output('blob'),'alhasib-'+td()+'.pdf')}).catch(function(er){alert('تعذر إنشاء PDF: '+er)})})}
var pdfBtn=' <button class="b" onclick="pdfShare()">مشاركة PDF</button>';
var oldShowP=showInv;
showInv=function(k){oldShowP(k);var mb=document.querySelector('#md .mb');if(mb)mb.insertAdjacentHTML('beforeend',pdfBtn)};
var oldBcP=bc;
bc=function(t,ti){oldBcP(t,ti);var mb=document.querySelector('#md .mb');if(mb)mb.insertAdjacentHTML('beforeend',pdfBtn)};
rl();
