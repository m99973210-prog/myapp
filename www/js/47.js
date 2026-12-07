function slV2(){var h='<div class="card"><b>بيع سريع</b>';
h+='<div class="sg"><button class="b g" onclick="scanSl()">مسح باركود</button>';
h+=(on('cont')?'<button class="b g" onclick="scanCont()">مسح متواصل</button>':'<span></span>')+'</div>';
h+='<select id="ss" onchange="slP()">'+S.items.map(function(x,i){return'<option value="'+i+'">'+e(x.n)+' ('+x.q+')</option>'}).join('')+'</select>';
h+='<div class="sg">';
if(on('ws'))h+='<select id="spt" onchange="slP()"><option value="r">مفرق</option><option value="w">جملة</option></select>';
if(on('units'))h+='<select id="su" onchange="slU()"><option value="1">وحدة الأساس</option></select>';
h+='<input id="sp" type="number" inputmode="decimal" placeholder="السعر">';
h+='<input id="sa" type="number" inputmode="decimal" placeholder="المبلغ" oninput="slA()">';
h+='<input id="sq" type="number" inputmode="decimal" placeholder="الكمية" oninput="slQ()">';
h+='<button class="b" onclick="addS()">+ إضافة للفاتورة</button></div></div>';
h+='<div class="card" id="scx"></div>';
return h+slT()+slS()}
V.sl=slV2;
