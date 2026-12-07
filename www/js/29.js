var sgF=false;
function sgOpen(k){sgF=false;
M('<h3>توقيع الاستلام</h3><canvas id="sgc" width="300" height="140" style="border:2px solid #333;background:#fff;touch-action:none;width:100%"></canvas><br><button class="b" onclick="sgSave('+k+')">حفظ</button> <button class="b g" onclick="sgClr()">مسح</button> <button class="b g" onclick="showInv('+k+')">رجوع</button>');
var c=$('sgc'),x=c.getContext('2d'),dr=false;x.lineWidth=2;x.lineCap='round';
function p(ev){var r=c.getBoundingClientRect();return[(ev.clientX-r.left)*c.width/r.width,(ev.clientY-r.top)*c.height/r.height]}
c.onpointerdown=function(ev){dr=true;var a=p(ev);x.beginPath();x.moveTo(a[0],a[1]);c.setPointerCapture(ev.pointerId)};
c.onpointermove=function(ev){if(!dr)return;var a=p(ev);x.lineTo(a[0],a[1]);x.stroke();sgF=true};
c.onpointerup=function(){dr=false}}
function sgClr(){var c=$('sgc');c.getContext('2d').clearRect(0,0,c.width,c.height);sgF=false}
function sgSave(k){if(!sgF){alert('وقّع أولا');return}S.inv[k].sig=$('sgc').toDataURL('image/png');sv();showInv(k)}
var oldShowG=showInv;
showInv=function(k){oldShowG(k);if(!on('sig'))return;
var v=S.inv[k],mb=document.querySelector('#md .mb');
if(!v)return;if(!mb)return;
var h='';
if(v.sig)h+='<div>توقيع المستلم:<br><img src="'+v.sig+'" style="width:160px;border:1px solid #ccc"></div>';
h+='<button class="b g" onclick="sgOpen('+k+')">'+(v.sig?'إعادة التوقيع':'توقيع الاستلام')+'</button>';
mb.insertAdjacentHTML('beforeend',h)};
