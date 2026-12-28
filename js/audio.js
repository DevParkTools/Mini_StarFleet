let AC,MG,NB,sT={},mute=0,shk=0;
function aud(){if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();const cp=AC.createDynamicsCompressor();MG=AC.createGain();MG.gain.value=.9;MG.connect(cp);cp.connect(AC.destination);const n=AC.sampleRate|0;NB=AC.createBuffer(1,n,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}if(AC.state=='suspended')AC.resume()}
function snd(f,d,ty='square',v=.05,f2,dl=0){if(QUIET||mute||sAct>18)return;try{aud();sAct++;const t=AC.currentTime+dl,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.onended=()=>{sAct--};o.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.02)}catch(e){}}
function nz(d,v,lo,hi,dl=0){if(QUIET||mute||sAct>18)return;try{aud();sAct++;const t=AC.currentTime+dl,s=AC.createBufferSource(),g=AC.createGain(),hp=AC.createBiquadFilter(),lp=AC.createBiquadFilter();s.buffer=NB;s.loop=true;hp.type='highpass';hp.frequency.value=lo;lp.type='lowpass';lp.frequency.setValueAtTime(hi,t);lp.frequency.exponentialRampToValueAtTime(Math.max(lo*1.2,200),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.onended=()=>{sAct--};s.connect(hp);hp.connect(lp);lp.connect(g);g.connect(MG);s.start(t,Math.random()*.5);s.stop(t+d+.02)}catch(e){}}
const svol=(x,y)=>{const dx=(x-cam.x-CW/2)/CW,dy=(y-cam.y-CH/2)/CH;return Math.max(.25,1-Math.hypot(dx,dy)*1.2)};
const inView=(x,y)=>x>=cam.x&&y>=cam.y&&x<=cam.x+CW&&y<=cam.y+CH;
function sfx(k,x,y){if(!inView(x,y))return;const n=Date.now();if(n-(sT[k]||0)<70)return;sT[k]=n;fightT=n;const v=svol(x,y);
 if(k=='marine'){nz(.07,.5*v,1200,6000);snd(900,.05,'square',.03*v,300)}
 else if(k=='hydra'){snd(500,.1,'sawtooth',.04*v,220);nz(.08,.2*v,800,3000)}
 else if(k=='vulture'){nz(.12,.35*v,300,2500);snd(260,.12,'sawtooth',.04*v,90)}
 else if(k=='tank'){nz(.35,.9*v,60,1200);snd(90,.35,'sine',.25*v,38);shk=Math.max(shk,2)}
 else if(k=='dragoon'){snd(1400,.15,'sawtooth',.04*v,300);snd(700,.12,'sine',.05*v,200)}
 else if(k=='reaver'){snd(120,.4,'sawtooth',.08*v,60);nz(.3,.5*v,100,900)}
 else if(k=='cannon'){snd(1000,.15,'square',.04*v,200);nz(.08,.3*v,600,3000)}
 else if(k=='zealot'||k=='probe'){snd(1800,.08,'triangle',.05*v,900);nz(.05,.25*v,2000,8000)}
 else if(k=='zergling'||k=='drone'){nz(.07,.35*v,1500,7000)}
 else if(k=='scv'){nz(.05,.25*v,3000,9000);snd(2000,.04,'square',.02*v)}
 else if(k=='lurker'){nz(.15,.5*v,200,2500);snd(180,.15,'sawtooth',.05*v,70)}
 else{nz(.05,.3*v,800,5000)}}
function boom(x,y,big,r){if(!inView(x,y))return;const n=Date.now();if(n-(sT.boom||0)<(big?0:60))return;sT.boom=n;fightT=n;const v=svol(x,y);
 if(r=='zerg'){if(big){nz(1.2,v,60,1200);snd(60,1,'sine',.3*v,25);nz(.6,.4*v,200,2500,.05);snd(220,.5,'sawtooth',.05*v,60,.1);shk=Math.max(shk,6)}else{nz(.4,.5*v,100,1400);snd(140,.3,'sine',.14*v,50);snd(320,.2,'sawtooth',.03*v,110,.04);shk=Math.max(shk,1.5)}return}
 if(r=='protoss'){if(big){snd(900,.7,'sine',.14*v,50);snd(2800,.5,'triangle',.05*v,500,.05);nz(.9,.5*v,300,8000);snd(60,.8,'sine',.35*v,25,.15);shk=Math.max(shk,8)}else{snd(2400,.3,'sine',.05*v,600);snd(3200,.25,'triangle',.03*v,900,.04);nz(.4,.3*v,2000,9000);snd(90,.4,'sine',.15*v,35,.05);shk=Math.max(shk,2)}return}
 if(big){nz(1.1,v,40,900);snd(70,.9,'sine',.35*v,28);nz(.5,.5*v,400,5000,.05);shk=Math.max(shk,9)}
 else{nz(.35,.55*v,150,3500);snd(180,.25,'sine',.15*v,60);snd(1200,.05,'square',.03*v,400);shk=Math.max(shk,2.5)}}
const chime=()=>{snd(880,.15,'sine',.07);snd(1320,.2,'sine',.06,undefined,.09)};
const alarm=()=>uis('alm');
function jingle(win){bgStop();const nt=win?[523,659,784,1047]:[392,330,262,196];nt.forEach((f,i)=>snd(f,.35,win?'triangle':'sawtooth',.08,undefined,i*.18))}
const flash=t=>{if(QUIET)return;fs=t;ft=1.6;uis('err')};
let bgB,bgD,bgW,bgR='',bgT=0,bgS=0,bgI=null,mus=1,fightT=0,uiT={};
const SM=(f,n)=>f*Math.pow(2,n/12),rnd=Math.random,fighting=()=>Date.now()-fightT<7000;
function bgInit(){if(bgB)return;bgB=AC.createGain();bgB.gain.value=mute||!mus?0:.5;bgB.connect(MG);bgD=AC.createDelay(1);bgD.delayTime.value=.36;const fb=AC.createGain(),lp=AC.createBiquadFilter(),wet=AC.createGain();fb.gain.value=.45;lp.type='lowpass';lp.frequency.value=2400;wet.gain.value=.55;bgW=AC.createGain();bgW.gain.value=1;bgW.connect(bgD);bgD.connect(lp);lp.connect(fb);fb.connect(bgD);lp.connect(wet);wet.connect(bgB)}
function bgVol(){if(!bgB)return;const t=AC.currentTime;bgB.gain.cancelScheduledValues(t);bgB.gain.setTargetAtTime(mute||!mus?0:.5,t,.15)}
function tn(t,f,d,o){o=o||{};const g=AC.createGain(),os=AC.createOscillator(),a=o.a||.01,v=o.v||.1;let n=os;os.type=o.ty||'sine';
 if(o.sl){os.frequency.setValueAtTime(f*o.sl,t);os.frequency.exponentialRampToValueAtTime(f,t+(o.st||.12))}else{os.frequency.setValueAtTime(f,t);if(o.f2)os.frequency.exponentialRampToValueAtTime(o.f2,t+d)}
 if(o.vib){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=o.vr||5;lg.gain.value=o.vib;l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+d+.1)}
 if(o.lp){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;fl.Q.value=o.q||.7;os.connect(fl);n=fl}
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);
 if(o.pad){g.gain.setValueAtTime(v,t+d*.5);g.gain.linearRampToValueAtTime(.0001,t+d)}else g.gain.exponentialRampToValueAtTime(.0001,t+d);
 n.connect(g);g.connect(bgB);if(o.w){const s=AC.createGain();s.gain.value=o.w;g.connect(s);s.connect(bgW)}os.start(t);os.stop(t+d+.05)}
