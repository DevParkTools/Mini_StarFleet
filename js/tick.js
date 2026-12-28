function tick(dt){
 gt+=dt;for(const e of E){if(e.msh&&e.hp>0&&e.sh<e.msh&&gt-e.hurtT>7)e.sh=Math.min(e.msh,e.sh+2*dt);if(S[e.k].sp){if(S[e.k].z&&e.hp<e.mhp)e.hp=Math.min(e.mhp,e.hp+.3*dt);upU(e,dt)}else if(e.q&&e.k!='geo')upB(e,dt)}
 for(const p of proj){const t=p.tg;if(t.hp>0){p.lx=t.x;p.ly=t.y}const dx=p.lx-p.x,dy=p.ly-p.y,d=Math.hypot(dx,dy),sp=p.sp*dt;p.a=Math.atan2(dy,dx);p.h.push([p.x,p.y]);if(p.h.length>6)p.h.shift();if(d<=sp+3){p.fin=1;p.dmgF(p.lx,p.ly);if(!p.miss)fx2.push({k:'hit',x:p.lx,y:p.ly,b:gt,u:p.k,sg:p.sg})}else{p.x+=dx/d*sp;p.y+=dy/d*sp}}
 proj=proj.filter(p=>!p.fin);
 for(const a of E)if(a.k=='arbiter'&&a.hp>0)for(const e of E)if(e.t==a.t&&e.hp>0&&e.k!='arbiter'&&S[e.k].sp&&Math.hypot(e.x-a.x,e.y-a.y)<=192)e.cf=gt+.3;
 {let ir=0;for(const e of E)if(e.irr>gt&&e.hp>0){ir=1;for(const f of E)if(f.hp>0&&isBio(f)&&Math.hypot(f.x-e.x,f.y-e.y)<=40)f.irm=gt}if(ir)for(const f of E)if(f.irm==gt&&f.hp>0){f.hp-=6.76*dt;f.hurtT=gt}}
 for(const s2 of sts){const a=gt-s2.b;while(s2.n<9&&a>=s2.n*.333){s2.n++;for(const e of E)if(S[e.k].sp&&e.hp>0&&!e.inb&&Math.hypot(e.x-s2.x,e.y-s2.y)<=56)hurt(e,12.4)}}
 sts=sts.filter(s2=>gt-s2.b<3.2);if(dsw.length)dsw=dsw.filter(d=>gt-d.b<15);if(dweb.length)dweb=dweb.filter(d=>gt-d.b<15);if(scans.length)scans=scans.filter(d=>gt-d.b<10);for(const n of nukes)if(gt-n.b>=8){n.done=1;for(const e of E){if(e.hp<=0||e.t<0||e.k=='min'||e.inb)continue;const d=Math.hypot(e.x-n.x,e.y-n.y);if(d<=160)e.hp-=S[e.k].w?500*(1-d/320):500*(1-d/320)}fxr.push({x:n.x,y:n.y,b:gt,r:160,c:'#f84'});fxr.push({x:n.x,y:n.y,b:gt,r:90,c:'#ff8'});boom(n.x,n.y,1);snd(80,.8,'sawtooth',.12,30)}if(nukes.length)nukes=nukes.filter(n=>!n.done);for(const e of E)if(e.k=='comsat'&&e.done&&e.hp>0)e.en=Math.min(200,(e.en===undefined?50:e.en)+.78*dt);for(const e of E){if(e.life&&gt>e.life){e.hp=-1;e.silent=1}}for(const e of E)if(e.plg>gt&&e.hp>1)e.hp=Math.max(1,e.hp-11.74*dt);fxr=fxr.filter(f=>gt-f.b<.6);
 for(const v of E)if(v.hp>0&&S[v.k].sp&&!S[v.k].fly&&!v.inb&&blk(v.x/T|0,v.y/T|0)){const p=cpFree(v.x,v.y);v.x=p[0];v.y=p[1];v.path=[]}
 const us=E.filter(e=>S[e.k].sp&&!S[e.k].fly&&!e.inb&&!e.morph),push=(u,x,y)=>{const nx=u.x+x,ny=u.y+y;if(!blk(nx/T|0,ny/T|0)){u.x=nx;u.y=ny}};
 for(let i=0;i<us.length;i++)for(let j=i+1;j<us.length;j++){const a=us[i],b=us[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),m=S[a.k].r+S[b.k].r;
  if(d<m&&d>.01&&!(a.o.t=='gather'&&b.o.t=='gather')&&!(a.o.ph=='mine'||b.o.ph=='mine')){const p=(m-d)*.18/d;if(a.o.t!='hold')push(a,-dx*p,-dy*p);if(b.o.t!='hold')push(b,dx*p,dy*p)}}
 for(const e of E)if(e.hp<=0&&e.cargo&&e.cargo.length){e.cargo.forEach(u=>{u.inb=null;u.x=e.x;u.y=e.y+40;if(S[e.k].tr)u.hp=-1});e.cargo=[]}
 for(const e of E)if(e.hp<=0&&e.t>=0&&e.q&&e.q.length)while(e.q.length)cancelQ(e,0);
 E=E.filter(e=>{if(e.hp>0)return 1;if(e.t>=0&&ST[e.t]&&!e.silent){if(S[e.k].sp){ST[e.t].lost++;refundB(e)}else if(S[e.k].w&&e.k!='geo'&&e.done)ST[e.t].bl++}if(e.k!='min'&&!e.silent){fxs.push({x:e.x,y:e.y,b:gt,big:S[e.k].w?1:0,r:race[e.t]});boom(e.x,e.y,S[e.k].w?1:0,race[e.t]);if(e.t>=0&&!S[e.k].fly){decals.push({x:e.x,y:e.y,b:gt,r:race[e.t],w:S[e.k].w?1:0,hw:(S[e.k].w||0)*16,hh:(S[e.k].h||0)*16,rr:S[e.k].r||8});if(decals.length>60)decals.shift()}}if(e.k=='min'){occ[e.ty*W+e.tx]=0}else if(S[e.k].w){if(!e.lift)fill(e,0);if(GAS[e.k]&&e.geo){e.geo.ref=null;fill(e.geo,1)}}if(isE(e)&&S[e.k].w&&e.k!='geo'&&e.sn&&!seenB(e))memB.push(e);return 0});
 sel=sel.filter(e=>e.hp>0);if((fogT-=dt)<=0){fogT=.05;fog()}if((creepT-=dt)<=0){creepT=.4;updCreep()}
 if((aiT-=dt)<=0){aiT=DT[1].tick;for(let t=0;t<NP;t++)if(AIP[t])ai(t)}
  if(CM&&!over)cpTick(dt);
 const lv=new Uint8Array(NP);for(const e of E)if(e.t>=0&&S[e.k].w&&e.hp>0)lv[e.t]=1;const b0=lv[ME],b1=lv.some((v,t)=>v&&ne(ME,t));
 if(!CM&&(!b0||!b1)){over=1;jingle(!b1);const m=$('msg');m.innerHTML=(b1?'패배...':'승리!')+'<div style="font-size:22px;color:#9fd8ff;margin:6px 0">'+(NP==2?(NET?'대전':'난이도: '+DF.n)+' · '+RN[race[ME]]+' vs '+RN[race[1-ME]]:NP+'인 '+(tm.some((x,i)=>tm.indexOf(x)!=i)?'팀전':'개인전'))+' · '+MAPN[mapId]+'</div>'+statHtml()+''+(NET?'':'<button class="op" data-a="re">↻ 다시 하기</button> ')+'<button class="op" data-a="mn">☰ 메뉴로</button>';m.style.display='block'}
}
