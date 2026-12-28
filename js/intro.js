(()=>{
const el=document.getElementById('dpHook');
if(/[?&]nohook/.test(location.search)){el.remove();return;}
let done=false;
const close=()=>{if(done)return;done=true;el.classList.add('off');setTimeout(()=>{el.remove();removeEventListener('keydown',key,true);},260);};
const key=e=>{e.stopImmediatePropagation();e.preventDefault();close();};
addEventListener('keydown',key,true);
['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click'].forEach(v=>el.addEventListener(v,e=>{e.stopPropagation();if(v==='click'||v==='touchend'){e.preventDefault();close();}},{passive:false}));
setTimeout(close,2600);
})();
