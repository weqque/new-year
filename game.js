'use strict'
const pages=story.flatMap(([month,name,items],ch)=>items.map(([mode,date,text],i)=>({mode,date,text,ch,month,i,count:items.length})))
const dialog=$('dialog'),play=$('#play'),reader=$('#reader')
let page=-1,start=0,last=-100,bookmark=0,sound=true
try{
  const key=localStorage.getItem('year26-scene')
  const legacy=Number(localStorage.getItem('year26'))||0
  const oldPage=legacy<24?legacy:Math.max(24,legacy-2)
  bookmark=key?pages.findIndex(p=>p.mode+'|'+p.date===key):oldPage+(oldPage>=38?1:0)
  if(key&&bookmark<0&&key.startsWith('draw|'))bookmark=pages.findIndex(p=>p.mode==='arrival')
}catch{}
if(!pages[bookmark])bookmark=0
function logo(){
  const g=$('#logo').getContext('2d')
  const glyphs=[[17,17,17,31,17,17,17],[14,17,17,31,17,17,17],[21,21,21,21,21,21,31],[],[31,16,16,16,16,16,16],[14,17,17,17,17,17,14],[14,10,10,10,10,31,17]]
  for(let layer=0;layer<3;layer++)glyphs.forEach((rows,i)=>rows.forEach((bits,y)=>{
    for(let j=0;j<5;j++)if(bits&(16>>j)){
      g.fillStyle=layer===0?'#16122e':layer===1?'#a95339':['#ffffff','#fffbe1','#fff1c5','#ffe6a4','#ffda86','#ffcc72','#ffbb64'][y]
      const x=14+24*i+4*j-(i>3?14:0)
      if(!layer)g.fillRect(x-1,y*4,6,9)
      else g.fillRect(x,y*4+(layer===1?4:1),4,4)
    }
  }))
}
logo()
const launch=$('#launch')
const portraitIndex=pages.length
let launchedAt=null
function go(n){
  showMixer(false)
  dialog.close()
  page=n<0||n>portraitIndex?-1:n
  const portrait=page===portraitIndex
  $('#stage').classList.toggle('portrait',portrait)
  launchedAt=null
  const p=pages[page]
  launch.hidden=p?.mode!=='fire'
  reader.hidden=page<0
  $('#home').hidden=page>=0
  if(p){
    bookmark=page
    try{localStorage.setItem('year26-scene',p.mode+'|'+p.date)}catch{}
    $('#chapter').textContent='☰　'+p.month+'　·　'+(p.i+1)+' / '+p.count
    $('article small').textContent=p.date
    $('article p').textContent=p.text
    $('#forward').setAttribute('aria-label',page===pages.length-1?'Семейный портрет':p.mode==='fire'?'Запустить салют':'Дальше')
  }else{
    play.textContent=bookmark?'Продолжить':'Начать'
    $('#restart').hidden=bookmark===0
  }
  start=performance.now()
  last=-100
  engine?.setScene(portrait?'last':p?.mode||'title')
}
function frame(now){
  if(now-last>=40){
    const mode=page===portraitIndex?'portrait':pages[page]?.mode||'title'
    const elapsed=launchedAt===null?null:Math.max(0,now-launchedAt)/1000
    scene(mode,Math.max(0,now-start)/1000,elapsed)
    last=now
  }
  requestAnimationFrame(frame)
}
function library(){
  Array.from($('#list').children).forEach((el,i)=>el.classList.toggle('current',i===pages[page]?.ch))
  showMixer(false)
  dialog.showModal()
}
story.forEach(([month,name],ch)=>{
  const btn=document.createElement('button'),tag=document.createElement('small')
  tag.textContent=month
  btn.append(tag,name)
  btn.onclick=()=>go(pages.findIndex(p=>p.ch===ch))
  $('#list').append(btn)
})
$('#library').onclick=library
$('#chapter').onclick=library
$('#backHome').onclick=()=>go(-1)
$('#close').onclick=()=>dialog.close()
play.onclick=()=>go(bookmark)
$('#restart').onclick=()=>go(0)
function advance(){
  if(!launch.hidden){
    launchedAt=performance.now()
    launch.hidden=true
    $('#forward').setAttribute('aria-label','Дальше')
    engine?.salute()
    return
  }
  go(page+1)
}
reader.onclick=e=>{
  const b=e.target.closest('button')
  if(b===$('#previous'))go(page-1)
  else if(b!==$('#chapter'))advance()
}
const mixer=$('#mixer'),musicLevel=$('#music'),effectsLevel=$('#effects')
let ac,engine
try{
  const prefs=JSON.parse(localStorage.getItem('year26-mix'))
  if(prefs){musicLevel.value=prefs.music;effectsLevel.value=prefs.effects;sound=prefs.sound!==false}
}catch{}
function syncAudio(){
  const m=+musicLevel.value,e=+effectsLevel.value
  $('#sound').textContent=sound?'♫':'×'
  $('#mute').textContent=sound?'Выключить звук':'Включить звук'
  engine?.levels(sound,m/100,e/100)
  try{localStorage.setItem('year26-mix',JSON.stringify({music:m,effects:e,sound}))}catch{}
}
function unlock(){
  if(!sound||!window.AudioContext)return
  if(!engine){
    ac=new AudioContext()
    engine=createSoundscape(ac)
    engine.setScene(page===portraitIndex?'last':pages[page]?.mode||'title')
    setInterval(engine.tick,100)
    syncAudio()
  }
  if(ac.state!=='running'&&!document.hidden)ac.resume().catch(()=>{})
}
function showMixer(open){
  mixer.hidden=!open
  $('#sound').setAttribute('aria-expanded',String(open))
}
syncAudio()
$('#sound').onclick=()=>showMixer(mixer.hidden)
$('#mute').onclick=()=>{sound=!sound;unlock();syncAudio()}
for(const input of [musicLevel,effectsLevel])input.oninput=()=>{sound=true;unlock();syncAudio()}
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('#mixer,#sound'))showMixer(false)
  unlock()
},true)
document.addEventListener('keydown',unlock,true)
document.addEventListener('visibilitychange',()=>{
  if(!ac)return
  if(document.hidden)ac.suspend().catch(()=>{})
  else unlock()
})
$('#full').textContent='⛶'
$('#full').onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  }catch{$('#full').title='Используйте полноэкранный режим браузера'}
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!mixer.hidden){showMixer(false);return}
  if(e.target.closest('#mixer'))return
  if(dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
  if(e.key==='Escape'&&page>=0)library()
  else if(['ArrowRight','ArrowLeft','Enter',' '].includes(e.key)){
    if(['Enter',' '].includes(e.key)&&e.target.closest('button')&&e.target.matches(':focus-visible'))return
    e.preventDefault()
    if(page>=0){
      if(e.key==='ArrowLeft')go(page-1)
      else advance()
    }
    else if(e.key!=='ArrowLeft')go(bookmark)
  }
})
document.addEventListener('click',e=>e.target.closest('button')?.blur())
go(-1)
requestAnimationFrame(frame)
// Autoplay policy may defer the first note until a click or a key press.
if(!document.hidden)unlock()
