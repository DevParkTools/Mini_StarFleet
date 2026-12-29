const cfg={p:'random',a:'random',d:2,m:'spirit'};
const MAPS=[{id:'spirit',nm:'네 귀퉁이 섬',gn:'정면 승부',pl:'4인',sz:'96×96',ds:'네 모서리의 고지대 본진에서 램프를 내려와 강과 다리를 건너 중앙으로 진격하는 접전 맵입니다. 앞마당은 강으로 둘러싸여 수비하기 좋고, 중앙에는 Y자 방벽과 놋쇠가 있습니다.'},
{id:'fast',nm:'놋쇠가 넘치는 섬',gn:'정면 승부 · 자원 풍부',pl:'8인',sz:'96×96',ds:'가장자리마다 풍부한 놋쇠와 도깨비불이 늘어선 대규모 접전 맵입니다. 능선으로 나뉜 구역이 중앙 광장으로 이어집니다.'}];
const RLN={terran:'조선 수군',zerg:'외계 문어',protoss:'하늘나라',random:'랜덤'},RWK={terran:'scv',zerg:'drone',protoss:'probe'},DFN=[0,'쉬움','보통','어려움','매우 어려움'];
const TIPS=['일꾼 생산을 멈추지 마세요. 놋쇠 라인마다 일꾼 2기씩이 효율적입니다.','Ctrl+숫자로 부대를 지정하고, 숫자 키로 빠르게 호출하세요.','보급이 막히기 전에 미리 보급 건물을 지으세요.','신기전을 펼친 화차는 고지대에서 가장 큰 힘을 발휘합니다.','하늘나라 건물은 솟대의 신통력 범위 안에만 지을 수 있습니다.','외계 문어 건물은 미역 바닥 위에만 지을 수 있고, 건설하면 일문어가 소모됩니다.','F3~F4로 카메라 위치를 저장하고 빠르게 이동할 수 있습니다.','Shift를 누른 채 명령하면 여러 동작을 예약할 수 있습니다.','의녀는 조총수와 함께 움직일 때 가장 강합니다.'];
function mapPrev(id,cv,z,marks){const th=THEMES[MTH[id]],m=th.m,rows=MAPD[id].split('|'),n=96*z;cv.width=cv.height=n;const g=cv.getContext('2d');
 for(let y=0;y<96;y++){let x=0;for(const t of rows[y].match(/\d*./g)){const k=parseInt(t)||1,ch=t[t.length-1];g.fillStyle=ch=='H'?m[1]:ch=='r'?m[2]:ch=='c'?m[3]:ch=='w'?m[5]:ch=='o'?m[4]:m[0];g.fillRect(x*z,y*z,k*z,z);x+=k}}
 g.fillStyle='#6cf';MRES[id].min.forEach(([x,y])=>g.fillRect(x*z,y*z,z,z));g.fillStyle='#5f8';MRES[id].geo.forEach(([x,y])=>g.fillRect(x*z,y*z,z*3,z*2));
 if(marks)MSTART[id].forEach(([t,x,y],i)=>{g.fillStyle='#e9a23a';g.strokeStyle='#fff';g.lineWidth=Math.max(1,z*.6);g.beginPath();g.arc((x+2)*z,(y+1.5)*z,z*4,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.font='bold '+(z*5)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(i+1,(x+2)*z,(y+1.6)*z)})}
let curScr='sMain';
const HELPD={t:[['화면',[['한 손가락 드래그','화면 이동'],['두 손가락 벌리기','확대 / 축소'],['미니맵 탭','해당 위치로 이동'],['오른쪽 위 자원 줄','일꾼 찾기 (놀고 있는 일꾼 선택)']]],['선택',[['탭','유닛·건물 선택'],['길게 누르고 드래그','박스 선택'],['같은 유닛 빠르게 두 번 탭','화면 안 같은 유닛 전체'],['두 손가락 탭','선택 해제'],['▭ 박스선택','켜 두면 드래그가 바로 박스 선택'],['⇧ 명령예약','켜 두면 명령이 줄지어 예약'],['↩ 취소','스킬·채취·집결·건설 대상 지정이나 건설 메뉴, 알 선택 모드를 닫기'],['1~5 버튼','탭: 부대 호출 · 「부대 지정」 후 탭: 저장']]],['명령',[['선택 후 땅 탭','이동'],['선택 후 적 탭','공격'],['선택 후 자원 탭','일꾼 채취'],['하단 버튼','이동·정지·공격·순찰·홀드·생산·스킬'],['건설','기본 건물 / 고급 건물 버튼 → 위치 지정 후 ✓ 여기에 건설']]],['기타',[['☰','메뉴 · 재시작'],['⏸ 정지','일시정지'],['화면 회전','메인 화면의 화면 회전 버튼']]]],
k:[['마우스',[['좌클릭','선택'],['드래그','박스 선택 (최대 12기)'],['더블클릭','화면 내 같은 유닛 (최대 12)'],['우클릭','이동 · 공격 · 채취 · 랠리 · 탑승'],['Shift+클릭','선택 추가 / 해제'],['Ctrl+클릭','화면 내 같은 유닛'],['마우스 휠','확대 / 축소'],['화면 가장자리','화면 이동'],['미니맵 우클릭','이동 · 공격 명령']]],['명령',[['M / S / A','이동 / 정지 / 공격'],['P / H','순찰 / 홀드'],['Shift+명령','명령 예약'],['Shift+생산 키','8기 연속 생산'],['Esc','취소'],['Space','마지막 경보 위치로']]],['부대',[['Ctrl/Alt+숫자','부대 지정'],['Shift+숫자','부대에 추가'],['숫자 (두 번)','호출 (두 번 누르면 화면 이동)'],['F2','전군 선택'],['F3 ~ F4','위치 호출 (Shift+F3~F4 저장)']]],['건설 (일꾼)',[['B → 기본 건물','V → 고급 건물'],['조선 수군 기본','C 관아 · S 곳간 · R 불가마 · B 군영 · E 대장간 · T 봉수대 · A 서당 · U 초소'],['조선 수군 고급','F 수레 공방 · S 조선소 · I 연구소 · A 화약고'],['외계 문어 기본','H 문어 단지 · C 따개비 · E 빨대 · S 꼬마 수영장 · V 진화 조개 · D 먹물 웅덩이'],['외계 문어 고급','S 산호 탑 · Q 해파리 온천 · U 대왕 동굴 · D 해삼 밭'],['하늘나라 기본','N 옥황상제 궁 · P 솟대 · A 이슬 항아리 · G 선녀탕 · F 도깨비공방 · C 벼락 북 · Y 천문당'],['하늘나라 고급','R 맷돌 공방 · S 오작교 · C 신선각 · T 저승 서고 · O 천리안 · F 용선 나루 · A 북두 제단']]],['생산',[['조선 수군','군영 M 조총수 · F 화포병 · C 의녀 · G 암행 저격수 / 수레 공방 V 파발마 · T 화차 · G 걷는 장승 / 조선소 W 방패연 · D 조운선 · V 혼천의 · B 거북선 · Y 신기전 비행선'],['외계 문어','문어 단지 선택 → S 알 선택 → D 일문어 · Z 꼬마 문어 · O 풍선 해파리 · H 먹물 오징어 · M 우주 가오리 · S 자폭 복어 · Q 해파리 여왕 · U 대왕 문어 · F 해삼 / 문어 단지 L 큰 문어 단지 · 큰 문어 단지 H 대왕 문어 단지 / 홀린 관아 F 홀린 군졸'],['조선 수군 부속 건물','관아 선택 → C 첨성대 (서당 필요) / 첨성대 선택 → S 하늘 살피기'],['일꾼','G 채취 · C 자원 반납 · R 집결지 (생산 건물)'],['하늘나라','선녀탕 Z 선녀 · D 해태 · T 산신령 · K 저승사자 / 맷돌 공방 S 구름 가마 · V 맷돌 · O 천리안 부적 / 오작교 O 까치 · S 학 · C 용선 · A 북두칠성']]],['스킬',[['조선 수군','T 막걸리 한 사발 · O 신기전 펼치기 / 수레로 접기 · R 수리 · C 변장 · L 금줄 묶기·이륙·착륙 · N 천둥 신기전 · Y 불기둥 · D 오방 보호막 · I 매운 연기 / 비격진천뢰 · E 징 · U 내리기 · 첨성대 S 하늘 살피기'],['외계 문어','U 잠복 / 해제 · L 성게 변신 · G 대왕 소라 / 배탈 · D 우주 아귀 · E 끈끈이 · B 새끼 문어 · R 빨판 붙이기 · I 홀리기 (체력 50% 이하 적 관아) · W 먹구름 · C 간식 먹기 · U 촉수 말뚝 · S 물총 산호'],['하늘나라','T 날벼락 / 얼음땡 · R 합체 / 축지법 · C 호통치기 · F 체하게 하기 · E 눈 돌리기 · D 까치집 · U 내리기']]]]};
function renderHelp(m){const hb=$('hbody');hb.scrollTop=0;let h='';for(const [t,rows] of HELPD[m]){h+='<div class="hs"><h3>'+t+'</h3>';for(const [k,v] of rows)h+='<div class="hr"><b>'+k+'</b><span>'+v+'</span></div>';h+='</div>'}hb.innerHTML=h;document.querySelectorAll('.ht').forEach(b=>b.classList.toggle('on',b.dataset.h==m))}
document.querySelectorAll('.ht').forEach(b=>b.onclick=()=>renderHelp(b.dataset.h));

document.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest('button,.op,.ht,.mb2,.sel,.ic2,[data-a],[data-r],[data-m]');if(!t||t.closest('#cmd')||t.disabled)return;snd(880,.05,'square',.04,1320);snd(1320,.06,'triangle',.03,null,.03)},true);
function showScr(id){curScr=id;document.querySelectorAll('.scr').forEach(e=>e.classList.toggle('on',e.id==id));$('menu').classList.toggle('sub',id!='sMain');if(id=='sHelp')renderHelp(TCH?'t':'k');if(id=='sMap')renderMapScr();if(id=='sRoom')renderRoom()}
let mapQ='';
function renderMapScr(){const list=MAPS.filter(m=>m.nm.includes(mapQ)),sm=MAPS.find(m=>m.id==cfg.m)||MAPS[0];
 $('sMap').innerHTML=`<div class="pnl"><div class="ph">커스텀 게임 만들기<span>싱글 플레이</span></div><div class="mapw"><div class="mlist"><div class="mfil"><input id="mq" placeholder="맵 이름 검색" value="${mapQ}"></div><div class="mth"><span>맵 이름</span><span>장르</span><span>인원</span><span>크기</span></div><div class="mrows">${list.map(m=>`<div class="mrw${m.id==sm.id?' on':''}" data-m="${m.id}"><b>${m.nm}</b><span>${m.gn}</span><span>${m.pl}</span><span>${m.sz}</span></div>`).join('')}</div></div><div class="mpv"><canvas id="mpC"></canvas><div class="mpn">${sm.nm}</div><div class="tags"><i>${sm.gn}</i><i>${sm.pl}</i><i>${sm.sz}</i></div><div class="mpd">${sm.ds}</div></div></div><div class="pf"><button class="mb2" data-back="sMain">뒤로</button><button class="gold" id="bCreate">방 만들기</button></div></div>`;
 mapPrev(sm.id,$('mpC'),3,1);
 $('mq').oninput=e=>{mapQ=e.target.value;const r=$('mq').selectionStart;renderMapScr();const q=$('mq');q.focus();q.setSelectionRange(r,r)};
 document.querySelectorAll('.mrw').forEach(r=>{r.onclick=()=>{cfg.m=r.dataset.m;renderMapScr()};r.ondblclick=()=>{cfg.m=r.dataset.m;showScr('sRoom')}});
 $('bCreate').onclick=()=>showScr('sRoom');document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>showScr(b.dataset.back))}
