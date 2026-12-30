function clamp(){cam.x=Math.max(0,Math.min(W*T-CW,cam.x));cam.y=Math.max(0,Math.min(H*T-(CH-HHc),cam.y))}
function scroll(dt){const cw=CW,ch=CH;let dx=0,dy=0;
 const me=!TCH&&mX>=0;if(keys.arrowleft||(me&&mX<10))dx=-1;if(keys.arrowright||(me&&mX>cw-10))dx=1;if(keys.arrowup||(me&&mY<10))dy=-1;if(keys.arrowdown||(me&&mY>ch-4))dy=1;
 cam.x+=dx*800*dt;cam.y+=dy*800*dt;clamp()}
const fm=(x,y,i,n)=>{const cols=Math.max(1,Math.ceil(Math.sqrt(n||1))),rows=Math.ceil((n||1)/cols);return{x:x+(i%cols-(cols-1)/2)*22,y:y+((i/cols|0)-(rows-1)/2)*22}};
const mf=(x,y,i,l)=>{if(l.length<2)return{x,y};const X=l.map(u=>u.x),Y=l.map(u=>u.y),a=Math.min(...X),b=Math.max(...X),p=Math.min(...Y),q=Math.max(...Y);return(x<a||x>b||y<p||y>q)&&b-a<192&&q-p<192?{x:x+l[i].x-(a+b)/2,y:y+l[i].y-(p+q)/2}:fm(x,y,i,l.length)};
const rk=e=>S[e.k].sp?3:e.k=='geo'?0:S[e.k].w?2:1;
function unload(b){if(!b.cargo)return;if(S[b.k].tr&&(terr[((b.y/T)|0)*W+((b.x/T)|0)]||occ[((b.y/T)|0)*W+((b.x/T)|0)])){if(b.t==ME)flash('이 지형에는 내릴 수 없습니다');return}const dy=S[b.k].h?S[b.k].h*16+14:22;const rl=b.rl&&b.rl.x!==undefined?b.rl:null,ln=rl?Math.hypot(rl.x-b.x,rl.y-b.y)||1:1,ux=rl?(rl.x-b.x)/ln:0,uy=rl?(rl.y-b.y)/ln:1;b.cargo.forEach((u,i)=>{u.inb=null;if(rl){const o=(i-(b.cargo.length-1)/2)*14;u.x=b.x+ux*dy-uy*o;u.y=b.y+uy*dy+ux*o;u.path=[];u.o={t:'move'};go(u,rl.x,rl.y)}else{u.x=b.x+(i-b.cargo.length/2)*14;u.y=b.y+dy}});b.cargo=[]}
function addComsat(cc){if(cc.lift){why='착륙 후에 지을 수 있습니다';return 0}if(E.some(e=>e.k=='comsat'&&e.cc===cc.id&&e.hp>0)){why='이미 첨성대가 있습니다';return 0}if(!hasT(cc.t,'aca')){why='서당이 필요합니다';return 0}if(R[cc.t].m<50||R[cc.t].g<50){why='놋쇠나 도깨비불이 부족합니다';return 0}for(const[dx,dy]of[[4,1],[-2,1],[1,3],[1,-2],[4,-1],[-2,-1]]){const tx=cc.tx+dx,ty=cc.ty+dy;if(ok('comsat',tx,ty,null,0,cc.t)){const b=mkB('comsat',cc.t,tx,ty,0);b.auto=1;b.cc=cc.id;b.en=50;R[cc.t].m-=50;R[cc.t].g-=50;return 1}}why='설치할 공간이 없습니다';return 0}
function morphHive(b){if(b.k!='lair'||!b.done||b.mt>0)return 0;if(!hasT(b.t,'qnest')){why='해파리 온천이 필요합니다';return 0}if(R[b.t].m<200||R[b.t].g<150){why='놋쇠나 도깨비불이 부족합니다';return 0}R[b.t].m-=200;R[b.t].g-=150;b.mt=75;b.mto='hive';return 1}
function morphSpore(b){if(b.k!='ccol'||!b.done||b.mt>0)return 0;if(!E.some(e=>e.t==b.t&&e.k=='evo'&&e.done&&e.hp>0)){why='진화 조개가 필요합니다';return 0}if(R[b.t].m<S.spore.cost){why='놋쇠가 부족합니다';return 0}R[b.t].m-=S.spore.cost;b.mt=12.5;b.mto='spore';return 1}
function morphSunk(b){if(b.k!='ccol'||!b.done||b.mt>0)return 0;if(!E.some(e=>e.t==b.t&&e.k=='pool'&&e.done&&e.hp>0)){why='꼬마 수영장이 필요합니다';return 0}if(R[b.t].m<S.sunk.cost){why='놋쇠가 부족합니다';return 0}R[b.t].m-=S.sunk.cost;b.mt=12.5;return 1}
function morphLair(b){if(b.k!='hat'||!b.done||b.mt>0)return 0;if(!E.some(e=>e.t==b.t&&e.k=='pool'&&e.done&&e.hp>0)){why='꼬마 수영장이 필요합니다';return 0}if(R[b.t].m<150||R[b.t].g<100){why='놋쇠나 도깨비불이 부족합니다';return 0}R[b.t].m-=150;R[b.t].g-=100;b.mt=63;b.mto='lair';return 1}
function liftOff(b){fill(b,0);b.lift=1;b.dest=null;b.land=0;snd(500,.2,'sine',.06)}
function landAt(b,x,y){const s=S[b.k],tx=Math.round(x/T-s.w/2),ty=Math.round(y/T-s.h/2);if(!ok(b.k,tx,ty,null,0,b.t)){flash(HALL[b.k]&&nearRes(b.k,tx,ty)?'자원 가까이에는 착륙할 수 없습니다':'여기에는 착륙할 수 없습니다');return 0}b.dest={x:(tx+s.w/2)*T,y:(ty+s.h/2)*T,tx,ty};b.land=1;return 1}
let gasT=null;const inTile=(e,x,y)=>x>=e.tx*T&&x<(e.tx+S[e.k].w)*T&&y>=e.ty*T&&y<(e.ty+S[e.k].h)*T,gasAt=(x,y)=>E.find(e=>GAS[e.k]&&e.t==ME&&e.done&&e.hp>0&&inTile(e,x,y));
function pick(x,y){if(gasT)return gasT;let b=null;for(const e of E){if(e.hp<=0||e.inb||(isE(e)&&!seen(e))||(isE(e)&&isCl(e)&&!detected(ME,e)))continue;const s=S[e.k];let h;
 if(s.sp)h=Math.hypot(e.x-x,e.y-y)<=s.r+(TCH?22:10);else if(s.w)h=e.lift?(x>=e.x-s.w*16&&x<e.x+s.w*16&&y>=e.y-s.h*16-14&&y<e.y+s.h*16-14):(x>=e.tx*T&&x<(e.tx+s.w)*T&&y>=e.ty*T&&y<(e.ty+s.h)*T);else h=Math.hypot(e.x-x,e.y-y)<=14;
 if(h&&(!b||rk(e)>rk(b)))b=e}return b}
