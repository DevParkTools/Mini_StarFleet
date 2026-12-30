function touchStep(u,t,dt){const s2=S[t.k];let tx=t.x,ty=t.y;if(s2.w){tx=Math.max(t.x-s2.w*16,Math.min(u.x,t.x+s2.w*16));ty=Math.max(t.y-s2.h*16,Math.min(u.y,t.y+s2.h*16))}const dx=tx-u.x,dy=ty-u.y,d=Math.hypot(dx,dy)||1,m=Math.min(S[u.k].sp*dt,d);u.x+=dx/d*m;u.y+=dy/d*m;u.f=Math.atan2(dy,dx);u.mvt=gt;u.wk=(u.wk||0)+m}
function gather(u,r){u.o={t:'gather',res:r,ph:'go',carry:0,tm:0};u.path=[]}
function dst(a,b){const s=S[b.k];if(s.w){const cx=Math.max(b.x-s.w*16,Math.min(a.x,b.x+s.w*16)),cy=Math.max(b.y-s.h*16,Math.min(a.y,b.y+s.h*16));return Math.hypot(a.x-cx,a.y-cy)}return Math.hypot(a.x-b.x,a.y-b.y)-s.r}
const hasT=(t,k)=>E.some(e=>e.t==t&&e.hp>0&&e.done&&(e.k==k||(k=='lair'&&e.k=='hive')));
const isCl=e=>S[e.k].cloak||e.cl||e.cf>gt||(e.k=='lurker'&&e.sg==1),SPC={corsair:1,queen:1,ghost:1,darkarchon:1,bc:1,defiler:1,hightemplar:1,vessel:1,arbiter:1},BIO={marine:1,medic:1,firebat:1,ghost:1},isBio=e=>!S[e.k].w&&(S[e.k].z||BIO[e.k]),SPELL={infest:{k:'queen',en:0,rng:90,tg:1},parasite:{k:'queen',en:75,rng:288,tg:1},maelstrom:{k:'darkarchon',en:100,rng:288},web:{k:'corsair',en:125,rng:288},nuke:{k:'ghost',en:0,rng:380},ensnare:{k:'queen',en:75,rng:288},broodling:{k:'queen',en:150,rng:224,tg:1},mind:{k:'darkarchon',en:150,rng:224,tg:1},feedback:{k:'darkarchon',en:50,rng:288,tg:1},yamato:{k:'bc',en:150,rng:320,tg:1},swarm:{k:'defiler',en:100,rng:288},plague:{k:'defiler',en:150,rng:288},consume:{k:'defiler',en:0,rng:40,tg:1},dm:{k:'vessel',en:100,rng:224,tg:1},irr:{k:'vessel',en:75,rng:224,tg:1},emp:{k:'vessel',en:100,rng:288},recall:{k:'arbiter',en:150,rng:416},stasis:{k:'arbiter',en:100,rng:288}},MECH={scv:1,vulture:1,tank:1,goliath:1,wraith:1,dragoon:1,reaver:1,scout:1},CLK={ghost:1,wraith:1};
function detected(t,e){for(const s2 of scans)if(s2.t==t&&gt-s2.b<10&&(s2.x-e.x)*(s2.x-e.x)+(s2.y-e.y)*(s2.y-e.y)<=173056)return 1;for(const d of E)if(d.hp>0&&d.t>=0&&S[d.k].det&&(d.done||S[d.k].sp)&&tm[d.t]==tm[t]&&(!S[d.k].pw||powered(d.t,d.x,d.y))&&(d.x-e.x)*(d.x-e.x)+(d.y-e.y)*(d.y-e.y)<=50176)return 1;return 0}
function foe(u,r,ao,mn){let b=null,bs=1e9;const lim=r+80;for(const e of E){if(!ne(u.t,e.t)||e.hp<=0||e.inb||e.x-u.x>lim||u.x-e.x>lim||e.y-u.y>lim||u.y-e.y>lim||e.stas>gt||!seenBy(u.t,e)||(isAir(e)&&!S[u.k].aa)||(ao&&!isAir(e))||(S[u.k].ao&&!isAir(e))||(isCl(e)&&!detected(u.t,e)))continue;const d=dst(u,e);if(d>r||mn&&d<=mn)continue;const xs=S[e.k],sc=d+(xs.dmg>0?(WK[e.k]?80:0):xs.w?500:150);if(sc<bs){bs=sc;b=e}}return b}
const LIFT={cc:1,rax:1,fac:1};
const nearRes=(k,tx,ty)=>{const s=S[k];return E.some(r=>(r.k=='min'||r.k=='geo')&&r.hp>0&&r.tx+(S[r.k].w||1)>tx-3&&r.tx<tx+s.w+3&&r.ty+(S[r.k].h||1)>ty-3&&r.ty<ty+s.h+3)};
function updCreep(){const src=[];for(let t=0;t<NP;t++)src.push(new Uint8Array(W*H));
 for(const e of E){const hl=e.k=='hat'||e.k=='lair'||e.k=='hive',cl=e.k=='ccol'||e.k=='sunk'||e.k=='spore';if(!(hl||cl)||!e.done||e.hp<=0||e.t<0)continue;
  const r=hl?Math.min(10,e.cr||0):6,cx=e.x/T|0,cy=e.y/T|0;
  for(let y=Math.max(0,cy-11);y<=Math.min(H-1,cy+11);y++)for(let x=Math.max(0,cx-11);x<=Math.min(W-1,cx+11);x++)if((x-cx)*(x-cx)+(y-cy)*(y-cy)<=r*r&&(!terr[y*W+x]||terr[y*W+x]==3))src[e.t][y*W+x]=1}
 for(let t=0;t<NP;t++)for(let i=0;i<W*H;i++){if(src[t][i]){cr[t][i]=1;crd[t][i]=0}else if(cr[t][i]){crd[t][i]+=.4;if(crd[t][i]>=3+(i*7%11)*.7)cr[t][i]=0}}for(let i=0;i<W*H;i++){let a=0;for(let t=0;t<NP;t++)if(cr[t][i]){a=1;break}cra[i]=a}}