let RL=[];
function rlog(h){RL.push(h);if(RL.length>60)RL.shift();const l=$('rlog');if(!l)return;l.insertAdjacentHTML('beforeend','<div>'+h+'</div>');l.scrollTop=l.scrollHeight}
function raceOpts(v){return ['terran','zerg','protoss','random'].map(r=>`<option value="${r}"${r==v?' selected':''}>${RLN[r]}</option>`).join('')}
const rIco=r=>r=='random'?'<b>?</b>':`<img src="${portrait(RWK[r])}">`,COL=TC.slice(),TNM=['A','B','C','D','E','F','G','H'];
const teamOpts=(v,n)=>Array.from({length:n},(_,i)=>`<option value="${i}"${i==v?' selected':''}>팀 ${TNM[i]}</option>`).join('');
const svCfg=()=>{try{localStorage.setItem('msc',JSON.stringify(cfg))}catch(_){}};
function slotsInit(){if(!Array.isArray(cfg.sl)||cfg.sl.length<7){const a=[];for(let i=0;i<7;i++)a.push({r:i?'random':(cfg.a||'random'),d:DFN[cfg.d]?cfg.d:2,on:i?0:1,t:i%2?0:1});cfg.sl=a}cfg.sl.forEach(x=>{if(x.on===undefined){x.on=x.d>0?1:0}if(!(x.d>0))x.d=2});if(cfg.gm!='team')cfg.gm='ffa';if(!(cfg.mt>=0))cfg.mt=0}
function renderRoom(first){const sm=MAPS.find(m=>m.id==cfg.m)||MAPS[0],mx=MSTART[sm.id].length,tmM=cfg.gm=='team',nt=Math.min(mx,4);
 if(first!==0)RL=[];
 let rows=`<div class="slot me"><div class="pcn"><i style="background:${COL[0]}"></i><span>플레이어 1 (나)</span></div><div class="rsel" id="icP">${rIco(cfg.p)}<select class="sel" id="rcP">${raceOpts(cfg.p)}</select></div><span>-</span>${tmM?`<select class="sel" id="mtS">${teamOpts(cfg.mt,nt)}</select>`:'<span class="stt">준비 완료</span>'}</div>`;
 for(let i=0;i<mx-1;i++){const sl=cfg.sl[i],cl=!sl.on;
  rows+=`<div class="slot${cl?' cl':''}"><div class="pcn"><i style="background:${COL[i+1]}"></i><select class="sel st" data-s="${i}" data-k="o"><option value="1"${cl?'':' selected'}>컴퓨터</option><option value="0"${cl?' selected':''}>닫힘</option></select></div><div class="rsel">${cl?'<b>·</b>':rIco(sl.r)}<select class="sel" data-s="${i}" data-k="r"${cl?' disabled':''}>${raceOpts(sl.r)}</select></div>${cl?'<span>-</span>':`<select class="sel" data-s="${i}" data-k="d">${[1,2,3,4].map(d=>`<option value="${d}"${d==sl.d?' selected':''}>${DFN[d]}</option>`).join('')}</select>`}${cl?'<span class="stt w">-</span>':tmM?`<select class="sel" data-s="${i}" data-k="t">${teamOpts(sl.t,nt)}</select>`:'<span class="stt">준비 완료</span>'}</div>`}
 $('sRoom').innerHTML=`<div class="pnl"><div class="ph">${sm.nm}<span>방장: 나 · 공개 방 · ${sm.pl}</span></div><div class="roomw"><div class="rleft"><div class="gmr"><span>게임 방식</span><select class="sel" id="gmS"><option value="ffa"${tmM?'':' selected'}>개인전</option><option value="team"${tmM?' selected':''}>팀전</option></select></div><div class="slots"><div class="sh2"><span>플레이어</span><span>진영</span><span>난이도</span><span>${tmM?'팀':'상태'}</span></div>${rows}</div>
 <div class="rlog" id="rlog"></div></div><div class="mpv"><canvas id="rpC"></canvas><div class="mpn">${sm.nm}</div><div class="tags"><i>${sm.gn}</i><i>${sm.sz}</i></div><div class="mpd">${sm.ds}</div></div></div><div class="pf"><button class="mb2" data-back="sMap">나가기</button><button class="gold" id="bStart">게임 시작</button></div></div>`;
 mapPrev(sm.id,$('rpC'),3,1);
 {const l=$('rlog');l.innerHTML=RL.map(h=>'<div>'+h+'</div>').join('')}
 if(first!==0){const c=cfg.sl.slice(0,mx-1).filter(x=>x.on).length;rlog('<b>[시스템]</b> 방이 만들어졌습니다. 맵: <u>'+sm.nm+'</u> ('+sm.pl+')');rlog('<b>[시스템]</b> 컴퓨터 '+c+'명이 입장했습니다.')}
 const R2=$('sRoom');
 $('rcP').onchange=e=>{cfg.p=e.target.value;svCfg();$('icP').firstChild.outerHTML=rIco(cfg.p);rlog('<b>[시스템]</b> 플레이어 1이 진영을 <u>'+RLN[cfg.p]+'</u>(으)로 바꿨습니다.')};
 if($('mtS'))$('mtS').onchange=e=>{cfg.mt=+e.target.value;svCfg();rlog('<b>[시스템]</b> 플레이어 1이 <u>팀 '+TNM[cfg.mt]+'</u>(으)로 이동했습니다.')};
 $('gmS').onchange=e=>{cfg.gm=e.target.value;svCfg();renderRoom(0);rlog('<b>[시스템]</b> 게임 방식: <u>'+(cfg.gm=='team'?'팀전':'개인전')+'</u>')};
 R2.querySelectorAll('select[data-s]').forEach(el=>{el.onchange=()=>{const i=+el.dataset.s,k=el.dataset.k,sl=cfg.sl[i];sl[k=='o'?'on':k]=k=='r'?el.value:+el.value;svCfg();renderRoom(0);if(k=='o')rlog('<b>[시스템]</b> 플레이어 '+(i+2)+': <u>'+(sl.on?'컴퓨터가 입장했습니다 ('+DFN[sl.d]+')':'슬롯을 닫았습니다')+'</u>');else if(k=='d')rlog('<b>[시스템]</b> 플레이어 '+(i+2)+' 난이도: <u>'+DFN[sl.d]+'</u>');else if(k=='r')rlog('<b>[시스템]</b> 플레이어 '+(i+2)+'이 진영을 <u>'+RLN[sl.r]+'</u>(으)로 바꿨습니다.');else rlog('<b>[시스템]</b> 플레이어 '+(i+2)+'이 <u>팀 '+TNM[sl.t]+'</u>(으)로 이동했습니다.')}});
 $('bStart').onclick=startGame;R2.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>showScr(b.dataset.back))}
