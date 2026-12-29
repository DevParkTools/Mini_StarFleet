const VTIME=900;
let vGo=null;
const vPick=r=>r=='random'?RACES[Math.random()*3|0]:r;
const vScore=t=>ST[t]?ST[t].kl+ST[t].bk*3:0;
function vLaunch(map,races,d){vGo=[map,races];const m0=cfg.m;cfg.m=map;CM=null;ldBusy=0;launch(races.map((r,i)=>({r,d,tt:i,c:i})),[0,1],false);cfg.m=m0}
function vTick(){const s=Math.max(0,Math.ceil(VTIME-gt)),r=s%60;Duel.set('나 '+vScore(ME),(Duel.ai?'AI ':'상대 ')+vScore(1-ME),(s/60|0)+':'+(r<10?'0':'')+r)}
function vJudge(b0,b1){if(b0&&b1&&gt<VTIME)return;over=1;const a=vScore(ME),b=vScore(1-ME),w=b0!=b1?!!b0:a==b?null:a>b;if(w!==null)jingle(w);Duel.decide(w)}
const vHi=()=>Duel.send({r:nRace});
function vMenu(){const maps=MAPS.filter(m=>MSTART[m.id]&&MSTART[m.id].length>1);nMap=maps[0].id;
 $('nMap').innerHTML=maps.map(m=>'<option value="'+m.id+'">'+m.nm+'</option>').join('');$('nMap').onchange=e=>{nMap=e.target.value};
 $('nRace').innerHTML=[...RACES,'random'].map(r=>'<button class="ht'+(r==nRace?' on':'')+'" data-r="'+r+'">'+(RLN[r]||'무작위')+'</button>').join('');
 $('nRace').onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;nRace=b.dataset.r;for(const x of $('nRace').children)x.classList.toggle('on',x===b)};
 $('bNet').onclick=()=>showScr('sNet');$('nBack').onclick=()=>showScr('sMain');$('nGo').onclick=()=>Duel.mp.open()}
Duel.setup({game:'Mini_StarFleet',title:'조선 우주 수군 1:1',desc:'상대 건물을 모두 부수면 이깁니다. 15분이 지나면 더 많이 처치한 쪽이 이깁니다.',top:44,topTall:44,
 theme:{accent:'#e8c84a',accentInk:'#241509',bg:'#141a44',ink:'#f7f2e5',line:'#b59a6c'},
 prepare(m){netEnd();started=0;over=0;vGo=null;$('msg').style.display='none';$('sh2').style.display='none';document.body.classList.add('net');Duel.set('나 0',m.mode==='ai'?'AI 0':'상대 0','15:00');
  if(m.mode==='ai')vLaunch(nMap,[vPick(nRace),vPick('random')],m.level+1);else if(!m.host)vHi()},
 start(m){if(NET)NET.last=performance.now();if(m.mode!=='ai'&&!m.host&&!vGo)vHi()},
 data(d,m){if(Array.isArray(d))return netData(d);
  if(m.host&&(RACES.includes(d.r)||d.r==='random')){if(!vGo){netStart(0,1+m.seed%2147483000);vLaunch(nMap,[vPick(nRace),vPick(d.r)],2)}Duel.send({m:vGo[0],rs:vGo[1]})}
  else if(!m.host&&!vGo&&MSTART[d.m]&&Array.isArray(d.rs)&&d.rs.length===2&&d.rs.every(r=>RACES.includes(r))){netStart(1,1+m.seed%2147483000);vLaunch(d.m,d.rs,2)}},
 end(){},
 exit(){document.body.classList.remove('net');goMenu()}});
vMenu();