const powered=(t,x,y)=>E.some(e=>e.t==t&&e.k=='pyl'&&e.done&&e.hp>0&&Math.hypot(e.x-x,e.y-y)<=210);
function ok(k,tx,ty,geo,pad=0,t=0){const s=S[k];if(GAS[k])return geo&&!geo.ref&&geo.tx==tx&&geo.ty==ty;
 if(s.pw&&!powered(t,(tx+s.w/2)*T,(ty+s.h/2)*T))return 0;
 if(HALL[k]&&nearRes(k,tx,ty))return 0;
 if(race[t]=='zerg'&&!HALL[k]){for(let i=0;i<s.w;i++)for(let j=0;j<s.h;j++){const q=(ty+j)*W+tx+i;if(!cra[q])return 0}}
 for(let i=-pad;i<s.w+pad;i++)for(let j=-pad;j<s.h+pad;j++)if(blk(tx+i,ty+j)||hg[(ty+j)*W+tx+i]==2)return 0;return 1}
function spot(k,cx,cy,pad,t){for(let r=0;r<16;r++)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){if(Math.max(Math.abs(i),Math.abs(j))!=r)continue;if(ok(k,cx+i,cy+j,0,pad,t))return{tx:cx+i,ty:cy+j}}}
const su=s=>s.su===undefined?1:s.su;
const supply=t=>{let u=0,cp=0;for(const e of E){if(e.t!=t||e.hp<=0)continue;const s=S[e.k];if(s.cap&&e.done)cp+=s.cap;if(s.sp)u+=su(s)+(e.morph&&!e.morph.to?1:0);if(e.q)u+=e.q.filter(x=>S[x.k].sp).reduce((a,x)=>a+su(S[x.k])*(S[x.k].n||1),0)}return[u,Math.min(cp,200)]};
const SUPN={terran:'곳간을 더 지어야 합니다',zerg:'풍선 해파리가 더 필요합니다',protoss:'솟대를 더 지어야 합니다'};
function train(b,k){const s=S[k],q=b.q,rz=race[b.t]=='zerg'&&HALL[b.k];if(!b.done||b.lift)return 0;
 if(S[b.k].pw&&!powered(b.t,b.x,b.y)){why='솟대 신통력이 필요합니다';return 0}
 if(q.length>=(rz?3:QMAX)){why='대기열이 가득 찼습니다';return 0}if(rz&&b.lv<1){why='알이 없습니다';return 0}
 if(R[b.t].m<s.cost){why='놋쇠가 부족합니다';return 0}
 if(s.req&&!hasT(b.t,s.req)){why=jga(NM[s.req])+' 필요합니다';return 0}if(R[b.t].g<(s.gas||0)){why='도깨비불이 부족합니다';return 0}
 const[u,cp]=supply(b.t);if(u+su(s)*(s.n||1)>cp){why=SUPN[race[b.t]];return 0}R[b.t].m-=s.cost;R[b.t].g-=s.gas||0;if(rz)b.lv--;q.push({k,tm:s.time,t0:s.time});return 1}
function research(b,key){const u=UP[key],st=up[b.t];
 if(u.lv){const l=st[key]||0;if(l>=3){why='이미 최대 단계입니다';return 0}if(st[key+'p']){why='연구가 진행 중입니다';return 0}const c=UC[race[b.t]]?.[key]?.[l]??u.c[l];if(race[b.t]=='zerg'&&l>=1&&!hasT(b.t,'lair')){why='큰 문어 단지가 필요합니다';return 0}if(!b.done||R[b.t].m<c||R[b.t].g<c){why='놋쇠나 도깨비불이 부족합니다';return 0}R[b.t].m-=c;R[b.t].g-=c;st[key+'p']=1;b.q.push({k:'up',key,tm:u.t[l],t0:u.t[l],lv:l});return 1}if(st[key]==1){why='이미 연구했습니다';return 0}if(st[key]){why='연구가 진행 중입니다';return 0}
 if(u.req&&!hasT(b.t,u.req)){why=jga(NM[u.req])+' 필요합니다';return 0}if(!b.done||R[b.t].m<u.m||R[b.t].g<u.g){why='놋쇠나 도깨비불이 부족합니다';return 0}R[b.t].m-=u.m;R[b.t].g-=u.g;st[key]=-1;b.q.push({k:'up',key,tm:u.t,t0:u.t});return 1}
