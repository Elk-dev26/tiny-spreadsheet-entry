import*as fs from'node:fs';
let{MAKEFUN_INPUT_DIR:f='/input',MAKEFUN_OUTPUT_DIR:g='/output'}=process.env;
let h={V:{e:'#VALUE!'},D:{e:'#DIV/0!'},R:{e:'#REF!'},N:{e:'#NAME?'},A:{e:'#N/A'},U:{e:'#NUM!'},C:{e:'#CIRC!'}};
let j=v=>v&&v.e;
let k=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let mn=Math.min,mx=Math.max;
let l=/\s*(?:(\d[\d.]*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|(\w+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let m=s=>{let o=[],t;l.lastIndex=0;while(t=l.exec(s))o.push(t[1]?['n',+t[1]]:t[2]?['s',t[2].slice(1,-1).replaceAll('""','"')]:t[3]?['r',t[3].replaceAll('$','')]:t[4]?['w',t[4].toUpperCase()]:t[5]);return o};
let n=s=>{let t=m(s),i=0;let q=v=>t[i]==v;
let B=(N,O)=>()=>{let A=N();while(typeof t[i]=='string'&&O.includes(t[i]))A=[7,t[i++],A,N()];return A};
let A=()=>{let y=t[i++];if(y[0]=='n'||y[0]=='s')return[0,y[1]];
if(y[0]=='r'){let p=y[1].split(':');if(!p[1])return[1,...k(p[0])];let z=k(p[0]),w=k(p[1]);return[2,mn(z[0],w[0]),mn(z[1],w[1]),mx(z[0],w[0]),mx(z[1],w[1])]}
if(y[0]=='w'){if(q('(')){i++;let z=[];while(!q(')')&&i<t.length){z.push(D());if(q(','))i++}if(q(')'))i++;return[6,y[1],z]}if(y[1]=='TRUE'||y[1]=='FALSE')return[0,y[1]=='TRUE'];return[3]}
if(y=='('){let z=D();if(q(')'))i++;return z}};
let U=()=>q('-')||q('+')?[4,t[i++],U()]:A();
let Y=()=>{let z=U();while(q('%')){i++;z=[5,z]}return z};
let D=B(B(B(B(B(Y,'^'),'*/'),'+-'),'&'),'<>=<=');
return D()};
let o=c=>c[0]=="'"?c.slice(1):({TRUE:true,FALSE:false})[c]??(/^-?\d+(\.\d+)?$/.test(c)?+c:c);
let p=cells=>{let M=[];
for(let cl of cells){let u=cl[3],F=u[0]=='=';M[cl[2]*32+cl[1]]={content:u,F,A:F?n(u.slice(1)):null,V:F?void 0:o(u)}}
let F=M.filter(x=>x&&x.F);
let dp=x=>{let o=[];for(let m of x.content.slice(1).matchAll(/\$?([A-Z])\$?([1-9]\d?\d?)(?::\$?([A-Z])\$?([1-9]\d?\d?))?(?![\w.(])/g)){let a=k(m[1]+m[2]),b=m[3]?k(m[3]+m[4]):a;for(let r=mn(a[1],b[1]);r<=mx(a[1],b[1]);r++)for(let c=mn(a[0],b[0]);c<=mx(a[0],b[0]);c++){let y=M[r*32+c];if(y&&y.F)o.push(y)}}return o};
for(let x of F)x.D=dp(x);
let z=0;
for(let x of F){z++;let S=[...x.D];while(S.length){let y=S.pop();if(y===x){x.C=true;break}if(y.g==z)continue;y.g=z;S.push(...y.D)}}
let R=x=>isFinite(x)?x:h.U;
let C=(c,r)=>{let x=M[r*32+c];if(!x||!x.F)return x?x.V:null;if(x.C)return h.C;if(x.V==null)x.V=W(x.A)??0;return x.V};
let $=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let _=v=>typeof v=='number'?v:v==null?0:j(v)?v:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):h.V)($.exec(v));
let aa=v=>typeof v=='string'?v:v==null?'':j(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
let ab=v=>typeof v=='boolean'?v:j(v)?v:v==null?false:typeof v=='number'?!!v:({TRUE:true,FALSE:false})[v.toUpperCase()]??h.V;
let ac=v=>typeof v=='number'?0:typeof v=='string'?1:2;
let ad=(a,b)=>{a=a??[0,'',false][ac(b)];b=b??[0,'',false][ac(a)];
let x=ac(a),y=ac(b);if(x!=y)return x<y?-1:1;if(x==1){let s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0}return a<b?-1:a>b?1:0};
let af=q=>q[0]==2?q.slice(1):q[0]==1?[q[1],q[2],q[1],q[2]]:null;
let ag=(q,k)=>{let a=k??q[0],b=k??q[2],o=[];for(let r=q[1];r<=q[3];r++)for(let c=a;c<=b;c++)o.push(C(c,r));return o};
let ah=A=>{let o=[];for(let a of A){let q=af(a);for(let v of q?ag(q):[W(a)]){let w=q?v:_(v);if(j(w))return w;if(w===+w)o.push(w)}}return o};
let ai=(v,L,t)=>{let f=-1;for(let q=0,x;q<L.length;q++){x=L[q];if(x==null||v==null||j(x)||j(v)||typeof x!=typeof v)continue;let o=ad(x,v);if(t==0){if(!o)return q}else if(t*o<=0)f=q;else break}return f};
let aj=v=>j(v)?v:v|0;
let ct=(A,a,b)=>A.length<a||A.length>b;
let iv=(A,i)=>aj(_(W(A[i])));
let ak=(A,l)=>{if(ct(A,1,2))return h.V;let t=aa(W(A[0]));if(j(t))return t;let q=A[1]?iv(A,1):1;if(j(q))return q;if(q<0)return h.V;return l?t.slice(0,q):q?t.slice(-q):''};
let al=(A,K)=>{if(A.length!=1)return h.V;let q=_(W(A[0]));if(j(q))return q;q|=0;if(q<61||q>2958465)return h.U;let t=new Date((q-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][K]};
let an={SUM:A=>{let x=ah(A);if(j(x))return x;return R(x.reduce((a,b)=>a+b,0))},
AVERAGE:A=>{let x=ah(A);if(j(x))return x;return x.length?R(x.reduce((a,b)=>a+b,0)/x.length):h.D},
MIN:A=>{let x=ah(A);if(j(x))return x;return x.length?R(Math.min(...x)):0},
MAX:A=>{let x=ah(A);if(j(x))return x;return x.length?R(Math.max(...x)):0},
COUNT:A=>{let q=0;for(let x of A){let r=af(x);for(let v of r?ag(r):[W(x)]){if(v===+v)q++;else if(!r&&(typeof v=='boolean'||(typeof v=='string'&&!j(_(v)))))q++}}return q},
IF:A=>{if(ct(A,2,3))return h.V;let c=ab(W(A[0]));if(j(c))return c;if(c)return W(A[1]);return A[2]?W(A[2]):false},
VLOOKUP:A=>{if(ct(A,3,4))return h.V;let v=W(A[0]);if(j(v))return v;if(v==null)return h.A;let q=af(A[1]);if(!q)return h.V;let c=iv(A,2);if(j(c))return c;let w=A[3]?ab(W(A[3])):true;if(j(w))return w;if(c<1)return h.V;if(c+q[0]>q[2]+1)return h.R;let K=ai(v,ag(q,q[0]),+w);return K<0?h.A:C(q[0]+c-1,q[1]+K)},
INDEX:A=>{if(ct(A,2,3))return h.V;let q=af(A[0]);if(!q)return h.V;let r=iv(A,1);if(j(r))return r;let c=1;if(A[2]){c=iv(A,2);if(j(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return h.V;if(r+q[1]>q[3]+1||c+q[0]>q[2]+1)return h.R;return C(q[0]+c-1,q[1]+r-1)},
MATCH:A=>{if(ct(A,2,3))return h.V;let v=W(A[0]);if(j(v))return v;if(v==null)return h.A;let q=af(A[1]);if(!q)return h.V;let t=1;if(A[2]){t=iv(A,2);if(j(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return h.A;let K=ai(v,ag(q),t);return K<0?h.A:K+1},
CONCAT:A=>{let s='';for(let x of A){let q=af(x);for(let v of q?ag(q):[W(x)]){let t=aa(v);if(j(t))return t;s+=t}}return s},
LEFT:A=>ak(A,true),RIGHT:A=>ak(A,false),
LEN:A=>{if(A.length!=1)return h.V;let t=aa(W(A[0]));return j(t)?t:t.length},
DATE:A=>{if(A.length!=3)return h.V;let p=A.map(x=>aj(_(W(x))));for(let v of p)if(j(v))return v;let[y,m,d2]=p;if(y<1900||y>9999)return h.U;let s=Date.UTC(y,m-1,d2)/864e5+25569;return s<61||s>2958465?h.U:s},
YEAR:A=>al(A,0),MONTH:A=>al(A,1),DAY:A=>al(A,2)};
let W=q=>[()=>q[1],()=>C(q[1],q[2]),()=>h.V,()=>h.N,()=>{let v=W(q[2]);if(q[1]=='+')return v;let x=_(v);return j(x)?x:x&&-x},()=>{let x=_(W(q[1]));return j(x)?x:x/100},()=>{let f=an[q[1]];return f?.call?f(q[2]):h.N},()=>aq(q[1],W(q[2]),W(q[3]))][q[0]]();
let aq=(o,a,b)=>{if(o=='&'){let s=aa(a),t=aa(b);return j(s)?s:j(t)?t:s+t}
if(!'+-*/^&'.includes(o)){if(j(a))return a;if(j(b))return b;let r=ad(a,b);return o=='='?r==0:o=='<>'?r!=0:(o[0]=='<'?r:-r)<(o.length>1?1:0)}
let x=_(a);if(j(x))return x;let y=_(b);if(j(y))return y;
return o=='+'?R(x+y):o=='-'?R(x-y):o=='*'?R(x*y):o=='/'?y==0?h.D:R(x/y):x==0&&y==0?h.U:x==0&&y<0?h.D:isNaN(x**y)?h.U:R(x**y)};
return(c,r)=>C(c,r)};
let ar=v=>j(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v||0;
for(let id of fs.readdirSync(f)){let T=fs.readFileSync(f+'/'+id+'/workbook.txt','utf8'),cells=[];
for(let L of T.split('\n')){if(!L)continue;let[s,u]=L.split('\t'),z=k(s);cells.push([s,z[0],z[1],u])}
let S=p(cells);fs.mkdirSync(g+'/'+id,{recursive:true});fs.writeFileSync(g+'/'+id+'/values.txt',cells.filter(x=>x[3][0]=='=').map(x=>x[0]+'\t'+ar(S(x[1],x[2]))+'\n').join(''))}