let ldBusy=0,ldTok=0;
function startGame(){if(ldBusy)return;
 const mx=MSTART[cfg.m].length,tmM=cfg.gm=='team',act=[{r:cfg.p,d:2,tt:cfg.mt,c:0}];
 cfg.sl.slice(0,mx-1).forEach((s,i)=>{if(s.on)act.push({r:s.r,d:s.d,tt:s.t,c:i+1})});
 const tms=tmM?act.map(a=>a.tt):act.map((a,i)=>i);
 if(act.length<2){rlog('<b>[시스템]</b> <u>컴퓨터를 한 명 이상 열어 주세요.</u>');return}
 if(new Set(tms).size<2){rlog('<b>[시스템]</b> <u>적 팀이 없습니다. 팀을 나눠 주세요.</u>');return}
 CM=null;launch(act,tms,tmM)}
function launch(act,tms,tmM){const lt=++ldTok;ldBusy=1;try{aud()}catch(e){}
 const pk2=v=>v=='random'?RACES[Math.random()*3|0]:v;NP=act.length;tm=tms;AIP=act.map((a,i)=>i&&!NET?1:0);race=act.map(a=>pk2(a.r));DT=act.map((a,i)=>i?DFS[a.d]:DFS[2]);DF=DT[1];TC.splice(0,TC.length,...act.map(a=>COL[a.c]));document.body.dataset.rc=race[ME];mapId=CM?CM.d.map:cfg.m;if(!CM&&!Duel.on)svCfg();
 started=0;const sm=MAPS.find(m=>m.id==mapId)||{nm:MAPN[mapId],gn:'캠페인',pl:'1인',sz:'96×96'},L=$('load');L.style.display='flex';$('ldMap').style.display=CM?'none':'';if(!CM)mapPrev(mapId,$('ldMap'),3,1);
 $('ldN').textContent=CM?CM.d.n:sm.nm;$('ldS').textContent=sm.gn+' · '+(NP>2?NP+'인 '+(tmM?'팀전':'개인전'):sm.pl)+' · '+sm.sz;
 const card=t=>`<div class="lpc" style="border-color:${TC[t]}"><img src="${portrait(RWK[race[t]])}"><div><b>${NET?(t==ME?'나':'상대'):t?'컴퓨터'+(NP>2?' '+t:''):'플레이어'}</b><small>${RLN[race[t]]}${t&&!NET?' · '+DFN[act[t].d]:''}${tmM?' · 팀 '+TNM[tms[t]]:''}</small></div></div>`;
 $('ldV').className='ldv'+(NP>2?' multi':'');$('ldV').innerHTML=NP>2?act.map((a,t)=>card(t)).join(''):card(0)+'<span class="lvs">VS</span>'+card(1);
 $('ldT').textContent='TIP · '+TIPS[Math.random()*TIPS.length|0];$('ldBar').style.width='0';$('ldP').textContent='0%';$('ldL').textContent='';
 const t0=performance.now(),q=[];let done=0,disp=0,tgt=0,lb='',ended=0;
 q.push(['맵 데이터를 불러오는 중…',()=>{init();started=0;if(CM)cpSetup();const seen=new Set(),hs=E.filter(e=>(e.k=='cc'||e.k=='hat'||e.k=='nex')&&e.t>=0).concat([{x:W*T/2,y:H*T/2}]);
  hs.forEach(h=>{const cx=h.x/CS|0,cy=h.y/CS|0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const a=cx+i,b=cy+j;if(a<0||b<0||a>=CN||b>=CN||seen.has(b*CN+a))continue;seen.add(b*CN+a);q.push(['지형 텍스처를 생성하는 중…',()=>getChunk(a,b)])}});
  for(let t=0;t<NP;t++){const r=race[t],K=RC[r],ks=new Set([K.w]);Object.values({...K.bld,...K.adv}).forEach(bk=>{ks.add(bk);(TR[bk]||[]).forEach(([,u])=>ks.add(u))});if(r=='zerg')ks.add('lurker');
   ks.forEach(k=>q.push([S[k].w?'건물 그래픽을 준비하는 중…':'유닛 그래픽을 준비하는 중…',()=>{const sk=S[k];if(gxOk&&GI[(sk.w?'b_':'u_')+k])gx((sk.w?'b_':'u_')+k,TC[t]);else if(sk.w)(r=='zerg'?ZBS:r=='protoss'?PBS:TBS)(k,sk.w*T,sk.h*T,TC[t]);else if(k=='tank'){tus('tankH',TC[t]);tus('tankT',TC[t])}else if(TUS[k])tus(k,TC[t]);if(t<2)portrait(k)}]))}
  q.push(['사운드를 준비하는 중…',()=>{try{aud()}catch(e){}}])}]);
 const frame=()=>{if(ended||lt!==ldTok)return;if(!gxOk){requestAnimationFrame(frame);return}const t=performance.now();while(q.length&&performance.now()-t<12){const [l,fn]=q.shift();lb=l;fn();done++}
  tgt=100*done/(done+q.length);disp=Math.min(tgt,disp+Math.max(.4,(tgt-disp)*.12));const el=performance.now()-t0,cap=Math.min(100,el/2400*100);if(disp>cap)disp=cap;
  $('ldBar').style.width=disp+'%';$('ldP').textContent=(disp|0)+'%';$('ldL').textContent=disp>=99.9?'준비 완료!':lb;
  if(!q.length&&disp>=99.9){ended=1;setTimeout(()=>{if(lt!==ldTok)return;L.style.display='none';$('menu').style.display='none';started=1;ldBusy=0;note('게임 시작! 행운을 빕니다')},450);return}requestAnimationFrame(frame)};
 requestAnimationFrame(frame)}