function cmdBuild(u,k,tx,ty,geo,sh){const s=S[k];if(R[u.t].m<s.cost||R[u.t].g<(s.gas||0))return 0;R[u.t].m-=s.cost;R[u.t].g-=s.gas||0;order(u,{t:'build',b:k,tx,ty,geo},sh);return 1}
function back(u){const m=(AIP[u.t]||(!u.oq.length&&E.some(h=>HALL[h.k]&&h.t==u.t&&h.done&&h.hp>0&&Math.hypot(h.x-u.x,h.y-u.y)<700)))&&nearest(E.filter(e=>e.k=='min'&&e.hp>0),u.x,u.y);if(m)gather(u,m);else u.o={t:'idle'}}
const busy=(r,u)=>r.w&&r.w!=u.id&&E.some(e=>e.id==r.w&&e.hp>0&&e.o.res===r&&e.o.ph=='mine');
const freeFar=u=>{const hs=E.filter(h=>HALL[h.k]&&h.t==u.t&&h.done&&h.hp>0&&!h.lift);if(!hs.length)return null;return nearest(E.filter(m=>m.k=='min'&&m.hp>0&&!busy(m,u)&&hs.some(h=>Math.hypot(h.x-m.x,h.y-m.y)<450)),u.x,u.y)};
const snapM=(t,x,y)=>t&&t.k=='min'?t:nearest(E.filter(e=>e.k=='min'&&e.hp>0&&Math.hypot(e.x-x,e.y-y)<90),x,y);
const pickMin=(u,r)=>{const L=new Map();for(const e of E)if(e.id!=u.id&&e.o&&e.o.t=='gather'&&e.o.res&&e.o.res.k=='min')L.set(e.o.res,(L.get(e.o.res)||0)+1);let b=r,bs=(L.get(r)||0)*400+Math.hypot(r.x-u.x,r.y-u.y);for(const m of E){if(m.k!='min'||m.hp<=0||m===r||Math.hypot(m.x-r.x,m.y-r.y)>520)continue;const sc=(L.get(m)||0)*400+Math.hypot(m.x-u.x,m.y-u.y);if(sc<bs-1){bs=sc;b=m}}return b===r?null:b};
const freeMin=(u,r)=>nearest(E.filter(m=>m.k=='min'&&m.hp>0&&!busy(m,u)&&Math.hypot(m.x-r.x,m.y-r.y)<520),u.x,u.y);
const seen=e=>vis[(e.y/T|0)*W+(e.x/T|0)]==2||e.rev>gt,seenBy=(t,e)=>VZ[t][(e.y/T|0)*W+(e.x/T|0)]==2||(!AIP[t]&&e.rev>gt),ne=(a,b)=>a>=0&&b>=0&&tm[a]!=tm[b],isE=e=>ne(ME,e.t),isAir=e=>S[e.k].fly||e.lift,canHit=(u,e)=>(!isAir(e)||S[u.k].aa)&&!(S[u.k].ao&&!isAir(e));
function fog(){for(const V of FZ)for(let i=0;i<V.length;i++)if(V[i]==2)V[i]=1;const rv=(V,cx,cy,r,vh)=>{for(let y=Math.max(0,cy-r);y<=Math.min(H-1,cy+r);y++)for(let x=Math.max(0,cx-r);x<=Math.min(W-1,cx+r);x++)if((x-cx)*(x-cx)+(y-cy)*(y-cy)<=r*r&&(vh||hg[y*W+x]!=1))V[y*W+x]=2};for(const s2 of scans)if(VZ[s2.t])rv(VZ[s2.t],s2.x/T|0,s2.y/T|0,13,1);for(const e of E)if(e.par&&e.hp>0)for(let t2=0;t2<VZ.length;t2++)if(e.par&(1<<t2)&&VZ[t2])rv(VZ[t2],e.x/T|0,e.y/T|0,8,1);
 for(const e of E){if(e.t<0)continue;const V=VZ[e.t],r=HALL[e.k]||e.k=='overlord'?11:S[e.k].w?9:8,cx=e.x/T|0,cy=e.y/T|0,vh=S[e.k].fly||e.lift||hg[cy*W+cx];
  for(let y=Math.max(0,cy-r);y<=Math.min(H-1,cy+r);y++)for(let x=Math.max(0,cx-r);x<=Math.min(W-1,cx+r);x++)if((x-cx)*(x-cx)+(y-cy)*(y-cy)<=r*r&&(vh||hg[y*W+x]!=1))V[y*W+x]=2}}
