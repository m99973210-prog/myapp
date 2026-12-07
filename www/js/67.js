function pmk(){var d=new Date();d.setDate(1);d.setMonth(d.getMonth()-1);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)}
function cmpLine(l,v,mx,c){return'<div style="display:flex;align-items:center;gap:6px"><small style="width:85px">'+l+'</small><div style="background:'+c+';height:14px;border-radius:7px;width:'+Math.round(Math.abs(v)/mx*55)+'%;min-width:2px"></div><b>'+v+'</b></div>'}
function pct(a,b){if(b===0)return'-';var p=Math.round((a-b)/Math.abs(b)*100);return(p>=0?'زيادة ':'نقص ')+Math.abs(p)+'%'}
function cmpBar(t,a,b){var mx=Math.max(Math.abs(a),Math.abs(b),1);
return'<div style="margin:10px 0"><b>'+t+'</b> <small>'+pct(a,b)+'</small>'+cmpLine('هذا الشهر',a,mx,'#2563eb')+cmpLine('الشهر السابق',b,mx,'#9ca3af')+'</div>'}
MODS.cmp=function(){if(hideP())return blocked();
var c=monStat(mk()),p=monStat(pmk());
return'<div class="card"><b>مقارنة الشهر بالسابق</b><br><small>الشهر الحالي لم يكتمل، فقد تبدو أرقامه أقل</small>'+cmpBar('المبيعات',c.sales,p.sales)+cmpBar('الربح قبل الخصم',c.pf,p.pf)+cmpBar('المصاريف',c.ex,p.ex)+cmpBar('صافي الربح',c.net,p.net)+'</div>'};