function menuInit(){
 try{Object.assign(cfg,JSON.parse(localStorage.getItem('msc')||'{}'))}catch(_){}
 if(!MAPD[cfg.m])cfg.m='spirit';if(!DFN[cfg.d])cfg.d=2;slotsInit();
 $('bSingle').onclick=()=>showScr('sMap');$('bHelp').onclick=()=>showScr('sHelp');document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>showScr(b.dataset.back));cpInit()}
let docked=0;
document.addEventListener('pointerdown',()=>{if(!started&&!bgR)bgStart('menu')},{capture:true,once:false});document.addEventListener('keydown',()=>{if(!started&&!bgR)bgStart('menu')},true);
try{rotWant=+localStorage.getItem('mscr')||0;mute=+localStorage.getItem('mscm')||0;mus=localStorage.getItem('mscb')=='0'?0:1}catch(_){}
document.querySelectorAll('.rotb').forEach(b=>{rotBs.push(b);b.onpointerdown=e=>{e.preventDefault();toggleRot()}});
$('tp').onpointerdown=e=>{e.preventDefault();idleW()};
function dockTools(){if(docked)return;docked=1;const sp=$('shp'),add=n=>sp.appendChild(n);add($('bPause'));
const r=el0('button','tb2','🔄 화면 회전');r.onpointerdown=e=>{e.preventDefault();toggleRot()};rotBs.push(r);add(r);add($('bFs2'));
const m=el0('button','tb2',mute?'🔇 효과음 꺼짐':'🔊 효과음');m.onpointerdown=e=>{e.preventDefault();mute=mute?0:1;m.textContent=mute?'🔇 효과음 꺼짐':'🔊 효과음';bgVol();try{localStorage.setItem('mscm',mute)}catch(_){}};add(m);const mb=el0('button','tb2',mus?'🎵 배경음악':'🎵 배경음악 꺼짐');mb.onpointerdown=e=>{e.preventDefault();mus=mus?0:1;mb.textContent=mus?'🎵 배경음악':'🎵 배경음악 꺼짐';bgVol();try{localStorage.setItem('mscb',mus)}catch(_){}};add(mb);
add($('bRestart'));add($('bMenu'));const x=el0('button','tb2 shx','닫기');x.onpointerdown=e=>e.preventDefault();add(x);onRes()}
function el0(t,c,x){const n=document.createElement(t);n.className=c;n.textContent=x;return n}
$('mn').onclick=e=>{e.preventDefault();$('sh2').style.display='flex'};$('mn').onpointerdown=e=>e.preventDefault();
$('sh2').onclick=e=>{const b=e.target.closest('button');if(e.target!==$('sh2')&&(!b||b.id=='bSave'||b.id=='bRestart'))return;$('sh2').style.display='none';if(b){if(b.id=='bBox')note(boxMode?'박스 선택 켜짐: 드래그로 영역 선택':'박스 선택 꺼짐');else if(b.id=='bShift')note(tShift?'명령 예약 켜짐':'명령 예약 꺼짐')}};
if(matchMedia('(pointer:coarse)').matches){TCH=1;document.body.classList.add('touch');dockTools()}
const fsEl=document.documentElement,fsReq=fsEl.requestFullscreen||fsEl.webkitRequestFullscreen,fsExit=document.exitFullscreen||document.webkitExitFullscreen;
function fsToggle(){if(document.fullscreenElement||document.webkitFullscreenElement){if(fsExit)fsExit.call(document)}else if(fsReq){const r=fsReq.call(fsEl);if(r&&r.catch)r.catch(()=>{})}}
document.querySelectorAll('.fsb').forEach(b=>{if(!fsReq)b.style.display='none';b.onpointerdown=e=>{e.preventDefault();fsToggle()}});
$('pzGo').onpointerdown=e=>{e.preventDefault();paused=0};
$('pzMenu').onpointerdown=e=>{e.preventDefault();paused=0;goMenu()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&started&&!over)paused=1});
onresize();menuInit();requestAnimationFrame(loop);
const tbC=$('tbg'),tbX=tbC.getContext('2d'),mnE=$('menu'),SN=150,stx=new Float32Array(SN),sty=new Float32Array(SN),stz=new Float32Array(SN),stv=new Float32Array(SN),shs={on:0,x:0,y:0,l:0,v:0};
let tbW=0,tbH=0,tbL=0;
const bgC=document.createElement('canvas'),bgX=bgC.getContext('2d'),shp=[[.18,.2,22,.9],[.34,.12,14,1.3],[.08,.34,10,1.7]];
const tbS=new Image(),tbO=new Image(),tbM=new Image();tbS.src=TART.ship;tbO.src=TART.octo;tbM.src=TART.moon;tbM.onload=()=>tbBg();
function tbBg(){if(tbW<1||tbH<1)return;const w=bgC.width=tbW,h=bgC.height=tbH,m=Math.min(w,h);let g=bgX.createLinearGradient(0,0,0,h);g.addColorStop(0,'#141a44');g.addColorStop(.6,'#2f2a6a');g.addColorStop(1,'#6a3a78');bgX.fillStyle=g;bgX.fillRect(0,0,w,h);
 if(tbM.naturalWidth){const z=w>h?h*.8:w*.8,x=w>h?w*.6:w*.42,y=w>h?h*.04:h*.2;bgX.drawImage(tbM,x,y,z,z)}
 bgX.fillStyle='#ffffff14';for(let i=0;i<5;i++){bgX.beginPath();bgX.ellipse(w*(.1+i*.22),h*(1.02-(i%2)*.03),m*.34,m*.12,0,0,7);bgX.fill()}}
