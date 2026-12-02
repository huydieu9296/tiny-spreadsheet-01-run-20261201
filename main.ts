import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const _V={e:'#VALUE!'},_A={e:'#N/A'},_R={e:'#REF!'},_U={e:'#NUM!'},_D={e:'#DIV/0!'},_N={e:'#NAME?'},_C={e:'#CIRC!'};
const X=v=>v?.e;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function p(src,ad){
const ts=[];let m,i=0,q=0;for(TOK.lastIndex=0;q<src.length&&(m=TOK.exec(src));)ts.push(m),q=TOK.lastIndex;
const op=v=>ts[i]?.[5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a;};
const prim=()=>{const t=ts[i++];
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const s=t[3].replaceAll('$','').split(':'),a=[s[0].charCodeAt(0)-64,+s[0].slice(1)];
if(s.length<2){ad(a[0],a[1],a[0],a[1]);return['r',a[0],a[1]];}
const e=[s[1].charCodeAt(0)-64,+s[1].slice(1)],c1=Math.min(a[0],e[0]),r1=Math.min(a[1],e[1]),c2=Math.max(a[0],e[0]),r2=Math.max(a[1],e[1]);ad(c1,r1,c2,r2);return['g',c1,r1,c2,r2];}
if(t[4]){const w=t[4].toUpperCase();if(!op('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['w',w];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a];}
const e=cmp();i++;return e;};
const un=()=>(op('-')||op('+')?['n',ts[i++][5],un()]:prim());
const pct=()=>{let a=un();for(;op('%');i++)a=['p',a];return a;};
const cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp();}
function wb(text){
const h=new Map(),w=[];
for(const line of text.split('\n')){if(!line)continue;
const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),f=s[0]==='=';
const x=[f,s,1/0,[],c,r,ref];
if(!f)x[2]=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
h.set(r*32+c,x);if(f)w.push(x);}
for(const x of w){
const ad=(c1,r1,c2,r2)=>{for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++){const g=h.get(r*32+c);if(g?.[0])x[3].push(g);}};
x[1]=p(x[1].slice(1),ad);}
const cyc=(x,t=x,s=new Set([x]))=>x[3].some(g=>g===t||!s.has(g)&&s.add(g)&&cyc(g,t,s));
const u=new Set(w.filter(x=>cyc(x)));
const Z=(c,r)=>{const x=h.get(r*32+c);if(!x)return null;if(!x[0])return x[2];if(u.has(x))return _C;
if(x[2]===1/0){try{x[2]=V(x[1])??0}catch(e){x[2]=e.e?e:_V}}return x[2];};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(X(v))throw v;if(typeof v=='boolean')return+v;
const m=NT.exec(v);if(!m)throw _V;return+m[1]/(m[2]?100:1);};
const T=v=>{if(typeof v=='string')return v;if(v===null)return '';if(X(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return ''+(+v.toPrecision(15));};
const B=v=>{if(typeof v=='boolean')return v;if(X(v))throw v;if(v===null)return false;if(typeof v=='number')return v!==0;
const o=v.toUpperCase();if(o==='TRUE'||o==='FALSE')return o==='TRUE';throw _V;};
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const C=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;
const ra=K(a),rb=K(b);if(ra!==rb)return ra<rb?-1:1;
if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}
return a<b?-1:a>b?1:0;};
const R=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const A=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(Z(c,r));return o;};
const U=a=>a.flatMap(n=>{const q=R(n);if(q)return A(q).filter(v=>{if(X(v))throw v;return typeof v=='number'});return N(V(n));});
const G=(v,l,t)=>{let f=-1;
for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||K(x)!==K(v))continue;const o=C(x,v);
if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}
return f;};
const z=a=>Math.trunc(N(V(a))),y=(a,l,h)=>a.length<l||a.length>h,Y=x=>Number.isFinite(x)?x:_U;
const D=(op,a,b)=>{
if(op==='&')return T(a())+T(b());
if('+-*/^'.includes(op)){const x=N(a()),y=N(b());
if('+-*'.includes(op))return Y({'+':x+y,'-':x-y,'*':x*y}[op]);
if(op==='/')return y===0?_D:Y(x/y);
if(x===0&&y===0)return _U;if(x===0&&y<0)return _D;
const q=x**y;return q!==q?_U:Y(q);}
const o=C(a(),b());return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];};
const H=(a,l)=>{if(y(a,1,2))return _V;
const t=T(V(a[0])),n=a.length===2?z(a[1]):1;
if(n<0)return _V;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const P=(a,k)=>{if(y(a,1,1))return _V;
const n=Math.floor(N(V(a[0])));
if(!(n>=61&&n<=2958465))return _U;const t=new Date((n-25569)*864e5);
return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];};
const J=(a,f)=>f(U(a));
const F={
SUM:a=>J(a,x=>Y(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>J(a,x=>x.length?Y(x.reduce((s,y)=>s+y,0)/x.length):_D),
MIN:a=>J(a,x=>x.length?Math.min(...x):0),
MAX:a=>J(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;
for(const x of a){const q=R(x);
if(q){for(const v of A(q))if(typeof v=='number')n++;}
else{try{const v=V(x);if(v===+v||typeof v=='boolean')n++;else if(typeof v=='string'){N(v);n++;}}catch{}}}
return n;},
IF:a=>{if(y(a,2,3))return _V;const c=B(V(a[0]));return c?V(a[1]):a.length===3?V(a[2]):false;},
VLOOKUP:a=>{if(y(a,3,4))return _V;
const v=V(a[0]);if(v===null)return _A;
const q=R(a[1]);if(!q)return _V;
const col=z(a[2]),ap=a.length===4?B(V(a[3])):true;
if(col<1)return _V;if(col>q[3]-q[1]+1)return _R;
const k=G(v,A([,q[1],q[2],q[1],q[4]]),ap?1:0);
if(k<0)return _A;return Z(q[1]+col-1,q[2]+k);},
INDEX:a=>{if(y(a,2,3))return _V;
const q=R(a[0]);if(!q)return _V;
let row=z(a[1]),col=1;
if(a.length===3)col=z(a[2]);
else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}
if(row<1||col<1)return _V;
if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return _R;
return Z(q[1]+col-1,q[2]+row-1);},
MATCH:a=>{if(y(a,2,3))return _V;
const v=V(a[0]);if(v===null)return _A;
const q=R(a[1]);if(!q)return _V;let t=1;
if(a.length===3)t=Math.sign(z(a[2]));
if(q[2]!==q[4]&&q[1]!==q[3])return _A;
const k=G(v,A(q),t);return k<0?_A:k+1;},
CONCAT:a=>{let s='';
for(const x of a){const q=R(x);for(const v of q?A(q):[V(x)])s+=T(v);}
return s;},
LEFT:a=>H(a,1),RIGHT:a=>H(a,0),
LEN:a=>{if(y(a,1,1))return _V;return T(V(a[0])).length;},
DATE:a=>{if(y(a,3,3))return _V;const[yy,m,d]=a.map(z);if(yy<1900||yy>9999)return _U;
const s=Date.UTC(yy,m-1,d)/864e5+25569;
return s>=61&&s<=2958465?s:_U;},
YEAR:a=>P(a,0),MONTH:a=>P(a,1),DAY:a=>P(a,2)};
function V(n){const k=n[0];let r;
if(k==='l')r=n[1];
else if(k==='r')r=Z(n[1],n[2]);
else if(k==='g')r=_V;
else if(k==='w')r=_N;
else if(k==='n'){const v=V(n[2]);r=n[1]==='+'?v:-N(v)||0;}
else if(k==='p')r=N(V(n[1]))/100;
else if(k==='f'){const fn=F[n[1]];r=fn?fn(n[2]):_N;}
else r=D(n[1],()=>V(n[2]),()=>V(n[3]));
if(X(r))throw r;return r;}
const M=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
return w.map(x=>x[6]+'\t'+M(Z(x[4],x[5]))+'\n').join('');}
for(const id of fs.readdirSync(I).sort()){const o=O+'/'+id;fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
