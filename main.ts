import{readdirSync,readFileSync,mkdirSync,writeFileSync}from'node:fs'
import{join}from'node:path'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const H={D:{e:'#DIV/0!'},V:{e:'#VALUE!'},R:{e:'#REF!'},N:{e:'#NAME?'},A:{e:'#N/A'},U:{e:'#NUM!'},C:{e:'#CIRC!'}},D=H.D,V=H.V,R=H.R,N=H.N,A=H.A,U=H.U,Z=H.C,e=Math.floor,t=v=>q(v)?v:Math.trunc(v),q=v=>v?.e!==undefined
const C=['=','<>','<','>','<=','>='],G=-25569
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)],K=(c,r)=>r*32+c,CO=/^-?\d+(\.\d+)?$/,NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i
let M,W
const n=v=>typeof v==='number'?v:v===null?0:q(v)?v:typeof v==='boolean'?+v:(M=NT.exec(v))?M[2]?+M[1]/100:+M[1]:V
const s=v=>typeof v==='string'?v:v===null?'':q(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15)))
const y=v=>typeof v==='boolean'?v:q(v)?v:v===null?false:typeof v==='number'?!!v:(W=v.toUpperCase())==='TRUE'||W==='FALSE'?W==='TRUE':V
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2
const ord=(a,b)=>{
if(a===null||b===null){
if(a===null&&b===null)return 0
if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false
else b=typeof a==='number'?0:typeof a==='string'?'':false
}
const a1=rk(a),b1=rk(b)
if(a1!==b1)return a1<b1?-1:1
if(a1===1){
const p=a.toLowerCase(),r=b.toLowerCase()
return p<r?-1:p>r?1:0
}
return a<b?-1:a>b?1:0
}
const dm=(y,m,d)=>Math.floor(Date.UTC(y,m-1,d)/864e5),cv=z=>{
const d=new Date((z+G)*864e5)
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]
}
const fin=x=>Number.isFinite(x)?x:U,sm=x=>x.reduce((a,b)=>a+b,0),ex=(x,h)=>{
let y=x.length?x[0]:0
for(const v of x)if(h?v>y:v<y)y=v
return y
}
const ok=(a,l,h)=>a.length>=l&&a.length<=h,fmt=v=>q(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?v?'TRUE':'FALSE':v===null?'0':String(v===0?0:v)
function parse(z){
const L=[]
let m,i=0
TOK.lastIndex=0
while(TOK.lastIndex<z.length&&(m=TOK.exec(z)))L.push(m.slice(1))
const op=k=>L[i]?.[4]===k,bin=(f,o)=>()=>{
let a=f()
while(L[i]&&o.includes(L[i][4]))a=['b',L[i++][4],a,f()]
return a
}
const prim=()=>{
const x=L[i++]
if(x[0])return['l',+x[0]]
if(x[1])return['l',x[1].slice(1,-1).replaceAll('""','"')]
if(x[2]){
const[p,b=p]=x[2].replaceAll('$','').split(':').map(at)
return['g',{c1:Math.min(p[0],b[0]),r1:Math.min(p[1],b[1]),c2:Math.max(p[0],b[0]),r2:Math.max(p[1],b[1])},p===b]
}
if(x[3]){
const w=x[3].toUpperCase(),a=[]
if(!op('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['x']
for(i++;!op(')');op(',')&&i++)a.push(cmp())
i++
return['f',w,a]
}
const a=cmp()
i++
return a
}
const un=()=>op('-')||op('+')?['n',L[i++][4],un()]:prim()
const pct=()=>{
let a=un()
for(;op('%');i++)a=['p',a]
return a
}
const cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),C)
return cmp()
}
function wb(z){
const cells=new Map,out=[],fs=[]
for(const line of z.split('\n')){
if(!line)continue
const[ref,c0]=line.split('\t'),[c,r]=at(ref),x={c,r}
if(c0[0]==='='){
x.a=parse(c0.slice(1))
out.push(ref)
fs.push(x)
}else x.v=c0[0]==="'"?c0.slice(1):c0==='TRUE'?true:c0==='FALSE'?false:CO.test(c0)?+c0:c0
cells.set(K(c,r),x)
}
const dep=(n,d)=>{
const k=n[0]
if(k==='g'){
const r=n[1]
if(n[2]){
const x=cells.get(K(r.c1,r.r1))
if(x?.a)d.push(x)
}else for(const x of fs)if(x.c>=r.c1&&x.c<=r.c2&&x.r>=r.r1&&x.r<=r.r2)d.push(x)
}else if(k==='b'){
dep(n[2],d)
dep(n[3],d)
}else if(k==='n')dep(n[2],d)
else if(k==='p')dep(n[1],d)
else if(k==='f')for(const a of n[2])dep(a,d)
}
for(const f of fs){
f.d=[]
dep(f.a,f.d)
}
for(const f of fs){
const S=[...f.d],V0=new Set
while(S.length){
const x=S.pop()
if(x===f){
f.z=1
break
}
if(!V0.has(x)){
V0.add(x)
S.push(...x.d)
}
}
}
const get=(c,r)=>{
const x=cells.get(K(c,r))
if(x===undefined)return null
if(x.z)return Z
if(x.a===undefined)return x.v
const v=ev(x.a)
return x.v=v===null?0:v===undefined?V:v
}
const rect=n=>n[0]==='g'?n[1]:null,all=r=>{
const o=[]
for(let q=r.r1;q<=r.r2;q++)for(let w=r.c1;w<=r.c2;w++)o.push(get(w,q))
return o
}
const nums=a=>{
const o=[]
for(const z of a){
const r=rect(z)
if(r)for(const v of all(r)){
if(q(v))return v
if(typeof v==='number')o.push(v)
}else{
const v=n(ev(z))
if(q(v))return v
o.push(v)
}
}
return o
}
const look=(v,l,a)=>{
let f=-1
for(let k=0;k<l.length;k++){
const x=l[k]
if(x===null||q(x)||rk(x)!==rk(v))continue
const o=ord(x,v)
if(!a){
if(!o)return k
}else if(a>0?o<=0:o>=0)f=k
else break
}
return f
}
function side(a,left){
if(!ok(a,1,2))return V
const x=s(ev(a[0]))
if(q(x))return x
const m=a.length===2?t(n(ev(a[1]))):1
if(q(m))return m
if(m<0)return V
return left?x.slice(0,m):m?x.slice(-m):''
}
function part(a,k){
if(!ok(a,1,1))return V
let c=n(ev(a[0]))
if(q(c))return c
c=e(c)
return c<61||c>2958465?U:cv(c)[k]
}
const agg=(a,k)=>{
const x=nums(a)
if(q(x))return x
return k?k<2?x.length?fin(sm(x)/x.length):D:ex(x,k>2):fin(sm(x))
}
const F={
SUM:a=>agg(a,0),AVERAGE:a=>agg(a,1),MIN:a=>agg(a,2),MAX:a=>agg(a,3),
COUNT:a=>a.reduce((c,x)=>{
const r=rect(x)
if(r)return c+all(r).filter(v=>typeof v==='number').length
const v=ev(x),y=n(v)
return c+(typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!q(y)?1:0)
},0),
IF:a=>{
if(!ok(a,2,3))return V
const x=y(ev(a[0]))
return q(x)?x:x?ev(a[1]):a.length===3?ev(a[2]):false
},
VLOOKUP:a=>{
if(!ok(a,3,4))return V
const v=ev(a[0])
if(q(v))return v
if(v===null)return A
const r=rect(a[1])
if(r===null)return V
const c=t(n(ev(a[2])))
if(q(c))return c
const p=a.length===4?y(ev(a[3])):true
if(q(p))return p
if(c<1)return V
if(c>r.c2-r.c1+1)return R
const k=look(v,all({...r,c2:r.c1}),p?1:0)
return k<0?A:get(r.c1+c-1,r.r1+k)
},
INDEX:a=>{
if(!ok(a,2,3))return V
const r=rect(a[0])
if(r===null)return V
let y=t(n(ev(a[1]))),c=1
if(q(y))return y
if(a.length===3){
c=t(n(ev(a[2])))
if(q(c))return c
}else if(r.r1===r.r2&&r.c2>r.c1){
c=y
y=1
}
if(y<1||c<1)return V
if(y>r.r2-r.r1+1||c>r.c2-r.c1+1)return R
return get(r.c1+c-1,r.r1+y-1)
},
MATCH:a=>{
if(!ok(a,2,3))return V
const v=ev(a[0])
if(q(v))return v
if(v===null)return A
const r=rect(a[1])
if(r===null)return V
let y=1
if(a.length===3){
y=t(n(ev(a[2])))
if(q(y))return y
y=Math.sign(y)
}
if(r.r1!==r.r2&&r.c1!==r.c2)return A
const k=look(v,all(r),y)
return k<0?A:k+1
},
CONCAT:a=>{
let c=''
for(const n of a){
const r=rect(n)
for(const v of r?all(r):[ev(n)]){
const x=s(v)
if(q(x))return x
c+=x
}
}
return c
},
LEFT:a=>side(a,true),RIGHT:a=>side(a,false),
LEN:a=>{
if(!ok(a,1,1))return V
const x=s(ev(a[0]))
return q(x)?x:x.length
},
DATE:a=>{
if(!ok(a,3,3))return V
const p=[]
for(const z of a){
const x=t(n(ev(z)))
if(q(x))return x
p.push(x)
}
const[y,m,d]=p
if(y<1900||y>9999)return U
const z=y*12+m-1,y2=e(z/12),z2=dm(y2,z-y2*12+1,1)+d-1-G
return z2<61||z2>2958465?U:z2
},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)
}
function bin(op,a,b){
if(op==='&'){
const x=s(a)
if(q(x))return x
const y=s(b)
return q(y)?y:x+y
}
if(C.includes(op)){
if(q(a))return a
if(q(b))return b
const o=ord(a,b)
return op==='='?!o:op==='<>'?!!o:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0
}
const x=n(a)
if(q(x))return x
const y=n(b)
if(q(y))return y
if(op==='+')return fin(x+y)
if(op==='-')return fin(x-y)
if(op==='*')return fin(x*y)
if(op==='/')return y===0?D:fin(x/y)
if(x===0&&y===0)return U
if(x===0&&y<0)return D
const p=Math.pow(x,y)
return Number.isNaN(p)?U:fin(p)
}
function ev(x){
const[k,a,b,c]=x
if(k==='l')return a
if(k==='g')return b?get(a.c1,a.r1):V
if(k==='x')return N
if(k==='n'){
const v=ev(b)
if(a==='+')return v
const x=n(v)
return q(x)?x:x===0?0:-x
}
if(k==='p'){
const x=n(ev(a))
return q(x)?x:x/100
}
if(k==='f')return Object.hasOwn(F,a)?F[a](b):N
return bin(a,ev(b),ev(c))
}
return out.map(ref=>{
const[c,r]=at(ref)
return`${ref}\t${fmt(get(c,r))}\n`
}).join('')
}
for(const id of readdirSync(I).sort()){
mkdirSync(join(O,id),{recursive:true})
writeFileSync(join(O,id,'values.txt'),wb(readFileSync(join(I,id,'workbook.txt'),'utf8')))
}