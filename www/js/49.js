function hsh(s){var h=5381,i;s='alh'+String(s);for(i=0;i<s.length;i++){h=((h*33)+s.charCodeAt(i))%4294967296}return String(h)}
var CU=null;
function isAdm(){return CU&&CU.r=='a'}
function usrs(){if(!S.us)S.us=[];return S.us}
function lockedF(k){return S.lk&&S.lk[k]===true}
