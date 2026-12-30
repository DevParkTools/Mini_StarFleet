function mk(k,t,x,y,x2){const s=S[k];const e={id:nid++,k,t,x,y,hp:s.hp||1,mhp:s.hp||1,sh:s.sh||0,msh:s.sh||0,hurtT:-99,cd:0,rp:0,fl:0,f:0,o:{t:'idle'},path:[],oq:[],en:k=='medic'?50:0,done:1,...x2};E.push(e);if(t>=0&&gt>0&&ST[t]&&s.sp)ST[t].mk++;return e}
function mkB(k,t,tx,ty,done){const s=S[k],e=mk(k,t,(tx+s.w/2)*T,(ty+s.h/2)*T,{tx,ty,q:[],cargo:[],mt:0,prog:done?1:0,done:done?1:0,lv:HALL[k]&&done&&race[t]=='zerg'?3:0,lt:0});if(!done){e.hp=Math.max(1,s.hp*.1);e.sh=0}fill(e,1);return e}
const MINT=2.7;
const TYM={n:{s:1,m:1,l:1},c:{s:1,m:.5,l:.25},e:{s:.5,m:.75,l:1}},UC={zerg:{gw:[100,150,200],ga:[150,225,300]},protoss:{gw:[100,150,200]}},AM={carrier:{max:8,cost:25,time:12.6},reaver:{max:5,cost:15,time:4.4}};
function hurt(e,d,ty){if(e.stas>gt||e.inb)return;const sx=S[e.k],U=e.t>=0?up[e.t]:{};const f=TYM[ty||'n'][sx.sz||'l'];if(e.dm>0){if(gt>e.dmT)e.dm=0;else{e.hurtT=gt;if(d<=e.dm){e.dm-=d;return}d-=e.dm;e.dm=0}}if(e.msh&&e.sh>0){const sa=U.sh||0;if(d-sa<=e.sh){e.sh-=Math.max(.5,d-sa);d=0}else{d-=e.sh;e.sh=0}}if(d>0)e.hp-=Math.max(.5,(d-((sx.ar!==undefined?sx.ar:(sx.w?1:0))+(ARM[e.k]?(U.ga||0):0)))*f);e.hurtT=gt}
function astar(sx,sy,tx,ty){
 const N=W*H,g=new Float32Array(N).fill(1e9),par=new Int16Array(N).fill(-1),cl=new Uint8Array(N);
 const hf=i=>{const dx=Math.abs(i%W-tx),dy=Math.abs((i/W|0)-ty);return Math.max(dx,dy)+.41*Math.min(dx,dy)};
 const s0=sy*W+sx;const hq=[],pushH=(f,i)=>{hq.push([f,i]);let k=hq.length-1;while(k>0){const q=k-1>>1;if(hq[q][0]<=hq[k][0])break;[hq[q],hq[k]]=[hq[k],hq[q]];k=q}},popH=()=>{const t=hq[0],l=hq.pop();if(hq.length){hq[0]=l;let k=0;for(;;){const a=2*k+1,b=a+1;let m=k;if(a<hq.length&&hq[a][0]<hq[m][0])m=a;if(b<hq.length&&hq[b][0]<hq[m][0])m=b;if(m==k)break;[hq[m],hq[k]]=[hq[k],hq[m]];k=m}}return t[1]};
 let best=s0,bh=hf(s0);g[s0]=0;pushH(bh,s0);
 while(hq.length){
  const cur=popH();if(cl[cur])continue;cl[cur]=1;
  const cx=cur%W,cy=cur/W|0;if(cx==tx&&cy==ty){best=cur;break}
  const h=hf(cur);if(h<bh){bh=h;best=cur}
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
   if(!dx&&!dy)continue;const nx=cx+dx,ny=cy+dy;if(blk(nx,ny))continue;const n=ny*W+nx;if(cl[n])continue;
   if(dx&&dy&&(blk(cx+dx,cy)||blk(cx,cy+dy)))continue;
   const ng=g[cur]+(dx&&dy?1.41:1);if(ng<g[n]){g[n]=ng;par[n]=cur;pushH(ng+hf(n),n)}}
 }
 const p=[];for(let q=best;q>=0;q=par[q])p.push({x:(q%W+.5)*T,y:((q/W|0)+.5)*T});return p.reverse().slice(1);
}
const lineClear=(x0,y0,x1,y1)=>{const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/12);for(let i=1;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(const[ox,oy]of[[0,0],[8,8],[-8,8],[8,-8],[-8,-8]])if(blk((x+ox)/T|0,(y+oy)/T|0))return 0}return 1};
function smooth(p,x,y){if(p.length<2)return p;const out=[];let cx=x,cy=y,i=0;while(i<p.length){let j=p.length-1;while(j>i&&!lineClear(cx,cy,p[j].x,p[j].y))j--;out.push(p[j]);cx=p[j].x;cy=p[j].y;i=j+1}return out}
function mark(x,y,c){if(QUIET)return;marks.push({x,y,c,b:Date.now()})}
function go(u,x,y,tg){if(S[u.k].fly){u.goal={x,y};u.path=[{x,y}];return}const cx=v=>Math.max(0,Math.min(v,W-1)),cy=v=>Math.max(0,Math.min(v,H-1));u.goal={x,y};
 const sx=cx(u.x/T|0),sy=cy(u.y/T|0);let tx=cx(x/T|0),ty=cy(y/T|0);
 let fix=0;if(blk(tx,ty)){fix=1;let b=null,bd=1e9;
  if(tg&&tg.tx!==undefined){const w=S[tg.k].w||1,h=S[tg.k].h||1;for(let i=-1;i<=w;i++)for(let j=-1;j<=h;j++){if(i>=0&&i<w&&j>=0&&j<h)continue;if(blk(tg.tx+i,tg.ty+j))continue;const d=Math.hypot(tg.tx+i-sx,tg.ty+j-sy);if(d<bd){bd=d;b=[tg.tx+i,tg.ty+j]}}}
  if(!b)for(let r=1;r<=4&&!b;r++)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){if(Math.max(Math.abs(i),Math.abs(j))!=r||blk(tx+i,ty+j))continue;const d=Math.hypot(tx+i-sx,ty+j-sy);if(d<bd){bd=d;b=[tx+i,ty+j]}}
  if(b){tx=b[0];ty=b[1]}}
 const ex=(tx+.5)*T,ey=(ty+.5)*T;u.path=(sx!=tx||sy!=ty)&&!blk(sx,sy)&&!blk(tx,ty)&&lineClear(u.x,u.y,ex,ey)?[{x:ex,y:ey}]:smooth(astar(sx,sy,tx,ty),u.x,u.y);if(fix&&!u.path.length&&Math.hypot((tx+.5)*T-u.x,(ty+.5)*T-u.y)>3)u.path=[{x:(tx+.5)*T,y:(ty+.5)*T}]}