function nb(t,d,v,lo,hi,o){o=o||{};const s=AC.createBufferSource(),g=AC.createGain(),hp=AC.createBiquadFilter(),lp=AC.createBiquadFilter();s.buffer=NB;s.loop=true;hp.type='highpass';hp.frequency.value=lo;lp.type='lowpass';lp.frequency.setValueAtTime(hi,t);lp.frequency.exponentialRampToValueAtTime(Math.max(lo*1.3,200),t+d);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.004));if(o.pad){g.gain.setValueAtTime(v,t+d*.4);g.gain.linearRampToValueAtTime(.0001,t+d)}else g.gain.exponentialRampToValueAtTime(.0001,t+d);
 s.connect(hp);hp.connect(lp);lp.connect(g);g.connect(bgB);if(o.w){const w=AC.createGain();w.gain.value=o.w;g.connect(w);w.connect(bgW)}s.start(t,rnd()*.5);s.stop(t+d+.05)}
const TCH_=[[0,3,7,12],[0,3,7,12],[0,4,7,12],[0,4,7,12],[0,3,7,12],[0,3,7,12],[0,4,7,12],[0,4,7,12]],TPR=[0,0,-4,-2,0,5,-4,7],TLD=[[7,10,12,10],[5,7,3,5],[3,5,7,5],[0,3,5,3],[7,12,10,7],[5,3,5,7],[3,7,5,3],[0,5,3,0]],TLS=[0,6,10,13],TLN=[.5,.4,.9,.5];
function bgTer(t,bar,st){const r=TPR[bar%8],ch=TCH_[bar%8],A=110,fi=fighting(),b2=bar%2==0;
 if(st==0)tn(t,SM(A,r),.7,{ty:'triangle',v:.22,lp:520});if(st==10)tn(t,SM(A,r+7),.4,{ty:'triangle',v:.16,lp:520});if(fi&&st==6)tn(t,SM(A,r),.3,{ty:'triangle',v:.14,lp:520});
 const ai=[0,3,6,8,11,14].indexOf(st);if(ai>=0){const i=[0,2,3,2,1,2][ai],f=SM(A*2,r+ch[i]);tn(t,f,.6,{ty:'sawtooth',v:.05,lp:1900,q:2,w:.25});tn(t,f*1.004,.5,{ty:'triangle',v:.05})}
 const li=TLS.indexOf(st);if(b2&&li>=0)tn(t,SM(440,TLD[(bar>>1)%8][li]),TLN[li]+.5,{ty:'sawtooth',v:.04,lp:2600,sl:.94,vib:4,vr:5.5,a:.03,w:.5});
 if(st==0||st==8||(fi&&(st==10||st==14)))tn(t,150,.22,{f2:42,v:fi?.5:.34});
 if(st==4||st==12){if(fi||bar%2==1){nb(t,.16,.2,1200,7000);tn(t,230,.1,{ty:'triangle',v:.1,f2:140})}}
 if(st%2==0&&(fi||st%4==0))nb(t,.04,fi?.06:.03,6000,12000);
 if(fi&&st==15)nb(t,.1,.12,1500,7000)}