function tbShips(t){if(!tbS.naturalWidth||!tbO.naturalWidth||mnE.classList.contains('sub'))return;const w=tbW,h=tbH,ld=w>h,z=ld?Math.min(w*.52,h*.98):Math.min(w*.92,h*.46),x=ld?w*.7:w*.5,y=(ld?h*.56:h*.4)+Math.sin(t/900)*z*.02,q=z*.3;
 tbX.save();tbX.translate(x,y);tbX.rotate(Math.sin(t/1300)*.03-.06);tbX.drawImage(tbS,-z/2,-z*.4,z,z*.8);tbX.restore();
 for(let i=0;i<3;i++){const s=q*(1-i*.2),ox=x+z*(i==0?.36:i==1?-.36:.1),oy=y+z*(i==0?-.36:i==1?.36:.42)+Math.sin(t/700+i*2)*s*.08;tbX.save();tbX.translate(ox,oy);tbX.rotate(Math.sin(t/600+i)*.12);tbX.scale(i==1?-1:1,1);tbX.drawImage(tbO,-s/2,-s/2,s,s);tbX.restore()}}

function tbRes(){tbW=tbC.width=Math.max(1,innerWidth);tbH=tbC.height=Math.max(1,innerHeight);for(let i=0;i<SN;i++){stx[i]=Math.random()*tbW;sty[i]=Math.random()*tbH;stz[i]=Math.random()*1.6+.5;stv[i]=stz[i]*9}tbBg()}
function tbLoop(t){requestAnimationFrame(tbLoop);if(mnE.style.display==='none')return;const dt=Math.min(.05,(t-tbL)/1000||0);tbL=t;
 tbX.globalAlpha=1;tbX.clearRect(0,0,tbW,tbH);if(bgC.width>0&&bgC.height>0)tbX.drawImage(bgC,0,0);tbX.fillStyle='#ffe9b0';
 for(let i=0;i<SN;i++){stx[i]+=stv[i]*dt;sty[i]+=stv[i]*dt*.35;if(stx[i]>tbW)stx[i]=0;if(sty[i]>tbH)sty[i]=0;tbX.globalAlpha=.35+.55*Math.abs(Math.sin(t/700+i));tbX.fillRect(stx[i],sty[i],stz[i],stz[i])}
 if(!shs.on&&Math.random()<.006){shs.on=1;shs.x=Math.random()*tbW*.7;shs.y=Math.random()*tbH*.4;shs.l=0;shs.v=700+Math.random()*400}
 if(shs.on){shs.l+=shs.v*dt;const ex=shs.x+shs.l*.88,ey=shs.y+shs.l*.47;tbX.globalAlpha=Math.max(0,1-shs.l/420);tbX.strokeStyle='#ffe9b0';tbX.lineWidth=2;tbX.beginPath();tbX.moveTo(ex-90,ey-48);tbX.lineTo(ex,ey);tbX.stroke();if(shs.l>420)shs.on=0}
 tbX.globalAlpha=1;tbShips(t)}
tbRes();addEventListener('resize',tbRes);requestAnimationFrame(tbLoop);
