var TM='وقت الجهاز غير صحيح. صحح التاريخ والوقت واتصل بالإنترنت للتحقق',DAY=86400000,MAXOFF=14;
function lsg(k){try{return localStorage.getItem(k)}catch(x){return null}}
function lss(k,v){try{localStorage.setItem(k,v)}catch(x){}}
if(!lsg('alh_first'))lss('alh_first',String(Date.now()));
function timeBad(){var n=Date.now(),lv=+lsg('alh_lv'),fs=+lsg('alh_first');
if(lsg('alh_tb')==='1')return true;
if(lv>0&&n<lv-DAY)return true;
if(fs>0&&n<fs-DAY)return true;
var ref=lv>0?lv:fs;
return n-ref>MAXOFF*DAY}
function srvTime(cb){
fetch('https://worldtimeapi.org/api/timezone/Etc/UTC').then(function(r){return r.json()}).then(function(j){
if(!j.unixtime)throw 1;cb(j.unixtime*1000)}).catch(function(){
fetch('https://timeapi.io/api/Time/current/zone?timeZone=UTC').then(function(r){return r.json()}).then(function(j){
var t=new Date(j.dateTime+'Z').getTime();cb(isNaN(t)?0:t)}).catch(function(){cb(0)})})}
function tcheck(){srvTime(function(s){if(!s)return;
if(Math.abs(s-Date.now())>DAY){lss('alh_tb','1');lock(TM)}
else{lss('alh_tb','0');lss('alh_lv',String(Date.now()));gate()}})}
var oldDev=devId;
devId=function(cb){if(timeBad()){lock(TM);return}oldDev(cb)};
tcheck();setInterval(tcheck,600000);
gate();