function bgZer(t,bar,st){const rs=[0,1,-1,-2][(bar>>1)%4],R0=SM(55,rs),fi=fighting();
 if(st==0&&bar%2==0){tn(t,R0,9,{ty:'sawtooth',v:.1,lp:190,a:2.6,pad:1});tn(t,R0*1.007,9,{ty:'sawtooth',v:.08,lp:170,a:2.6,pad:1});tn(t,R0*.5,9,{v:.2,a:2,pad:1});
  tn(t,SM(R0*4,0),9,{ty:'triangle',v:.03,lp:800,a:3,pad:1,w:.4});tn(t,SM(R0*4,1),9,{ty:'triangle',v:.028,lp:800,a:3.4,pad:1,w:.4});tn(t,SM(R0*4,6),9,{ty:'sine',v:.022,a:4,pad:1,w:.4,vib:2,vr:.3})}
 if(st==0||st==3||(fi&&(st==8||st==11)))tn(t,st==3||st==11?80:95,.3,{f2:36,v:st==3||st==11?.22:.38});
 if(rnd()<(fi?.1:.045))nb(t,.04,.05,3000,9000,{w:.2});
 if(st%4==2&&rnd()<(fi?.05:.02))tn(t,600+rnd()*500,1.6,{v:.022,f2:150+rnd()*120,a:.3,vib:14,vr:7,w:.6});
 if(st==8&&bar%4==1)nb(t,2.4,.07,300,1800,{a:.8,pad:1});
 if(st==0&&bar%4==3)tn(t,SM(R0,12),2.4,{ty:'sawtooth',v:.03,lp:400,f2:SM(R0,10),a:.5,pad:1,vib:6,vr:3});
 if(fi&&st%8==0){tn(t,70,.8,{ty:'sawtooth',v:.1,lp:260,f2:48,vib:8,vr:11});nb(t,.5,.1,100,800)}
 if(fi&&st%4==0)tn(t,55,.25,{f2:30,v:.3})}
