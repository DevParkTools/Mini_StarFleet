/* 미니 전장 사령관 (조선 수군 미러) - 조작 (전장 사령관과 동일)
 좌클릭 선택 / 드래그 박스 / 더블클릭 같은 종류 전체 / Shift 추가 / 우클릭 이동·공격·채취·랠리
 M 이동, S 정지, H 홀드, A 공격이동, 목수: B(건설) → C 관아, S 보급, R 불가마, B 군영
 관아 S: 목수 / 군영 M: 조총수, U: 전투 강화 / 대기열 슬롯 클릭 = 취소
 P 순찰, R 수리(목수), T 막걸리 한 사발(조총수), B→A 서당(T 막걸리 한 사발·U U-238 연구), 군영 D 의녀, X 건설 취소, F10 일시정지 / Shift 명령 예약, V 파발마·T 화차(수레 공방), E 신기전 펼치기·D 수레로 접기 / Ctrl+1~9 부대 지정, 1~9 호출(두 번 누르면 이동), Space 경보 위치, 방향키/가장자리 스크롤 */
const $=i=>document.getElementById(i),cv=$('g'),c=cv.getContext('2d'),M=$('mm'),mc=M.getContext('2d');
const T=32,W=96,H=96,TC=['#3af','#f44','#4c4','#fc3','#c6f','#f80','#2dd','#eee'];
const S={
scv:{hp:60,r:8,sp:117,cost:50,time:12.5,rng:14,dmg:5,cd:0.63,sz:'s'},
marine:{aa:1,hp:40,r:7,sp:95,cost:50,time:15,rng:128,dmg:6,cd:0.63,sz:'s'},
medic:{hp:60,r:7,sp:95,cost:50,gas:25,time:18.75,rng:0,dmg:0,cd:1,ar:1,sz:'s',req:'aca'},
vulture:{hp:80,r:8,sp:152,cost:75,time:18.75,su:2,rng:160,dmg:20,cd:1.26,sz:'m',ty:'c'},
tank:{hp:150,r:10,sp:95,cost:150,gas:100,time:31.25,su:2,rng:224,dmg:30,cd:1.55,ar:1,sz:'l',ty:'e',sgRng:384,sgDmg:7/3,sgCd:2.03,sgMin:64},
cc:{hp:1500,w:4,h:3,cost:400,time:75,cap:10,pr:1},dep:{hp:500,w:2,h:2,cost:100,time:25,cap:8},rax:{hp:1000,w:3,h:2,cost:150,time:50,pr:1},ref:{hp:750,w:3,h:2,cost:100,time:25},
aca:{hp:600,w:3,h:2,cost:150,time:50,breq:'rax'},fac:{hp:1250,w:3,h:2,cost:200,gas:100,time:50,pr:1,breq:'rax'},bunk:{hp:350,w:3,h:2,cost:100,time:18.75,breq:'rax'},
goliath:{aa:1,hp:125,r:9,sp:109,cost:100,gas:50,time:25,su:2,rng:192,dmg:12,cd:0.92,ar:1,sz:'l',req:'armory',adm:10,ahits:2,aty:'e',acd:0.92},
turret:{det:1,aa:1,hp:200,w:2,h:2,cost:75,time:18.75,breq:'ebay',atk:1,ao:1,rng:224,dmg:20,cd:0.63,ty:'e'},armory:{hp:750,w:3,h:2,cost:100,gas:50,time:50,breq:'fac'},
firebat:{hp:50,r:7,sp:95,cost:50,gas:25,time:15,rng:64,dmg:8,cd:0.92,ar:1,sz:'s',req:'aca',ty:'c',spl:1,hits:2},
wraith:{aa:1,hp:120,r:8,sp:125,cost:150,gas:100,time:37.5,su:2,rng:160,dmg:8,cd:1.26,sz:'l',fly:1,adm:20,aty:'e',acd:0.92},
starport:{hp:1300,w:3,h:2,cost:150,gas:100,time:44,pr:1,breq:'fac'},
drone:{hp:40,r:7,sp:117,cost:50,time:12.5,rng:14,dmg:5,cd:.917,sz:'s',z:1},
overlord:{det:1,hp:200,r:12,sp:21,cost:100,time:25,su:0,cap:8,rng:0,dmg:0,cd:1,sz:'l',z:1,fly:1},
zergling:{hp:35,r:6,sp:95,cost:50,time:17.5,su:.5,n:2,rng:12,dmg:5,cd:0.34,sz:'s',z:1,req:'pool'},
hydra:{aa:1,hp:80,r:7,sp:71,cost:75,gas:25,time:18,rng:128,dmg:10,cd:0.63,sz:'m',ty:'e',z:1,req:'den'},
lurker:{hp:125,r:9,sp:95,cost:50,gas:100,time:25,su:2,rng:0,dmg:20,cd:1.55,ar:1,sz:'l',sgRng:192,sgDmg:1,sgCd:1,z:1},
hat:{hp:1250,w:4,h:3,cost:300,time:75,cap:1,pr:1,z:1},lair:{hp:1800,w:4,h:3,cost:150,gas:100,time:57,cap:1,pr:1,z:1},ebay:{hp:850,w:3,h:2,cost:125,time:38},evo:{hp:750,w:3,h:2,cost:75,time:25,z:1},pool:{hp:750,w:3,h:2,cost:200,time:50,z:1},ext:{hp:750,w:3,h:2,cost:50,time:25,z:1},den:{hp:850,w:3,h:2,cost:100,gas:50,time:25,z:1,breq:'pool'},
ultra:{hp:400,r:12,sp:109,cost:200,gas:200,time:38,su:4,rng:16,dmg:20,cd:0.63,ar:1,sz:'l',z:1,req:'cavern'},cavern:{hp:600,w:3,h:2,cost:150,gas:200,time:50,z:1,breq:'hive'},
muta:{aa:1,hp:120,r:8,sp:143,cost:100,gas:100,time:25,su:2,rng:96,dmg:9,cd:1.26,sz:'s',z:1,fly:1,req:'spire'},spire:{hp:600,w:3,h:2,cost:200,gas:150,time:75,z:1,breq:'lair'},infested:{hp:60,r:9,sp:100,cost:100,gas:50,time:25,su:1,rng:16,dmg:1,cd:.5,ar:0,sz:'s',z:1},
queen:{hp:120,r:10,sp:120,cost:100,gas:100,time:31,su:2,rng:0,dmg:0,cd:1,ar:0,sz:'m',z:1,fly:1,req:'qnest'},scourge:{aa:1,ao:1,hp:25,r:6,sp:150,cost:25,gas:75,time:19,su:1,rng:16,dmg:110,cd:.5,ar:0,sz:'s',z:1,fly:1,req:'spire'},brood:{hp:30,r:6,sp:109,cost:0,su:0,rng:16,dmg:4,cd:.6,ar:0,sz:'s',z:1},
defiler:{hp:80,r:10,sp:94,cost:50,gas:150,time:31,su:2,rng:0,dmg:0,cd:1,ar:1,sz:'s',z:1,req:'mound'},mound:{hp:850,w:3,h:2,cost:100,gas:100,time:38,z:1,breq:'hive'},
qnest:{hp:850,w:3,h:2,cost:150,gas:100,time:38,z:1,breq:'lair'},hive:{hp:2500,w:4,h:3,cost:200,gas:150,time:71,cap:1,pr:1,z:1},
guardian:{hp:150,r:12,sp:60,cost:50,gas:100,su:2,rng:256,dmg:20,cd:1.26,ar:2,sz:'l',z:1,fly:1},devourer:{aa:1,ao:1,hp:250,r:12,sp:60,cost:150,gas:50,su:2,rng:192,dmg:25,cd:4.2,ar:2,sz:'l',z:1,fly:1,ty:'e'},
ccol:{hp:400,w:2,h:2,cost:75,time:12.5,z:1},spore:{aa:1,det:1,hp:400,w:2,h:2,cost:75,time:12.5,z:1,ar:2,atk:1,ao:1,rng:224,dmg:15,cd:0.63},sunk:{hp:300,w:2,h:2,cost:50,time:12.5,z:1,ar:2,atk:1,rng:224,dmg:40,cd:1.34,ty:'e'},
probe:{hp:20,sh:20,r:7,sp:117,cost:50,time:12.5,rng:14,dmg:5,cd:.917,sz:'s'},
zealot:{hp:100,sh:60,r:8,sp:95,cost:100,time:25,su:2,rng:14,dmg:8,cd:.917,ar:1,sz:'s'},
dragoon:{aa:1,hp:100,sh:80,r:9,sp:109,cost:125,gas:50,time:31.5,su:2,rng:128,dmg:20,cd:1.26,ar:1,sz:'l',ty:'e',req:'core'},
reaver:{hp:100,sh:80,r:10,sp:26,cost:200,gas:100,time:43.75,su:4,rng:256,dmg:100,cd:2.52,sz:'l',spl:1},
hightemplar:{hp:40,sh:40,r:7,sp:50,cost:50,gas:150,time:31.25,su:2,rng:0,dmg:0,cd:1,sz:'s',req:'arch'},
dropship:{hp:150,r:12,sp:94,cost:100,gas:100,time:31,su:2,rng:0,dmg:0,cd:1,ar:1,sz:'l',fly:1,tr:1},valkyrie:{aa:1,ao:1,hp:200,r:12,sp:94,cost:250,gas:125,time:31.5,su:3,rng:192,dmg:6,cd:2.69,ar:2,sz:'l',fly:1,spl:1,req:'armory',hits:8,ty:'e'},mine:{hp:20,r:5,sp:1,cost:0,su:0,rng:0,dmg:0,cd:1,ar:0,sz:'s',cloak:1},
shuttle:{hp:80,sh:60,r:12,sp:101,cost:200,gas:0,time:37,su:2,rng:0,dmg:0,cd:1,ar:1,sz:'l',fly:1,tr:1},
archon:{aa:1,hp:10,sh:350,r:12,sp:94,cost:0,su:4,rng:64,dmg:30,cd:0.84,ar:0,sz:'l',spl:1},darkarchon:{hp:25,sh:200,r:12,sp:94,cost:0,su:4,rng:0,dmg:0,cd:1,ar:1,sz:'l'},corsair:{aa:1,ao:1,hp:100,sh:80,r:10,sp:125,cost:150,gas:100,time:25,su:2,rng:160,dmg:5,cd:0.34,ar:1,sz:'m',fly:1,spl:1,req:'fleet',ty:'e'},
arbiter:{aa:1,hp:200,sh:150,r:12,sp:94,cost:100,gas:350,time:101,su:4,rng:160,dmg:10,cd:1.89,ar:1,sz:'l',fly:1,req:'tribunal',ty:'e'},tribunal:{hp:500,sh:500,w:3,h:2,cost:200,gas:150,time:38,pw:1,breq:'arch'},
comsat:{hp:500,w:2,h:2,cost:50,gas:50,time:25,breq:'aca'},
sci:{hp:850,w:3,h:2,cost:100,gas:150,time:38,breq:'starport'},vessel:{hp:200,r:10,sp:94,cost:100,gas:225,time:50,su:2,rng:0,dmg:0,cd:1,sz:'l',fly:1,det:1,req:'sci'},
bc:{aa:1,hp:500,r:12,sp:80,cost:400,gas:300,time:83,su:6,rng:192,dmg:25,cd:1.26,ar:3,sz:'l',fly:1,req:'sci'},
ghost:{aa:1,hp:45,r:7,sp:95,cost:25,gas:75,time:31.25,su:1,rng:224,dmg:10,cd:.92,sz:'s',req:'aca',ty:'c'},
darktemplar:{hp:80,sh:40,r:8,sp:109,cost:125,gas:100,time:31.25,su:2,rng:16,dmg:40,cd:1.26,ar:1,sz:'s',cloak:1,req:'arch'},arch:{hp:500,sh:500,w:3,h:2,cost:150,gas:200,time:37.5,pw:1,breq:'citadel'},
citadel:{hp:450,sh:450,w:3,h:2,cost:150,gas:100,time:38,pw:1,breq:'core'},obs:{hp:250,sh:250,w:3,h:2,cost:50,gas:100,time:19,pw:1,breq:'robo'},observer:{hp:40,sh:20,r:8,sp:50,cost:25,gas:75,time:25,su:1,rng:0,dmg:0,cd:1,sz:'s',fly:1,cloak:1,det:1,req:'obs'},
fleet:{hp:500,sh:500,w:3,h:2,cost:300,gas:200,time:38,pw:1,breq:'stargate'},carrier:{aa:1,hp:300,sh:150,r:12,sp:75,cost:350,gas:250,time:88,su:6,rng:256,dmg:6,cd:1.55,ar:4,sz:'l',fly:1,req:'fleet'},
scout:{aa:1,hp:150,sh:100,r:10,sp:150,cost:275,gas:125,time:50,su:3,rng:128,dmg:8,cd:1.26,sz:'l',fly:1,adm:14,ahits:2,aty:'e',acd:0.92},stargate:{hp:600,sh:600,w:3,h:2,cost:150,gas:150,time:44,pw:1,pr:1,breq:'core'},
nex:{hp:750,sh:750,w:4,h:3,cost:400,time:75,cap:9,pr:1},pyl:{hp:300,sh:300,w:2,h:2,cost:100,time:18.75,cap:8},asm:{hp:450,sh:450,w:3,h:2,cost:100,time:25},
gate:{hp:500,sh:500,w:3,h:2,cost:150,time:37.5,pw:1,pr:1},core:{hp:500,sh:500,w:3,h:2,cost:200,time:37.5,pw:1,breq:'gate'},robo:{hp:450,sh:450,w:3,h:2,cost:200,gas:200,time:50,pw:1,pr:1,breq:'core'},
forge:{hp:550,sh:550,w:3,h:2,cost:150,time:25,pw:1,breq:'nex'},cannon:{det:1,aa:1,hp:100,sh:100,w:2,h:2,cost:150,time:31.25,pw:1,breq:'forge',atk:1,rng:224,dmg:20,cd:.92},
min:{r:10},geo:{w:3,h:2},up:{}};
const ARM={infested:1,dropship:1,valkyrie:1,queen:1,scourge:1,archon:1,corsair:1,defiler:1,arbiter:1,guardian:1,devourer:1,bc:1,carrier:1,ghost:1,darktemplar:1,ultra:1,goliath:1,firebat:1,wraith:1,muta:1,scout:1,marine:1,vulture:1,tank:1,zergling:1,hydra:1,lurker:1,zealot:1,dragoon:1,reaver:1};
const PROJ={arbiter:900,guardian:600,devourer:600,bc:700,carrier:800,ghost:1100,goliath:900,turret:900,wraith:1000,muta:800,scout:900,marine:1100,hydra:900,vulture:700,tank:850,dragoon:560,reaver:230,cannon:620},MEL={darktemplar:'blade',ultra:'claw',zergling:'claw',drone:'claw',zealot:'blade',probe:'blade',scv:'spark'},SPL={tank:[10,25,40],reaver:[20,40,60],firebat:[14,22,30]};const WB={guardian:2,devourer:2,bc:3,carrier:3,ghost:1,darktemplar:2,ultra:3,goliath:1,firebat:1,wraith:2,muta:1,scout:2,marine:1,vulture:2,tank:3,zergling:1,hydra:1,lurker:2,zealot:1,dragoon:2,reaver:5};const WK={scv:1,drone:1,probe:1},HALL={cc:1,hat:1,lair:1,hive:1,nex:1},GAS={ref:1,ext:1,asm:1};
const RACES=['terran','zerg','protoss'],RN={terran:'조선 수군',zerg:'외계 문어',protoss:'하늘나라'};
const RC={terran:{w:'scv',hall:'cc',sup:'dep',gas:'ref',bld:{c:'cc',s:'dep',r:'ref',b:'rax',e:'ebay',t:'turret',a:'aca',u:'bunk'},adv:{f:'fac',s:'starport',i:'sci',a:'armory'}},
 zerg:{w:'drone',hall:'hat',sup:'overlord',gas:'ext',bld:{h:'hat',c:'ccol',e:'ext',s:'pool',v:'evo',d:'den'},adv:{s:'spire',q:'qnest',u:'cavern',d:'mound'}},
 protoss:{w:'probe',hall:'nex',sup:'pyl',gas:'asm',bld:{n:'nex',p:'pyl',a:'asm',g:'gate',f:'forge',c:'cannon',y:'core'},adv:{r:'robo',s:'stargate',c:'citadel',f:'fleet',t:'arch',o:'obs',a:'tribunal'}}};
