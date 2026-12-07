var oldSetU=setV;
setV=function(){var h=oldSetU();h=h.replace(/<label style="display:block;padding:6px 0"><input type="checkbox" style="width:auto" (checked )?onchange="tgF\('(\w+)',this\.checked\)">/g,function(m,c,k){
var lk=lockedF(k),ic=isAdm()?'<span onclick="lkT(\''+k+'\')" style="cursor:pointer">'+(lk?'🔒':'🔓')+'</span> ':(lk?'🔒 ':'');
return'<label style="display:block;padding:6px 0">'+ic+'<input type="checkbox" style="width:auto" '+(c?'checked ':'')+(lk&&!isAdm()?'disabled ':'')+'onchange="tgF(\''+k+'\',this.checked)">'});
return usrCard()+h};
V.st=setV;
function lkT(k){if(!isAdm()){alert('للمدير فقط');return}
if(!S.lk)S.lk={};S.lk[k]=!S.lk[k];sv();rl()}
var oldTgF=tgF;
tgF=function(k,c){if(lockedF(k)&&!isAdm()){alert('هذه الميزة مقفلة من المدير');rl();return}oldTgF(k,c)};
var oldRecU=recS;
recS=function(){var n=S.inv.length;oldRecU();if(S.inv.length>n&&CU){S.inv[0].by=CU.n;sv()}};
var oldGo=go;
go=function(t){if(CU&&CU.r=='u'&&lockedF('tab_'+t)){alert('هذا القسم مقفل من المدير');return}oldGo(t)};
function lockNote(){return needLogin()&&!CU}
if(needLogin())lgScreen('تسجيل الدخول');
rl();