function rc(x,y,sh){const tg=pick(x,y),us=sel.filter(u=>u.t==ME&&S[u.k].sp);
 if(us.length){uis('ack');us.forEach((u,i)=>{
  if(tg&&isE(tg)&&S[u.k].dmg&&canHit(u,tg))order(u,{t:'atk',tgt:tg},sh);
  else if(u.k=='queen'&&tg&&isE(tg)&&tg.k=='cc'&&tg.done&&tg.hp<=tg.mhp*.5)order(u,{t:'spell',sp:'infest',tgt:tg,gx:tg.x,gy:tg.y},sh);
  else if(WK[u.k]&&tg&&(tg.k=='min'||(GAS[tg.k]&&tg.t==ME&&tg.done)))order(u,{t:'gather',res:tg,ph:'go',carry:0,tm:0},sh);
  else if(u.k=='scv'&&tg&&tg.t==ME&&S[tg.k].w&&!tg.done&&tg.k!='geo')order(u,{t:'build',ph:'con',bld:tg,b:tg.k},sh);
  else if((u.k=='marine'||u.k=='medic'||u.k=='scv')&&tg&&tg.t==ME&&tg.k=='bunk'&&tg.done)order(u,{t:'enter',bk:tg},sh);
  else if(u.k=='scv'&&tg&&tg!==u&&tg.t==ME&&tg.done&&tg.hp<tg.mhp&&(S[tg.k].w||MECH[tg.k]))order(u,{t:'repair',tgt:tg},sh);
  else if(WK[u.k]&&tg&&tg.t==ME&&HALL[tg.k]&&tg.done&&(u.o.carry>0||u.cg>0)){const m=nearest(E.filter(e=>e.k=='min'&&e.hp>0),tg.x,tg.y);if(m)order(u,{t:'gather',res:m,ph:'go',carry:0,tm:0},sh)}
  else if(tg&&tg.t==ME&&S[tg.k].tr&&u!==tg&&!S[u.k].fly&&!S[u.k].w&&S[u.k].sp&&u.k!='mine')order(u,{t:'enter',bk:tg},sh);
  else if(tg&&tg.t==ME&&tg!==u&&S[tg.k].sp&&tg.k!='mine')order(u,{t:'follow',tgt:tg},sh);else{const p=mf(x,y,i,us);order(u,{t:'move',gx:p.x,gy:p.y},sh)}});mark(tg&&isE(tg)?tg.x:x,tg&&isE(tg)?tg.y:y,tg&&isE(tg)?'#f44':tg&&(tg.k=='min'||GAS[tg.k])?'#4af':'#4f8');if(tg&&tg.k=='geo'&&us.some(u=>WK[u.k]))flash(NM[RC[race[ME]].gas]+' 건물을 먼저 지어야 도깨비불을 캘 수 있습니다');else if(tg){tgtMark={e:tg,b:Date.now()};note((isE(tg)?'공격 대상: ':tg.k=='min'||GAS[tg.k]?'채취 대상: ':'대상: ')+NM[tg.k])}return}
 const lf=sel.filter(e=>e.t==ME&&e.lift);if(lf.length){lf.forEach(b=>{b.dest={x,y};b.land=0});mark(x,y,'#4f8');return}
 sel.filter(e=>e.t==ME&&(S[e.k].pr||e.k=='bunk')&&!e.lift).forEach(b=>{if(b.k=='bunk'){b.rl={x,y};return}const mt=HALL[b.k]?snapM(tg,x,y):null,zr=race[ME]=='zerg'&&HALL[b.k],o=b.rl||{};b.rl=mt?(zr?{res:mt,x:o.x,y:o.y}:{res:mt}):(zr?{res:o.res,x,y}:{x,y});mark(mt?mt.x:x,mt?mt.y:y,mt?'#6cf':'#fd4')})}
