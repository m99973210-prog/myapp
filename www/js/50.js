function lgScreen(msg){var o=$('lgo');
if(!o){o=document.createElement('div');o.id='lgo';
o.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;background:#1e3a8a;color:#fff;z-index:90;padding:24px;overflow:auto;text-align:center';
document.body.appendChild(o)}
o.innerHTML='<h2>alhasib</h2><p>'+OR(msg,'تسجيل الدخول')+'</p><input id="lgn" placeholder="اسم المستخدم (اتركه فارغا للمدير)"><input id="lgp" type="password" placeholder="كلمة المرور"><button class="b" onclick="lgGo()">دخول</button>';
o.style.display='block'}
function lgGo(){var n=$('lgn').value.trim(),p=$('lgp').value,hp=hsh(p);
if(S.ah&&hp===S.ah){CU={n:'المدير',r:'a'};lgIn();return}
var u=usrs().filter(function(x){return x.n===n&&x.h===hp})[0];
if(u&&n!==''){CU={n:u.n,r:'u',i:usrs().indexOf(u)};lgIn();return}
alert('بيانات الدخول غير صحيحة')}
function lgIn(){CU.t0=Date.now();var o=$('lgo');if(o)o.style.display='none';rl()}
function lgOut(){if(CU&&CU.r=='u')usrAcc(0);CU=null;if(S.ah||usrs().length)lgScreen('تسجيل الدخول');else rl()}
function usrAcc(){if(!CU||CU.r!='u')return;var u=usrs()[CU.i];if(!u)return;
var d=Math.round((Date.now()-CU.t0)/1000);u.sec=nz(u.sec)+d;CU.t0=Date.now();sv()}
setInterval(usrAcc,60000);
document.addEventListener('visibilitychange',function(){if(document.hidden)usrAcc()});
function needLogin(){return !!S.ah||usrs().length>0}
