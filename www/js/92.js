/* 92: الصوت والأوامر الصوتية */
FT.push(['vcm','الأوامر الصوتية (زر الميكروفون)','أدوات']);
function typedCmd(cb){ask('اكتب الأمر أو استخدم ميكروفون لوحة المفاتيح',[{k:'t',l:'الأمر'}],function(v){if(v.t.trim()!=='')cb(v.t.trim())})}
function listenOnce(cb){var P=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.SpeechRecognition;
if(!P){typedCmd(cb);return}
var lang=S.lg==='en'?'en-US':'ar-SA';
P.available().then(function(r){
if(!r.available){alert('خدمة التعرف على الكلام غير متوفرة. اكتب الأمر');typedCmd(cb);return}
return P.requestPermissions().then(function(){
return P.start({language:lang,maxResults:1,prompt:'تحدث الآن',partialResults:false,popup:true}).then(function(x){
var m=x&&x.matches;if(m&&m.length){cb(m[0])}else{alert('لم أسمع شيئا')}})})
}).catch(function(er){alert('تعذر التسجيل: '+(er&&er.message?er.message:er))})}
vqMic=function(){listenOnce(function(t){$('vqi').value=t;vqGo()})};
tkV=function(){listenOnce(function(t){ask('تأكيد المهمة',[{k:'t',l:'النص',v:t},{k:'d',l:'الموعد (اختياري)',t:'date'}],function(v){tkAdd(v.t.trim(),v.d)})})};
var NW={'واحد':1,'واحده':1,'اثنين':2,'اتنين':2,'ثلاثه':3,'ثلاث':3,'اربعه':4,'اربع':4,'خمسه':5,'خمس':5,'سته':6,'سبعه':7,'ثمانيه':8,'تسعه':9,'عشره':10,'نصف':0.5};
function nrm(s){return String(s).replace(/[\u064B-\u0652\u0640]/g,'').replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/\u0629/g,'\u0647').replace(/\u0649/g,'\u064A').replace(/[\u0660-\u0669]/g,function(d){return String(d.charCodeAt(0)-1632)}).toLowerCase()}
function toks(t){var a=nrm(t).replace(/[,\u060C]/g,' ').split(/\s+/).filter(function(w){return w!==''}),r=[];
a.forEach(function(w){var n=null;if(/^\d+(\.\d+)?$/.test(w)){n=parseFloat(w)}else if(NW[w]!==undefined){n=NW[w]}
if((w==='الف'||w==='الاف')&&r.length&&r[r.length-1].n!==null){r[r.length-1].n=r[r.length-1].n*1000;return}
r.push({w:w,n:n})});return r}
function inA(a,w){return a.indexOf(w)>=0}
function pick(list,txt){var b=-1,bl=0;list.forEach(function(x,i){var nm=nrm(x.n).trim();if(nm!==''&&txt.indexOf(nm)>=0&&nm.length>bl){b=i;bl=nm.length}});
if(b>=0)return b;
var ws=txt.split(' ');list.forEach(function(x,i){if(b>=0)return;nrm(x.n).split(' ').forEach(function(w){if(w.length>=3&&ws.indexOf(w)>=0&&b<0)b=i})});return b}
function firstNum(tk,from){var j;for(j=from;j<tk.length;j++){if(tk[j].n!==null)return j}return -1}
function pCmd(t){var tk=toks(t);
while(tk.length&&inA(['سجل','اريد','لو','سمحت'],tk[0].w))tk.shift();
if(!tk.length)return null;
var w0=tk[0].w,rest=tk.slice(1),words=rest.map(function(x){return x.w}),txt=words.join(' ');
if(inA(['بيع','بع','بعت'],w0)){
var pi=words.indexOf('بسعر'),pr=null,qi,ii;
if(pi>=0){var pj=firstNum(rest,pi+1);if(pj>=0)pr=rest[pj].n}
qi=firstNum(rest,0);if(pi>=0&&qi>=0&&qi>pi){qi=-1}
ii=pick(S.items,words.filter(function(w,k){return rest[k].n===null}).join(' '));
if(ii<0)return{err:'لم أجد المادة'};
var cr=inA(words,'اجل')?true:inA(words,'دين'),ci=pick(S.cus,txt);
if(cr&&ci<0)return{err:'لم أجد اسم الزبون للبيع الآجل'};
return{k:'s',i:ii,q:qi>=0?rest[qi].n:1,p:pr,cr:cr,c:ci}}
if(inA(['دفعه','دفعات','استلم','قبض','سدد'],w0)){
var ci2=pick(S.cus,txt),ai=firstNum(rest,0);
if(ci2<0)return{err:'لم أجد الزبون'};
if(ai<0)return{err:'لم أسمع المبلغ'};
return{k:'p',c:ci2,a:rest[ai].n,w:inA(words,'محفظه')}}
if(inA(['مصروف','مصاريف','صرف'],w0)){
var ei=firstNum(rest,0);if(ei<0)return{err:'لم أسمع المبلغ'};
var nt=rest.filter(function(x){return x.n===null&&x.w!=='محفظه'}).map(function(x){return x.w}).join(' ');
return{k:'e',a:rest[ei].n,n:nt!==''?nt:'مصروف',w:inA(words,'محفظه')}}
return null}
function vcDesc(c){if(c.k==='s'){var x=S.items[c.i];return'بيع '+e(x.n)+' كمية '+c.q+' بسعر '+(c.p?c.p:x.pr)+(c.cr?' آجل على '+e(S.cus[c.c].n):' نقدا')}
if(c.k==='p')return'استلام دفعة '+c.a+' من '+e(S.cus[c.c].n)+(c.w?' إلى المحفظة':' إلى الدرج');
return'مصروف '+c.a+' ('+e(c.n)+') من '+(c.w?'المحفظة':'الدرج')}
function vcDo(t){var c=pCmd(t);
if(!c){alert('لم أفهم الأمر. أمثلة: بيع رز 2، سجل دفعة أحمد 5000، مصروف 3000 كهرباء');return}
if(c.err){alert(c.err);return}
M('<h3>تأكيد الأمر</h3><small>'+e(t)+'</small><div style="margin:8px 0"><b>'+vcDesc(c)+'</b></div><button class="b" id="vcok">تنفيذ</button> <button class="b g" onclick="cl()">إلغاء</button>');
$('vcok').onclick=function(){cl();vcRun(c)}}
function vcRun(c){
if(c.k==='s'){go('sl');$('ss').value=String(c.i);slP();$('sq').value=String(c.q);
if(c.p){$('sp').value=String(c.p)}
$('sm').value=c.cr?'credit':'cash';
if(c.c>=0){$('sk').value=String(c.c)}
sell1();return}
if(c.k==='p'){var cu=S.cus[c.c];cu.bal=f(cu.bal-c.a);am(c.w?'wal':'cash',c.a,'دفعة من '+cu.n+' (صوتي)');sv();rl();alert('تم تسجيل الدفعة');return}
var ac=c.w?'wal':'cash';exs().unshift({d:td(),k:'e',n:c.n,a:c.a,m:ac});am(ac,-c.a,'مصروف: '+c.n);sv();rl();alert('تم تسجيل المصروف')}
var oldHk92=ftHook;
ftHook=function(){oldHk92();var b=$('vcb');
if(on('vcm')){if(!b){b=document.createElement('button');b.id='vcb';b.textContent='🎤';
b.style.cssText='position:fixed;right:10px;bottom:76px;z-index:8;border:0;border-radius:50%;width:52px;height:52px;font-size:22px;background:#1b7a3a;color:#fff';
b.onclick=function(){listenOnce(vcDo)};document.body.appendChild(b)}}else{if(b)b.remove()}};
rl();
