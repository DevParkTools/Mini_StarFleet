function ai(t){
 const rk=race[t],K=RC[rk],r=R[t],df=DT[t],L=k=>E.filter(e=>e.t==t&&e.k==k&&e.hp>0),dn=l=>l.filter(e=>e.done);
 const an=()=>PA[t]?[PA[t].ax,PA[t].ay]:[0,0];
 const halls=E.filter(e=>e.t==t&&HALL[e.k]&&e.hp>0),wk=L(K.w),gasB=L(K.gas),sups=L(K.sup),[u,cp]=supply(t);
 const T1={terran:'aca',zerg:'pool',protoss:'core'}[rk],T2={terran:'fac',zerg:'den',protoss:'robo'}[rk],PB={terran:'rax',protoss:'gate'}[rk];
 const prods=PB?L(PB):halls,t1=L(T1),t2=L(T2),army=E.filter(e=>e.t==t&&ARM[e.k]&&e.hp>0&&!e.inb),cnt=k=>L(k).length;
 const pend=k=>wk.some(s=>s.o.t=='build'&&s.o.b==k&&s.o.ph!='con'),worker=(x,y)=>nearest(wk.filter(s=>s.o.t=='gather'&&!s.o.carry),x*T,y*T);
 {const hw=wk.find(w=>gt-w.hurtT<3&&!w.morph);if(hw){const at=foe(hw,200);if(at)wk.filter(w=>Math.hypot(w.x-hw.x,w.y-hw.y)<280&&!w.morph&&w.o.t!='build').slice(0,Math.min(7,Math.ceil(wk.length/3))).forEach(w=>{if(w.o.t!='atk'||w.o.tgt!==at)w.o={t:'atk',tgt:at}})}wk.forEach(w=>{if(w.o.t=='idle'&&!w.morph&&!w.inb)back(w)})}
 if(rk=='terran')E.filter(b=>b.t==t&&S[b.k].w&&!b.done&&b.k!='geo').forEach(b=>{if(!wk.some(s=>s.o.t=='build'&&s.o.bld===b)){const w=worker(b.x/T,b.y/T);if(w){w.o={t:'build',ph:'con',bld:b,b:b.k};w.path=[]}}});
 const anchor=k=>{if(rk=='protoss'&&S[k].pw){const p=dn(sups).slice(-1)[0];if(p)return[p.x/T|0,p.y/T|0]}return an(MPC[mapId].ax,MPC[mapId].ay)};
 const build=k=>{if(pend(k)||r.m<S[k].cost||r.g<(S[k].gas||0))return;if(S[k].breq&&!hasT(t,S[k].breq))return;const a=anchor(k);let p=spot(k,a[0],a[1],1,t);if(!p)for(const h of halls){p=spot(k,h.tx,h.ty,1,t);if(p)break}if(!p)p=spot(k,a[0],a[1],0,t);const w=worker(a[0],a[1]);if(p&&w)cmdBuild(w,k,p.tx,p.ty)};
 const needSup=cp-u<=(rk=='zerg'?3:5)&&cp<200,supBusy=rk=='zerg'?halls.some(h=>h.q.some(q=>q.k=='overlord')):(sups.some(d=>!d.done)||pend(K.sup));
 const stT={terran:'stim',zerg:'metab',protoss:'sing'}[rk];
 const condT1=!t1.length&&!pend(T1)&&(rk=='zerg'?wk.length>=9:rk=='terran'?dn(prods).length>=2&&gasB.length>0:dn(prods).length>=1&&gasB.length>0);
 const condT2=!t2.length&&!pend(T2)&&dn(t1).length>0&&!!up[t][stT]&&(rk!='zerg'||gasB.length>0);
 const lowW=wk.length<5&&halls.length>0;if(!wk.length&&halls.length&&r.m<S[K.w].cost)r.m=S[K.w].cost;
 const rich=rk=='zerg'&&r.m>700&&halls.length<4,wantExp=(halls.length<df.exp+(rk=='zerg'?1:0)||rich)&&army.length>=(rich?0:rk=='zerg'?5:8)&&!pend(K.hall)&&(rk!='zerg'||wk.length>=halls.length*7+4)&&(PB?dn(prods).length>=2:dn(t1).length>0)&&(MPC[mapId].nat||rk=='zerg');
 const sv=((needSup&&!supBusy&&rk!='zerg')||wantExp||condT1||condT2||lowW)&&r.m<500;
 if(needSup&&!supBusy){if(rk=='zerg'){const h=dn(halls).find(x=>x.lv>=1&&x.q.length<3);if(h)train(h,'overlord')}else build(K.sup)}
 const wcap=mapId=='fast'?Math.min(halls.length*20+10,df.wcap+10):Math.min(halls.length*14+6,df.wcap);
 if(rk!='zerg')dn(halls).forEach(h=>{if((!sv||lowW)&&!h.q.length&&wk.length<wcap)train(h,K.w)});
 if(PB&&prods.length<df.prod&&wk.length>=8&&dn(sups).length)build(PB);
 if(wantExp&&r.m>=S[K.hall].cost){const nt=(PA[t]&&PA[t].nt||[0,0]);if(halls.length==1&&MPC[mapId].nat&&ok(K.hall,nt[0],nt[1],0,0,t)){const w=worker(nt[0],nt[1]);if(w)cmdBuild(w,K.hall,nt[0],nt[1])}else if(halls.length>1||!MPC[mapId].nat)build(K.hall)}
 if(!gasB.length&&!pend(K.gas)&&(rk=='zerg'?dn(t1).length>0:prods.length>=2)&&r.m>=S[K.gas].cost){const h0=halls[0],g=nearest(E.filter(e=>e.k=='geo'&&!e.ref),h0?h0.x:0,h0?h0.y:0),a=an(MPC[mapId].ax,MPC[mapId].ay),w=worker(a[0],a[1]);if(g&&w)cmdBuild(w,K.gas,g.tx,g.ty,g)}
 dn(gasB).forEach(f=>{const n=wk.filter(s=>s.o.t=='gather'&&s.o.res===f).length;for(let i=n;i<(r.g>400?0:3);i++){const w=nearest(wk.filter(s=>s.o.t=='gather'&&s.o.res&&s.o.res.k=='min'&&!s.o.carry),f.x,f.y);if(w)gather(w,f)}});
  if(r.g>700)wk.forEach(w=>{if(w.o.t=='gather'&&w.o.res&&GAS[w.o.res.k]&&!w.o.carry&&!w.cg&&!w.morph)back(w)});
 if(condT1&&r.m>=S[T1].cost)build(T1);
 if(condT2&&r.m>=S[T2].cost&&r.g>=(S[T2].gas||0))build(T2);
 if(rk=='zerg'&&df.tech&&dn(t2).length&&!hasT(t,'lair')&&!halls.some(x=>x.mt>0)){const h0=dn(halls).find(x=>x.k=='hat'&&!(x.mt>0));if(h0&&!halls.some(x=>x.mt>0))morphLair(h0)}
 if(rk=='zerg'&&df.tech&&hasT(t,'lair')&&!L('spire').length&&!pend('spire'))build('spire');
 if(rk=='zerg'&&df.lv>=2&&dn(L('spire')).length&&!L('qnest').length&&!pend('qnest'))build('qnest');
 if(rk=='zerg'&&df.lv>=3&&dn(L('qnest')).length&&!L('hive').length){const lr=dn(L('lair')).find(x=>!(x.mt>0));if(lr&&r.m>=200&&r.g>=150)morphHive(lr)}
 if(rk=='zerg'&&df.lv>=3&&dn(L('hive')).length&&!L('cavern').length&&!pend('cavern'))build('cavern');
 if(rk=='zerg'&&df.lv>=3&&dn(L('hive')).length&&!L('mound').length&&!pend('mound'))build('mound');
 if(df.sp)L('queen').forEach(q=>{if(q.o.t=='spell')return;const en=q.en||0;if(en>=75){const ens=E.filter(e=>ne(t,e.t)&&S[e.k].sp&&e.hp>0&&!e.inb&&seenBy(t,e)&&Math.hypot(e.x-q.x,e.y-q.y)<=300);let best=null,bn=3;for(const e of ens){let n=0;for(const f of ens)if(Math.hypot(f.x-e.x,f.y-e.y)<=72)n++;if(n>bn){bn=n;best=e}}if(best)order(q,{t:'spell',sp:'ensnare',gx:best.x,gy:best.y})}});
 if(df.sp)L('defiler').forEach(d=>{if(d.o.t=='spell')return;const en=d.en||0;const ens=E.filter(e=>ne(t,e.t)&&S[e.k].sp&&e.hp>0&&!e.inb&&seenBy(t,e)&&Math.hypot(e.x-d.x,e.y-d.y)<=330);if(en>=150){let best=null,bn=3;for(const e of ens){let n=0;for(const f of ens)if(Math.hypot(f.x-e.x,f.y-e.y)<=96)n++;let fr=0;for(const f of E)if(f.t==t&&S[f.k].sp&&Math.hypot(f.x-e.x,f.y-e.y)<=96)fr++;if(n-fr>bn){bn=n-fr;best=e}}if(best){order(d,{t:'spell',sp:'plague',gx:best.x,gy:best.y});return}}if(en>=100&&ens.length>=3){const f=nearest(L('hydra').concat(L('zergling')),d.x,d.y);if(f&&!swd(f)&&Math.hypot(f.x-d.x,f.y-d.y)<=260)order(d,{t:'spell',sp:'swarm',gx:f.x,gy:f.y})}});
 if(rk=='zerg'&&df.lv>=2&&dn(L('spire')).length&&r.m>=50&&r.g>=100&&cnt('guardian')+L('muta').filter(x=>x.morph).length<3){const m=L('muta').find(x=>!x.morph&&!x.inb);if(m&&supply(t)[0]<=supply(t)[1]){r.m-=S.guardian.cost;r.g-=S.guardian.gas;m.morph={tm:25,t0:25,to:'guardian'};m.path=[];m.o={t:'idle'};m.oq=[]}}
 {const UPB={terran:'ebay',zerg:'evo',protoss:'forge'}[rk];if(df.tech&&dn(t2).length&&!L(UPB).length&&!pend(UPB))build(UPB)}
 const RL={terran:{aca:['stim','rng'],ebay:['gw','ga']},zerg:{pool:['metab'],den:['grv','lurk','spd'],evo:['gw','ga']},protoss:{core:['sing','legs'],forge:['gw','ga','sh']}}[rk];
 Object.entries(RL).forEach(([bk,keys])=>dn(L(bk)).forEach(b=>{if(!b.q.length){const key=(df.lv>=3?keys:keys.slice(0,df.lv+1)).find(k=>(UP[k].lv?(up[t][k]||0)<3&&!up[t][k+'p']:!up[t][k])&&(!UP[k].req||dn(L(UP[k].req)).length));if(key)research(b,key)}}));
 if(rk=='terran'){
  dn(prods).forEach(b=>{if(!sv&&b.q.length<2&&!(dn(t1).length&&up[t].stim&&cnt('medic')<cnt('marine')/4&&train(b,'medic'))&&!(dn(t1).length&&cnt('firebat')<cnt('marine')/5&&r.g>=25&&train(b,'firebat'))&&!(df.tech&&dn(t1).length&&cnt('ghost')<2&&r.g>=75&&train(b,'ghost')))train(b,'marine')});
  if(df.tech){if(dn(t2).length&&!L('armory').length&&!pend('armory'))build('armory');if(dn(t2).length&&!L('starport').length&&!pend('starport'))build('starport');if(df.lv>=2&&dn(L('starport')).length&&!L('sci').length&&!pend('sci'))build('sci');dn(L('starport')).forEach(b=>{if(sv||b.q.length)return;if(dn(L('sci')).length&&cnt('bc')<3&&r.g>=300&&train(b,'bc')){}else if(dn(L('sci')).length&&cnt('vessel')<2&&r.g>=225&&train(b,'vessel')){}else if(cnt('wraith')<4&&r.g>=100)train(b,'wraith')})}
  dn(t2).forEach(b=>{if(!sv&&b.q.length<2){if(dn(L('armory')).length&&cnt('goliath')<cnt('wraith')+4&&cnt('goliath')<=cnt('tank')&&r.g>=50&&train(b,'goliath')){}else if(cnt('tank')<10&&cnt('tank')<=cnt('vulture')*2+1&&r.g>=100&&train(b,'tank')){}else if(cnt('vulture')<6)train(b,'vulture')}});
  if(df.micro&&up[t].stim==1)L('marine').forEach(m=>{if(m.hp>30&&!(m.stim>0)&&foe(m,170)){m.hp-=10;m.stim=12.6}});
  if(df.sp)[...L('ghost'),...L('wraith')].forEach(g=>{const n=foe(g,280);if(n&&!g.cl&&(g.en||0)>=40){g.en-=25;g.cl=1}else if(!n&&g.cl)g.cl=0});
  if(df.sp)L('ghost').forEach(g=>{if((g.en||0)>=100&&g.o.t!='lock'){const m=nearest(E.filter(e=>ne(t,e.t)&&MECH[e.k]&&!(e.stun>0)&&e.hp>0&&seenBy(t,e)&&Math.hypot(e.x-g.x,e.y-g.y)<=300),g.x,g.y);if(m)order(g,{t:'lock',tgt:m})}});
  L('medic').forEach(m=>{if(m.o.t=='idle'){const q=nearest(L('marine'),m.x,m.y);if(q&&Math.hypot(q.x-m.x,q.y-m.y)>90){m.o={t:'amove',gx:q.x,gy:q.y};go(m,q.x,q.y)}}})}
 else if(rk=='protoss'){
  if(df.sp)L('bc').forEach(b=>{if(b.o.t=='spell'||(b.en||0)<150)return;const m=nearest(E.filter(e=>ne(t,e.t)&&e.hp>0&&(S[e.k].w?S[e.k].hp>=500:S[e.k].hp>=150)&&seenBy(t,e)&&Math.hypot(e.x-b.x,e.y-b.y)<=330),b.x,b.y);if(m)order(b,{t:'spell',sp:'yamato',tgt:m,gx:m.x,gy:m.y})});
  if(df.sp)L('vessel').forEach(v=>{if(v.o.t=='spell')return;const en=v.en||0;if(en>=75){const m=nearest(E.filter(e=>ne(t,e.t)&&e.hp>0&&isBio(e)&&!(e.irr>gt)&&seenBy(t,e)&&Math.hypot(e.x-v.x,e.y-v.y)<=380),v.x,v.y);if(m){order(v,{t:'spell',sp:'irr',tgt:m,gx:m.x,gy:m.y});return}}if(en>=100){const m=nearest(E.filter(e=>ne(t,e.t)&&e.hp>0&&e.msh&&e.sh>60&&S[e.k].sp&&seenBy(t,e)&&Math.hypot(e.x-v.x,e.y-v.y)<=380),v.x,v.y);if(m)order(v,{t:'spell',sp:'emp',gx:m.x,gy:m.y})}});
  if(df.sp)L('arbiter').forEach(a=>{if(a.o.t=='spell'||(a.en||0)<100)return;const ens=E.filter(e=>ne(t,e.t)&&S[e.k].sp&&e.hp>0&&!e.inb&&seenBy(t,e)&&Math.hypot(e.x-a.x,e.y-a.y)<=330);let best=null,bn=2;for(const e of ens){let n=0;for(const f of ens)if(Math.hypot(f.x-e.x,f.y-e.y)<=72)n++;let fr=0;for(const f of E)if(f.t==t&&S[f.k].sp&&Math.hypot(f.x-e.x,f.y-e.y)<=72)fr++;if(n-fr>bn){bn=n-fr;best=e}}if(best)order(a,{t:'spell',sp:'stasis',gx:best.x,gy:best.y})});
  if(df.sp)L('hightemplar').forEach(h=>{if(h.o.t=='storm'||(h.en||0)<75){if(h.o.t=='idle'){const q=nearest(L('zealot'),h.x,h.y);if(q&&Math.hypot(q.x-h.x,q.y-h.y)>110){h.o={t:'move',gx:q.x,gy:q.y};go(h,q.x,q.y)}}return}const ens=E.filter(e=>ne(t,e.t)&&S[e.k].sp&&e.hp>0&&seenBy(t,e)&&Math.hypot(e.x-h.x,e.y-h.y)<=420);let best=null,bn=2;for(const e of ens){let n=0;for(const f of ens)if(Math.hypot(f.x-e.x,f.y-e.y)<=56)n++;let fr=0;for(const f of E)if(f.t==t&&S[f.k].sp&&Math.hypot(f.x-e.x,f.y-e.y)<=60)fr++;if(n-fr*2>bn){bn=n-fr*2;best=e}}if(best)order(h,{t:'storm',gx:best.x,gy:best.y})});
  dn(prods).forEach(b=>{if(!sv&&b.q.length<2){if(dn(L('arch')).length&&cnt('hightemplar')<2&&r.g>=150&&train(b,'hightemplar')){}else if(dn(L('arch')).length&&cnt('darktemplar')<4&&r.g>=100&&train(b,'darktemplar')){}else if(dn(t1).length&&cnt('dragoon')<=cnt('zealot')&&r.g>=50&&train(b,'dragoon')){}else train(b,'zealot')}});
  dn(t2).forEach(b=>{if(!sv&&b.q.length<2&&cnt('reaver')<4&&r.g>=100)train(b,'reaver')});
  if(df.tech){if(df.lv>=2&&army.length>=6&&dn(t2).length&&!L('citadel').length&&!pend('citadel'))build('citadel');if(df.lv>=2&&dn(L('citadel')).length&&!L('arch').length&&!pend('arch'))build('arch');if(army.length>=8&&dn(t2).length&&!L('stargate').length&&!pend('stargate'))build('stargate');if(df.lv>=2&&dn(L('stargate')).length&&!L('fleet').length&&!pend('fleet'))build('fleet');if(df.lv>=3&&dn(L('arch')).length&&dn(L('fleet')).length&&!L('tribunal').length&&!pend('tribunal'))build('tribunal');dn(L('stargate')).forEach(b=>{if(sv||b.q.length)return;if(dn(L('tribunal')).length&&cnt('arbiter')<2&&r.g>=350&&train(b,'arbiter')){}else if(dn(L('fleet')).length&&cnt('carrier')<3&&r.g>=250&&train(b,'carrier')){}else if(cnt('corsair')<3&&r.g>=100&&E.some(e=>ne(t,e.t)&&e.hp>0&&isAir(e)&&S[e.k].sp)&&train(b,'corsair')){}else if(cnt('scout')<3&&r.g>=125)train(b,'scout')})}}
 else{
  dn(halls).forEach(h=>{if(h.lv<1||h.q.length>=3)return;const dr=wk.length+halls.reduce((a,x)=>a+x.q.filter(q=>q.k=='drone').length,0);
   if((!sv||lowW)&&dr<wcap&&(dr<11||army.length>=dr*.45||!dn(t1).length)&&train(h,'drone'))return;if(sv)return;
   if(dn(L('qnest')).length&&cnt('queen')<2&&r.g>=100&&train(h,'queen'))return;
   if(dn(L('spire')).length&&cnt('scourge')<4&&r.g>=75&&E.some(e=>ne(t,e.t)&&e.hp>0&&isAir(e)&&S[e.k].sp)&&train(h,'scourge'))return;
   if(dn(L('mound')).length&&cnt('defiler')<2&&r.g>=150&&train(h,'defiler'))return;
   if(dn(L('cavern')).length&&cnt('ultra')<4&&r.g>=200&&train(h,'ultra'))return;
   if(dn(L('spire')).length&&cnt('muta')<6&&r.g>=100&&train(h,'muta'))return;
   if(dn(t2).length&&r.g>=25&&train(h,'hydra'))return;if(dn(t1).length)train(h,'zergling')})}
 if(rk=='zerg'&&up[t].lurk==1){const hy=L('hydra').filter(x=>!x.morph&&!x.inb),mo=L('hydra').filter(x=>x.morph).length;if(hy.length&&cnt('lurker')+mo<=(hy.length+cnt('lurker'))/3&&r.m>=50&&r.g>=100&&supply(t)[0]+1<=supply(t)[1]){const x=hy[0];r.m-=50;r.g-=100;x.morph={tm:25,t0:25};x.path=[];x.o={t:'idle'}}}
 if(df.def&&!sv){
  if(rk=='terran'){const bk=L('bunk');if(bk.length<df.def&&dn(prods).length)build('bunk');if(df.tech&&dn(L('ebay')).length&&L('turret').length<df.def-1)build('turret');dn(bk).forEach(b=>{if(b.cargo.length<4){const m=nearest(L('marine').filter(x=>x.o.t=='idle'&&!x.inb),b.x,b.y);if(m)m.o={t:'enter',bk:b}}})}
  else if(rk=='protoss'){if(dn(prods).length>=2&&!L('forge').length)build('forge');if(L('cannon').length<df.def&&dn(L('forge')).length)build('cannon')}
  else if(dn(t1).length&&wk.length>=14){const cl=L('ccol');if(cl.length+cnt('sunk')<df.def)build('ccol');dn(cl).forEach(c=>{if(!(c.mt>0)&&r.m>=50){if(df.tech&&!cnt('spore')&&r.m>=75&&morphSpore(c)){}else morphSunk(c)}})}}
 army.filter(e=>S[e.k].sgRng!==undefined).forEach(x=>{if(x.tr>0)return;const n=foe(x,S[x.k].sgRng*.9);if(n&&x.sg!=1&&dst(x,n)>70){x.sgt=1;x.tr=2.5;x.path=[]}else if(!n&&x.sg==1){x.sgt=0;x.tr=2}});
 const idleA=army.filter(e=>e.o.t=='idle'&&!(S[e.k].sgRng!==undefined&&e.sg==1)),pw=idleA.reduce((a,e)=>a+su(S[e.k]),0);
 const fin=!E.some(e=>ne(t,e.t)&&HALL[e.k]&&e.hp>0);
  if(idleA.length&&(fin||pw>=wv[t]*(rk=='zerg'&&df.lv?.65:1))){const tg=nearest(E.filter(e=>ne(t,e.t)&&S[e.k].w&&e.hp>0),idleA[0].x,idleA[0].y)||nearest(E.filter(e=>ne(t,e.t)&&e.hp>0),idleA[0].x,idleA[0].y);
  if(tg){idleA.forEach(m=>{m.o={t:'amove',gx:tg.x,gy:tg.y};go(m,tg.x,tg.y)});wv[t]=Math.min(wv[t]+df.wg,df.wmax)}}
}
