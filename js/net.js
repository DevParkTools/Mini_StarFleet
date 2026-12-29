const NSTEP=.05,NTURN=2,NDLY=2,NMATH={sin:Math.sin,cos:Math.cos,atan2:Math.atan2,hypot:Math.hypot,pow:Math.pow},NTAU=Math.PI*2;
const dSin=x=>{x-=Math.round(x/NTAU)*NTAU;const x2=x*x;let t=x,s=x;for(let i=2;i<=20;i+=2){t*=-x2/(i*(i+1));s+=t}return s};
const dAtan=z=>{let b=0;if(z>.41421356237309503){z=(z-1)/(z+1);b=Math.PI/4}const z2=z*z;let t=z,s=z;for(let i=3;i<=31;i+=2){t*=-z2;s+=t/i}return b+s};
const DMATH={sin:dSin,cos:x=>dSin(x+Math.PI/2),atan2:(y,x)=>{const a=Math.abs(x),b=Math.abs(y);if(!a&&!b)return 0;let r=b>a?Math.PI/2-dAtan(a/b):dAtan(b/a);if(x<0)r=Math.PI-r;return y<0?-r:r},hypot:(x,y)=>Math.sqrt(x*x+y*y),pow:(x,y)=>{if(y!==(y|0)||y<0)return NMATH.pow(x,y);let r=1;for(let i=0;i<y;i++)r*=x;return r}};
const detMath=on=>Object.assign(Math,on?DMATH:NMATH);
const netBase={act,rc,modeClick,place,cancelQ,resumeBuild,amv,pick,init};
let nRace='terran',nMap='';
const byId=id=>E.find(e=>e.id===id&&e.hp>0);
const netSend=(f,a,o)=>{const c={f,a,s:sel.map(e=>e.id),m:mode,p:pk,b:bm,l:LM()?1:0,h:TCH,...o};NET.out.push(c);return c};
const netLive=()=>NET&&!NET.rp;
const netUi=k=>{if(bm)return 1;const un=sel.filter(e=>e.t==ME&&S[e.k].sp);return un.length&&(k=='a'||k=='p'||k=='m'||((k=='b'||k=='v')&&un.some(e=>WK[e.k])))};
pick=(x,y)=>NET&&NET.rp?NET.tg:netBase.pick(x,y);
init=()=>{if(!NET)return netBase.init();detMath(1);netBase.init();detMath(0)};
act=(k,sh)=>{if(!netLive())return netBase.act(k,sh);if(over)return;if(netUi(k))return netBase.act(k,sh);if(sel.some(e=>e.t==ME))netSend('act',[k,sh?1:0],{u:[mode,bm,lmSig,sigS()]})};
rc=(x,y,sh)=>{if(!netLive())return netBase.rc(x,y,sh);if(over||!sel.some(e=>e.t==ME))return;const t=pick(x,y);netSend('rc',[x,y,sh?1:0],{g:t?t.id:0})};
modeClick=(x,y,sh)=>{if(!netLive())return netBase.modeClick(x,y,sh);if(!mode)return 0;if(over)return 1;if(mode=='place'){place(x,y,sh);return 1}const t=pick(x,y);netSend('modeClick',[x,y,sh?1:0],{g:t?t.id:0});if(!sh)mode=0;return 1};
place=(x,y,sh)=>{if(!netLive())return netBase.place(x,y,sh);if(over)return;const p=site(x,y);if(!ok(pk,p.tx,p.ty,p.geo,0,ME))return netBase.place(x,y,sh);netSend('place',[x,y,sh?1:0]);if(!sh)mode=0};
cancelQ=(b,i)=>{if(!netLive())return netBase.cancelQ(b,i);netSend('cancelQ',[i],{x:b.id})};
resumeBuild=(b,prev)=>{if(!netLive())return netBase.resumeBuild(b,prev);if(race[ME]=='terran'&&!b.done&&b.k!='geo')netSend('resumeBuild',[],{x:b.id,v:prev.map(e=>e.id)})};
amv=(x,y,sh,d)=>{if(!netLive())return netBase.amv(x,y,sh,d);netSend('amv',[x,y,sh?1:0,d?1:0])};
function netRun(c,p){const mine=p==NET.me,keep=[sel,mode,pk,bm,lmSig,TCH,fs,ft,tgtMark],nm=marks.length;
 ME=p;vis=VZ[p];sel=c.s.map(byId).filter(Boolean);mode=c.m;pk=c.p;bm=c.b;TCH=c.h;lmSig=c.l?sigS():'';NET.rp=1;NET.tg=c.g?byId(c.g)||null:null;QUIET=mine?0:1;
 const b=c.x?byId(c.x):null;
 if(c.f=='act')act(...c.a);else if(c.f=='rc')rc(...c.a);else if(c.f=='modeClick')modeClick(...c.a);else if(c.f=='place')place(...c.a);else if(c.f=='amv')amv(...c.a);
 else if(c.f=='cancelQ'){if(b&&b.t==p&&b.q)cancelQ(b,c.a[0])}else if(c.f=='resumeBuild'){if(b&&b.t==p)resumeBuild(b,c.v.map(byId).filter(Boolean))}
 const res=[sel,mode,pk,bm,lmSig];NET.rp=0;QUIET=0;ME=NET.me;vis=VZ[ME];
 [sel,mode,pk,bm,lmSig,TCH]=keep;
 if(!mine){[fs,ft,tgtMark]=keep.slice(6);marks.length=Math.min(marks.length,nm)}
 else if(c.u&&mode===c.u[0]&&bm===c.u[1]&&lmSig===c.u[2]&&sigS()===c.u[3])[sel,mode,pk,bm,lmSig]=res}
