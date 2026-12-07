FT.push(['pur','اقتراح طلبية الشراء','أدوات']);
FT.push(['cmp','مقارنة الشهر بالسابق','التقارير']);
FT.push(['demo','عرض تجريبي ومواد نموذجية','أدوات']);
MR.push('pur','cmp','demo');
function purList(){var ls=lastSale(),H=spHist(),r=[];
S.items.forEach(function(x){var s=nz(ls.qt[x.n]);if(s<=0)return;
var rate=s/30,cover=x.q/rate;if(cover>=7)return;
var need=f(rate*14-x.q);if(need<=0)return;
var a=H[x.n],b=null;if(a){b=a.reduce(function(p,q){return q.p<p.p?q:p})}
r.push({n:x.n,q:x.q,cv:Math.floor(cover),need:need,b:b})});
r.sort(function(p,q){return p.cv-q.cv});return r}
MODS.pur=function(){var h='<div class="card"><b>اقتراح طلبية الشراء</b><br><small>يعتمد على مبيعات آخر 30 يوما. المواد التي تكفي أقل من 7 أيام، والكمية تغطي 14 يوما</small>';
h+=lst(purList(),function(o){return'<div class="it"><b>'+e(o.n)+'</b> المتوفر '+o.q+' يكفي '+o.cv+' يوم<br>اقتراح الشراء: <b>'+o.need+'</b>'+(o.b?'<br><small>أرخص سعر سابق '+o.b.p+' من '+e(o.b.s)+'</small>':'')+'</div>'});
return h+'<br><button class="b g" onclick="purShare()">مشاركة القائمة</button></div>'};
function purShare(){var t='طلبية شراء\n'+purList().map(function(o){return o.n+': '+o.need}).join('\n');
if(navigator.share){navigator.share({text:t}).catch(function(){})}else{cp(t)}}