function site(x,y){const s=S[pk];if(GAS[pk]){const g=E.find(e=>e.k=='geo'&&x>=e.tx*T&&x<(e.tx+3)*T&&y>=e.ty*T&&y<(e.ty+2)*T);return g?{tx:g.tx,ty:g.ty,geo:g}:{tx:Math.round(x/T-1.5),ty:Math.round(y/T-1),geo:null}}
 return{tx:Math.round(x/T-s.w/2),ty:Math.round(y/T-s.h/2),geo:null}}
function place(x,y,sh){const p=site(x,y);if(!ok(pk,p.tx,p.ty,p.geo,0,ME))return flash(GAS[pk]?'도깨비불 간헐천 위에 지어야 합니다':HALL[pk]&&nearRes(pk,p.tx,p.ty)?'자원 가까이에는 지을 수 없습니다':race[ME]=='zerg'&&!HALL[pk]?'미역 바닥 위에만 지을 수 있습니다':S[pk].pw?'솟대 신통력 범위 안에 지어야 합니다':'여기에는 지을 수 없습니다');
 const u=nearest(sel.filter(v=>v.t==ME&&WK[v.k]),x,y);if(u&&cmdBuild(u,pk,p.tx,p.ty,p.geo,sh)){uis('bld');if(!sh)mode=0}else flash('자원 부족 / 일꾼 없음')}
