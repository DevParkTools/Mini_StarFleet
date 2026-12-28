for(const n in GDATA){GI[n]=GDATA[n].map(src=>{const im=new Image();gxLeft++;im.onload=im.onerror=()=>{if(--gxLeft==0){gxOk=1;gxReady()}};im.src=src;return im})}
function gxReady(){for(const k in PC)delete PC[k];chunks.length=0;chunkN=0;if(curScr=='sRoom')renderRoom(0)}
