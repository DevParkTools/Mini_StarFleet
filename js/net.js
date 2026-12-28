const NSTEP=.05,NTURN=2,NDLY=2,NVER=2,NABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',NMATH={sin:Math.sin,cos:Math.cos,atan2:Math.atan2,hypot:Math.hypot,pow:Math.pow},NTAU=Math.PI*2;
const dSin=x=>{x-=Math.round(x/NTAU)*NTAU;const x2=x*x;let t=x,s=x;for(let i=2;i<=20;i+=2){t*=-x2/(i*(i+1));s+=t}return s};
const dAtan=z=>{let b=0;if(z>.41421356237309503){z=(z-1)/(z+1);b=Math.PI/4}const z2=z*z;let t=z,s=z;for(let i=3;i<=31;i+=2){t*=-z2;s+=t/i}return b+s};
const DMATH={sin:dSin,cos:x=>dSin(x+Math.PI/2),atan2:(y,x)=>{const a=Math.abs(x),b=Math.abs(y);if(!a&&!b)return 0;let r=b>a?Math.PI/2-dAtan(a/b):dAtan(b/a);if(x<0)r=Math.PI-r;return y<0?-r:r},hypot:(x,y)=>Math.sqrt(x*x+y*y),pow:(x,y)=>{if(y!==(y|0)||y<0)return NMATH.pow(x,y);let r=1;for(let i=0;i<y;i++)r*=x;return r}};
const detMath=on=>Object.assign(Math,on?DMATH:NMATH);
const netBase={act,rc,modeClick,place,cancelQ,resumeBuild,amv,pick,init};
let LOBBY=null,nRace='terran',nMap='';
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
function netStep(dt){const N=NET;paused=0;if(over||N.dead)return;N.acc=Math.min(.4,N.acc+dt);
 let k=0;while(N.acc>=NSTEP&&k++<8){const head=N.n%NTURN==0,tn=N.n/NTURN|0,a=head&&N.buf[0].get(tn),b=head&&N.buf[1].get(tn);if(head&&(!a||!b))break;
  detMath(1);if(head){for(const c of a)netRun(c,0);for(const c of b)netRun(c,1)}tick(NSTEP);detMath(0);
  if(head){N.buf[0].delete(tn);N.buf[1].delete(tn);
   const c=N.out,m=[tn+NDLY];N.out=[];N.buf[N.me].set(m[0],c);
   const hs=N.n%40==0;if(c.length||hs)m.push(c);if(hs){const h=netHash();m.push([N.n,h]);N.hs[N.me].set(N.n,h)}
   N.conn.send(m);if(hs)netCheck(N.n)}
  if(!NET||N.dead)return;N.n++;N.acc-=NSTEP;N.last=performance.now()}
 if(performance.now()-N.last>1500){fs='상대를 기다리는 중…';ft=.5}}
function netData(d){if(!NET||!d)return;const o=1-NET.me;if(Array.isArray(d)){NET.buf[o].set(d[0],d[1]||[]);const h=d[2];if(h){NET.hs[o].set(h[0],h[1]);netCheck(h[0])}}else if(d.t=='bye')netFail('상대가 게임에서 나갔습니다')}
function netFail(t){if(!NET||NET.dead||over)return;NET.dead=1;over=1;const m=$('msg');m.innerHTML='<div style="font-size:22px;margin-bottom:12px">'+t+'</div><button class="op" data-a="mn">☰ 메뉴로</button>';m.style.display='flex';m.style.flexDirection='column';m.style.alignItems='center';m.style.justifyContent='center';m.style.background='rgba(0,0,0,.8)'}
function netEnd(){const n=NET;NET=null;ME=0;QUIET=0;detMath(0);document.body.classList.remove('net');for(const k in PC)delete PC[k];if(n){try{n.conn.send({t:'bye'})}catch(_){}setTimeout(()=>{try{n.conn.close()}catch(_){}netDrop()},150)}}
function netDrop(){const l=LOBBY;LOBBY=null;if(l&&l.peer)try{l.peer.destroy()}catch(_){}}
function netStart(me,seed,map,races){const conn=LOBBY.conn;NET={me,conn,n:0,acc:0,out:[],buf:[new Map,new Map],hs:[new Map,new Map],last:performance.now(),rp:0,tg:null,dead:0};
 for(let i=0;i<NDLY;i++){NET.buf[0].set(i,[]);NET.buf[1].set(i,[])}
 ME=me;rs=seed;for(const k in PC)delete PC[k];document.body.classList.add('net');
 const m0=cfg.m;cfg.m=map;CM=null;ldBusy=0;launch(races.map((r,i)=>({r,d:2,tt:i,c:i})),[0,1],false);cfg.m=m0;try{LOBBY.peer.disconnect()}catch(_){}}