function startO(u){const o=u.o;if(o.t=='move'||o.t=='amove'||o.t=='patrol'||o.t=='storm'||o.t=='spell'){if(o.t=='patrol'){o.ax=u.x;o.ay=u.y}go(u,o.gx,o.gy)}else u.path=[]}
function statHtml(){const a=ST[ME]||{},o={mk:0,lost:0,kl:0,bk:0,bl:0,mn:0,gs:0};for(let t=0;t<NP;t++)if(ne(ME,t)&&ST[t])for(const k in o)o[k]+=ST[t][k];const rw=(n,k,f)=>`<tr><td>${n}</td><td>${f?f(a[k]||0):a[k]|0}</td><td>${f?f(o[k]):o[k]|0}</td></tr>`,mn=v=>Math.round(v),tmS=(gt/60|0)+'분 '+(gt%60|0)+'초';return '<table class="sttb"><tr><th>플레이 시간 '+tmS+'</th><th>나</th><th>상대</th></tr>'+rw('생산한 유닛','mk')+rw('잃은 유닛','lost')+rw('처치한 유닛','kl')+rw('파괴한 건물','bk')+rw('잃은 건물','bl')+rw('채취한 놋쇠','mn',mn)+rw('채취한 도깨비불','gs',mn)+'</table>'}
function refundB(u){const f=a=>{if(a&&a.t=='build'&&!a.ph&&!a.bld){const c=S[a.b];R[u.t].m+=c.cost;R[u.t].g+=c.gas||0}};f(u.o);for(const a of u.oq)f(a)}
function order(u,o,sh){if(S[u.k].sgRng!==undefined&&(u.sg==1||u.tr>0)){if(o.t=='atk'){u.ff=o.tgt;return}if(o.t=='hold')return;u.ff=null;if(u.tr>0)u.sgt=0;else{u.sgt=0;u.tr=2;u.path=[]}u.oq=[o];u.o={t:'idle'};if(u.t==ME)note('포격/잠복을 푼 뒤 명령을 수행합니다');return}if(sh&&(u.oq.length||u.o.t!='idle'&&u.o.t!='gather'&&u.o.t!='hold'&&u.o.t!='follow'))u.oq.push(o);else{if(u.o.t=='gather'&&u.o.carry>0&&o.t!='gather'){u.cg=u.o.carry;u.cgt=u.o.ct}if(o.t=='gather'&&o.carry===0){const c0=(u.o.t=='gather'&&u.o.carry>0)?[u.o.carry,u.o.ct]:(u.cg>0?[u.cg,u.cgt]:null);if(c0){o.carry=c0[0];o.ct=c0[1];o.ph='ret'}u.cg=0}refundB(u);u.oq=[];u.o=o;startO(u)}}