function cancelBuild(l){l.forEach(b=>{if(b.done||b.hp<=0||!S[b.k].w||b.k=='geo')return;R[ME].m+=S[b.k].cost*.75;R[ME].g+=(S[b.k].gas||0)*.75;b.silent=1;b.hp=0;if(race[b.t]=='zerg'){const d=mk('drone',b.t,b.x,b.y+S[b.k].h*16+8,{});back(d)}});note('건설 취소 (75% 환불)')}
function act(k,sh){const own=sel.filter(e=>e.t==ME),un=own.filter(e=>S[e.k].sp),K=RC[race[ME]];
 if(k=='x'&&!bm&&own.some(e=>S[e.k].w&&!e.done&&e.k!='geo')){cancelBuild(own);return}
 if(bm){if(k=='esc'){bm=0;return}const kk=(bm==2?K.adv:K.bld)[k];if(kk&&un.some(e=>WK[e.k])){const s=S[kk];if(s.breq&&!hasT(ME,s.breq))return flash(jga(NM[s.breq])+' 필요합니다');if(R[ME].m<s.cost||R[ME].g<(s.gas||0))return flash('놋쇠나 도깨비불이 부족합니다');pk=kk;bm=0;mode='place'}return}
 if(!un.length){if(k=='r'&&own.some(b=>b.done&&((S[b.k].pr&&TR[b.k]&&!(RS[b.k]||[]).some(a=>a[0]=='r'))||b.k=='bunk')&&!b.lift)){mode='rally';return}if(k=='esc'){lmSig='';return}if(k=='s'&&own.some(e=>e.k=='comsat'&&e.done&&(e.en===undefined?50:e.en)>=50)){mode='sp:scan';return}if(k=='c'&&own.some(e=>e.k=='cc'&&e.done)){if(!addComsat(own.find(e=>e.k=='cc'&&e.done)))flash(why);return}if(k=='s'&&race[ME]=='zerg'&&own.some(e=>HALL[e.k])&&!LM()){lmSig=sigS();return}if(k=='h'&&own.some(e=>e.k=='lair')&&!LM()){const ls=own.filter(e=>e.k=='lair'&&e.done&&!(e.mt>0));if(ls.length&&!morphHive(ls[0]))flash(why);return}if(k=='l'&&race[ME]=='zerg'&&!LM()){const hs=own.filter(e=>e.k=='hat'&&e.done&&!(e.mt>0));if(hs.length&&!morphLair(hs[0]))flash(why);return}let r=1;
  if(k=='l'){const b=own.find(e=>LIFT[e.k]&&e.done&&race[ME]=='terran');if(b){if(b.lift)mode='land',pk=b.k;else if(own.some(e=>LIFT[e.k]&&e.done&&!e.lift&&e.q.length))flash('생산을 취소해야 이륙할 수 있습니다');else own.filter(e=>LIFT[e.k]&&e.done&&!e.lift).forEach(liftOff)}return}
  if(k=='m'&&own.some(e=>e.lift)){mode='move';return}
  if(k=='s'&&own.some(e=>e.k=='ccol'&&e.done)){const cl=own.filter(e=>e.k=='ccol'&&e.done);let r2=1;cl.forEach(c=>{if(!morphSpore(c))r2=0});if(!r2)flash(why);return}
  if(k=='u'){const cl=own.filter(e=>e.k=='ccol'&&e.done),bk=own.filter(e=>e.k=='bunk'&&e.cargo.length);if(cl.length){let r2=1;cl.forEach(c=>{if(!morphSunk(c))r2=0});if(!r2)flash(why);return}if(bk.length){bk.forEach(unload);return}}
  if(k=='x'){own.filter(e=>S[e.k].w&&!e.done&&e.k!='geo').forEach(e=>{R[ME].m+=S[e.k].cost*.75;R[ME].g+=(S[e.k].gas||0)*.75;e.hp=0})}
  else{const b=own.filter(e=>e.done&&!e.lift&&(((TR[e.k]||[]).some(a=>a[0]==k)||(RS[e.k]||[]).some(a=>a[0]==k))&&!(race[ME]=='zerg'&&HALL[e.k]&&!LM()))).sort((a,b)=>a.q.length-b.q.length)[0];
   if(b){const tr=(TR[b.k]||[]).find(a=>a[0]==k);if(tr&&sh){let n=0;while(n<QMAX&&train(b,tr[1]))n++;r=n>0}else r=tr?train(b,tr[1]):research(b,RS[b.k].find(a=>a[0]==k)[1])}}
  if(!r)flash(why);return}
 if(k=='b'&&un.some(e=>WK[e.k]))bm=1;else if(k=='v'&&un.some(e=>WK[e.k]))bm=2;else if(k=='m')mode='move';else if(k=='a')mode='amove';else if(k=='p')mode='patrol';
 else if(k=='t'&&un.some(e=>e.k=='marine')){if(up[ME].stim!=1)return flash('막걸리 한 사발 연구가 필요합니다');let n=0;un.forEach(u=>{if(u.k=='marine'&&u.hp>10&&!(u.stim>0)){u.hp-=10;u.stim=12.6;n++}});if(n)snd(520,.2,'sawtooth',.05);else flash('사용할 수 있는 조총수가 없습니다')}
 else if(k=='r'&&un.some(e=>e.k=='scv')&&un.every(e=>WK[e.k]))mode='repair';
 else if(k=='g'&&un.every(e=>WK[e.k]))mode='gather'
 else if(k=='c'&&un.every(e=>WK[e.k]))un.forEach(u=>{if(!WK[u.k])return;if(u.o.t=='gather'&&u.o.carry>0)u.o.ph='ret';else if(u.cg>0){const m=nearest(E.filter(v=>v.k=='min'&&v.hp>0),u.x,u.y);if(m)order(u,{t:'gather',res:m,ph:'go',carry:0,tm:0})}})
 else if(k=='r'&&un.some(e=>e.k=='queen'))spMode('parasite')
  else if(k=='d'&&un.some(e=>e.k=='corsair'))spMode('web')
 else if(k=='n'&&un.some(e=>e.k=='ghost'))spMode('nuke')
 else if(k=='i'&&un.some(e=>e.k=='vulture')&&!un.some(e=>e.k=='vessel'))layMine()
 else if(k=='r'&&un.some(e=>e.k=='reaver')&&!un.some(e=>WK[e.k]||e.k=='hightemplar'||e.k=='darktemplar'))makeAmmo(un.filter(e=>e.k=='reaver'))
 else if(k=='i'&&un.some(e=>e.k=='carrier'))makeAmmo(un.filter(e=>e.k=='carrier'))
 else if(k=='u'&&un.some(e=>S[e.k].tr)){const tl=own.filter(e=>S[e.k].tr);tl.forEach(unload)}
 else if(k=='i'&&un.some(e=>e.k=='queen'))spMode('infest')
 else if(k=='e'&&un.some(e=>e.k=='queen'))spMode('ensnare')
 else if(k=='b'&&un.some(e=>e.k=='queen'))spMode('broodling')
 else if(k=='c'&&un.some(e=>e.k=='darkarchon'))spMode('mind')
 else if(k=='f'&&un.some(e=>e.k=='darkarchon'))spMode('feedback')
 else if(k=='e'&&un.some(e=>e.k=='darkarchon'))spMode('maelstrom')
 else if(k=='y'&&un.some(e=>e.k=='bc'))spMode('yamato')
 else if(k=='r'&&sel.filter(u=>u.t==ME&&(u.k=='hightemplar'||u.k=='darktemplar')).length>=2)mergeT()
 else if(k=='w'&&un.some(e=>e.k=='defiler'))spMode('swarm')
 else if(k=='g'&&un.some(e=>e.k=='defiler'))spMode('plague')
 else if(k=='c'&&un.some(e=>e.k=='defiler'))spMode('consume')
 else if(k=='d'&&un.some(e=>e.k=='vessel'))spMode('dm')
 else if(k=='i'&&un.some(e=>e.k=='vessel'))spMode('irr')
 else if(k=='e'&&un.some(e=>e.k=='vessel'))spMode('emp')
 else if(k=='r'&&un.some(e=>e.k=='arbiter')&&!un.some(e=>WK[e.k]))spMode('recall')
 else if(k=='t'&&un.some(e=>e.k=='arbiter')&&!un.some(e=>e.k=='hightemplar'))spMode('stasis')
 else if(k=='c'&&un.some(e=>CLK[e.k])){const cu=un.filter(e=>CLK[e.k]),on=cu.some(e=>e.cl);let n=0;cu.forEach(e=>{if(on){e.cl=0;n++}else if((e.en||0)>=25){e.en-=25;e.cl=1;n++}});if(!n)flash('기운이 부족합니다 (25 필요)');else snd(on?500:900,.2,'sine',.05)}
 else if(k=='l'&&un.some(e=>e.k=='ghost')){if(un.some(e=>e.k=='ghost'&&(e.en||0)>=100))mode='lock';else flash('기운이 부족합니다 (100 필요)')}
 else if(k=='t'&&un.some(e=>e.k=='hightemplar')){if(un.some(e=>e.k=='hightemplar'&&(e.en||0)>=75))mode='storm';else flash('기운이 부족합니다 (75 필요)')}
 else if((k=='g'||k=='d')&&un.some(e=>e.k=='muta')){if(!hasT(ME,'spire'))return flash('산호 탑이 필요합니다');const to=k=='g'?'guardian':'devourer';let n=0;for(const u of un.filter(e=>e.k=='muta'&&!e.morph)){if(R[ME].m<S[to].cost||R[ME].g<S[to].gas){flash('놋쇠나 도깨비불이 부족합니다');break}R[ME].m-=S[to].cost;R[ME].g-=S[to].gas;u.morph={tm:25,t0:25,to};u.path=[];u.o={t:'idle'};u.oq=[];n++}if(n)snd(300,.3,'sawtooth',.05)}
 else if(k=='l'&&un.some(e=>e.k=='hydra')){if(up[ME].lurk!=1)return flash('성게 변신 연구가 필요합니다');let n=0;for(const u of un.filter(e=>e.k=='hydra'&&!e.morph)){if(R[ME].m<50||R[ME].g<100){flash('놋쇠나 도깨비불이 부족합니다');break}const[uu,cp]=supply(ME);if(uu+1>cp){flash(SUPN.zerg);break}R[ME].m-=50;R[ME].g-=100;u.morph={tm:25,t0:25};u.path=[];u.o={t:'idle'};u.oq=[];n++}if(n)snd(300,.3,'sawtooth',.05)}
 else if(k==(race[ME]=='zerg'?'u':'o')&&un.some(e=>S[e.k].sgRng!==undefined))un.forEach(u=>{if(S[u.k].sgRng===undefined||u.tr>0)return;if(u.sg!=1){u.sgt=1;u.tr=2.5;u.path=[];u.o={t:'idle'};u.oq=[]}else{u.sgt=0;u.tr=2}});
 else if(k=='s'||k=='h')un.forEach(u=>{if(u.sg==1||u.tr>0)return;order(u,{t:k=='s'?'idle':'hold'});u.path=[]})}
