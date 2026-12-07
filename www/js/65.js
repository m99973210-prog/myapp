function yday(){var d=new Date();d.setDate(d.getDate()-1);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
var oldHomeM=V.home;
V.home=function(){var h=oldHomeM();if(!on('mor'))return h;
if(hideP())return h;
var y=dayStat(yday()),low=S.items.filter(function(x){return x.q<=0}).length,ex=expList().length,dl=dueList().length;
var c='<div class="card" style="border:2px solid #2563eb"><b>ملخص الصباح</b>';
c+=row('مبيعات أمس',y.sales)+row('ربح أمس',y.net)+row('مواد نفدت',low)+row('مواد تقترب صلاحيتها',ex)+row('زبائن متأخرون',dl);
return c+'</div>'+h};
MODS.stm=function(){return'<div class="card"><b>كشف حساب الزبون</b>'+lst(S.cus.filter(function(c){return c.bal>0}),function(c){var i=S.cus.indexOf(c);
return'<div class="it"><b>'+e(c.n)+'</b> عليه '+c.bal+'<br><button class="b" onclick="stW('+i+')">واتساب</button> <button class="b g" onclick="stP('+i+')">PDF</button></div>'})+'</div>'};
function stTxt(c){var s='كشف حساب: '+c.n+'\n';
S.inv.forEach(function(v){if(v.t=='s'&&v.pn==c.n&&nz(v.tot)-nz(v.pd)>0)s+=v.d+' فاتورة '+v.id+' المتبقي '+f(nz(v.tot)-nz(v.pd))+'\n'});
return s+'الرصيد المستحق: '+c.bal}
function stW(i){var c=S.cus[i],t=stTxt(c),ph=String(OR(c.ph,'')).replace(/[^0-9]/g,'');
location.href='https://wa.me/'+ph+'?text='+encodeURIComponent(t)}
function stP(i){var c=S.cus[i],t=stTxt(c).split('\n').map(function(l){return'<div>'+e(l)+'</div>'}).join('');
M('<div id="pr"><h3>'+e(OR(S.sn,'alhasib'))+'</h3>'+t+'</div><br><button class="b" onclick="pdfShare()">مشاركة PDF</button> <button class="b g" onclick="cl()">إغلاق</button>')}
rl();
