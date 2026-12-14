'use strict'
function windowFrame(x,y,w,h){
  box(x-6,y-6,w+12,h+12,'#603d46');box(x-3,y-3,w+6,h+6,'#ffe0ab')
  box(x+w/2-2,y,4,h,'#4e3241');box(x,y+h/3,w,3,'#493241')
}
function room(t,night=true){
  fade(0,164,night?'75404a':'bf8868','e9ae74')
  for(let i=0;i<480;i+=8)box(i,0,2,160,'#f3cfa522')
  for(let i=0;i<300;i++)box(rand(480),rand(157),2,2,'#fcc99433')
  fade(157,113,'9b5744','402439')
  for(let i=0;i<11;i++){box(0,157+i*10,480,1,'#482030');box(rand(480),158+i*10,1,9,'#713c37')}
  windowFrame(289,17,141,108)
  box(289,17,141,108,night?'#243259':'#94bdd0')
  for(let j=0;j<7;j++){
    const y=49+rand(40)
    box(290+j*20,y,20,125-y,'#36456a')
    for(let k=y+3;k<122;k+=7)box(294+j*20+rand(9),k,4,3,rand(2)?gold:'#4d6290')
  }
  box(357,17,4,108,'#e3ab77');box(289,46,141,3,'#e3ab77')
  for(let i=0;i<6;i++)for(let d of [275,422])box(d+i*5,10,5,142,i%2?'#36263b':'#513148')
  box(198,107,257,65,'#65394b')
  for(let j=0;j<4;j++){box(202+j*62,105,61,51,'#c28773');box(202+j*62,105,60,5,'#ffc490')}
  box(192,147,270,22,'#ac6155');box(192,146,270,4,'#e8a77b')
  for(let i=0;i<56;i++){
    let y=4+sin(i*.28)*6+6
    glow(i*9,y,9,'#ffb441a0');box(i*9,y,2,3,cream)
  }
  glow(190,43,88,'#ffcb6877')
}
function table(y,food,t){
  const stone=food==='rolls'||food==='toast'||food==='home'
  if(stone){
    poly('#292532',61,y,419,y,476,223,4,223)
    poly('#494247',62,y+2,418,y+2,467,215,13,215)
    for(let i=0;i<540;i++)box(63+rand(354),y+rand(65),2,1,'#eedcc51c')
    box(239,y,1,69,'#292532')
  }else{
  box(38,y,404,77,'#43233b');box(42,y+2,396,47,'#864a43')
  for(let i=0;i<6;i++){box(43,y+3+i*8,394,1,'#b47656');box(42+i*67,y+1,2,47,'#633842')}
  }
  if(food==='rolls')settings(y)
  for(let i=0;i<(food==='rolls'?4:6);i++){
    const x=food==='rolls'?99+i*94:75+i*66
    oval(x,y+30,22,9,'#db876f');oval(x,y+28,22,9,stone?'#e4b7ac':'#ffdfb2');oval(x,y+28,17,6,stone?'#ae757b':'#f4af8f')
  }
  if(food==='cards'){
    for(let i=0;i<13;i++){
      const a=i/13*PI*2+t*.02,x=241+cos(a)*44,yc=y+23+sin(a)*14
      box(x,yc,13,16,cream);box(x+1,yc+1,11,14,'#dc4946');box(x+4,yc+6,5,3,gold)
    }
    return
  }
  for(let i=0;i<5;i++){
    const x=105+i*67
    if(food==='rolls'){
      const top=y+2+r(Math.max(0,1.1+i*.3-t)*47)
      if(t<.2+i*.3)continue
      box(x-27,top,55,23,ink)
      for(let j=0;j<10;j++){
        const xx=x-21+j%5*10,yy=top+6+Math.floor(j/5)*10
        oval(xx,yy,4,4,i%2?'#fff5ce':'#ff9964');box(xx-2,yy-2,5,5,'#502d35');box(xx-1,yy-1,3,3,i%2?'#80a644':'#fdc773')
      }
    }else{
      oval(x,y+8,25,11,'#552f3d');oval(x,y+6,24,10,'#ffe4b4')
      for(let j=0;j<38;j++)box(x-15+rand(29),y+rand(11),5,4,['#b34634','#de8830','#ffcc55','#6c944c','#954332'][rand(5)])
    }
  }
}
function dinner(t,type){
  kitchenView(type,t)
  if(type==='toast'){
    guest(105,165,1.55,t,'#51313e','#876798');guest(378,163,1.62,t,'#3b3040','#905036')
  }
  family(242,165,1.47,t,false,undefined,type==='toast'?1:0)
  table(142,type,t)

}
function mountain(t,snow=false){
  fade(0,160,snow?'58658c':'54a2ca',snow?'ffd6bc':'ffe0b0')
  glow(354,49,60,'#ffde87b0');oval(354,49,15,15,'#fff2bf')
  for(let k=0;k<3;k++)for(let x=0;x<480;x++){
    let y=74+k*27+sin(x/36+k)*21+sin(x/11)*5+rand(4)
    box(x,y,1,120,(snow?['#9994bc','#586595','#344569']:['#829ca7','#527c83','#305955'])[k])
  }
  fade(149,121,snow?'d8e6f4':'a6a944',snow?'6c88b8':'344345')
  for(let i=0;i<500;i++)box(rand(480),150+rand(105),rand(8)+1,1,snow?'#899fbe77':'#fbe69155')
  for(let i=0;i<18;i++)pine(rand(480),149+rand(11),18+rand(30),snow)
  for(let x of [18,43,466,420])pine(x,178,75+rand(53),snow)
}
function wheels(x,y,type,s=1){
  at(x,y,s,()=>{
    const car=type==='car'||type==='race'
    if(car){
      box(-52,-30,105,28,ink);box(-49,-29,99,22,type==='race'?cream:'#34669b')
      box(-32,-46,58,20,ink);box(-28,-43,50,14,'#80a4c0');box(-6,-45,4,19,ink)
      if(type==='race'){box(-46,-18,84,5,'#b13a3d');box(-46,-24,33,5,'#306db2')}
    }else{
      box(-31,-22,69,16,ink);box(-29,-21,63,8,'#a24d39');box(-13,-28,24,7,ink)
      line(15,-22,18,-38,ink,3);box(11,-38,16,3,ink)
    }
    for(let d of [-1,1]){
      const dx=d*(car?32:22)
      oval(dx,-6,12,12,ink);oval(dx,-6,7,7,'#595972');oval(dx,-6,4,4,'#bdc1bb')
    }
    box(car?42:29,-24,8,6,cream);glow(car?46:32,-21,19,'#ffcb6688')
  })
}
function city(t,type){
  const wet=type==='bund'||type==='rain'
  fade(0,167,wet?'262044':'456289',wet?'c16791':'feb57b')
  for(let i=0;i<37;i++){
    const x=i*14,y=25+rand(80),c=['#27314a','#353452','#504160'][i%3]
    box(x,y,16,150,c)
    for(let j=y+4;j<150;j+=6)for(let k=0;k<2;k++)box(x+3+k*7,j,4,2,rand(3)?'#736689':gold)
    if(wet)box(x,y,2,135-y,i%2?'#ee649b':'#75d9ea')
  }
  if(wet)skyline(t)
  fade(139,131,wet?'4f386e':'a06154','17213c')
  if(wet){
    line(359,14,359,138,'#df9fbd',4)
    for(const y of [55,101]){oval(361,y,10,11,'#ec4990');box(352,y-1,19,3,'#ffd9cf');glow(361,y,25,'#fe56ada6')}
    for(let i=0;i<450;i++)box(rand(480),140+rand(58),rand(11)+2,1,['#da68b2a1','#96dfff82','#ffd68291'][rand(3)])
  }
}
function label(text,x,y,size,c){
  ctx.fillStyle=c;ctx.font='bold '+size+'px Verdana';ctx.textBaseline='top';ctx.textAlign='center';ctx.fillText(text,x,y)
}
function scene(mode,t,saluteTime=null){
  seed=187
  switch(mode){
    case 'title':outside(t);break
    case 'fire':newYearYard(t);break
    case 'home':
      kitchenView(mode,t);family(243,164,1.59,t,'cafe');table(146,'home',t)
      dog(41,207,1.7,t);kitty(381,202,.65,t,false,false);kitty(437,202,.63,t,true,false)
      break
    case 'sing':singing(t);break
    case 'cards':case 'feast':case 'musicTV':meal(t,mode);break
    case 'toast':case 'rolls':dinner(t,mode);break
    case 'stuck':case 'rescue':snowTrip(t,mode==='rescue');break
    case 'airport':terminal(t);break
    case 'juice':cabin(t);break
    case 'plane':case 'train':travel(t,mode==='train');break
    case 'beach':case 'cable':bay(t,mode==='cable');break
    case 'ride':scooters(t);break
    case 'wheel':park(t);break
    case 'dinner':barbecue(t);break
    case 'kolyvan':foothills(t);break
    case 'grill':picnic(t);break
    case 'race':trackDay(t);break
    case 'wall':greatWall(t);break
    case 'beijing':palace(t);break
    case 'road':case 'forest':
      pineWood(t,mode==='forest');family(237,193,1.63,t,'autumn');break
    case 'trail':september(t);break
    case 'rain':case 'bund':shanghai(t,mode==='bund');break
    case 'kiss':birthday(t);break
    case 'arrival':case 'tomsk':case 'farewell':tomsk(t,mode);break
    case 'car':yard(t);break
    case 'kittens':catPortrait(t);break
    case 'pup':
      mountain(t)
      for(let j=0;j<84;j++)oval(rand(480),140+rand(56),4,2,['#9a4935','#e3a342','#f7d076'][j%3])
      dog(240,185,3.8,t)
      break
    case 'cats':cats(t);break
    case 'cab':truck(t);break
    case 'pencil':workshop(t);break
    case 'gift':case 'console':present(t,mode);break
    case 'karaoke':mirrorNight(t);break
    case 'sweater':fitting(t);break
    case 'plate':stopover(t);break
    case 'flowers':
      passThrough(t,false);family(233,194,2,t,'cafe',[1,0])
      roses(t)
      heart(236,49+2*sin(t*2),2);break
    case 'portrait':familyPortrait(t);break
    case 'last':
      sofaView(t,true);family(243,187,1.6,t,'park');dog(381,194,1.55,t)
      heart(236,54+sin(t)*3,2);break
  }
  if(['title','fire','rescue'].includes(mode))snow(t)
  if(mode==='rain')for(let j=0;j<100;j++){
    const y=(rand(240)+t*74)%240,x=rand(480)-y*.17
    line(x,y,x-1,y+4,'#eaeaff66')
  }
  if(mode==='fire'&&saluteTime!==null)fireworks(saluteTime)
}
function heart(x,y,s){
  at(x,y,s,()=>['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((row,i)=>[...row].forEach((bit,j)=>{if(+bit)box(j-3,i,1,1,'#ff6469')})))
}
function snow(t){
  for(let i=0;i<196;i++){
    const y=(rand(300)+t*(6+i%18))%300-13
    box(rand(480)+sin(i+t)*5,y,i%9?1:2,i%9?1:2,i%4?'#f7fbffad':'#fff9e6')
  }
}
const fireworkTimes=[0,1.2,2.4,3.6,4.35,5.1]
function fireworks(t){
  for(const [j,delay] of fireworkTimes.entries()){
    const p=t-delay
    if(p<0||p>2.55)continue
    const x=[156,254,369,174,333,248][j],y=[48,42,45,54,49,39][j]
    const c=['#ff9974','#fff4aa','#73faff','#ff9bbb','#8edfff','#ffd375'][j]
    const light=Math.max(0,1-Math.abs(p-.65)*2)
    if(light)glow(245,109,113,c+r(light*58).toString(16).padStart(2,'0'))
    if(p<.55){line(x,y+72-p*128,x,y+63-p*115,gold,2);continue}
    const u=p-.55
    if(u>2)continue
    glow(x,y,62,c+'59')
    for(let i=0;i<58;i++){
      const a=i*2.4,rad=(1-Math.exp(-u*3))*(34+i%23)
      ctx.globalAlpha=Math.max(0,1-u*.5)
      line(x+cos(a)*rad,y+sin(a)*rad+u*u*12,x+cos(a)*rad*.87,y+sin(a)*rad*.87+u*u*11,c,i%3?1:2)
      ctx.globalAlpha=1
    }
  }
}

// A posed keepsake after the dedication. Everyone shares the same sight line.
function familyPortrait(t){
  kitchenView('rolls',t)
  box(0,0,480,270,'#3b172347')
  glow(238,71,186,'#ffeaba98')
  garland(10,14,240,14,t,20)
  garland(240,14,470,14,t,20)
  for(const x of [39,441]){
    pine(x,186,138,false,true,true)
    glow(x,92,42,'#ffb24e4a')
  }
  for(const [id,x,scale] of [[0,122,2.46],[1,200,2.4],[2,280,2.42],[3,359,2.4]]){
    person(id,x,192,scale,t,'knit')
  }
  table(166,'rolls',4)
  // Three pets on the upholstered bench in front of the dinner table.
  box(0,217,480,53,'#392b3e')
  box(0,220,480,39,'#9b6169')
  for(let x=0;x<480;x+=26){
    line(x,220,x+26,248,'#ba7980',2)
    line(x,220,x-26,248,'#7d4d60',2)
  }
  box(0,245,480,5,'#663849')
  kitty(121,242,1.31,t,false,false)
  kitty(357,242,1.31,t,true,false)
  dog(240,244,2.46,t)
  for(const [margin,color] of [[0,'#2e2032'],[3,'#efca8c'],[5,'#492d37'],[9,'#ffebc5']]){
    const width=480-2*margin,height=270-2*margin
    box(margin,margin,width,3,color);box(margin,267-margin,width,3,color)
    box(margin,margin,3,height,color);box(477-margin,margin,3,height,color)
  }
  for(const x of [18,462])for(const y of [18,252]){
    box(x-6,y,13,1,gold);box(x,y-6,1,13,gold);oval(x,y,2,2,cream)
  }
}
