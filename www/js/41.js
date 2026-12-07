var oldItB=itemsV;
itemsV=function(){var h=oldItB();if(!on('bin'))return h;
return h.replace(/<button class="b r" onclick="delIt\((\d+)\)">/g,function(m,i){var x=S.items[i];
return'<button class="b g" onclick="binSet('+i+')">موقع: '+e(OR(x.loc,'-'))+'</button>'+m})};
V.it=itemsV;
function binSet(i){var x=S.items[i];ask('موقع '+e(x.n),[{k:'l',l:'الممر والرف (مثلا ب-4)',v:OR(x.loc,'')}],function(v){x.loc=v.l.trim();sv();rl()})}
function beep(){try{var A=OR(window.AudioContext,window.webkitAudioContext),a=new A(),o=a.createOscillator();
o.connect(a.destination);o.frequency.value=900;o.start();setTimeout(function(){o.stop();a.close()},120)}catch(x){}}
var oldSlV5=slV;
slV=function(){var h=oldSlV5();if(!on('cont'))return h;
return h.replace('onclick="scanSl()">مسح باركود</button>','onclick="scanSl()">مسح باركود</button> <button class="b g" onclick="scanCont()">مسح متواصل</button>')};
V.sl=slV;
function contMsg(t){var m=$('scm');if(m)m.textContent=t}
function contAdd(t){var sc=scaleParse(t),j=sc?findCode(sc.plu):findCode(t);
if(j<0){contMsg('باركود غير موجود: '+t);return}
var x=S.items[j],qty=sc?sc.w:1;
var ex=scart.filter(function(l){return l.i==j&&l.p==x.pr})[0];
var tot=f(qty+(ex?ex.q:0));
if(tot>x.q){contMsg('الكمية غير كافية: '+x.n);return}
if(ex){ex.q=tot}else{scart.push({i:j,n:x.n,q:qty,p:x.pr,c:f(ec(x))})}
beep();contMsg(x.n+' ✓ الإجمالي '+tot)}
function scanCont(){var o=document.createElement('div');
o.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;background:#000;z-index:200;text-align:center;padding:12px';
o.innerHTML='<div id="scr2" style="width:100%;max-width:420px;margin:20px auto"></div><div id="scm" style="color:#fff;min-height:44px;font-size:18px"></div><button class="b r" id="scx3">إنهاء</button>';
document.body.appendChild(o);
var q=new Html5Qrcode('scr2'),last='',lt=0;
function stop(){q.stop().catch(function(){}).then(function(){try{q.clear()}catch(x){}o.remove();slR()})}
$('scx3').onclick=stop;
q.start({facingMode:'environment'},{fps:10,qrbox:{width:250,height:150}},function(t){
t=String(t).trim();var n=Date.now();
if(t===last&&n-lt<2500)return;
last=t;lt=n;contAdd(t)},function(){}).catch(function(er){alert('تعذر تشغيل الكاميرا: '+er);o.remove()})}
