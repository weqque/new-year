'use strict'
// One transport for the entire novel. Scene changes only replace the effects bus.
const soundscapes={
  title:'snow',feast:'table',musicTV:'table',fire:'snow',sing:'room',cards:'room',toast:'table',
  stuck:'snow',rescue:'snow',airport:'hall',juice:'air',beach:'surf',ride:'street',
  dinner:'table',cable:'surf',wheel:'park',kolyvan:'woods',grill:'woods',race:'track',
  cab:'track',pencil:'room',plane:'air',beijing:'park',wall:'mist',train:'rail',
  rain:'drizzle',kiss:'street',bund:'river',sweater:'room',road:'woods',plate:'table',
  karaoke:'hall',trail:'woods',car:'garden',gift:'room',arrival:'snow',tomsk:'street',
  farewell:'street',pup:'garden',kittens:'room',rolls:'table',cats:'room',forest:'woods',
  console:'room',flowers:'room',home:'room',last:'room'
}
const ambienceColors={
  // Low-pass cutoff, peak level, swell period in seconds.
  room:[370,.036,10],table:[590,.052,7],snow:[650,.071,9],hall:[840,.053,9],
  air:[290,.14,13],surf:[1120,.105,6.8],street:[540,.089,8],park:[870,.054,12],
  woods:[1150,.052,8],track:[420,.104,6],mist:[1820,.056,9],rail:[340,.12,7],
  drizzle:[2820,.069,11],river:[990,.081,8],garden:[720,.046,10]
}
const festive=new Set(['title','feast','musicTV','fire','last'])
// Original 3/4 theme. Bass, inner voicing and six eighth-note melody slots per bar.
const score=[
 [38,[57,62,66],[69,0,66,0,64,62]], [45,[57,61,64],[64,0,0,0,61,0]],
 [47,[59,62,66],[66,0,69,71,69,0]], [43,[55,59,62],[67,0,0,0,0,0]],
 [40,[55,59,64],[64,0,67,0,71,0]], [42,[57,61,66],[69,0,66,0,0,64]],
 [43,[55,59,62],[62,0,64,0,66,67]], [45,[57,61,64],[64,0,0,0,0,0]],
 [38,[57,62,66],[66,0,69,0,74,0]], [42,[57,61,66],[73,0,69,0,0,0]],
 [43,[55,59,62],[71,0,67,0,62,0]], [38,[57,62,66],[66,0,0,0,64,62]],
 [40,[55,59,64],[64,0,67,0,66,0]], [45,[55,61,64],[64,0,0,61,62,64]],
 [38,[57,62,66],[62,0,0,0,0,0]], [38,[57,62,64],[0,0,0,0,0,0]]
]
function createSoundscape(ctx){
  const gain=(dest,value=1)=>{
    const g=ctx.createGain();g.gain.value=value;g.connect(dest);return g
  }
  const limiter=ctx.createDynamicsCompressor()
  limiter.threshold.value=-16;limiter.knee.value=9;limiter.ratio.value=5
  limiter.attack.value=.008;limiter.release.value=.36;limiter.connect(ctx.destination)
  const master=gain(limiter,0),music=gain(master),fx=gain(master),theme=gain(music,0)
  const echo=ctx.createDelay(1)
  echo.delayTime.value=.31;theme.connect(echo);echo.connect(gain(music,.115))
  const noise=ctx.createBuffer(1,ctx.sampleRate*7,ctx.sampleRate)
  const data=noise.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  let sceneBus,mode,started=0,beatTime=0,step=0,eventTime=0,eventIndex=0,enabled=false
  const glide=(node,target,time)=>node.gain.setTargetAtTime(target,ctx.currentTime,time)
  function source(bus,hz,noisy){
    let voice,param
    if(noisy){
      voice=ctx.createBufferSource();voice.buffer=noise;voice.loop=true
      const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.Q.value=-3
      voice.connect(filter);filter.connect(bus);param=filter.frequency
    }else{
      voice=ctx.createOscillator();voice.connect(bus);param=voice.frequency
    }
    param.value=hz
    return [voice,param]
  }
  function note(bus,when,f,level,len,end=f,noisy=false,attack=.045){
    const env=gain(bus,0),[osc,param]=source(env,f,noisy)
    const a=when+Math.min(attack,len*.31)
    env.gain.setValueAtTime(0,when)
    env.gain.linearRampToValueAtTime(level,a)
    env.gain.exponentialRampToValueAtTime(.00001,when+len)
    param.setValueAtTime(f,when)
    if(end!==f)param.exponentialRampToValueAtTime(end,when+len)
    osc.start(when,noisy?Math.random()*5:0);osc.stop(when+len+.01)
    osc.onended=()=>env.disconnect()
  }
  const pitch=n=>440*2**((n-69)/12)
  function playBeat(i,when){
    const bar=Math.floor(i/6),slot=i%6,variation=Math.floor(bar/16)%4
    const [bass,chord,melody]=score[bar%16]
    const key=variation===2?-2:0
    const soft=variation===1||variation===3
    function felt(n,v,length,delay=0){
      const f=pitch(n+key),start=when+delay
      note(theme,start,f,v,length,f,false,.057)
      note(theme,start,f*2.002,v*.19,length*.64)
      note(theme,start,f*3.001,v*.042,length*.43)
    }
    if(!slot){
      felt(bass+12,.054,3.8)
      if(!soft)felt(bass,.028,3.9)
    }
    if(slot===2||slot===4){
      const j=slot===2?0:1
      felt(chord[j],.029,2.7,.014);felt(chord[j+1],.022,2.2,.052)
    }
    const n=melody[slot]
    if(n&&(!soft||slot===0||variation===3&&slot===2)){
      const f=pitch(n+key)
      felt(n,slot===0?.066:.044,slot===0?3.1:2.1)
      if(!soft&&slot===0&&bar%2===0){
        note(theme,when+.035,f*2,.011,3.25)
        note(theme,when+.045,f*4.02,.002,1.8)
      }
    }
  }
  function bed(bus,hz,level,period,noisy=true){
    const env=gain(bus,level*.68),[osc]=source(env,hz,noisy)
    const mod=ctx.createOscillator(),depth=gain(env.gain,level*.31)
    mod.frequency.value=1/period;mod.connect(depth)
    mod.start();osc.start();bus.loops.push(osc,mod)
  }
  function effect(bus,kind,w,v=1){
    const tone=(f,a,l,e=f,d=0)=>note(bus,w+d,f,a*v,l,e)
    const wash=(f,a,l,e=f,d=0,attack=.07)=>note(bus,w+d,f,a*v,l,e,true,attack)
    switch(kind){
      case 'snow':wash(1240,.14,.53,430);wash(720,.085,.38,340,.53);break
      case 'boom':tone(105,.086,1.48,43);wash(560,.23,1.77,130);wash(1850,.039,1.2,470,.12);break
      case 'porcelain':tone(885,.016,.68);tone(1328,.007,.57,1328,.085);break
      case 'paper':wash(2250,.065,.51,870);wash(1420,.043,.66,600,.28);break
      case 'pour':wash(1260,.098,1.55,690);for(let i=0;i<6;i++)tone(438+i*27,.009,.19,620+i*20,i*.105);break
      case 'chime':tone(523,.022,1.3);tone(659,.018,1.5,659,.32);break
      case 'birds':tone(1320,.009,.3,1780);tone(1710,.008,.38,1280,.34);break
      case 'leaves':wash(1820,.072,2.6,680,0,.68);break
      case 'pass':wash(480,.137,3.2,170,0,.85);tone(112,.025,2.85,61);break
      case 'wave':wash(1450,.092,5.6,350,0,1.6);wash(2100,.035,3,590,1.6,.7);break
      case 'motor':tone(72,.034,2.4,116);wash(410,.097,3.6,740,0,.66);break
      case 'rail':wash(380,.108,.49,165);wash(370,.09,.38,175,.22);break
      case 'rain':for(let i=0;i<7;i++)wash(1640+Math.random()*1400,.022,.2,800,i*.33);break
      case 'pup':tone(248,.024,.52,181);tone(485,.012,.39,297);wash(670,.095,.47,280);break
      case 'shutter':wash(1550,.065,.19,930);wash(1680,.05,.22,720,.16);break
      case 'grill':for(let i=0;i<12;i++)wash(1900,.027,.24,770,i*.15);break
      case 'grind':wash(1410,.076,1.62,930);tone(219,.011,1.4,204);break
      case 'bell':tone(784,.011,1.5);tone(1175,.004,1.15);break
      case 'piano':tone(293.66,.018,2.5);tone(440,.013,2.1,440,.18);break
      case 'cloth':wash(780,.076,1.3,370,0,.25);break
    }
  }
  const accents={
    feast:'porcelain',musicTV:'porcelain',sing:'piano',karaoke:'piano',fire:'snow',cards:'paper',toast:'porcelain',
    stuck:'motor',rescue:'snow',airport:'chime',juice:'pour',beach:'wave',ride:'pass',
    dinner:'grill',cable:'wave',wheel:'bell',kolyvan:'motor',grill:'grill',race:'pass',
    cab:'motor',pencil:'grind',plane:'chime',beijing:'birds',wall:'rain',train:'rail',
    rain:'pass',kiss:'shutter',bund:'wave',sweater:'shutter',road:'leaves',plate:'porcelain',
    trail:'motor',car:'pour',gift:'paper',arrival:'snow',tomsk:'pass',farewell:'snow',
    pup:'pup',cats:'cloth',kittens:'cloth',rolls:'paper',forest:'birds',console:'chime',flowers:'paper',home:'porcelain',last:'bell'
  }
  const repeat={
    snow:'snow',surf:'wave',woods:'leaves',garden:'birds',street:'pass',mist:'rain',
    drizzle:'rain',river:'wave',table:'porcelain',park:'birds',track:'pass',rail:'rail'
  }
  function tick(){
    if(!enabled)return
    const now=ctx.currentTime
    if(beatTime<now-.2)beatTime=now+.04
    while(beatTime<now+.35){
      playBeat(step++,Math.max(beatTime,now))
      beatTime+=.407+Math.sin(step*1.03)*.009
    }
    if(eventTime>now+.18)return
    const age=now-started
    let what=eventIndex?repeat[soundscapes[mode]]:accents[mode]
    let spacing=11+Math.random()*10,volume=eventIndex?.52:.94
    if(mode==='train')spacing=2.6+Math.random()*1.7
    else if(mode==='cards'&&eventIndex<3){what='paper';spacing=1.01}
    else if(mode==='race')spacing=5.33
    else if(mode==='title')what=null
    if((mode==='rolls'||mode==='home')&&eventIndex===0)effect(sceneBus,'porcelain',started+2.25,.62)
    if(mode==='cable'&&eventIndex===0)effect(sceneBus,'pass',started+2.3,.46)
    if(mode==='wall'&&!eventIndex)effect(sceneBus,'snow',started+1.6,.38)
    if(what)effect(sceneBus,what,Math.max(now,eventTime),volume*(age>35?.55:1))
    eventIndex++;eventTime=Math.max(eventTime,now)+spacing
  }
  function setScene(next){
    if(mode===next)return
    if(sceneBus){
      const old=sceneBus
      glide(old,0,.095)
      for(const src of old.loops)src.stop(ctx.currentTime+.72)
      old.loops[0].onended=()=>old.disconnect()
    }
    mode=next;started=ctx.currentTime
    sceneBus=gain(fx,0);sceneBus.loops=[]
    bed(sceneBus,...ambienceColors[soundscapes[mode]||'room'])
    if(['plane','juice','train','cable'].includes(mode))bed(sceneBus,mode==='train'?73:88,.013,6,false)
    if(['kittens','cats','home'].includes(mode)){
      for(const f of [53,79.5,106])bed(sceneBus,f,mode==='home'?.009:.021,2.9,false)
      bed(sceneBus,180,.077,2.9)
    }
    if(['feast','musicTV','toast','sing','karaoke','dinner','plate','airport','beijing','wheel','kiss'].includes(mode)){
      for(let j=0;j<4;j++)bed(sceneBus,270+j*113,.029,1.7+j*.94)
    }

    glide(sceneBus,1,.21)
    glide(theme,festive.has(mode)?1:.48,.59)
    eventIndex=0
    eventTime=started+({fire:.62,juice:1.04,car:1.29,stuck:.4,race:2.2,rolls:.42,pencil:.5}[mode]??.84)
    tick()
  }
  function levels(on,m,e){
    enabled=on
    glide(music,m,.06);glide(fx,e,.06);glide(master,on?.76:0,on?.13:.028)
    if(on)tick()
  }
  function salute(){
    if(mode!=='fire')return
    const launchTime=ctx.currentTime
    for(const delay of fireworkTimes)effect(sceneBus,'boom',launchTime+delay+.62,.77)
  }
  return {setScene,levels,tick,salute}
}