const netMsg=t=>{$('nSt').textContent=t};
const netPeer=id=>new Peer(id,window.PEER_OPT||{});
function netWire(conn){LOBBY.conn=conn;conn.on('data',d=>{if(NET)return netData(d);if(!LOBBY||!d)return;
  if(d.t=='hi'&&LOBBY.host){if(d.v!==NVER){conn.send({t:'ver'});return}const seed=1+(Math.random()*2147483000|0),races=[nRace,d.r].map(r=>r=='random'?RACES[Math.random()*3|0]:r);conn.send({t:'go',seed,m:nMap,r:races});netStart(0,seed,nMap,races)}
  else if(d.t=='go'&&!LOBBY.host)netStart(1,d.seed,d.m,d.r);
  else if(d.t=='ver')netMsg('게임 버전이 다릅니다. 새로고침한 뒤 다시 시도하세요.')});
 conn.on('close',()=>{if(NET)netFail('상대와의 연결이 끊겼습니다');else if(LOBBY)netMsg('연결이 끊겼습니다')});
 conn.on('error',()=>{if(NET)netFail('통신 오류가 발생했습니다');else netMsg('연결에 실패했습니다')})}
function netErr(e){const k=e&&e.type;if(NET)return;if(k=='peer-unavailable')netMsg('그 코드의 방이 없습니다');else if(k=='unavailable-id')netHost();else netMsg('연결 서버에 접속하지 못했습니다. 인터넷 연결을 확인하세요.')}
function netOpen(host,id){netDrop();if(typeof Peer=='undefined'){netMsg('통신 모듈을 불러오지 못했습니다');return null}const l=LOBBY={host,peer:netPeer(id),conn:null};l.peer.on('error',e=>{if(LOBBY===l)netErr(e)});l.peer.on('disconnected',()=>{if(LOBBY===l&&!NET&&!l.peer.destroyed)try{l.peer.reconnect()}catch(_){}});return l}
function netHost(){let code='';for(let i=0;i<5;i++)code+=NABC[Math.random()*NABC.length|0];const l=netOpen(1,'msf-'+code);if(!l)return;$('nCode').textContent='';netMsg('방을 만드는 중…');
 l.peer.on('open',()=>{if(LOBBY!==l)return;$('nCode').textContent=code;netMsg('상대에게 이 코드를 알려 주세요. 접속하면 바로 시작합니다.')});
 l.peer.on('connection',c=>{if(LOBBY!==l||l.conn&&l.conn.open){c.on('open',()=>c.close());return}netWire(c)})}
function netJoin(){const code=$('nIn').value.trim().toUpperCase();if(code.length!=5){netMsg('5자리 방 코드를 입력하세요');return}const l=netOpen(0,undefined);if(!l)return;$('nCode').textContent='';netMsg('접속 중…');
 l.peer.on('open',()=>{if(LOBBY!==l||l.conn)return;const c=l.peer.connect('msf-'+code,{reliable:true,serialization:'json'});netWire(c);c.on('open',()=>{netMsg('접속했습니다. 게임을 시작합니다…');c.send({t:'hi',v:NVER,r:nRace})})})}
function netMenu(){const maps=MAPS.filter(m=>MSTART[m.id]&&MSTART[m.id].length>1);nMap=maps[0].id;
 $('nMap').innerHTML=maps.map(m=>'<option value="'+m.id+'">'+m.nm+'</option>').join('');$('nMap').onchange=e=>{nMap=e.target.value};
 $('nRace').innerHTML=[...RACES,'random'].map(r=>'<button class="ht'+(r==nRace?' on':'')+'" data-r="'+r+'">'+(RLN[r]||'무작위')+'</button>').join('');
 $('nRace').onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;nRace=b.dataset.r;for(const x of $('nRace').children)x.classList.toggle('on',x===b)};
 $('bNet').onclick=()=>{netMsg('방을 만들거나, 받은 코드를 입력해 참가하세요.');$('nCode').textContent='';showScr('sNet')};
 $('nBack').onclick=()=>{netDrop();showScr('sMain')};$('nHost').onclick=netHost;$('nGo').onclick=netJoin}
netMenu();