const PCH=[[0,4,7,11],[0,3,7,10],[0,4,7,11],[0,4,7,11]],PRT=[0,-3,5,7],PPN=[0,2,4,7,9,12,14,16];
function bgPro(t,bar,st){const ci=(bar>>1)%4,r=PRT[ci],ch=PCH[ci],D=146.83,fi=fighting();
 if(st==0&&bar%2==0){for(let i=0;i<4;i++){const f=SM(D,r+ch[i]);tn(t,f,8,{v:.034,a:2.2,pad:1,lp:1500,w:.35});tn(t,f*1.005,8,{ty:'triangle',v:.02,a:2.6,pad:1,lp:1200})}
  tn(t,SM(D,r-12),8,{v:.14,a:1.5,pad:1});tn(t,SM(D*2,r+ch[(bar>>1)%4]+12),7,{v:.03,a:1.8,pad:1,vib:3,vr:5.5,w:.5});
  tn(t,100,.9,{f2:55,v:.22});nb(t,.25,.08,300,2500)}
 if(st%2==0&&rnd()<.62){const f=SM(587.33,PPN[(st*3+bar*5+(rnd()<.3?1:0))%8]);tn(t,f,1.8,{v:.045,a:.005,w:.9});tn(t,f*2.76,.35,{v:.01,a:.003})}
 if(st==8&&bar%4==2)tn(t,SM(D*4,r+ch[2]),3,{ty:'triangle',v:.03,a:1.2,pad:1,lp:2000,vib:4,vr:5,w:.7});
 if(fi&&st%4==0){tn(t,85,.4,{f2:45,v:.26});if(st%8==4)nb(t,.14,.1,1200,6000)}
 if(fi&&st==0)tn(t,SM(D*2,r),4,{ty:'sawtooth',v:.025,lp:900,f2:SM(D*4,r),a:1.5,pad:1,w:.5})}
const MCH=[[0,3,7,12],[-4,0,3,7],[3,7,10,14],[-2,2,5,9]],MLD=[[7,10,12,10,7,5,7,3],[5,7,8,7,5,3,5,0],[10,12,14,12,10,7,10,7],[9,7,5,7,9,5,2,5]];
function bgMen(t,bar,st){const ci=(bar>>1)%4,ch=MCH[ci],A=110;
 if(st==0&&bar%2==0){for(let i=0;i<4;i++){const f=SM(A*2,ch[i]);tn(t,f,6.6,{ty:'sawtooth',v:.028,a:2,pad:1,lp:1200,w:.4});tn(t,f*1.004,6.6,{ty:'triangle',v:.022,a:2.4,pad:1,lp:1000})}tn(t,SM(A,ch[0]-12),6.6,{v:.16,a:1.2,pad:1});tn(t,90,.7,{f2:40,v:.2})}
 if(st==8&&bar%2==0)tn(t,90,.5,{f2:40,v:.12});
 if(st%2==0){const f=SM(A*4,ch[[0,1,2,3,2,1,3,2][(st>>1)%8]]);tn(t,f,.9,{ty:'triangle',v:.04,w:.6})}
 if(st%4==0&&bar%2==1){const f=SM(A*4,MLD[(bar>>1)%4][(st>>2)+(bar%4>1?4:0)]-(bar%4>1?0:0));tn(t,f,1.4,{ty:'sawtooth',v:.03,lp:2400,a:.03,vib:3,vr:5,w:.6})}
 if(st==4||st==12)nb(t,.05,.02,6000,12000)}
