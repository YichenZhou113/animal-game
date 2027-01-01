/* sound: short clips through WebAudio, music through <audio> so an iPhone's mute switch does not kill it */
let ac=null,bus=null;const BUF={},SN=['aww','boom','buzzer','cheer','flip','gavel','rip','riserl','roar',...new Set(Object.values(VO).map(v=>'v_'+v))];
const EL=new Audio(),HU=new Audio(F('mus/hush.mp3'));HU.loop=true;let mKey='',mList=[],mAll=[],fadeT=0,huOn=false;
const wake=()=>{if(O.snd===0)return;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
try{if(!ac){ac=new(window.AudioContext||webkitAudioContext)();const c=ac.createDynamicsCompressor();c.threshold.value=-10;c.ratio.value=5;c.connect(ac.destination);bus=ac.createGain();bus.connect(c);
for(const k of SN)FB('snd/'+k+'.mp3').then(b=>new Promise((r,j)=>ac.decodeAudioData(b,r,j))).then(b=>BUF[k]=b).catch(()=>{})}
if(ac.state!=='running')ac.resume().catch(()=>{})}catch{}
if(!huOn){huOn=true;HU.play().catch(()=>huOn=false)}if(EL.paused&&mList.length)spin()};
['touchend','pointerup','click','keydown'].forEach(e=>addEventListener(e,wake,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden){EL.pause();HU.pause();huOn=false;ac?.suspend()}else if(ac&&O.snd!==0){ac.resume().catch(()=>{});spin()}});
const play=(k,v=1,at=0,r=1)=>{if(O.snd===0||!ac||!BUF[k])return;try{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=BUF[k];s.playbackRate.value=r;g.gain.value=v;s.connect(g);g.connect(bus);s.start(ac.currentTime+at)}catch{}};
const spin=()=>{if(O.snd!==1||!mList.length)return;clearInterval(fadeT);const u='mus/'+mList[0]+'.mp3';EL.volume=.8;if(EL.dataset.u!==u){EL.dataset.u=u;EL.src=F(u)}EL.play().catch(()=>{})};
/* tune(id, list): same id never restarts; list plays through once, then falls back to the quiet bed */
const tune=(id,l)=>{if(id===mKey)return;mKey=id;mList=l.slice();EL.dataset.u='';spin()};
EL.addEventListener('ended',()=>{mList.shift();if(!mList.length)mList=['lull'];EL.dataset.u='';spin()});
const stopMusic=()=>{let v=EL.volume;clearInterval(fadeT);fadeT=setInterval(()=>{v-=.1;if(v<=0){clearInterval(fadeT);EL.pause()}else EL.volume=v},40)};
const buzz=p=>{try{navigator.vibrate?.(p)}catch{}};
