function blindOn(){return on('blind')&&!isAdm()&&CU}
var oldCsB=V.cs;
V.cs=function(){var h=oldCsB();if(!blindOn())return h;
return h.replace(/<div class="item"><span>النقد في الدرج[^]*?<\/div>/,'').replace(/<div class="bx">الدرج النقدي[^]*?<\/div>/,'')};
var oldHomeB=V.home;
V.home=function(){var h=oldHomeB();if(!blindOn())return h;
return h.replace(/<div class="bx">الدرج النقدي[^]*?<\/div>/,'')};
function cashNow(){return S.cash}
function closeShift(){var u=CU;if(!u||u.r!='u'){return false}
if(!on('blind')){return false}
ask('إغلاق ورديتك. أدخل النقد المعدود في الدرج',[{k:'c',l:'المبلغ المعدود',t:'number'}],function(v){
var exp=cashNow(),df=f(v.c-exp);
if(df!==0){
if(!S.al)S.al=[];
S.al.unshift({d:new Date().toLocaleString(),t:'فرق إغلاق: المستخدم '+u.n+' عد '+v.c+' والمتوقع '+exp+' ('+(df<0?'عجز ':'زيادة ')+Math.abs(df)+')'});
S.al=S.al.slice(0,300);
if(!S.sf)S.sf=[];
S.sf.unshift({d:td(),u:u.n,c:v.c,e:exp,df:df,seen:false})}
sv();finishOut()});
return true}
function finishOut(){if(CU&&CU.r=='u')usrAcc();CU=null;if(needLogin())lgScreen('تسجيل الدخول');else rl()}
lgOut=function(){if(CU&&CU.r=='u'&&on('blind')){closeShift();return}finishOut()};