const BGS={terran:[bgTer,90],zerg:[bgZer,56],protoss:[bgPro,70],menu:[bgMen,72]};
function bgPump(){if(!AC||!bgR||!bgB)return;const n=AC.currentTime;if(bgT<n)bgT=n+.05;if(mute||!mus){bgT=n+.05;return}const [fn,bpm]=BGS[bgR],sp=60/bpm/4;try{while(bgT<n+.45){fn(bgT,bgS>>4,bgS&15);bgS++;bgT+=sp}}catch(e){}}
function bgStart(r){try{aud();bgInit();bgR=r;bgS=0;bgT=AC.currentTime+.2;bgVol();if(!bgI)bgI=setInterval(bgPump,100)}catch(e){}}
function bgStop(){bgR='';if(bgB){const t=AC.currentTime;bgB.gain.cancelScheduledValues(t);bgB.gain.setTargetAtTime(0,t,.6)}}
const UIF={
terran:{sel:()=>{nz(.03,.2,2500,9000);snd(1400,.03,'square',.03)},ack:()=>{snd(1100,.03,'square',.03);snd(1500,.03,'square',.03,undefined,.06);nz(.1,.1,2000,8000)},
 bld:()=>{nz(.4,.25,3000,9000);snd(2000,.05,'square',.03);snd(1600,.05,'square',.03,undefined,.12);snd(140,.3,'sawtooth',.05,90)},
 done:()=>{snd(300,.2,'square',.05,150);nz(.3,.3,800,5000);snd(880,.12,'sine',.07,undefined,.15);snd(1320,.18,'sine',.06,undefined,.25)},
 rdy:()=>{snd(1000,.06,'square',.04);snd(1000,.06,'square',.04,undefined,.1);snd(1500,.1,'square',.03,undefined,.2)},
 upg:()=>{[660,880,1100].forEach((f,i)=>snd(f,.12,'square',.04,undefined,i*.09))},
 att:()=>{snd(520,.15,'square',.06);snd(520,.15,'square',.06,undefined,.22)},
 alm:()=>{snd(520,.18,'square',.07);snd(520,.18,'square',.07,undefined,.25);snd(390,.3,'square',.06,undefined,.5)},
 err:()=>{snd(180,.18,'sawtooth',.06,120);snd(150,.18,'sawtooth',.05,100,.12)}},
zerg:{sel:()=>{snd(220,.12,'sine',.07,140);nz(.1,.12,300,1500)},ack:()=>{snd(110,.14,'sawtooth',.05,70);nz(.12,.15,200,1200);snd(90,.1,'sawtooth',.03,60,.1)},
 bld:()=>{nz(.5,.3,150,1200);snd(130,.4,'sine',.12,60);snd(260,.3,'sawtooth',.03,110,.1)},
 done:()=>{snd(150,.3,'sine',.12,60);nz(.35,.3,200,1500);snd(300,.2,'sawtooth',.03,120,.08);snd(80,.5,'sine',.15,40,.1)},
 rdy:()=>{snd(260,.12,'sine',.1,110);nz(.08,.2,500,3000);snd(180,.18,'sine',.08,90,.08)},
 upg:()=>{snd(200,.5,'sawtooth',.04,500);nz(.5,.12,300,2000);snd(100,.4,'sine',.1,160,.2)},
 att:()=>{snd(90,.5,'sawtooth',.1,45);nz(.4,.15,100,900);snd(70,.4,'sawtooth',.06,40,.25)},
 alm:()=>{snd(80,.7,'sawtooth',.1,40);snd(120,.6,'sawtooth',.06,60,.3);nz(.9,.15,100,800)},
 err:()=>{snd(120,.2,'sawtooth',.06,70);nz(.15,.15,200,1500)}},
protoss:{sel:()=>{snd(1500,.12,'sine',.05,1800);snd(2250,.15,'sine',.03,undefined,.02)},ack:()=>{snd(700,.15,'triangle',.05,1100);snd(1400,.1,'sine',.025,1800,.05)},
 bld:()=>{snd(300,.5,'sine',.07,1500);snd(2400,.3,'sine',.03,3200,.1);nz(.4,.08,3000,9000)},
 done:()=>{snd(300,.5,'sine',.08,1200);snd(1800,.4,'sine',.05,2400,.1);snd(880,.3,'sine',.05,undefined,.2);snd(1320,.4,'sine',.05,undefined,.3);snd(1760,.5,'sine',.04,undefined,.4)},
 rdy:()=>{snd(600,.25,'sine',.06,1600);snd(2400,.1,'sine',.02,undefined,.1);snd(1200,.3,'triangle',.03,2000,.05)},
 upg:()=>{[523,659,784,1047,1319].forEach((f,i)=>snd(f,.35,'sine',.05,undefined,i*.07))},
 att:()=>{snd(440,.6,'sine',.08,330);snd(660,.6,'sine',.05,495);snd(220,.6,'triangle',.05,165)},
 alm:()=>{snd(440,.5,'sine',.08,330);snd(660,.5,'sine',.06,495,.4);snd(880,.7,'sine',.05,660,.8)},
 err:()=>{snd(330,.2,'sine',.06,220);snd(250,.25,'triangle',.04,180,.1)}}};
function uis(e){if(QUIET)return;const n=Date.now();if(n-(uiT[e]||0)<(e=='ack'||e=='sel'?120:60))return;uiT[e]=n;try{aud();UIF[race[ME]][e]()}catch(x){}}