function idleW(){const l=E.filter(e=>e.t==ME&&WK[e.k]&&e.o.t=='idle');if(!l.length)return flash('놀고 있는 일꾼이 없습니다');const u=l[(l.indexOf(sel[0])+1)%l.length];sel=[u];cam.x=u.x-CW/2;cam.y=u.y-(CH-HHc)/2;clamp()}
function cancelQ(b,i){const q=b.q[i];if(!q)return;b.q.splice(i,1);if(q.k=='up'){const u=UP[q.key],c=u.lv?UC[race[b.t]]?.[q.key]?.[q.lv]??u.c[q.lv]:null;R[b.t].m+=c??u.m;R[b.t].g+=c??u.g;if(u.lv)up[b.t][q.key+'p']=0;else up[b.t][q.key]=0}else{R[b.t].m+=S[q.k].cost;R[b.t].g+=S[q.k].gas||0;if(race[b.t]=='zerg'&&HALL[b.k])b.lv=Math.min(3,b.lv+1)}}
cv.oncontextmenu=$('hud').oncontextmenu=e=>false;
const note=t=>{if(QUIET)return;fs=t;ft=1.6};
const fromTouch=()=>Date.now()-lastTouchT<800;
const SH2=e=>e.shiftKey||tShift;
function grpAdd(n){const l=sel.filter(v=>v.t==ME&&v.hp>0);{const a=[...new Set([...(grp[n]||[]).filter(v=>v.hp>0),...l])],u=a.filter(v=>S[v.k].sp);grp[n]=u.length?u.slice(0,12):a.slice(0,12)}note('부대 '+n+' 추가 ('+grp[n].length+')')}
const camLoc=[];
function amv(x,y,sh,d){const l=sel.filter(u=>u.t==ME&&S[u.k].sp&&(!d||S[u.k].dmg));l.forEach((u,i)=>{const p=fm(x,y,i,l.length);order(u,{t:'amove',gx:p.x,gy:p.y},sh)});mark(x,y,'#f84')}
function grpSave(n){grp[n]=sel.filter(v=>v.t==ME&&v.hp>0);note('부대 '+n+' 지정 ('+grp[n].length+')')}
function grpRecall(n){if(!grp[n]||!grp[n].some(v=>v.hp>0))return flash(n+'번 부대가 비어 있습니다');sel=grp[n].filter(v=>v.hp>0);
 if(lastG[0]==n&&Date.now()-lastG[1]<400){cam.x=sel[0].x-CW/2;cam.y=sel[0].y-(CH-HHc)/2;clamp()}lastG=[n,Date.now()]}
