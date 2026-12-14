// Reusable noise source and envelopes, no recorded audio.
let ac,bus,timer,noise
function ambience(mode){
  clearInterval(timer)
  if(bus){
    const old=bus
    old.gain.setTargetAtTime(0,ac.currentTime,.055)
    setTimeout(()=>{old.sources.forEach(s=>s.stop());old.disconnect()},400)
    bus=null
  }
  if(!mode||!window.AudioContext)return
  if(!ac){
    ac=new AudioContext()
    noise=ac.createBuffer(1,ac.sampleRate*5,ac.sampleRate)
    const a=noise.getChannelData(0)
    for(let i=0;i<a.length;i++)a[i]=2*Math.random()-1
  }
  ac.resume()
  bus=ac.createGain()
  bus.sources=[]
  bus.connect(ac.destination)
  bus.gain.value=0
  bus.gain.setTargetAtTime(.32,ac.currentTime,.2)
  function voice(hz,amp,duration=0,end=hz,kind='sine',delay=0){
    const src=kind==='noise'?ac.createBufferSource():ac.createOscillator()
    const gain=ac.createGain(),now=ac.currentTime+delay
    let freq
    if(kind==='noise'){
      src.buffer=noise;src.loop=true
      const filter=ac.createBiquadFilter()
      filter.type='lowpass';freq=filter.frequency
      src.connect(filter).connect(gain)
    }else{
      src.type=kind;freq=src.frequency;src.connect(gain)
    }
    freq.setValueAtTime(hz,now)
    gain.connect(bus)
    gain.gain.value=amp
    if(duration){
      gain.gain.setValueAtTime(.0001,now)
      gain.gain.linearRampToValueAtTime(amp,now+duration*.13)
      gain.gain.exponentialRampToValueAtTime(.0001,now+duration)
      freq.exponentialRampToValueAtTime(end,now+duration)
    }else bus.sources.push(src)
    src.start(now)
    if(duration)src.stop(now+duration+.01)
    return gain
  }
  const sea=['beach','ride','wheel','cable'].includes(mode)
  const rain=['rain','wall'].includes(mode)
  const motor=['ride','plane','train','race','trail','kolyvan','rescue','stuck','cab','pencil'].includes(mode)
  const music=['sing','karaoke','feast','musicTV','last'].includes(mode)
  const bed=voice(rain?4800:sea?1100:motor?320:480,rain?.12:sea?.35:.14,0,0,'noise')
  const lfo=ac.createOscillator(),depth=ac.createGain()
  lfo.frequency.value=sea?.17:.28;depth.gain.value=sea?.22:.045
  lfo.connect(depth).connect(bed.gain);lfo.start();bus.sources.push(lfo)
  if(motor)voice(mode==='pencil'?190:64,.043,0,0,'triangle')
  let i=0
  function tick(){
    if(music){
      const f=[392,494,587,740,659,587,494,440,370,440,587,659,587,494,440,294][i%16]
      voice(f,.065,1.35)
      if(i%4===0)voice(f/4,.085,2.4)
    }
    if(['cats','kittens'].includes(mode))voice(32,.16,.29,28,'triangle')
    if(mode==='fire'&&i%2===1){voice(117,.38,1.1,36);voice(890,.65,.82,140,'noise')}
    if(mode==='pup'&&i%16===1)voice(360,.085,1.5,205,'triangle')
    if(mode==='train')voice(440,.21,.23,120,'noise')
    if(['forest','road','grill'].includes(mode)&&i%10===2){
      voice(1800,.035,.23,2580);voice(2300,.031,.25,1600,'sine',.21)
    }
    if(['toast','dinner','rolls','plate','grill','feast','musicTV'].includes(mode)&&i%8===2){
      voice(1250,.048,.43);voice(1875,.023,.55,1875,'sine',.08)
    }
    if(['fire','rescue','stuck','tomsk','arrival','farewell'].includes(mode)&&i<5)voice(1550,.24,.38,320,'noise')
    i++
  }
  tick();timer=setInterval(tick,['cats','kittens'].includes(mode)?165:600)
}
