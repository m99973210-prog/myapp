function u8b(s){var r=atob(s),a=new Uint8Array(r.length),i;for(i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a}
function b8u(a){var s='',i;for(i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s)}
function encKey(pw,salt){return crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']).then(function(k){
return crypto.subtle.deriveKey({name:'PBKDF2',salt:salt,iterations:100000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])})}
function encTxt(txt,pw){var salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
return encKey(pw,salt).then(function(k){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,new TextEncoder().encode(txt))}).then(function(c){
return JSON.stringify({alhenc:1,s:b8u(salt),i:b8u(iv),d:b8u(new Uint8Array(c))})})}
function decTxt(obj,pw){return encKey(pw,u8b(obj.s)).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:u8b(obj.i)},k,u8b(obj.d))}).then(function(p){return new TextDecoder().decode(p)})}
function encOn(){return on('enc')&&!!S.ep}
function encPw(){return S.epw}
MODS.enc=function(){return'<div class="card"><b>تشفير النسخ</b><br>الحالة: '+(S.ep?'مفعّل':'غير محدد')+'<br><small>تنبيه: نسيان كلمة السر يعني ضياع النسخ نهائيا</small><br><button class="b" onclick="encSet()">تحديد كلمة السر</button> <button class="b r" onclick="encOff()">إلغاء التشفير</button></div>'};
function encSet(){ask('كلمة سر النسخ',[{k:'p',l:'الكلمة',t:'password'},{k:'q',l:'تأكيد',t:'password'}],function(v){
if(v.p.length<4){alert('الكلمة قصيرة');return}
if(v.p!==v.q){alert('الكلمتان مختلفتان');return}
S.ep=hsh(v.p);S.epw=v.p;sv();rl();alert('تم. احفظ الكلمة في مكان آمن')})}
function encOff(){S.ep='';S.epw='';sv();rl()}