function modeClick(x,y,sh){
 if(mode=='focus'){const t=pick(x,y),ul=sel.filter(u=>u.t==ME&&S[u.k].dmg&&t&&canHit(u,t));if(t&&isE(t)&&ul.length){ul.forEach(u=>order(u,{t:'atk',tgt:t},sh));mark(t.x,t.y,'#f44');tgtMark={e:t,b:Date.now()};note('점사: '+NM[t.k]);if(!sh)mode=0}else flash('점사할 적을 클릭하세요 (공중 유닛은 대공 유닛만)');return 1}
 if(mode=='sp:scan'){const cc=sel.find(e=>e.t==ME&&e.k=='comsat'&&e.done&&(e.en===undefined?50:e.en)>=50);if(cc){cc.en=(cc.en===undefined?50:cc.en)-50;scans.push({x,y,t:0,b:gt});mark(x,y,'#8ff');if(!sh)mode=0}else{flash('기운이 부족합니다 (50 필요)');mode=0}return 1}
 if(typeof mode=='string'&&mode.startsWith('sp:')){const sp=mode.slice(3),c=SPELL[sp],cs2=sel.filter(u=>u.t==ME&&u.k==c.k&&(u.en||0)>=c.en&&u.o.t!='spell').sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));if(!cs2.length){flash('기운이 부족합니다');mode=0;return 1}if(c.tg){const t=pick(x,y);if(!t||(!S[t.k].sp&&!(sp=='yamato'&&S[t.k].w)&&!(sp=='infest'&&t.k=='cc'))||(sp=='yamato'&&!isE(t))||(sp=='infest'&&(!isE(t)||t.k!='cc'||!t.done||t.hp>t.mhp*.5))||(sp=='broodling'&&(!isE(t)||MECH[t.k]||isAir(t)))||(sp=='mind'&&!isE(t))||(sp=='parasite'&&!isE(t))||(sp=='feedback'&&(!isE(t)||!(t.en>0)))||(sp=='dm'&&isE(t))||(sp=='irr'&&!isBio(t))||(sp=='consume'&&(t.t!=ME||!S[t.k].z||t.k=='defiler'))){flash(sp=='dm'?'아군 유닛을 선택하세요':sp=='consume'?'아군 외계 문어 유닛을 선택하세요':sp=='irr'?'생체 유닛을 선택하세요':'대상이 올바르지 않습니다');return 1}order(cs2[0],{t:'spell',sp,tgt:t,gx:t.x,gy:t.y},sh);mark(t.x,t.y,'#fd4')}else{order(cs2[0],{t:'spell',sp,gx:x,gy:y},sh);mark(x,y,'#8cf')}if(!sh)mode=0;return 1}
 if(mode=='lock'){const t=pick(x,y),gs=sel.filter(u=>u.t==ME&&u.k=='ghost'&&(u.en||0)>=100).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));if(t&&isE(t)&&MECH[t.k]&&gs.length){order(gs[0],{t:'lock',tgt:t},sh);mark(t.x,t.y,'#4cf');if(!sh)mode=0}else flash(gs.length?'기계 유닛만 금줄 묶기할 수 있습니다':'기운이 부족합니다 (100 필요)');return 1}
 if(mode=='storm'){const hs=sel.filter(u=>u.t==ME&&u.k=='hightemplar'&&(u.en||0)>=75&&u.o.t!='storm').sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));if(hs.length){order(hs[0],{t:'storm',gx:x,gy:y},sh);mark(x,y,'#c8f');if(!sh)mode=0}else{flash('기운이 부족합니다 (75 필요)');mode=0}return 1}
 if(mode=='place'){place(x,y,sh);return 1}
 if(mode=='land'){const b=sel.find(e=>e.t==ME&&e.lift);if(!b||landAt(b,x,y))mode=0;return 1}
 if(mode=='gather'){const t=pick(x,y);if(t&&(t.k=='min'||(GAS[t.k]&&t.t==ME&&t.done))){sel.filter(u=>u.t==ME&&WK[u.k]).forEach(u=>order(u,{t:'gather',res:t,ph:'go',carry:0,tm:0},sh));mark(t.x,t.y,'#4af')}else flash(t&&t.k=='geo'?NM[RC[race[ME]].gas]+' 건물을 먼저 지어야 도깨비불을 캘 수 있습니다':'자원을 선택하세요');if(!sh)mode=0;return 1}
 if(mode=='rally'){const t=pick(x,y);sel.filter(b=>b.t==ME&&((S[b.k].pr&&TR[b.k])||b.k=='bunk')&&!b.lift).forEach(b=>{if(b.k=='bunk'){b.rl={x,y};return}const mt=HALL[b.k]?snapM(t,x,y):null,zr=race[ME]=='zerg'&&HALL[b.k],o=b.rl||{};b.rl=mt?(zr?{res:mt,x:o.x,y:o.y}:{res:mt}):(zr?{res:o.res,x,y}:{x,y})});{const mt=snapM(t,x,y);mark(mt?mt.x:x,mt?mt.y:y,mt?'#6cf':'#fd4')}if(!sh)mode=0;return 1}
 if(mode=='repair'){const t=pick(x,y);if(t&&t.t==ME&&(S[t.k].w||MECH[t.k])&&t.done&&t.hp<t.mhp)sel.filter(u=>u.t==ME&&u.k=='scv').forEach(u=>order(u,{t:'repair',tgt:t},sh));else flash('수리할 수 없습니다');mode=0;return 1}
 if(mode=='amove'||mode=='move'||mode=='patrol'){const ul=sel.filter(u=>u.t==ME&&S[u.k].sp),at=mode=='amove'?pick(x,y):null;ul.forEach((u,i)=>{if(at&&at!==u&&at.k!='min'&&at.k!='geo'&&S[u.k].dmg&&canHit(u,at)){order(u,{t:'atk',tgt:at},sh);return}const p=mf(x,y,i,ul);order(u,{t:mode=='move'?'move':mode=='patrol'?'patrol':'amove',gx:p.x,gy:p.y},sh)});
  if(mode=='move')sel.filter(b=>b.t==ME&&b.lift).forEach(b=>{b.dest={x,y};b.land=0});mark(x,y,mode=='move'?'#4f8':'#f84');if(!sh)mode=0;return 1}
 return 0}
