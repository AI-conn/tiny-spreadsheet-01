import*as f from'node:fs'
var{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
var D='#DIV/0!',V='#VALUE!',R='#REF!',N='#NAME?',A='#N/A',U='#NUM!',Z='#CIRC!',q=v=>v?.[0]==='#',e=x=>~~x,t=v=>q(v)?v:~~v,J=JSON.stringify,Q='=<> < > <= >=',G=-25569
var T=/(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|(\w+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,at=s=>[s.charCodeAt(0)-64,+s.slice(1)],CO=/^-?\d+(\.\d+)?$/,MR=/\[(\d+),(\d+),(\d+),(\d+),\d+\]/g
var M,W,X,P,C,r,c,z
var n=v=>v===+v?v:v==null?0:q(v)?v:v===!!v?+v:(M=+v.replace(/%$/,''))===M&&v.trim()?v.includes('%')?M/100:M:V
var s=v=>v===''+v?v:v==null?'':q(v)?v:v===!!v?v?'TRUE':'FALSE':!v?'0':J(+v.toPrecision(15))
var y=v=>v===!!v?v:q(v)?v:v==null?false:v===+v?!!v:(W=v.toUpperCase())==='TRUE'|W==='FALSE'?W[0]==='T':V
var k=v=>v===+v?0:v===''+v?1:2
var bl=(a,b)=>a??(b===+b?0:b===''+b?'':false),ord=(a,b)=>{var x=k(a=bl(a,b)),y=k(b=bl(b,a));return x!=y?x<y?-1:1:x-1?(a<b?-1:a>b?1:0):a.toLowerCase().localeCompare(b.toLowerCase())}
var fv=x=>x-x===0?x:U,sm=x=>x.reduce((a,c)=>a+c,0)
var ok=(a,l,h)=>a.length>=l&&a.length<=h,fmt=x=>q(x)?x:x===!!x?x?'TRUE':'FALSE':x==null?'0':J(x)
var cov=(s,y)=>{MR.lastIndex=0;var m;while(m=MR.exec(s))if(y.c>=m[1]&&y.c<=m[3]&&y.r>=m[2]&&y.r<=m[4])return 1}
var parse=z=>{var L=[],m,i=0,a;T.lastIndex=0;while(m=T.exec(z))L.push(m.slice(1));var dv=(c,r,c2=c,r2=r,g=0)=>`[${c},${r},${c2},${r2},${g}]`,op=k=>L[i]?.[4]===k,bn=(f,o)=>()=>{var a=f();while(L[i]&&o.includes(L[i][4]))a=`b('${L[i++][4]}',${a},${f()})`;return a},prim=()=>{var x=L[i++];if(x[0])return x[0];if(x[1])return J(x[1].slice(1,-1).replaceAll('""','"'));if(x[2]){var[p,b=p]=x[2].replaceAll('$','').split(':').map(at);return x[2].includes(':')?dv(Math.min(p[0],b[0]),Math.min(p[1],b[1]),Math.max(p[0],b[0]),Math.max(p[1],b[1]),1):dv(p[0],p[1])}if(x[3]){var w=x[3].toUpperCase(),a=[];if(!op('('))return w==='TRUE'|w==='FALSE'?w[0]==='T'?'!0':'!1':'N';for(i++;!op(')');op(',')&&i++)a.push(w==='IF'?`()=>${cmp()}`:cmp());return i++,`F.${w}?F.${w}([${a.join()}]):N`}return a=cmp(),i++,a},un=()=>op('-')||op('+')?`${L[i++][4]==='-'?'u':'v'}(${un()})`:prim(),pc=()=>{var a=un();for(;op('%');i++)a=`p(${a})`;return a},cmp=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),Q);return cmp()}
var wb=z=>{var cells=new Map,fs=[]
for(var l of z.split('\n')){if(!l)continue;var[ref,c0]=l.split('\t'),[c,r]=at(ref),x={c,r}
if(c0[0]==='='){x.s=parse(c0.slice(1));x.o=ref;fs.push(x)}else x.v=c0[0]==="'"?c0.slice(1):c0==='TRUE'|c0==='FALSE'?c0==='TRUE':CO.test(c0)?+c0:c0;cells.set(r*32+c,x)}
for(var x of fs)x.g=fs.filter(y=>cov(x.s,y))
for(var x of fs)for(var S=[...x.g],V0=new Set;S.length;){let y=S.pop();if(y===x){x.z=1;break}if(!V0.has(y))V0.add(y),S.push(...y.g)}
var v=x=>Array.isArray(x)?x[4]?V:get(x[0],x[1]):x,rect=x=>Array.isArray(x)&&x,all=p=>{var a=[];for(var i=p[1];i<=p[3];i++)for(var j=p[0];j<=p[2];j++)a.push(get(j,i));return a}
var get=(c,r)=>{var x=cells.get(r*32+c);return!x?null:x.z?Z:!x.f?x.v:(x.v=v(x.f()),x.f=0,x.v==null?0:x.v)}
var b=(o,a,c)=>{a=v(a),c=v(c);if(o==='&')return q(X=s(a))?X:q(C=s(c))?C:X+C;if(Q.includes(o))return q(a)?a:q(c)?c:(C=ord(a,c),{'=':!C,'<>':!!C,'<':C<0,'>':C>0,'<=':C<=0,'>=':C>=0}[o]);if(q(X=n(a)))return X;if(q(C=n(c)))return C;return o==='/'?C?fv(X/C):D:o==='^'?!X&&!C?U:!X&&C<0?D:fv(X**C):fv({'+':X+C,'-':X-C,'*':X*C}[o])}
var u=a=>q(X=n(a=v(a)))?X:!X?0:-X,p=a=>q(X=n(v(a)))?X:X/100
var look=(a,l,t0)=>{var f=-1;for(var i=0;i<l.length;i++){var x=l[i];if(x==null||q(x)||k(x)!=k(a))continue;var o=ord(x,a);if(!t0){if(!o)return i}else if(t0>0?o<=0:o>=0)f=i;else break}return f}
var nums=a=>{var o=[];for(var x of a){var p=rect(x);if(p)for(var z of all(p)){if(q(z))return z;if(z===+z)o.push(z)}else if(q(X=n(x)))return X;else o.push(X)}return o}
var agg=(a,k0)=>q(X=nums(a))?X:k0?k0<2?X.length?fv(sm(X)/X.length):D:X.length?k0>2?Math.max(...X):Math.min(...X):0:fv(sm(X))
var it=x=>t(n(v(x))),side=(a,l)=>q(W=s(v(a[0])))?W:q(C=1 in a?it(a[1]):1)?C:C<0?V:l?W.slice(0,C):C?W.slice(-C):''
var part=(a,k0)=>q(C=n(v(a[0])))?C:(C=e(C),C<61||C>2958465?U:(C=new Date((C+G)*864e5),[C.getUTCFullYear(),C.getUTCMonth()+1,C.getUTCDate()][k0]))
var af=(n,l,h)=>a=>ok(a,l,h)?n(a):V,rf=(a,i)=>rect(a[i])||V,vv=a=>q(X=v(a[0]))?X:X==null?A:X,V0=(a,i)=>{if(q(X=vv(a)))return C=X;if(q(P=rf(a,i)))return C=P;return C=0}
var F={SUM:a=>agg(a,0),AVERAGE:a=>agg(a,1),MIN:a=>agg(a,2),MAX:a=>agg(a,3),COUNT:a=>a.reduce((c,x)=>c+(rect(x)?all(rect(x)).filter(y=>y===+y).length:x!=null&&!q(n(x))?1:0),0),IF:af(a=>q(X=y(v(a[0]())))?X:X?a[1]():2 in a?a[2]():false,2,3),VLOOKUP:af(a=>{if(q(C=V0(a,1)))return C;if(q(C=it(a[2])))return C;var p=3 in a?y(v(a[3])):true;if(q(p))return p;if(C<1)return V;if(C>P[2]-P[0]+1)return R;var z=look(X,all([P[0],P[1],P[0],P[3]]),p?1:0);return z<0?A:get(P[0]+C-1,P[1]+z)},3,4),INDEX:af(a=>{if(q(P=rf(a,0)))return P;var r=it(a[1]),c=1;if(q(r))return r;if(2 in a){c=it(a[2]);if(q(c))return c}else if(P[1]===P[3]&&P[2]>P[0]){c=r,r=1}if(r<1||c<1)return V;if(r>P[3]-P[1]+1||c>P[2]-P[0]+1)return R;return get(P[0]+c-1,P[1]+r-1)},2,3),MATCH:af(a=>{if(q(C=V0(a,1)))return C;var t0=1;if(2 in a){if(q(C=it(a[2])))return C;t0=Math.sign(C)}if(P[1]!==P[3]&&P[0]!==P[2])return A;var z=look(X,all(P),t0);return z<0?A:z+1},2,3),CONCAT:a=>{var c='';for(var x of a)for(var W of rect(x)?all(rect(x)):[v(x)])if(q(W=s(W)))return W;else c+=W;return c},LEFT:af(a=>side(a,1),1,2),RIGHT:af(a=>side(a,0),1,2),LEN:af(a=>q(X=s(v(a[0])))?X:X.length,1,1),DATE:af(a=>{var p=[];for(var x of a){var c=it(x);if(q(c))return c;p.push(c)}var[y,m2,d]=p;return y<1900||y>9999?U:((C=e(Date.UTC(y,m2-1,d)/864e5)-G)<61||C>2958465?U:C)},3,3),YEAR:af(a=>part(a,0),1,1),MONTH:af(a=>part(a,1),1,1),DAY:af(a=>part(a,2),1,1)}
for(var x of fs)x.f=eval('()=>'+x.s)
return fs.map(x=>x.o+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
for(var x of f.readdirSync(I))f.mkdirSync(O+'/'+x,{recursive:true}),f.writeFileSync(O+'/'+x+'/values.txt',wb(f.readFileSync(I+'/'+x+'/workbook.txt','utf8')))