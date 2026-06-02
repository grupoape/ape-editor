const frames={
 membro:{name:'Membro',note:'Moldura oficial',url:'https://i.ibb.co/MxtG856D/MEMBRO.png',mask:{x:540,y:540,r:246}},
 fundadora1:{name:'Fundadora 1',note:'Modelo 1',url:'https://i.ibb.co/W4h35QBp/Post-Instagram-Dia-das-Crian-as-Imagina-o-Foto-2.png',mask:{x:540,y:540,r:246}},
 lider:{name:'Líder',note:'Modelo liderança',url:'https://i.ibb.co/JR9zMXvv/l-DER.png',mask:{x:540,y:540,r:246}},
 diretor:{name:'Diretor',note:'Modelo diretoria',url:'diretor.jpg',mask:{x:540,y:540,r:246}},
 marketing:{name:'Marketing',note:'Modelo equipe',url:'https://i.ibb.co/HDKkq5Zp/marketing.png',mask:{x:540,y:540,r:246}},
 anv_diretor:{name:'Aniversário Diretor',note:'Borda de aniversário',url:'ANV_DIRETOR.png',mask:{x:539,y:578,r:236}},
 anv_fundadora:{name:'Aniversário Fundadora',note:'Borda de aniversário',url:'ANV_FUNDADORA.png',mask:{x:540,y:590,r:248}},
 anv_lider:{name:'Aniversário Líder',note:'Borda de aniversário',url:'ANV_LIDER.png',mask:{x:540,y:581,r:238}},
 anv_marketing:{name:'Aniversário Marketing',note:'Borda de aniversário',url:'ANV_MARKETING.png',mask:{x:537,y:574,r:233}},
 anv_membro:{name:'Aniversário Membro',note:'Borda de aniversário',url:'ANV_MEMBRO.png',mask:{x:540,y:580,r:241}}
};
const $=id=>document.getElementById(id); const canvas=$('canvas'), ctx=canvas.getContext('2d');
let current='membro', frameImg=null, frameClean=null, userImg=null;
let st={scale:1,x:0,y:0,rot:0}, dragging=false, start={};
function loadImg(src){return new Promise((res,rej)=>{const i=new Image(); const isRemote=/^https?:\/\//i.test(src); if(isRemote) i.crossOrigin='anonymous'; i.onload=()=>res(i); i.onerror=()=>rej(new Error('Falha ao carregar: '+src)); i.src=isRemote ? src+(src.includes('?')?'&':'?')+'v='+Date.now() : src;});}
function buildFrameList(){const list=$('frameList'); list.innerHTML=''; Object.entries(frames).forEach(([k,f])=>{const b=document.createElement('button');b.className='frame-card'+(k===current?' active':'');b.innerHTML=`<img class="thumb" src="${f.url}"><span><strong>${f.name}</strong><small>${f.note}</small></span>`;b.onclick=()=>selectFrame(k);list.appendChild(b);});}
async function selectFrame(k){current=k; buildFrameList(); $('status').textContent='Carregando moldura'; frameImg=await loadImg(frames[k].url); frameClean=makeCleanFrame(frameImg,frames[k].mask); render(); $('status').textContent=userImg?'Foto carregada':'Envie uma foto';}
function makeCleanFrame(img,mask){const c=document.createElement('canvas');c.width=1080;c.height=1080;const x=c.getContext('2d');x.drawImage(img,0,0,1080,1080); /* remove SOMENTE o miolo para o preto não tampar a foto */ x.save();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(mask.x,mask.y,mask.r,0,Math.PI*2);x.fill();x.restore();return c;}
function fitImage(){if(!userImg)return; const m=frames[current].mask; const base=Math.max((m.r*2)/userImg.width,(m.r*2)/userImg.height); st.scale=base*1.08; st.x=0; st.y=0; st.rot=0; sync(); render();}
function sync(){ $('scale').value=Math.round(st.scale*100);$('posX').value=Math.round(st.x);$('posY').value=Math.round(st.y);$('rot').value=Math.round(st.rot*180/Math.PI); $('scaleVal').textContent=Math.round(st.scale*100)+'%';$('xVal').textContent=Math.round(st.x);$('yVal').textContent=Math.round(st.y);$('rotVal').textContent=Math.round(st.rot*180/Math.PI)+'°';}
function render(){ctx.clearRect(0,0,1080,1080); ctx.fillStyle='#000';ctx.fillRect(0,0,1080,1080); const m=frames[current].mask;
 if(userImg){ctx.save();ctx.beginPath();ctx.arc(m.x,m.y,m.r,0,Math.PI*2);ctx.clip();ctx.translate(m.x+st.x,m.y+st.y);ctx.rotate(st.rot);const w=userImg.width*st.scale,h=userImg.height*st.scale;ctx.drawImage(userImg,-w/2,-h/2,w,h);ctx.restore();}
 if(frameClean)ctx.drawImage(frameClean,0,0,1080,1080);
}
function pos(evt){const r=canvas.getBoundingClientRect(); const t=evt.touches?evt.touches[0]:evt; return {x:(t.clientX-r.left)*1080/r.width,y:(t.clientY-r.top)*1080/r.height};}
canvas.addEventListener('pointerdown',e=>{if(!userImg)return; dragging=true; canvas.setPointerCapture(e.pointerId); const p=pos(e); start={px:p.x,py:p.y,x:st.x,y:st.y};});
canvas.addEventListener('pointermove',e=>{if(!dragging)return; const p=pos(e); st.x=start.x+(p.x-start.px); st.y=start.y+(p.y-start.py); sync(); render();});
canvas.addEventListener('pointerup',()=>dragging=false);
canvas.addEventListener('wheel',e=>{e.preventDefault(); if(!userImg)return; st.scale=Math.max(.3,Math.min(3,st.scale+(e.deltaY<0?.06:-.06))); sync(); render();},{passive:false});
$('imageUpload').addEventListener('change',e=>{const f=e.target.files[0]; if(!f)return; const r=new FileReader(); r.onload=ev=>{const i=new Image(); i.onload=()=>{userImg=i; fitImage(); $('status').textContent='Foto carregada';}; i.src=ev.target.result;}; r.readAsDataURL(f);});
['scale','posX','posY','rot'].forEach(id=>$(id).addEventListener('input',()=>{st.scale=+$('scale').value/100; st.x=+$('posX').value; st.y=+$('posY').value; st.rot=+$('rot').value*Math.PI/180; sync(); render();}));
$('fitBtn').onclick=fitImage; $('centerBtn').onclick=()=>{st.x=0;st.y=0;st.rot=0;sync();render();};
$('downloadBtn').onclick=()=>{render(); const a=document.createElement('a'); a.download=`APE-${frames[current].name.replaceAll(' ','-')}.jpg`; a.href=canvas.toDataURL('image/jpeg',0.95); a.click();};
function openApp(mode){document.body.classList.toggle('mobile',mode==='mobile');$('deviceScreen').classList.add('hidden');$('app').classList.remove('hidden');$('modeBadge').textContent=mode==='mobile'?'CELULAR':'PC'; setTimeout(()=>render(),50);}
$('pcMode').onclick=()=>openApp('pc'); $('mobileMode').onclick=()=>openApp('mobile'); $('changeDevice').onclick=()=>{$('app').classList.add('hidden');$('deviceScreen').classList.remove('hidden');};
buildFrameList(); selectFrame(current); sync();
