function delInv(k){var v=S.inv[k];if(!v){return}
var sale=(v.t=='s'),m=(v.m?v.m:'cash');
if(!confirm('حذف الفاتورة رقم '+v.id+' وعكس أثرها على المخزون والحسابات؟')){return}
v.l.forEach(function(l){var x=S.items.filter(function(i){return i.n==l.n})[0];
if(x){x.q=f(sale?x.q+l.q:Math.max(0,x.q-l.q))}});
var L=(sale?S.cus:S.sup),pt=L.filter(function(c){return c.n==v.pn})[0],debt=f(nz(v.tot)-nz(v.pd));
if(pt){if(debt>0){pt.bal=f(pt.bal-debt)}}
if(nz(v.pd)>0){am(m=='wal'?'wal':'cash',sale?-v.pd:v.pd,'إلغاء '+(sale?'بيع':'شراء')+' #'+v.id)}
S.inv.splice(k,1);
S.inv.forEach(function(q,i){q.id=S.inv.length-i});
sv();cl();rl()}
rl();