const sigS=()=>sel.map(e=>e.id).join(','),LM=()=>lmSig===sigS();
function fuse(x,y){const n=mk(x.k=='hightemplar'?'archon':'darkarchon',x.t,(x.x+y.x)/2,(x.y+y.y)/2),i=sel.indexOf(x),j=sel.indexOf(y);x.hp=y.hp=-1;x.silent=y.silent=1;sel=sel.filter(u=>u!==x&&u!==y);if(i>=0||j>=0)sel.push(n);fxr.push({x:n.x,y:n.y,b:gt,r:40,c:'#b8f'});snd(500,.4,'sine',.05,100)}
function mergeT(){const g=sel.filter(u=>u.t==ME&&u.hp>0&&!u.inb&&u.o.t!='merge');for(const k of['hightemplar','darktemplar']){const l=g.filter(u=>u.k==k);if(l.length>=2){const[x,y]=l;order(x,{t:'merge',tgt:y});order(y,{t:'merge',tgt:x});return}}flash('산신령이나 저승사자 2기를 선택하세요')}
function makeAmmo(l){let n=0;for(const u of l){const a=AM[u.k];if(!a||u.t<0||(u.am||0)+(u.sq||0)>=a.max)continue;if(R[u.t].m<a.cost){if(u.t==ME)flash('놋쇠가 부족합니다');break}R[u.t].m-=a.cost;u.sq=(u.sq||0)+1;n++}return n}
const webd=e=>{for(const d of dweb)if(Math.hypot(e.x-d.x,e.y-d.y)<=72)return 1;return 0};
function layMine(){let n=0;for(const u of sel)if(u.t==ME&&u.k=='vulture'&&u.hp>0&&(u.mines===undefined?3:u.mines)>0){u.mines=(u.mines===undefined?3:u.mines)-1;mk('mine',ME,u.x,u.y,{mb:gt});n++}if(n)snd(300,.15,'square',.04);else flash('설치할 비격진천뢰가 없습니다')}
const swd=e=>{for(const d of dsw)if(Math.hypot(e.x-d.x,e.y-d.y)<=96)return 1;return 0};
function spMode(sp){const c=SPELL[sp];if(sel.some(u=>u.t==ME&&u.k==c.k&&(u.en||0)>=c.en&&u.o.t!='spell'))mode='sp:'+sp;else flash('기운이 부족합니다 ('+c.en+' 필요)')}
function castSpell(u,sp,x,y,g){
 if(sp=='infest'){if(g.k!='cc'||!g.done||g.hp>g.mhp*.5){if(u.t==ME)flash('체력 50% 이하의 적 관아가 필요합니다');return 0}g.k='icc';g.t=u.t;g.q=[];g.rl=null;g.prog=1;fxr.push({x:g.x,y:g.y,b:gt,r:60,c:'#c4f'});u.hp=-1;u.silent=1;snd(200,.5,'sawtooth',.06,60)}
 else if(sp=='parasite'){g.par=(g.par||0)|(1<<u.t);fxr.push({x:g.x,y:g.y,b:gt,r:28,c:'#8f4'})}
 else if(sp=='maelstrom'){for(const e of E)if(e.hp>0&&S[e.k].sp&&isBio(e)&&!e.inb&&Math.hypot(e.x-x,e.y-y)<=80)e.stun=Math.max(e.stun||0,7.5);fxr.push({x,y,b:gt,r:80,c:'#f8c'})}
 else if(sp=='web'){dweb.push({x,y,b:gt});fxr.push({x,y,b:gt,r:72,c:'#6af'})}
 else if(sp=='nuke'){if(!hasT(u.t,'sci')){if(u.t==ME)flash('연구소가 필요합니다');return 0}if(R[u.t].m<100||R[u.t].g<100){if(u.t==ME)flash('놋쇠나 도깨비불이 부족합니다');return 0}R[u.t].m-=100;R[u.t].g-=100;nukes.push({x,y,b:gt,t:u.t});if(u.t==ME)note('천둥 신기전 발사 — 8초 후 착탄')}
 else if(sp=='ensnare'){for(const e of E)if(e.hp>0&&S[e.k].sp&&Math.hypot(e.x-x,e.y-y)<=72)e.ens=gt+25.2;fxr.push({x,y,b:gt,r:72,c:'#c84'})}
 else if(sp=='broodling'){g.hp=-100;g.silent=1;for(let i=0;i<2;i++)mk('brood',u.t,g.x+(i?8:-8),g.y,{life:gt+6});fxr.push({x:g.x,y:g.y,b:gt,r:30,c:'#c4f'})}
 else if(sp=='mind'){g.t=u.t;g.o={t:'idle'};g.path=[];g.oq=[];g.stun=0;u.sh=0;u.msh=0;fxr.push({x:g.x,y:g.y,b:gt,r:36,c:'#f4c'});snd(300,.5,'sine',.05,100)}
 else if(sp=='feedback'){g.hp-=g.en||0;g.en=0;g.hurtT=gt;fxr.push({x:g.x,y:g.y,b:gt,r:30,c:'#c8f'})}
 else if(sp=='yamato'){hurt(g,260);fxr.push({x:g.x,y:g.y,b:gt,r:50,c:'#fb4'});fxr.push({x:u.x,y:u.y,b:gt,r:20,c:'#fb4'});snd(120,.6,'sawtooth',.08,40)}
 else if(sp=='swarm'){dsw.push({x,y,b:gt});snd(150,.5,'sawtooth',.05,60)}
 else if(sp=='plague'){for(const e of E)if(e.hp>0&&(S[e.k].sp||S[e.k].w)&&!e.inb&&Math.hypot(e.x-x,e.y-y)<=96)e.plg=gt+25.2;fxr.push({x,y,b:gt,r:96,c:'#9c4'})}
 else if(sp=='consume'){g.hp=-100;u.en=Math.min(200,u.en+50);fxr.push({x:g.x,y:g.y,b:gt,r:24,c:'#c4f'})}
 else if(sp=='dm'){g.dm=250;g.dmT=gt+60;fxr.push({x:g.x,y:g.y,b:gt,r:26,c:'#ffd24a'})}
 else if(sp=='irr'){g.irr=gt+37;fxr.push({x:g.x,y:g.y,b:gt,r:30,c:'#8f4'})}
 else if(sp=='emp'){for(const e of E)if(e.hp>0&&Math.hypot(e.x-x,e.y-y)<=96){if(e.msh)e.sh=0;if(e.en!==undefined)e.en=0}fxr.push({x,y,b:gt,r:96,c:'#6cf'});snd(200,.4,'sawtooth',.06,1200)}
 else if(sp=='stasis'){for(const e of E)if(e.hp>0&&S[e.k].sp&&!e.inb&&e!==u&&Math.hypot(e.x-x,e.y-y)<=72){e.stas=gt+44}fxr.push({x,y,b:gt,r:72,c:'#8cf'});snd(400,.4,'sine',.05,100)}
 else if(sp=='recall'){const ax=(u.x/T)|0,ay=(u.y/T)|0;if(terr[ay*W+ax]||occ[ay*W+ax]){if(u.t==ME)flash('이 위치로는 귀환할 수 없습니다');return 0}for(const e of E)if(e.hp>0&&e.t==u.t&&S[e.k].sp&&e!==u&&!e.inb&&!(e.stas>gt)&&Math.hypot(e.x-x,e.y-y)<=112){e.x=u.x+(srnd()-.5)*36;e.y=u.y+(srnd()-.5)*36;e.path=[];e.o={t:'idle'};e.oq=[]}fxr.push({x,y,b:gt,r:112,c:'#b8f'});fxr.push({x:u.x,y:u.y,b:gt,r:50,c:'#b8f'});snd(500,.4,'sine',.05,100)}
 return 1}
