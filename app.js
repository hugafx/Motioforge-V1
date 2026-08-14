const $=s=>document.querySelector(s);
const state={tool:'select',zoom:1,layers:['Character','Background'],assets:['Hero Character','Room Background','Prop Pack'],audio:['Dialogue.wav','Music.mp3','SFX'],scenes:1,playing:false};

const canvas=$('#stage'),ctx=canvas.getContext('2d');
function drawBase(){
 ctx.fillStyle='#f2f4f7';ctx.fillRect(0,0,1280,720);
 ctx.fillStyle='#d9dde4';ctx.fillRect(0,540,1280,180);
 ctx.fillStyle='#b8bec9';ctx.fillRect(120,180,260,360);
 ctx.fillStyle='#fff';ctx.fillRect(155,215,190,145);
 ctx.fillStyle='#8f96a4';ctx.fillRect(500,300,280,240);
 ctx.fillStyle='#6f7683';ctx.beginPath();ctx.arc(640,220,80,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(610,215,10,0,Math.PI*2);ctx.arc(670,215,10,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.beginPath();ctx.arc(640,240,45,0,Math.PI);ctx.stroke();
 ctx.fillStyle='#111827';ctx.font='bold 28px system-ui';ctx.fillText('SCENE 01',52,65);
}
drawBase();

function renderPanel(tab='layers'){
 const content=$('#panelContent');
 const list=tab==='layers'?state.layers:tab==='assets'?state.assets:state.audio;
 content.innerHTML='<div class="content">'+list.map((x,i)=>`<div class="row"><span>${tab==='layers'?'◈':tab==='assets'?'◇':'♫'}</span>${x}<span class="badge">${i===0?'Active':''}</span></div>`).join('')+
 `<button class="primary wide" id="panelAdd">＋ Add ${tab==='layers'?'Layer':tab==='assets'?'Asset':'Audio'}</button></div>`;
 $('#panelAdd').onclick=()=>{list.push(tab==='layers'?`Layer ${list.length+1}`:tab==='assets'?`New Asset ${list.length+1}`:`Track ${list.length+1}`);renderPanel(tab);renderTracks()};
}
function renderTracks(){
 $('#trackLabels').innerHTML=state.layers.map(x=>`<div class="track-label">${x}</div>`).join('');
 $('#tracks').innerHTML=state.layers.map((x,i)=>`<div class="track">${i<2?'<span class="key" style="left:'+(70+i*90)+'px"></span><span class="key" style="left:'+(300+i*55)+'px"></span>':''}</div>`).join('');
}
renderPanel();renderTracks();

document.querySelectorAll('.tool').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tool').forEach(x=>x.classList.remove('active'));b.classList.add('active');state.tool=b.dataset.tool;$('#hint').textContent=state.tool==='draw'?'Tap Draw, then drag on the canvas':state.tool==='audio'?'Voice mode: add dialogue for automatic lip-sync':'Tool: '+state.tool});

document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderPanel(b.dataset.tab)});

$('#zoomIn').onclick=()=>{state.zoom=Math.min(2,state.zoom+.1);$('#zoom').textContent=Math.round(state.zoom*100)+'%'};
$('#zoomOut').onclick=()=>{state.zoom=Math.max(.5,state.zoom-.1);$('#zoom').textContent=Math.round(state.zoom*100)+'%'};
$('#addLayer').onclick=()=>{state.layers.push('Layer '+(state.layers.length+1));renderPanel();renderTracks()};
$('#addKey').onclick=()=>alert('Keyframe added to the selected layer.');
$('#addScene').onclick=()=>{state.scenes++;alert('Scene '+String(state.scenes).padStart(2,'0')+' created.')};

let drawing=false,last=null;
canvas.addEventListener('pointerdown',e=>{if(state.tool!=='draw')return;drawing=true;last=pos(e);canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!drawing)return;let p=pos(e);ctx.strokeStyle='#20242d';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p});
canvas.addEventListener('pointerup',()=>drawing=false);
function pos(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}}

$('#save').onclick=()=>{localStorage.setItem('motionforge',JSON.stringify(state));flash('Project saved on this device.')};
$('#play').onclick=()=>{state.playing=!state.playing;$('#play').textContent=state.playing?'⏸ Pause':'▶ Play';if(state.playing) animate()};
function animate(){if(!state.playing)return;requestAnimationFrame(animate);}

$('#export').onclick=()=>{ $('#modalTitle').textContent='Export Studio';$('#modalText').textContent='Your production is ready for the export pipeline. In the Android build this screen will offer MP4, GIF, PNG sequence and project backup.';$('#modal').classList.remove('hidden')};
$('#closeModal').onclick=()=>$('#modal').classList.add('hidden');
$('#back').onclick=()=>alert('Project dashboard');
function flash(msg){const old=$('#save').textContent;$('#save').textContent='✓ Saved';setTimeout(()=>$('#save').textContent=old,1200)}
const saved=localStorage.getItem('motionforge');if(saved)Object.assign(state,JSON.parse(saved));
