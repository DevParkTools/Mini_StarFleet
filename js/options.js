{
let held=0;
const keep=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}};
$('bFs').onclick=()=>DPSettings.open();
DPSettings.setup({
theme:{bg:'#311f13',text:'#f7efdc',accent:'#ffcf4a',accentText:'#2a1a10',line:'#120a05',off:'#7a6245'},
rows:[
DPFx.row,
{tab:'sound',type:'toggle',label:'배경음',get:()=>!!mus,set:v=>{mus=v?1:0;bgVol();keep('mscb',mus)}},
{tab:'sound',type:'toggle',label:'소리 끄기',get:()=>!!mute,set:v=>{mute=v?1:0;bgVol();keep('mscm',mute)}},
{tab:'game',type:'button',label:'조작 도움말',text:'보기',close:true,when:()=>!started,run:()=>showScr('sHelp')}
],
onOpen(){held=started&&!over&&!paused&&!Duel.on;if(held)paused=1},
onClose(){if(held)paused=0;held=0}
});
}