function upU(u,dt){
 if(u.inb&&S[u.inb.k].tr){u.x=u.inb.x;u.y=u.inb.y;u.path=[];return}
 if(u.k=='mine'){if(gt-u.mb>2){for(const e of E)if(e.hp>0&&ne(u.t,e.t)&&S[e.k].sp&&!S[e.k].fly&&!e.inb&&e.k!='mine'&&Math.hypot(e.x-u.x,e.y-u.y)<=56){for(const f of E)if(f.hp>0&&S[f.k].sp&&!S[f.k].fly&&!f.inb&&f!==u&&Math.hypot(f.x-u.x,f.y-u.y)<=48)hurt(f,125);fxr.push({x:u.x,y:u.y,b:gt,r:48,c:'#fb4'});snd(150,.3,'square',.06,60);u.hp=-1;u.silent=1;break}}return}
 if(u.morph){u.morph.tm-=dt;u.path=[];if(u.morph.tm<=0){const to=u.morph.to||'lurker',f=S[to].hp/S[u.k].hp;u.k=to;u.hp=Math.min(S[to].hp,Math.max(1,u.hp*f));u.mhp=S[to].hp;u.morph=null;u.sg=0;u.sgt=0;u.tr=0}return}
 const st=S[u.k];if(u.oq.length&&u.o.t=='idle'){u.o=u.oq.shift();startO(u)}if(u.stun>0){u.stun-=dt;u.cd-=dt;return}if(u.stas>gt){u.cd-=dt;return}const o=u.o;u.cd-=dt;u.rp-=dt;u.fl-=dt;if(u.stim>0)u.stim-=dt;if(AM[u.k]){if(AIP[u.t]&&!u.sq)makeAmmo([u]);if(u.sq>0){u.st=(u.st||0)+dt;if(u.st>=AM[u.k].time){u.st=0;u.sq--;u.am=(u.am||0)+1}}}if(CLK[u.k]||u.k=='ghost'){if(u.en===undefined)u.en=50;if(u.cl){u.en-=.9*dt;if(u.en<=0){u.en=0;u.cl=0}}else u.en=Math.min(200,u.en+.78*dt)}if(SPC[u.k]&&!CLK[u.k]&&u.k!='ghost'){if(u.en===undefined)u.en=50;u.en=Math.min(200,u.en+.78*dt)}if(u.k=='medic'&&u.en<200)u.en=Math.min(200,u.en+.75*dt);

 const sg=st.sgRng!==undefined,SGON=sg&&u.sg==1,RB=(u.k=='dragoon'&&up[u.t].sing==1)?64:(u.k=='marine'&&up[u.t].rng==1||u.k=='hydra'&&up[u.t].grv==1)?32:0;
 const RG=(SGON?st.sgRng:st.rng)+RB+(u.inb?32:0),SP=(u.stim>0?1.5:1)*(u.ens>gt?.5:1)*(race[u.t]=='zerg'&&cr[u.t][(u.y/T|0)*W+(u.x/T|0)]?1.3:1)*((u.k=='zergling'&&up[u.t].metab==1||u.k=='zealot'&&up[u.t].legs==1)?1.5:1)*(u.k=='hydra'&&up[u.t].spd==1?1.35:1);
 const mv=()=>{if(!u.path.length)return 0;const p=u.path[0],dx=p.x-u.x,dy=p.y-u.y,d=Math.hypot(dx,dy),s=st.sp*SP*dt;u.f=Math.atan2(dy,dx);u.mvt=gt;u.wk=(u.wk||0)+Math.min(d,s);if(!st.fly&&gt-(u.dt||0)>.5&&fx2.length<160){u.dt=gt;fx2.push({k:'dust',x:u.x-Math.cos(u.f)*4,y:u.y+5,b:gt})}if(d<=s){u.x=p.x;u.y=p.y;u.path.shift()}else{u.x+=dx/d*s;u.y+=dy/d*s}return 1};
 const hit=tg=>{if(dweb.length&&!st.fly&&webd(u))return;if(dst(u,tg)<=RG){u.path=[];u.f=Math.atan2(tg.y-u.y,tg.x-u.x);if(AM[u.k]&&!(u.am>0))return;if(u.cd<=0){const air=st.adm!==undefined&&isAir(tg),ty=air?st.aty:st.ty,nh=u.k=='carrier'?u.am:u.k=='zealot'?2:(air?st.ahits:st.hits)||1;if(u.k=='reaver')u.am--;u.cd=(air?st.acd:st.cd)*(SGON?st.sgCd:1)/SP;if(tg.o&&tg.o.t=='idle'&&!(tg.oq&&tg.oq.length)&&ARM[tg.k]&&!tg.sg&&!tg.tr&&!tg.inb&&ne(u.t,tg.t)&&canHit(tg,u)){tg.o={t:'amove',gx:u.x,gy:u.y};startO(tg)}const dm=(air?st.adm:st.dmg)*(SGON?st.sgDmg:1)+(air?1:u.k=='wraith'||u.k=='goliath'||u.k=='scout'||u.k=='carrier'||u.k=='firebat'||u.k=='valkyrie'?1:WB[u.k]||0)*(up[u.t].gw||0)*(SGON?(u.k=='tank'?5/3:st.sgDmg):1);
   const hgAt=o=>hg[(o.y/T|0)*W+(o.x/T|0)],miss=!SGON&&!st.spl&&u.k!='lurker'&&!isAir(tg)&&hgAt(u)==0&&hgAt(tg)==1&&srnd()<.47;
   const dmgF=(ix,iy)=>{if(dsw.length&&st.rng>40&&swd(tg)){fx2.push({k:'spark',x:tg.x,y:tg.y,b:gt});return}if(miss){fx2.push({k:'spark',x:ix+(Math.random()-.5)*30,y:iy+(Math.random()-.5)*30,b:gt});return}if(u.k=='lurker'){const dx=tg.x-u.x,dy=tg.y-u.y,Ln=Math.hypot(dx,dy)||1,ex=dx/Ln,ey=dy/Ln,len=Math.max(Ln,RG);for(const e of E){if(!ne(u.t,e.t)||e.hp<=0||isAir(e))continue;const px=e.x-u.x,py=e.y-u.y,pr=px*ex+py*ey;if(pr<0||pr>len)continue;const d=Math.abs(px*ey-py*ex),w=S[e.k].w?Math.max(S[e.k].w,S[e.k].h)*14:S[e.k].r;if(d<=w+6)hurt(e,dm,ty)}}
    else if(SGON||st.spl){const rr=SPL[u.k]||[14,32,50];for(const e of E){if(e.t<0||e.hp<=0||!S[e.k].sp||e===u||!isAir(e)!=!isAir(tg)||u.k!='tank'&&!ne(u.t,e.t))continue;const d=Math.hypot(e.x-ix,e.y-iy),f=d<rr[0]?1:d<rr[1]?.5:d<rr[2]?.25:0;if(f)for(let h=0;h<nh;h++)hurt(e,dm*f,ty)}if(!S[tg.k].sp&&tg.hp>0)for(let h=0;h<nh;h++)hurt(tg,dm,ty)}
    else if(tg.hp>0){for(let h=0;h<nh;h++)hurt(tg,dm,ty);if(u.k=='muta'){let p=tg,q=dm;const done=[tg];for(let h=0;h<2;h++){q/=3;const n=E.find(e=>e.hp>0&&!e.inb&&ne(u.t,e.t)&&!done.includes(e)&&(S[e.k].sp||S[e.k].w)&&Math.hypot(e.x-p.x,e.y-p.y)<=96);if(!n)break;hurt(n,q,ty);done.push(n);fx2.push({k:'spark',x:n.x,y:n.y,b:gt});p=n}}}
    if(tg.hp<=0&&!tg.dead){tg.dead=1;u.kills=(u.kills||0)+1;if(tg.t>=0&&ST[u.t]){if(S[tg.k].sp)ST[u.t].kl++;else if(S[tg.k].w&&tg.k!='geo')ST[u.t].bk++}}};
   const ag=Math.atan2(tg.y-u.y,tg.x-u.x);u.fl=.12;u.ft=tg;u.rc=gt;sfx(u.k,u.x,u.y);if(u.k=='lurker')u.rev=gt+2;
   if(PROJ[u.k]){proj.push({x:u.x+Math.cos(ag)*9,y:u.y+Math.sin(ag)*9,tg,lx:tg.x,ly:tg.y,k:u.k,sg:SGON,sp:PROJ[u.k],dmgF,miss,h:[]});fx2.push({k:'muz',x:u.x+Math.cos(ag)*10,y:u.y+Math.sin(ag)*10,a:ag,b:gt,u:u.k,sg:SGON})}
   else{dmgF(tg.x,tg.y);if(u.k=='scourge')u.hp=-1;if(u.k=='infested'){for(const e of E)if(e.hp>0&&ne(u.t,e.t)&&!isAir(e)&&Math.hypot(e.x-u.x,e.y-u.y)<=64)hurt(e,250);fxr.push({x:u.x,y:u.y,b:gt,r:64,c:'#f84'});snd(120,.4,'sawtooth',.07,40);u.hp=-1}if(u.k=='lurker')fx2.push({k:'spine',x:u.x,y:u.y,a:ag,tx:tg.x,ty:tg.y,len:Math.max(Math.hypot(tg.x-u.x,tg.y-u.y),RG),b:gt});else fx2.push({k:MEL[u.k]||'spark',x:tg.x,y:tg.y,a:ag,b:gt,u:u.k})}
   if(tg.t==ME&&ne(ME,u.t)){if(alertT<=0)uis('att');alertT=4;alertP=[tg.x,tg.y]}}}
  else{if(u.rp<=0||!u.path.length&&u.rp<.45){u.rp=.6;let gx=tg.x,gy=tg.y;if(st.rng<=14){const a=Math.atan2(u.y-tg.y,u.x-tg.x)+((u.id%7)-3)*.45,ra=(S[tg.k].w?Math.max(S[tg.k].w,S[tg.k].h)*16:S[tg.k].r)+st.r;gx+=Math.cos(a)*ra;gy+=Math.sin(a)*ra}go(u,gx,gy,tg)}mv()}};
 if(u.inb){const b=u.inb;if(b.hp<=0||b.lift||GAS[b.k]&&!(u.o.t=='gather'&&u.o.ph=='mine')){if(GAS[b.k])u.y=b.y+S[b.k].h*16+8;u.inb=null}else{u.x=b.x;u.y=b.y;u.path=[];if(GAS[b.k]&&u.o&&u.o.t=='gather'&&u.o.ph=='mine'){const o=u.o,A=b.geo;o.tm-=dt;if(o.tm<=0){const n=Math.min(A.amt,8);A.amt-=n;o.carry=n;o.ct='g';b.w=0;o.ph='ret';u.inb=null;const hc=nearest(E.filter(e=>HALL[e.k]&&e.t==u.t&&e.done&&e.hp>0),b.x,b.y);if(hc){const dx=hc.x-b.x,dy=hc.y-b.y,dl=Math.hypot(dx,dy)||1,hw=S[b.k].w*16+8,hh=S[b.k].h*16+8,k=Math.min(hw/Math.abs(dx/dl||1e-6),hh/Math.abs(dy/dl||1e-6));u.x=b.x+dx/dl*k;u.y=b.y+dy/dl*k}}return}const tg=u.k=='marine'?foe(u,RG):null;if(tg)hit(tg);return}}
 if(sg){if(u.tr>0){u.tr-=dt;if(u.tr<=0){u.sg=u.sgt;u.tr=0}return}
  if(SGON){u.path=[];const f=u.ff,tg=f&&f.hp>0&&!f.inb&&canHit(u,f)&&seenBy(u.t,f)&&!(isCl(f)&&!detected(u.t,f))&&dst(u,f)<=RG&&dst(u,f)>(st.sgMin||0)?f:foe(u,RG,0,st.sgMin);if(tg)hit(tg);return}}
 const healU=()=>{const t=nearest(E.filter(e=>e.t==u.t&&(BIO[e.k]||e.k=='scv')&&e!==u&&e.hp>0&&e.hp<e.mhp&&Math.hypot(e.x-u.x,e.y-u.y)<(u.o.t=='hold'?28:240)),u.x,u.y);
  if(!t||u.en<1)return 0;if(Math.hypot(t.x-u.x,t.y-u.y)<=26){const hh=Math.min(t.mhp-t.hp,12*dt,u.en*2);t.hp+=hh;u.en-=hh/2;u.path=[];u.fl=.1;u.ft=t;u.f=Math.atan2(t.y-u.y,t.x-u.x);if(!u.hlT||gt-u.hlT>.3){u.hlT=gt;fx2.push({k:'heal',x:t.x,y:t.y,b:gt})}}else{if(u.rp<=0||!u.path.length){u.rp=.4;go(u,t.x,t.y)}mv()}return 1};
 if(o.t=='move'){if(!mv())o.t='idle'}
 else if(o.t=='storm'){if(u.en<75)o.t='idle';else if(Math.hypot(o.gx-u.x,o.gy-u.y)<=272){u.path=[];u.f=Math.atan2(o.gy-u.y,o.gx-u.x);u.en-=75;sts.push({x:o.gx,y:o.gy,b:gt,n:0});snd(300,.5,'sawtooth',.06,900);nz(.25,.25,200,2500);o.t='idle'}else if(!mv()&&u.rp<=0){u.rp=.5;go(u,o.gx,o.gy)}}
 else if(o.t=='spell'){const sp=SPELL[o.sp],g=o.tgt;if(u.en<sp.en||(g&&g.hp<=0))o.t='idle';else{const tx=g?g.x:o.gx,ty=g?g.y:o.gy;if(Math.hypot(tx-u.x,ty-u.y)<=sp.rng){u.path=[];u.f=Math.atan2(ty-u.y,tx-u.x);if(castSpell(u,o.sp,tx,ty,g))u.en-=sp.en;o.t='idle'}else if(!mv()&&u.rp<=0){u.rp=.5;go(u,tx,ty)}}}
 else if(o.t=='lock'){const g=o.tgt;if(u.en<100||!g||g.hp<=0)o.t='idle';else if(Math.hypot(g.x-u.x,g.y-u.y)<=224){u.path=[];u.f=Math.atan2(g.y-u.y,g.x-u.x);u.en-=100;g.stun=44;fx2.push({k:'hit',x:g.x,y:g.y,b:gt,u:'ghost'});snd(700,.3,'square',.05,200);o.t='idle'}else if(!mv()&&u.rp<=0){u.rp=.5;go(u,g.x,g.y)}}
 else if(o.t=='follow'){const g=o.tgt;if(!g||g.hp<=0||g.inb)u.o={t:'idle'};else if(Math.hypot(g.x-u.x,g.y-u.y)>44){if(u.rp<=0||!u.path.length){u.rp=.35;go(u,g.x,g.y)}mv()}else u.path=[]}
 else if(o.t=='merge'){const g=o.tgt;if(!g||g.hp<=0||g.o.t!='merge'||g.o.tgt!==u)u.o={t:'idle'};else if(Math.hypot(g.x-u.x,g.y-u.y)<=24){if(u.id<g.id)fuse(u,g)}else{if(u.rp<=0||!u.path.length&&u.rp<.2){u.rp=.3;go(u,g.x,g.y)}mv()}}
 else if(o.t=='atk'){const g=o.tgt;if(u.k=='lurker'&&g&&g.hp>0){u.o={t:'move',gx:g.x,gy:g.y};startO(u)}else if(!g||g.hp<=0||g.inb||!canHit(u,g))o.t='idle';else if(S[g.k].sp&&!seenBy(u.t,g)||isCl(g)&&!detected(u.t,g)){u.o={t:'amove',gx:o.lx??g.x,gy:o.ly??g.y};startO(u)}else{o.lx=g.x;o.ly=g.y;hit(g)}}
 else if(o.t=='idle'||o.t=='amove'||o.t=='patrol'){
  let tg=null;if((ARM[u.k]||WK[u.k]&&o.t!='idle')&&RG>0){const a=u.aq;tg=a&&a.hp>0&&!a.inb&&S[a.k].dmg>0&&ne(u.t,a.t)&&seenBy(u.t,a)&&!(isCl(a)&&!detected(u.t,a))&&canHit(u,a)&&dst(u,a)<=RG?a:foe(u,Math.max(o.t=='idle'?150:200,RG));u.aq=tg}
  if(tg)hit(tg);else if(u.k=='medic'&&healU());else if(o.t!='idle'&&!mv()){if(Math.hypot(o.gx-u.x,o.gy-u.y)<90){if(o.t=='patrol'){[o.ax,o.gx]=[o.gx,o.ax];[o.ay,o.gy]=[o.gy,o.ay];go(u,o.gx,o.gy)}else o.t='idle'}else if(u.rp<=0){u.rp=.4;go(u,o.gx,o.gy)}}}
 else if(o.t=='enter'){const b=o.bk;if(!b||b.hp<=0||!b.done||!(b.cargo||(b.cargo=[]),S[b.k].tr?b.cargo.reduce((a,x)=>a+su(S[x.k]),0)+su(S[u.k])<=8:b.cargo.length<4)){u.o={t:'idle'};return}if(dst(u,b)<=24){b.cargo.push(u);u.inb=b;u.x=b.x;u.y=b.y;u.path=[];u.o={t:'idle'};sel=sel.filter(v=>v!==u)}else if(!mv()&&u.rp<=0){u.rp=.5;go(u,b.x,b.y,b)}}
  else if(o.t=='repair'){const b=o.tgt;if(!b||b.hp<=0||b.hp>=b.mhp||!b.done){o.t='idle';return}
  if(dst(u,b)<=28){u.path=[];const k=S[b.k],cs=k.cost*.25/k.time*dt;if(R[u.t].m<cs){o.t='idle';if(u.t==ME)flash('놋쇠가 부족합니다');return}R[u.t].m-=cs;b.hp=Math.min(b.mhp,b.hp+b.mhp/k.time*dt);u.fl=.1;u.ft=b;u.f=Math.atan2(b.y-u.y,b.x-u.x)}
  else if(!mv()&&u.rp<=0){u.rp=.6;go(u,b.x,b.y,b)}}
 else if(o.t=='hold'){const tg=(ARM[u.k]||WK[u.k])&&RG>0?foe(u,RG):null;if(tg)hit(tg);else if(u.k=='medic')healU()}
 else if(o.t=='gather'){
  const r=o.res,A=r&&(GAS[r.k]?r.geo:r);
  if(o.ph=='go'){
   if(!r||r.hp<=0||A.amt<=0){const n=r&&GAS[r.k]?null:nearest(E.filter(e=>e.k=='min'&&e.hp>0),u.x,u.y);if(n)gather(u,n);else o.t='idle';return}
   if(GAS[r.k]&&!r.done)return;
   const dr=dst(u,r),near=dr<=(r.k=='min'?60:50);
   if((r.k=='min'?dr<=170:near)&&!(u.wt>.4)&&busy(r,u)){u.wt=(u.wt||0)+dt;if(near)u.path=[];else mv();if(u.rp<=0){u.rp=.1;const a=r.k=='min'&&(pickMin(u,r)||(u.wt>.2&&freeFar(u)));if(a){o.res=a;u.wt=0;if(!near)go(u,a.x,a.y,a)}}}
   else if(dr<=(r.k=='min'?9:5)){u.path=[];u.wt=0;r.w=u.id;o.ph='mine';o.tm=r.k=='min'?(mapId=='fast'?3.2:4):4;if(r.k=='min'){const hc=nearest(E.filter(e=>HALL[e.k]&&e.t==u.t&&e.done&&e.hp>0),r.x,r.y);if(hc){const dx=hc.x-r.x,dy=hc.y-r.y,dl=Math.hypot(dx,dy)||1,px=r.x+dx/dl*17,py=r.y+dy/dl*17;if(!blk(px/T|0,py/T|0)){u.x=px;u.y=py}u.f=Math.atan2(r.y-u.y,r.x-u.x)}}else{u.inb=r;u.x=r.x;u.y=r.y}}
   else if(near&&(!u.path.length||dr<=24))touchStep(u,r,dt);
   else if(!mv()&&u.rp<=0){u.rp=.7;go(u,r.x,r.y,r)}}
  else if(o.ph=='mine'){o.tm-=dt;if(o.tm<=0){const n=Math.min(A.amt,8);A.amt-=n;o.carry=n;o.ct=r.k=='min'?'m':'g';if(A.amt<=0&&r.k=='min')r.hp=0;r.w=0;o.ph='ret'}}
  else{const cc=nearest(E.filter(e=>HALL[e.k]&&e.t==u.t&&e.done&&e.hp>0&&!e.lift),u.x,u.y);if(!cc){o.t='idle';return}
   const dc=dst(u,cc);if(dc<=8){if(u.t==ME&&o.ct=='m')cpMn+=o.carry;R[u.t][o.ct]+=o.carry*(AIP[u.t]?DT[u.t].inc*(race[u.t]=='zerg'?1.25:1):1);if(ST[u.t])ST[u.t][o.ct=='m'?'mn':'gs']+=o.carry;o.carry=0;o.ph='go';if(r&&r.k=='min'){const a=pickMin(u,r);if(a)o.res=a}}else if(dc<=20||(dc<=60&&!u.path.length))touchStep(u,cc,dt);else if(!mv()&&u.rp<=0){u.rp=.7;go(u,cc.x,cc.y,cc)}}}
 else if(o.t=='build'){
  if(o.ph=='con'){const b=o.bld;if(!b||b.hp<=0){u.o={t:'idle'};return}
   if(b.done){if(GAS[b.k]&&!u.oq.length)gather(u,b);else back(u);return}
   if(dst(u,b)>28){if(!mv()&&u.rp<=0){u.rp=.5;go(u,b.x,b.y,b)}return}
   u.path=[];if(b.bw&&b.bw!=u.id&&gt-b.bwT<.2)return;b.bw=u.id;b.bwT=gt;b.prog=Math.min(1,b.prog+dt/S[b.k].time);b.hp=Math.min(S[b.k].hp,b.hp+S[b.k].hp*.9*dt/S[b.k].time);u.fl=.1;u.ft=b;u.f=Math.atan2(b.y-u.y,b.x-u.x);if(b.prog>=1)finishB(b);return}
  const s=S[o.b],cx=Math.max(o.tx*T,Math.min(u.x,(o.tx+s.w)*T)),cy=Math.max(o.ty*T,Math.min(u.y,(o.ty+s.h)*T));
  if(Math.hypot(u.x-cx,u.y-cy)<=20){
   if(ok(o.b,o.tx,o.ty,o.geo,0,u.t)){const b=mkB(o.b,u.t,o.tx,o.ty,0);if(o.geo){o.geo.ref=b;b.geo=o.geo}
    E.forEach(v=>{if(v.goal&&v.path.length)go(v,v.goal.x,v.goal.y)});if(race[u.t]=='terran')u.o={t:'build',ph:'con',bld:b,b:o.b};else{b.auto=1;if(race[u.t]=='zerg'){u.o={t:'idle'};refundB(u);u.hp=0;u.silent=1}else if(GAS[o.b]&&!u.oq.length)gather(u,b);else back(u)}}
   else{R[u.t].m+=s.cost;R[u.t].g+=s.gas||0;back(u)}}
  else if(!mv()&&u.rp<=0){u.rp=.6;go(u,(o.tx+s.w/2)*T,(o.ty+s.h/2)*T)}}
}
function finishB(b){const s=S[b.k];b.done=1;b.cf=gt;b.prog=1;b.hp=Math.min(b.hp,s.hp);b.sh=Math.min(b.sh,b.msh);if(b.t==ME)uis('done');
 if(HALL[b.k]){if(race[b.t]=='zerg'){b.lv=1;b.lt=0;b.cr=3}const m=nearest(E.filter(e=>e.k=='min'&&e.hp>0),b.x,b.y);if(m&&Math.hypot(m.x-b.x,m.y-b.y)<320)b.rl={res:m}}}
