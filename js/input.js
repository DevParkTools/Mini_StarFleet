cv.onmousedown=e=>{if(fromTouch())return;mX=PX(e)/ZM;mY=PY(e)/ZM;const x=mX+cam.x,y=mY+cam.y;
 if(e.button==2){if(mode){mode=0;return}const us2=sel.filter(u=>u.t==ME&&S[u.k].sp&&S[u.k].dmg);if(e.ctrlKey&&us2.length){amv(x,y,SH2(e),1);uis('ack');return}rc(x,y,SH2(e));return}
 if(e.button)return;if(modeClick(x,y,SH2(e)))return;drag={x:mX,y:mY}};
onmousemove=e=>{if(fromTouch())return;mX=PX(e)/ZM;mY=PY(e)/ZM};
onmouseup=e=>{if(fromTouch()||e.button||!drag)return;const d=drag;drag=null;selRect(d.x+cam.x,d.y+cam.y,mX+cam.x,mY+cam.y,e.shiftKey,e.ctrlKey||e.metaKey)};
function zoomBy(f,cx,cy){const wx=cx/ZM+cam.x,wy=cy/ZM+cam.y;zUser=1;ZM=Math.max(.5,Math.min(1.6,ZM*f));onRes();cam.x=wx-cx/ZM;cam.y=wy-cy/ZM;clamp()}
cv.onwheel=e=>{e.preventDefault();zoomBy(e.deltaY<0?1.1:.9,PX(e),PY(e))};
function tapAt(cx,cy){const rp=$('rp');rp.style.left=cx+'px';rp.style.top=cy+'px';rp.style.borderColor=sel.some(e=>e.t==ME&&S[e.k].sp)?'#4f8':'#fff';rp.classList.remove('go');void rp.offsetWidth;rp.classList.add('go');const x=cx/ZM+cam.x,y=cy/ZM+cam.y;
 if(mode=='place'||mode=='land'){ghost={x,y};return}
 const own=sel.filter(e=>e.t==ME),wks=own.some(e=>WK[e.k]),gs=wks&&(!mode||mode=='gather')?gasAt(x,y):null;
 if(gs){gasT=gs;if(!modeClick(gs.x,gs.y,tShift))rc(gs.x,gs.y,tShift);gasT=null;return}
 if(modeClick(x,y,tShift))return;
 const p=pick(x,y);
 if(wks&&p&&p.k=='geo'&&!p.ref){const k=RC[race[ME]].gas;if(R[ME].m<S[k].cost)return flash(NM[k]+' 건물을 지으려면 놋쇠 '+S[k].cost+'이 필요합니다');pk=k;bm=0;mode='place';ghost={x:p.x,y:p.y};note('✓를 누르면 '+NM[k]+' 건물을 짓고 도깨비불을 캡니다');return}
 if(p&&p.t==ME&&!(p.k=='bunk'&&p.done&&sel.some(e=>e.k=='marine'||e.k=='medic'||e.k=='scv')))selRect(x,y,x,y,false);else if(own.length)rc(x,y,tShift);else selRect(x,y,x,y,false)}
const tps=new Map();let tG=null;
cv.onpointerdown=e=>{if(e.pointerType!='touch')return;e.preventDefault();const was=TCH;TCH=1;lastTouchT=Date.now();mX=mY=-1;if(document.body){document.body.classList.add('touch');dockTools()}if(!was)onRes();
 if(cv.setPointerCapture)try{cv.setPointerCapture(e.pointerId)}catch(_){}
 tps.set(e.pointerId,{x:PX(e),y:PY(e),sx:PX(e),sy:PY(e)});
 if(tps.size==1){tG={moved:0,box:0,pinch:0,lp:setTimeout(()=>{if(tG&&!tG.moved&&tps.size==1){const q=[...tps.values()][0];tG.box=1;tbox={x0:q.sx/ZM,y0:q.sy/ZM,x1:q.sx/ZM,y1:q.sy/ZM};if(navigator.vibrate)navigator.vibrate(15)}},320)}}
 else if(tG){clearTimeout(tG.lp);tG.box=0;tbox=null;tG.pinch=1;tG.moved=1;const[a,b]=[...tps.values()];tG.d0=Math.hypot(a.x-b.x,a.y-b.y)||1;tG.z0=ZM;tG.t2=Date.now();tG.zm=0}};
