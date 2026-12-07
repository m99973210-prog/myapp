var LK='BEuhFcMHt285xGZnUSZQOhv6Q-hh2R0RwVOv_KXRyFDN0HtVRiGjlLcqoSkc4mh6_lpoMY3ts79_AfFicfam3hM',LS='alh_lic',LD='alh_dev',LT='alh_seen',GID='';
function b64u(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';var r=atob(s),a=new Uint8Array(r.length);for(var i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a}
function devLocal(){var d=null;try{d=localStorage.getItem(LD)}catch(x){}
if(!d){d='';for(var i=0;i<12;i++)d+='0123456789ABCDEF'[Math.floor(Math.random()*16)];try{localStorage.setItem(LD,d)}catch(x){}}
return d}
function devId(cb){try{var P=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Device;
if(P){P.getId().then(function(r){cb(String(r.identifier).replace(/[^0-9a-zA-Z]/g,'').slice(0,16).toUpperCase())}).catch(function(){cb(devLocal())});return}}catch(x){}
cb(devLocal())}
function tdn(){var d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function dl(n){var y=Math.floor(n/10000),m=Math.floor(n/100)%100,d=n%100,t=new Date();
return Math.round((new Date(y,m-1,d)-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/86400000)}
function chk(code,id,cb){try{var p=code.trim().split('.');
if(p.length!=2){cb(0);return}
var msg=b64u(p[0]),sig=b64u(p[1]),q=new TextDecoder().decode(msg).split(':');
if(q[0]!==id){cb(0);return}
crypto.subtle.importKey('raw',b64u(LK),{name:'ECDSA',namedCurve:'P-256'},false,['verify']).then(function(k){
return crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,sig,msg)}).then(function(ok){
cb(ok?parseInt(q[1],10):0)}).catch(function(){cb(0)})}catch(x){cb(0)}}
function lock(msg){var o=$('lk');
if(!o){o=document.createElement('div');o.id='lk';
o.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;background:#1e3a8a;color:#fff;z-index:99;padding:24px;overflow:auto;text-align:center';
document.body.appendChild(o)}
if(o.style.display=='block'&&o.getAttribute('data-m')===msg)return;
o.setAttribute('data-m',msg);
o.innerHTML='<h2>alhasib</h2><p>'+msg+'</p><p>معرّف جهازك:</p><div style="font-size:22px;letter-spacing:2px;background:#fff;color:#000;padding:12px;border-radius:8px">'+GID+'</div><br><button class="b" onclick="cp(GID)">نسخ المعرّف</button><p>أرسل المعرّف للمطوّر ثم الصق كود التفعيل:</p><textarea id="lc" style="width:100%;height:90px"></textarea><br><button class="b" onclick="act()">تفعيل</button>';
o.style.display='block'}
function unlock(ex){var o=$('lk');if(o)o.style.display='none';
var h=document.querySelector('h1');if(h)h.textContent=ex>=99991231?'alhasib':'alhasib - باقي '+dl(ex)+' يوم'}
function gate(){devId(function(id){GID=id;
var seen=0,code=null,now=Date.now();
try{seen=+localStorage.getItem(LT);code=localStorage.getItem(LS)}catch(x){}
if(seen>0&&now<seen-86400000){lock('وقت الجهاز غير صحيح. صحّح التاريخ والوقت');return}
if(!code){var tr=0;try{tr=+localStorage.getItem('alh_trial')}catch(x){}
if(!tr){tr=now;try{localStorage.setItem('alh_trial',String(tr))}catch(x){}}
var left=30-Math.floor((now-tr)/86400000);
if(left<=0){lock('انتهت الفترة التجريبية. أرسل المعرّف للمطوّر لتحصل على كود التفعيل');return}
try{localStorage.setItem(LT,String(Math.max(now,seen)))}catch(x){}
var o2=$('lk');if(o2)o2.style.display='none';
var h2=document.querySelector('h1');if(h2)h2.textContent='alhasib - تجريبي باقي '+left+' يوم';return}
chk(code,id,function(ex){
if(!ex){lock('الترخيص غير صالح');return}
if(ex<tdn()){lock('انتهت مدة الاستخدام. تواصل مع المطوّر للتجديد');return}
try{localStorage.setItem(LT,String(Math.max(now,seen)))}catch(x){}
unlock(ex)})})}
function act(){var c=$('lc').value.trim();
chk(c,GID,function(ex){
if(!ex){alert('الكود غير صحيح لهذا الجهاز');return}
if(ex<tdn()){alert('هذا الكود منتهي');return}
try{localStorage.setItem(LS,c)}catch(x){}
$('lk').setAttribute('data-m','');gate()})}
lock('جارٍ التحقق...');
gate();
setInterval(gate,60000);