function spawn(b,q){const s=S[b.k];if(q.k=='up'){if(UP[q.key].lv){up[b.t][q.key]=(up[b.t][q.key]||0)+1;up[b.t][q.key+'p']=0}else up[b.t][q.key]=1;if(b.t==ME)uis('upg');return}
 const n=S[q.k].n||1;for(let i=0;i<n;i++){const u=mk(q.k,b.t,b.x+(i-(n-1)/2)*14,b.y+s.h*16+12);
  if(b.rl){const zr=race[b.t]=='zerg';if(b.rl.res&&b.rl.res.hp<=0&&WK[q.k]){const m=nearest(E.filter(e=>e.k=='min'&&e.hp>0&&Math.hypot(e.x-b.x,e.y-b.y)<420),b.x,b.y);if(m)b.rl.res=m}if(b.rl.res&&b.rl.res.hp>0&&WK[q.k])gather(u,b.rl.res);else if(b.rl.x!==undefined&&!(zr&&WK[q.k])){u.o={t:'move'};go(u,b.rl.x,b.rl.y)}}
  else if(WK[q.k]&&HALL[b.k]&&!(race[b.t]=='zerg')){const m=nearest(E.filter(e=>e.k=='min'&&e.hp>0),b.x,b.y);if(m&&Math.hypot(m.x-b.x,m.y-b.y)<420)gather(u,m)}}
 fx2.push({k:'spawn',x:b.x,y:b.y+s.h*16,r:race[b.t],b:gt});if(b.t==ME)uis('rdy')}
