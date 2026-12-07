function slV3(){var h='<div class="card"><b>بيع</b>';
h+='<button class="b g" onclick="scanSl()">مسح باركود</button>';
h+='<select id="ss" onchange="slP()">'+S.items.map(function(x,i){return'<option value="'+i+'">'+e(x.n)+' ('+x.q+')</option>'}).join('')+'</select>';
if(on('ws'))h+='<select id="spt" onchange="slP()"><option value="r">مفرق</option><option value="w">جملة</option></select>';
h+='<input id="sp" type="number" inputmode="decimal" placeholder="السعر">';
h+='<input id="sa" type="number" inputmode="decimal" placeholder="المبلغ" oninput="slA()">';
h+='<input id="sq" type="number" inputmode="decimal" placeholder="الكمية" oninput="slQ()">';
h+='<select id="sm"><option value="cash">نقدي</option><option value="wal">محفظة</option><option value="credit">آجل (دين)</option></select>';
h+='<select id="sk"><option value="-1">بدون زبون</option>'+S.cus.map(function(x,i){return'<option value="'+i+'">'+e(x.n)+'</option>'}).join('')+'</select>';
h+='<input id="skn" placeholder="أو اسم زبون جديد">';
h+='<button class="b" onclick="sell1()">بيع</button></div>';
return h+slT()+slS()}
function sell1(){var x=S.items[$('ss').value],q=nz($('sq').value),p=nz($('sp').value);
if(!x||q<=0||p<=0){alert('اختر المادة واكتب السعر والكمية');return}
if(q>x.q){alert('الكمية المتوفرة '+x.q);return}
scart=[{i:+$('ss').value,n:x.n,q:q,p:p,c:f(ec(x))}];
var ok=recS;
if(!$('sd')){var d=document.createElement('input');d.id='sd';d.value='0';d.style.display='none';document.body.appendChild(d)}
ok();var t=$('sd');if(t&&t.style.display=='none')t.remove()}
V.sl=slV3;
