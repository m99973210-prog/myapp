ec=function(x){var s=nz(x.s);return(s>0&&s<100&&!x.sd)?x.c/(1-s/100):x.c};
var oldSaveSh=saveI;
saveI=function(){if(SL){oldSaveSh();return}
var snap=JSON.stringify(cart),n=S.inv.length,ids=[];
cart.forEach(function(l){var x=S.items[l.i];if(!x)return;var s=nz(x.s);
if(s>0&&s<100){var fc=1-s/100;l.q=f(l.q*fc);l.p=Math.round(l.p/fc*10000)/10000;ids.push(l.i)}});
oldSaveSh();
if(S.inv.length>n){ids.forEach(function(i){S.items[i].sd=true});sv();rl()}
else{cart=JSON.parse(snap);rc()}};
