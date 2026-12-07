function bkFile(){var nm='alhasib-'+td()+'.json',bl=new Blob([B()],{type:'application/json'});
try{var fl=new File([bl],nm,{type:'application/json'});
if(navigator.canShare&&navigator.canShare({files:[fl]})){navigator.share({files:[fl],title:nm}).catch(function(){});return}}catch(x){}
var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=nm;document.body.appendChild(a);a.click();
setTimeout(function(){a.remove()},1000)}
function rsFile(inp){var fl=inp.files[0];if(!fl)return;var rd=new FileReader();
rd.onload=function(){try{var o=JSON.parse(rd.result);if(!o.items){alert('الملف ليس نسخة صالحة');return}
if(confirm('سيتم استبدال كل بيانات البرنامج بهذه النسخة. متابعة؟')){o.tg=S.tg;o.chat=S.chat;S=o;sv();rl();alert('تمت الاستعادة')}}catch(x){alert('الملف تالف')}};
rd.readAsText(fl)}
var oldSetV3=setV;
setV=function(){return oldSetV3()+'<div class="card"><b>نسخة في ملف</b><br><button class="b" onclick="bkFile()">حفظ نسخة في ملف</button><br><label>استرجاع من ملف:</label><input type="file" accept=".json,application/json" onchange="rsFile(this)"></div>'};
V.st=setV;
rl();