cv.onpointermove=e=>{if(e.pointerType!='touch'||!tps.has(e.pointerId))return;e.preventDefault();const p=tps.get(e.pointerId),dx=PX(e)-p.x,dy=PY(e)-p.y;p.x=PX(e);p.y=PY(e);lastTouchT=Date.now();if(!tG)return;
 if(tps.size>=2&&tG.pinch){const[a,b]=[...tps.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(Math.abs(d-tG.d0)>14)tG.zm=1;zoomBy(tG.z0*d/tG.d0/ZM,(a.x+b.x)/2,(a.y+b.y)/2);return}
 if(tps.size==1){if(!tG.moved&&Math.hypot(p.x-p.sx,p.y-p.sy)>22){tG.moved=1;clearTimeout(tG.lp)}
  if(tG.box){tbox.x1=p.x/ZM;tbox.y1=p.y/ZM;return}
  if(!tG.moved)return;
  if(mode=='place'||mode=='land'){ghost={x:p.x/ZM+cam.x,y:p.y/ZM+cam.y};return}
  if(boxMode){if(!tbox)tbox={x0:p.sx/ZM,y0:p.sy/ZM,x1:p.x/ZM,y1:p.y/ZM};tbox.x1=p.x/ZM;tbox.y1=p.y/ZM;return}
  cam.x-=dx/ZM;cam.y-=dy/ZM;clamp()}};
const tEnd=e=>{if(e.pointerType!='touch'||!tps.has(e.pointerId))return;if(e.preventDefault)e.preventDefault();lastTouchT=Date.now();const p=tps.get(e.pointerId);tps.delete(e.pointerId);if(!tG)return;clearTimeout(tG.lp);
 if(tps.size==0){const g=tG;tG=null;if(g.pinch&&!g.zm&&Date.now()-g.t2<350){sel=[];mode=0;bm=0;ghost=null;tbox=null;note('선택 해제');return}const b=tbox;tbox=null;if(b){selRect(b.x0+cam.x,b.y0+cam.y,b.x1+cam.x,b.y1+cam.y,false);return}
  if(!g.moved&&e.type=='pointerup')tapAt(p.x,p.y)}};
cv.onpointerup=tEnd;cv.onpointercancel=tEnd;
let mmDrag=0,mmLP=0,mmT=null;const mmPos=e=>{const r=M.getBoundingClientRect(),l=r.left,t=r.top,rw=r.width,rh=r.height;return[(PX(e)-l)/rw*W*T,(PY(e)-t)/rh*H*T]};
const mmGo=(x,y)=>{cam.x=x-CW/2;cam.y=y-(CH-HHc)/2;clamp()};
function mmCmd(x,y,sh){let en=null,bd=32;for(const e of E){if(!isE(e)||e.hp<=0)continue;const v=vis[(e.y/T|0)*W+(e.x/T|0)];if(S[e.k].sp?v<2:v<1)continue;const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;en=e}}
 const us=sel.filter(u=>u.t==ME&&S[u.k].sp);
 if(!us.length&&!sel.some(e=>e.t==ME&&(e.lift||S[e.k].pr))){mmGo(x,y);return}
 if(en&&us.some(u=>S[u.k].dmg)){if(S[en.k].sp)rc(en.x,en.y,sh);else{amv(en.x,en.y,sh);note('미니맵: 적 건물로 공격 이동')}return}
 rc(x,y,sh);note('미니맵 명령')}
M.onpointerdown=e=>{e.preventDefault();const[x,y]=mmPos(e);
 if(e.button==2){if(mode){mode=0;return}mmCmd(x,y,SH2(e));return}
 if(mode&&mode!='place'&&mode!='land'&&!e.button){modeClick(x,y,SH2(e));return}
 if(e.ctrlKey&&e.pointerType!='touch'){mark(x,y,'#fd4');note('핑');snd(900,.08,'sine',.05);return}
 if(mmCm){mmCmd(x,y,SH2(e));return}
 mmDrag=1;mmT={x,y,moved:0};if(M.setPointerCapture)try{M.setPointerCapture(e.pointerId)}catch(_){}
 if(e.pointerType=='touch')lastTouchT=Date.now();
 mmGo(x,y)};