function upB(b,dt){const s=S[b.k],rz=race[b.t]=='zerg';
 if(b.done&&race[b.t]=='terran'&&b.hp<b.mhp*.33)b.hp-=b.mhp*.004*dt;
 if(b.done&&s.z&&b.hp<b.mhp)b.hp=Math.min(b.mhp,b.hp+.4*dt);
 if(rz&&HALL[b.k]&&b.done&&(b.cr||0)<10)b.cr=Math.min(10,(b.cr||0)+dt*.3);
 if(b.lift){if(b.dest){const dx=b.dest.x-b.x,dy=b.dest.y-b.y,d=Math.hypot(dx,dy),sp=45*dt;
   if(d<=sp){b.x=b.dest.x;b.y=b.dest.y;if(b.land){if(ok(b.k,b.dest.tx,b.dest.ty,null,0,b.t)){b.tx=b.dest.tx;b.ty=b.dest.ty;b.lift=0;b.land=0;fill(b,1);E.forEach(v=>{if(v.goal&&v.path&&v.path.length)go(v,v.goal.x,v.goal.y)});if(b.t==ME)snd(520,.2,'sine',.06)}else{b.land=0;if(b.t==ME)flash('착륙 지점이 막혔습니다')}}b.dest=null}
   else{b.x+=dx/d*sp;b.y+=dy/d*sp}}return}
 b.fl-=dt;
 if(!b.done){if(b.auto){b.prog=Math.min(1,b.prog+dt/s.time);b.hp=Math.min(s.hp,b.hp+s.hp*.9*dt/s.time);if(b.msh)b.sh=Math.min(b.msh,b.sh+b.msh*1.3*dt/s.time);if(b.prog>=1)finishB(b)}return}
 if(b.mt>0){b.mt-=dt;if(b.mt<=0){const to=b.mto||'sunk',fr=S[b.k].hp;b.k=to;b.hp=Math.max(1,b.hp*S[to].hp/fr);b.mhp=S[to].hp;b.mt=0;b.mto=null}if(b.mto!='lair'&&b.mto!='hive')return}
 if(s.atk&&(!s.pw||powered(b.t,b.x,b.y))){b.cd=(b.cd||0)-dt;if(b.cd<=0){const tg=foe(b,s.rng+s.w*16,s.ao);if(tg){const dmgB=()=>{if(tg.hp>0)hurt(tg,s.dmg,s.ty)};if(b.k=='cannon'||b.k=='turret'||b.k=='spore')proj.push({x:b.x,y:b.y-6,tg,lx:tg.x,ly:tg.y,k:b.k,dmgF:dmgB,sp:620,h:[]});else{dmgB();fx2.push({k:'tent',x:b.x,y:b.y,tx:tg.x,ty:tg.y,b:gt})}b.cd=s.cd;b.fl=.1;b.ft=tg;sfx(b.k,b.x,b.y);if(tg.t==ME&&ne(ME,b.t)){alertT=4;alertP=[tg.x,tg.y]}}else b.cd=0}}
 if(rz&&HALL[b.k]){if(b.lv<3){b.lt+=dt;if(b.lt>=11){b.lv++;b.lt=0}}else b.lt=0}
 if(s.pw&&!powered(b.t,b.x,b.y))return;
 if(rz&&HALL[b.k]){for(const q of b.q.slice()){q.tm-=dt;if(q.tm<=0){b.q.splice(b.q.indexOf(q),1);spawn(b,q)}}return}
 const q=b.q[0];if(!q)return;q.tm-=dt;if(q.tm>0)return;b.q.shift();spawn(b,q)}