const TR={cc:[['s','scv']],rax:[['m','marine'],['c','medic'],['f','firebat'],['g','ghost']],starport:[['w','wraith'],['v','vessel'],['b','bc'],['d','dropship'],['y','valkyrie']],stargate:[['o','corsair'],['s','scout'],['c','carrier'],['a','arbiter']],fac:[['v','vulture'],['t','tank'],['g','goliath']],hat:[['d','drone'],['o','overlord'],['z','zergling'],['h','hydra'],['m','muta'],['u','ultra'],['f','defiler'],['q','queen'],['s','scourge']],nex:[['p','probe']],gate:[['z','zealot'],['d','dragoon'],['t','hightemplar'],['k','darktemplar']],robo:[['s','shuttle'],['v','reaver'],['o','observer']]};TR.icc=[['f','infested']];TR.lair=TR.hat;TR.hive=TR.hat;
const RS={aca:[['t','stim'],['r','rng']],pool:[['m','metab']],den:[['g','grv'],['l','lurk'],['m','spd']],core:[['s','sing'],['l','legs']],forge:[['w','gw'],['a','ga'],['s','sh']],ebay:[['w','gw'],['a','ga']],evo:[['w','gw'],['a','ga']]};
const UP={stim:{n:'막걸리 한 사발',m:100,g:100,t:50},rng:{n:'긴 총열',m:150,g:150,t:62.5},metab:{n:'빨판 체조',m:100,g:100,t:62.5},grv:{n:'진한 먹물',m:150,g:150,t:62.5},lurk:{n:'성게 변신',m:200,g:200,t:75,req:'lair'},spd:{n:'다리 스트레칭',m:150,g:150,t:63},gw:{n:'무기 벼리기',lv:1,m:100,g:100,c:[100,175,250],t:[168,188,208]},ga:{n:'갑옷 덧대기',lv:1,m:100,g:100,c:[100,175,250],t:[168,188,208]},sh:{n:'구름 보호막',lv:1,m:200,g:200,c:[200,300,400],t:[168,188,208]},sing:{n:'해태 포효',m:150,g:150,t:105},legs:{n:'날개옷 수선',m:150,g:150,t:84}};
S.icc={...S.cc,cap:0};
const NM={icc:'홀린 관아',comsat:'첨성대',infested:'홀린 군졸',dropship:'조운선',valkyrie:'신기전 비행선',mine:'비격진천뢰',shuttle:'구름 가마',queen:'해파리 여왕',scourge:'자폭 복어',brood:'새끼 문어',archon:'무지개 신장',darkarchon:'염라대왕',corsair:'까치',defiler:'해삼',mound:'해삼 밭',arbiter:'북두칠성',tribunal:'북두 제단',qnest:'해파리 온천',hive:'대왕 문어 단지',guardian:'대왕 소라',devourer:'우주 아귀',sci:'연구소',vessel:'혼천의',bc:'거북선',fleet:'용선 나루',carrier:'용선',ghost:'암행 저격수',hightemplar:'산신령',spore:'물총 산호',citadel:'신선각',obs:'천리안',observer:'천리안 부적',darktemplar:'저승사자',arch:'저승 서고',ultra:'대왕 문어',cavern:'대왕 동굴',goliath:'걷는 장승',turret:'봉수대',armory:'화약고',firebat:'화포병',wraith:'방패연',starport:'조선소',muta:'우주 가오리',spire:'산호 탑',scout:'학',stargate:'오작교',scv:'목수',marine:'조총수',cc:'관아',dep:'곳간',rax:'군영',ref:'불가마',aca:'서당',medic:'의녀',fac:'수레 공방',vulture:'파발마',tank:'화차',
 drone:'일문어',overlord:'풍선 해파리',zergling:'꼬마 문어',hydra:'먹물 오징어',lurker:'성게',hat:'문어 단지',lair:'큰 문어 단지',pool:'꼬마 수영장',ext:'빨대',den:'먹물 웅덩이',
 probe:'옥토끼',zealot:'선녀',dragoon:'해태',reaver:'맷돌',nex:'옥황상제 궁',pyl:'솟대',asm:'이슬 항아리',gate:'선녀탕',core:'천문당',robo:'맷돌 공방',min:'놋쇠',geo:'도깨비불',bunk:'초소',ebay:'대장간',evo:'진화 조개',ccol:'따개비',sunk:'촉수 말뚝',forge:'도깨비공방',cannon:'벼락 북'};
const DFS=[0,{n:'쉬움',def:0,tick:2.2,inc:.75,wcap:16,w0:22,wg:2,wmax:30,prod:2,exp:1,micro:0,tech:0,lv:0,sp:0},{n:'보통',def:2,tick:1,inc:1,wcap:32,w0:14,wg:3,wmax:40,prod:3,exp:2,micro:1,tech:1,lv:1,sp:0},
 {n:'어려움',def:3,tick:.6,inc:1.15,wcap:38,w0:11,wg:4,wmax:60,prod:4,exp:3,micro:1,tech:1,lv:2,sp:1},{n:'매우 어려움',def:4,tick:.4,inc:1.4,wcap:44,w0:8,wg:5,wmax:90,prod:5,exp:3,micro:1,tech:1,lv:3,sp:1}];
const jga=w=>w+((w.charCodeAt(w.length-1)-0xAC00)%28?'이':'가');