M.onpointermove=e=>{if(!mmDrag)return;const[x,y]=mmPos(e);if(mmT&&Math.hypot(x-mmT.x,y-mmT.y)>70){mmT.moved=1;clearTimeout(mmLP)}mmGo(x,y)};
M.onpointerup=M.onpointercancel=()=>{clearTimeout(mmLP);mmDrag=0;mmT=null};
onkeydown=e=>{const kc=/^Key([A-Z])$/.exec(e.code||''),k=kc?kc[1].toLowerCase():e.key.toLowerCase();if(!started||e.target.tagName=='INPUT')return;keys[k]=1;const dg=/^Digit([0-9])$/.exec(e.code||'');
 if(dg){e.preventDefault();const n=+dg[1];if(e.ctrlKey||e.metaKey||e.altKey)grpSave(n);else if(e.shiftKey)grpAdd(n);else grpRecall(n)}
 else if(e.altKey&&k=='c'){e.preventDefault();const c1=sel.find(v=>v.hp>0);if(c1){cam.x=c1.x-CW/2;cam.y=c1.y-(CH-HHc)/2;clamp()}}
 else if(k=='f2'){e.preventDefault();const a=E.filter(v=>v.t==ME&&v.hp>0&&S[v.k].sp&&!WK[v.k]&&!v.inb&&!v.morph&&v.k!='larva'&&v.k!='egg');if(a.length){sel=a;lmSig='';note('전군 선택 ('+a.length+')')}else flash('선택할 군대가 없습니다')}
 else if(/^f[3-4]$/.test(k)){e.preventDefault();const n=+k[1];if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey){camLoc[n]={x:cam.x,y:cam.y};note('위치 '+n+' 저장')}else if(camLoc[n]){cam.x=camLoc[n].x;cam.y=camLoc[n].y;clamp()}}
 else if(k=='f10'){e.preventDefault();paused=!paused}
 
 else if(k==' '){e.preventDefault();if(alertP[0]||alertP[1]){cam.x=alertP[0]-CW/2;cam.y=alertP[1]-(CH-HHc)/2;clamp()}}
 else if(k=='escape'){lmSig='';if(!mode&&!bm){const b=sel[0];if(sel.some(e=>e.t==ME&&S[e.k].w&&!e.done&&e.k!='geo'))act('x');else if(sel.length==1&&b.t==ME&&b.q&&b.q.length)cancelQ(b,b.q.length-1)}mode=0;bm=0}
 else if(k.length==1&&/[a-z]/.test(k)&&!e.ctrlKey&&!e.metaKey)act(k,e.shiftKey);
 if(k.startsWith('arrow'))e.preventDefault()};
onkeyup=e=>{const kc=/^Key([A-Z])$/.exec(e.code||'');keys[kc?kc[1].toLowerCase():e.key.toLowerCase()]=0};onblur=()=>{keys={};drag=null};document.documentElement.onmouseleave=()=>{mX=mY=-1};
$('cmd').onpointerdown=e=>{const b=e.target.closest('button');if(b){e.preventDefault();act(b.dataset.c,e.shiftKey)}};
$('info').onpointerdown=e=>{const q=e.target.closest('[data-q]');if(q){const b=sel[0];if(b&&b.t==ME&&b.q)cancelQ(b,+q.dataset.q);return}
 const c=e.target.closest('[data-id]');if(c){const u=E.find(v=>v.id==+c.dataset.id);if(u)sel=[u]}};
$('iw').onpointerdown=e=>{e.preventDefault();idleW()};
$('bPause').onpointerdown=e=>{e.preventDefault();paused=!paused};
$('bBox').onpointerdown=e=>{e.preventDefault();boxMode=!boxMode};
$('bShift').onpointerdown=e=>{e.preventDefault();tShift=!tShift};
$('bDesel').onpointerdown=e=>{e.preventDefault();sel=[];mode=0;bm=0;lmSig='';ghost=null};
$('bBoxF').onpointerdown=e=>{e.preventDefault();boxMode=!boxMode;note(boxMode?'박스 선택 켜짐: 드래그로 영역 선택':'박스 선택 꺼짐')};$('bCancel').onpointerdown=e=>{e.preventDefault();if(mode){mode=0;ghost=null}else if(bm)bm=0;else if(LM())lmSig='';saveMode=0;mmCm=0};
$('bMMc').onpointerdown=e=>{e.preventDefault();mmCm=!mmCm;note(mmCm?'미니맵을 누르면 선택한 유닛에 명령':'미니맵을 누르면 화면 이동')};
$('bSave').onpointerdown=e=>{e.preventDefault();saveMode=!saveMode;if(saveMode)note('저장할 부대 번호(1~5)를 누르세요')};
$('gb').onpointerdown=e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();const n=+b.dataset.g;if(saveMode){grpSave(n);saveMode=0}else grpRecall(n)};
$('pcOk').onpointerdown=e=>{e.preventDefault();if(!ghost)return;if(mode=='place'){place(ghost.x,ghost.y,tShift);if(mode!='place')ghost=null}else if(mode=='land'){modeClick(ghost.x,ghost.y,false);if(mode!='land')ghost=null}};
$('pcNo').onpointerdown=e=>{e.preventDefault();mode=0;ghost=null};