function netHash(){let h=0;for(const e of E)h=(Math.imul(h,31)+e.id+(e.x*16|0)*7+(e.y*16|0)*11+(e.hp*4|0)*13)|0;for(const r of R)h=(Math.imul(h,31)+(r.m*4|0)+(r.g*4|0)*3)|0;return h}
function netCheck(n){const a=NET.hs[0].get(n),b=NET.hs[1].get(n);if(a===undefined||b===undefined)return;NET.hs[0].delete(n);NET.hs[1].delete(n);if(a!==b)netFail('두 기기의 게임 상태가 어긋났습니다')}
function netStep(dt){const N=NET;if(over||N.dead)return;N.acc=Math.min(.4,N.acc+dt);
 let k=0;while(N.acc>=NSTEP&&k++<8){const head=N.n%NTURN==0,tn=N.n/NTURN|0,a=head&&N.buf[0].get(tn),b=head&&N.buf[1].get(tn);if(head&&(!a||!b))break;
  detMath(1);if(head){for(const c of a)netRun(c,0);for(const c of b)netRun(c,1)}tick(NSTEP);detMath(0);
  if(head){N.buf[0].delete(tn);N.buf[1].delete(tn);
   const c=N.out,m=[tn+NDLY];N.out=[];N.buf[N.me].set(m[0],c);
   const hs=N.n%40==0;if(c.length||hs)m.push(c);if(hs){const h=netHash();m.push([N.n,h]);N.hs[N.me].set(N.n,h)}
   Duel.send(m);if(hs)netCheck(N.n)}
  if(!NET||N.dead)return;N.n++;N.acc-=NSTEP;N.last=performance.now()}
 if(performance.now()-N.last>1500){fs='상대를 기다리는 중…';ft=.5}}
function netData(d){if(!NET)return;const o=1-NET.me;NET.buf[o].set(d[0],d[1]||[]);const h=d[2];if(h){NET.hs[o].set(h[0],h[1]);netCheck(h[0])}}
function netFail(t){if(!NET||NET.dead||over)return;NET.dead=1;Duel.mp.toast(t);Duel.decide(null)}
function netEnd(){NET=null;ME=0;QUIET=0;detMath(0);for(const k in PC)delete PC[k]}
function netStart(me,seed){NET={me,n:0,acc:0,out:[],buf:[new Map,new Map],hs:[new Map,new Map],last:performance.now(),rp:0,tg:null,dead:0};
 for(let i=0;i<NDLY;i++){NET.buf[0].set(i,[]);NET.buf[1].set(i,[])}
 ME=me;rs=seed;for(const k in PC)delete PC[k]}