function resumeBuild(b,prev){if(race[ME]!='terran'||b.t!=ME||b.done||b.k=='geo'||b.hp<=0||E.some(v=>v.hp>0&&v.o&&v.o.t=='build'&&v.o.bld===b))return;
 let w=prev.find(v=>v.k=='scv'&&v.t==ME&&v.hp>0);if(!w)w=nearest(E.filter(v=>v.k=='scv'&&v.t==ME&&v.hp>0&&!v.inb&&v.o&&v.o.t!='build'&&!v.o.carry),b.x,b.y);if(!w)return;
 refundB(w);w.o={t:'build',ph:'con',bld:b,b:b.k};w.oq=[];w.path=[];note('건설 재개')}
function selRect(x0,y0,x1,y1,sh,ct){
 if(Math.abs(x1-x0)<5&&Math.abs(y1-y0)<5){const p=pick(x1,y1),now=Date.now(),prev=sel.slice();if(!sh)sel=[];
  if(p&&p.t==ME&&S[p.k].sp&&(ct||lastClk[0]==p.id&&now-lastClk[1]<550)){const a=E.filter(u=>u.t==ME&&!u.inb&&u.hp>0&&u.k==p.k&&u.x>cam.x&&u.x<cam.x+CW&&u.y>cam.y&&u.y<cam.y+CH-HHc).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y));sel=[...new Set([...(sh?prev.filter(v=>v.t==ME&&S[v.k].sp):[]),...a])].slice(0,12)}
  else if(p){const i=sel.indexOf(p);if(i<0){if(!sel.length||(p.t==ME&&S[p.k].sp&&sel.length<12&&sel.every(v=>v.t==ME&&S[v.k].sp)))sel.push(p)}else if(sh)sel.splice(i,1)}lastClk=[p?p.id:0,now];if(p&&p.t==ME){uis('sel');if(!sh&&S[p.k].w)resumeBuild(p,prev)}}
 else{const l=E.filter(u=>u.t==ME&&!u.inb&&S[u.k].sp&&u.x>=Math.min(x0,x1)&&u.x<=Math.max(x0,x1)&&u.y>=Math.min(y0,y1)&&u.y<=Math.max(y0,y1));if(l.length){sel=(sh?[...new Set([...sel.filter(v=>v.t==ME&&S[v.k].sp),...l])]:l).slice(0,12);uis('sel')}else if(!sh){const b=E.find(u=>u.t==ME&&u.hp>0&&S[u.k].w&&u.k!='geo'&&u.x>=Math.min(x0,x1)&&u.x<=Math.max(x0,x1)&&u.y>=Math.min(y0,y1)&&u.y<=Math.max(y0,y1));if(b){sel=[b];uis('sel')}}}}
