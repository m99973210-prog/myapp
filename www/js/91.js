/* 91: الرجوع والخروج وسهم الأقسام */
function quitApp(){var A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(A&&A.exitApp){A.exitApp()}else{window.close()}}
function modalOpen(){var m=$('md');return !!m&&m.style.display==='block'}
function lockedNow(){var ids=['lgo','lk','alo'],i,o;for(i=0;i<ids.length;i++){o=$(ids[i]);if(o&&o.style.display==='block')return true}return false}
function exitDlg(){M('<h3>الخروج من البرنامج</h3><button class="b r" onclick="doExit(0)">الخروج بدون حفظ نسخة</button><br><button class="b" onclick="doExit(1)">حفظ نسخة ثم خروج</button><br><button class="b g" onclick="cl()">إغلاق القائمة</button>')}
function doExit(b){cl();if(!b){quitApp();return}
if(S.tg&&S.chat&&!S.tmode){var t0=Date.now(),n=0;M('<h3>جاري إرسال النسخة...</h3><small>لا تغلق البرنامج</small>');tgS(1);
var iv=setInterval(function(){n++;if(nz(S.lbt)>=t0&&n>2){clearInterval(iv);quitApp()}if(n>40){clearInterval(iv);quitApp()}},500);return}
bkFile();alert('تم تجهيز النسخة. احفظها أو أرسلها ثم اخرج')}
function onBack(){
if(lockedNow()){quitApp();return}
var b=$('scx2');if(b){b.click();return}
b=$('scx3');if(b){b.click();return}
if(modalOpen()){cl();return}
if(T==='home'){exitDlg();return}
if(T==='mx'){go('home');return}
var s=SECS.some(function(x){return x[0]===T});
go(s?'mx':'home')}
(function(){var A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(A&&A.addListener){A.addListener('backButton',onBack)}})();
var oldRl91=rl;
rl=function(){oldRl91();var s=SECS.some(function(x){return x[0]===T}),v=$('v');
if(s&&v)v.insertAdjacentHTML('afterbegin','<button class="b g" style="margin-bottom:8px" onclick="go(\'mx\')">→ رجوع</button>')};
rl();
