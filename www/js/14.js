var oldSlR2=slR;
slR=function(){oldSlR2();var el=$('scx');if(!el)return;if(on('hold'))el.insertAdjacentHTML('beforeend',holdH())};
function holdH(){var h='<br><button class="b g" onclick="holdB()">تعليق الفاتورة</button>';
(S.hd?S.hd:[]).forEach(function(x,k){h+='<div class="item"><span>معلقة '+x.t+' ('+x.c.length+' بند)</span><span><button class="b" onclick="unh('+k+')">استرجاع</button> <button class="b r" onclick="S.hd.splice('+k+',1);sv();slR()">✕</button></span></div>'});return h}
function holdB(){if(!scart.length){alert('الفاتورة فارغة');return}if(!S.hd)S.hd=[];S.hd.push({c:scart,t:new Date().toLocaleTimeString()});scart=[];sv();slR()}
function unh(k){if(scart.length){alert('علّق الفاتورة الحالية أولا');return}scart=S.hd.splice(k,1)[0].c;sv();slR()}
var oldAddS=addS;
addS=function(){if(on('margin')){var x=S.items[$('ss').value],p=nz($('sp').value);
if(x&&p<ec(x)&&!confirm('السعر أقل من الكلفة ('+f(ec(x))+'). متابعة؟'))return}oldAddS()};
function scaleParse(c){c=String(c).trim();if(on('scale')&&c.length==13&&(c.slice(0,2)=='20'||c.slice(0,2)=='21'))return{plu:String(parseInt(c.slice(2,7),10)),w:parseInt(c.slice(7,12),10)/1000};return null}
function findCode(c){var j=-1;S.items.forEach(function(x,i){if(String(x.code)==c||String(parseInt(x.code,10))==c)j=i});return j}
scanSl=function(){scanBC(function(c){var sc=scaleParse(c),j=sc?findCode(sc.plu):findCode(String(c).trim());
if(j<0){alert('باركود غير موجود');return}$('ss').value=j;slP();if(sc){$('sq').value=sc.w;slQ()}})};
