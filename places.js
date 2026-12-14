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
  box(38,y,404,77,'#43233b');box(42,y+2,396,47,'#864a43')
  for(let i=0;i<6;i++){box(43,y+3+i*8,394,1,'#b47656');box(42+i*67,y+1,2,47,'#633842')}
  for(let i=0;i<6;i++){
    const x=75+i*66
    oval(x,y+30,22,9,'#db876f');oval(x,y+28,22,9,'#ffdfb2');oval(x,y+28,17,6,'#f4af8f')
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
      const top=y-8-r(Math.max(0,1.3+i*.3-t)*45)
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
  room(t)
  if(type==='feast'||type==='sing'){
    pine(69,155,148,false,true)
    box(132,40,107,58,ink);box(136,44,99,49,'#462978')
    for(let i=0;i<22;i++)box(138+4*i,80-9*sin(t*4+i),3,10+9*sin(t*4+i),i%2?'#ff8b89':'#70cef2')
    glow(180,71,55,'#ac6cf679')
  }
  if(type==='sing'){
    family(292,185,2.1,t,false,[2,1],2)
    const mx=257+68*(.5-.5*cos(t*1.1));box(mx,119,6,25,ink);oval(mx+3,119,6,6,'#514254')
    box(310,142,24,12,ink);box(312,144,20,7,'#84add8')
    dog(292,215-Math.min(1,t/2)*30,1.55,t,r(3*sin(t*1.1)))
    return
  }
  if(type==='feast'||type==='toast'){
    guest(105,165,1.55,t,'#51313e','#876798');guest(378,163,1.62,t,'#3b3040','#905036')
  }
  family(242,162,1.52,t,false,undefined,type==='toast'?1:0)
  table(142,type,t)
  if(type==='cards')dog(88,182,1.4,t)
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
function ocean(t,type){
  fade(0,120,'3182ba','ffe6ba');fade(111,159,'277ea1','66dacf')
  for(let i=0;i<35;i++)oval(rand(510),rand(80),8+rand(23),2+rand(4),'#fffae283')
  for(let x=0;x<480;x++)box(x,96+sin(x/41)*13,1,29,'#3b7479')
  for(let i=0;i<450;i++)box(rand(480)+sin(t+i)*4,125+rand(114),1+rand(8),1,'#acfff7a6')
  if(type==='cable'){
    for(let k=0;k<4;k++){
      const x=46+k*119
      line(x,167,x+16,64,'#993b36',4);line(x+32,167,x+16,64,'#c84c3c',4)
      for(let j=0;j<6;j++)box(x+j*2,157-j*15,32-j*4,2,cream)
    }
    line(0,2,480,94,ink,2)
    for(let i=0;i<4;i++){
      let x=(i*152+t*12)%608-64,y=x*.19+2
      box(x,y,2,11,ink);box(x-17,y+10,35,23,ink);box(x-15,y+12,31,13,'#5b9eb4');box(x-15,y+25,31,6,'#c73a43');box(x,y+11,2,16,ink)
    }
  }else if(type==='wheel'){
    const a=292,b=87
    for(let d of [-1,1])line(a,b,a+d*37,193,'#a73940',5)
    for(let i=0;i<24;i++){
      const angle=i*PI/12+t*.11,x=a+cos(angle)*79,y=b+sin(angle)*79
      line(a,b,x,y,cream);line(x,y,a+cos(angle+PI/12)*79,b+sin(angle+PI/12)*79,'#ee6543',3)
      box(x-5,y,11,9,ink);box(x-4,y+1,9,6,[gold,'#f46b48','#7bc1db'][i%3])
    }
    oval(a,b,11,11,'#f5ad3c');oval(a,b,6,6,cream)
    family(113,190,1.24,t,false)
  }else{
    for(let i=0;i<41;i++)box(0,155+i,480,3,'#f2c487')
    for(let x of [32,436]){
      line(x,174,x+17,42,'#71423a',9)
      for(let i=0;i<15;i++){
        const dx=cos(i*2.4)*65
        for(let j=0;j<30;j++)box(x+17+dx*j/30,42+sin(i)*18*j/30-18*sin(j/9)+j*.6,5,6,i%2?'#246452':'#388857')
      }
    }
    if(type==='ride'){
      box(0,166,480,42,'#505364')
      for(let j=0;j<2;j++){
        const x=172+j*133+sin(t+j)*19
        person(j?0:2,x-6,165,1.26,t,false)
        for(let d of [-26,26]){oval(x+d,171,11,11,ink);oval(x+d,171,6,6,cream)}
        box(x-32,148,35,13,'#c44941');box(x-24,143,24,5,ink);box(x,158,24,5,ink)
        line(x+24,166,x+16,133,ink,5);box(x+9,132,19,4,ink);oval(x+21,139,5,4,cream)
      }
    }else family(240,187,1.72,t,false)
  }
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
  fade(139,131,wet?'4f386e':'a06154','17213c')
  if(wet){
    line(359,14,359,138,'#df9fbd',4)
    for(const y of [55,101]){oval(361,y,10,11,'#ec4990');box(352,y-1,19,3,'#ffd9cf');glow(361,y,25,'#fe56ada6')}
    for(let i=0;i<450;i++)box(rand(480),140+rand(58),rand(11)+2,1,['#da68b2a1','#96dfff82','#ffd68291'][rand(3)])
  }
  if(type==='beijing'){
    box(83,66,314,79,'#a4372e');box(75,132,330,14,'#743538')
    for(let i=0;i<13;i++)box(90+24*i,71,5,59,gold)
    for(let k=0;k<2;k++){
      const w=148+k*30
      for(let i=-w;i<=w;i++){
        const y=24+32*k+Math.min(18,Math.abs(i)*.19)-Math.max(0,Math.abs(i)-w+23)**2*.022
        box(240+i,y,1,15,'#372538');box(240+i,y,1,7,'#dc9038');box(240+i,y,1,2,gold)
      }
    }
  }
  if(type==='tomsk'){
    for(let x=0;x<480;x+=26)pine(x,163,50+rand(56),true)
    box(94,59,292,40,'#1d474c');label('ТОМСК',240,64,28,cream)
  }
}
function label(text,x,y,size,c){
  ctx.fillStyle=c;ctx.font='bold '+size+'px Verdana';ctx.textBaseline='top';ctx.textAlign='center';ctx.fillText(text,x,y)
}
function kitchen(t,type){
  room(t);family(252,156,1.52,t,false,type==='dinner'?[2,0]:[3,0],2);table(140,'buffet',t)
  if(type==='dinner'){
    oval(245,155,48,13,ink);oval(245,151,43,10,'#e47a41')
    for(let i=0;i<9;i++)box(218+i*6,148+sin(i)*5,8,5,i%2?'#98bc50':gold)
    for(let j=0;j<3;j++)for(let i=0;i<22;i++)box(223+j*22+sin(i*.27+t*3)*4,140-i,4,1,'#fff6dd94')
  }else{
    const x=410-Math.min(1,t/2)*160
    box(x-50,145,100,28,cream)
    for(let i=0;i<9;i++){line(x-40+i*9,173,x-35+i*9,133,'#a6764e',2);line(x-40+i*9,161,x-37+i*9,141,i%2?'#bc673e':'#8c4334',6)}
  }
}
function cats(t){
  room(t);box(118,17,236,163,'#81485b');box(124,21,224,142,'#c58183')
  for(let i=0;i<9;i++)line(124+i*25,22,161+i*25,160,'#e3a18f',2)
  box(106,125,258,64,'#a55a73')
  for(let k=0;k<2;k++){
    const x=187+k*97,y=122+r(sin(t*2+k)),fur=k?'#422d32':'#ede8d6',spots=k?'#694236':'#62647a'
    oval(x,y,62,38,ink);oval(x,y,60,36,fur);oval(x-15,y-11,39,22,spots)
    oval(x-16,y+22,34,10,spots)
    const head=x+(k?-19:19)
    for(let d of [-1,1])for(let i=0;i<22;i++)box(head+d*18-i/2,y-39+i,i+1,1,spots)
    oval(head,y-4,30,24,fur)
    for(let d of [-1,1]){line(head+d*7,y-4,head+d*15,y-6,k?cream:ink,2);line(head+d*14,y+3,head+d*31,y+5,'#ffdeb9')}
    box(head-2,y,5,3,'#e1847c')
  }
}
function transit(t,type){
  fade(0,200,'58687c','dce5db')
  for(let i=0;i<5;i++){
    const x=i*102-10
    box(x,22,89,85,ink);box(x+4,26,81,77,'#82c8eb')
    for(let j=0;j<14;j++){
      const dx=(j*31+600-(r(t*(type==='train'?100:9))%85))%85
      box(x+4+dx,35+rand(45),5,3,'#fef5d6')
    }
    if(type==='train')for(let j=0;j<81;j++)box(x+j+4,80+sin((j+x+t*121)*.08)*11,1,25,'#4d8681')
    box(x,110,92,76,'#273450');box(x+5,118,82,57,'#40557c')
  }
  if(type==='airport'){
    box(80,13,320,36,ink);label('ТОЛМАЧЁВО',240,20,19,cream)
    family(211,186,1.8,t,false,[1,0]);box(315,131,43,50,'#c5553f');box(326,109,20,22,ink);box(329,112,14,19,'#7db0c9')
  }else if(type==='juice'){
    family(238,188,1.93,t,false,[0,3])
    box(219,132,27,32,cream);box(222,141,21,21,'#ff912a')
    const p=Math.min(t/1.35,1)
    oval(243+p*27,140-sin(p*PI)*17+p*6,2,3,'#ff9221')
  }else family(240,189,1.75,t,false)
}
function scene(mode,t){
  seed=187
  switch(mode){
    case 'title':case 'fire':outside(t,mode);break
    case 'home':
      room(t);family(243,161,1.5,t,'late');table(146,'buffet',t)
      dog(79,192,1.7,t)
      break
    case 'cards':case 'feast':case 'toast':case 'sing':case 'rolls':dinner(t,mode);break
    case 'stuck':case 'rescue':
      mountain(t,true);wheels(147,175,'quad',1.45)
      oval(152,178,70,12,'#dfeafa')
      if(mode==='stuck'){person(0,150,149,1.36,t,true);break}
      const sled=365+Math.max(0,1-t*.65)*170
      oval(sled,173,32,8,ink);box(sled-29,161,53,11,'#af392c');line(sled-6,165,sled-18,147,ink,4)
      line(sled-55,179,sled-21,179,ink,3);line(sled-55,179,sled-62,173,ink,3)
      family(255,182,1.42,t,true,[0,2])
      for(let d of [-1,1]){
        const a=r(10*sin(t*3+d))
        line(255+d*42,133,255+d*(55+a),176,ink,3)
        box(250+d*(55+a),175,14,10,'#7f8497')
      }
      break
    case 'plane':case 'juice':case 'airport':case 'train':transit(t,mode);break
    case 'beach':case 'ride':case 'cable':case 'wheel':ocean(t,mode);break
    case 'dinner':case 'skewers':kitchen(t,mode);break
    case 'forest':case 'kolyvan':case 'trail':case 'race':case 'road':case 'wall':case 'grill':
      mountain(t)
      if(mode==='race'){
        box(0,148,480,55,'#935643')
        const x=(t*107)%690-100
        for(let i=0;i<35;i++)oval(x-50-rand(86),157+rand(22),2+rand(5),2,'#ffd59488')
        wheels(x,178,'race');label('31',x,154,12,ink)
      }else if(mode==='wall'){
        for(let i=0;i<100;i++){
          const x=225+sin(i/21)*82,w=6+i*.5
          box(x-w,60+i,2*w,5,'#625351');box(x-w+3,59+i,2*w-6,3,i%4?'#b9a489':'#927765')
          if(i%34===0){box(x-13,40+i,26,24,'#716154');box(x-16,38+i,32,6,ink);box(x-4,47+i,8,11,ink)}
        }
        family(214,191,1.36,t,false)
      }else if(mode==='grill'){
        family(238,177,1.49,t,false,[2,0,3]);table(152,'feast',t)
        for(let j=0;j<7;j++)line(172+j*22,150,184+j*22,183,'#864027',4)
      }else if(mode==='forest'){
        fade(137,95,'709096','b7c8bb')
        for(let i=0;i<150;i++)box(rand(480),140+rand(67),rand(15),1,'#ffdab994')
        pine(84,181,176,false);pine(380,183,164,false)
        family(238,189,1.47,t,'late')
      }else{
        const ids=mode==='kolyvan'?[2,0]:mode==='trail'?[3,0]:[3,1,2,0]
        if(mode!=='road')wheels(112,173,'quad',1.3)
        family(245,185,1.49,t,mode==='trail',ids)
      }
      break
    case 'beijing':case 'bund':case 'rain':case 'tomsk':case 'kiss':
      city(t,mode==='kiss'?'rain':mode)
      if(mode==='kiss'){
        person(1,186+55,185,1.94,t,false)
        const gap=74-Math.min(1,t/1.9)*24
        person(3,241-gap,184,1.93,t,false);person(0,241+gap,184,1.85,t,false)
        if(t>1.5)heart(240,54+sin(t*3)*3,2)
      }else family(235,190,1.5,t,mode==='tomsk'?'late':false,mode==='tomsk'?[1,0,2]:undefined)
      break
    case 'window':
      room(t,false)
      box(65,13,350,137,'#85a2c0')
      for(let i=0;i<15;i++){
        const h=35+rand(66)
        box(66+i*23,145-h,20,h,'#667792')
        for(let j=0;j<h-10;j+=10)box(70+i*23,150-h+j,11,3,'#c3d0d6')
      }
      box(51,135,378,18,cream)
      const gap=78-15*sin(Math.min(1,t/2)*PI/2)
      person(3,240,195,1.8,t,false,2);person(1,240-gap,185,1.92,t,false);person(2,240+gap,188,2,t,false)
      const wrist=204+12*Math.min(1,t/1.5)
      line(240-gap+21,153,wrist,141,'#903448',9)
      line(240-gap+22,154,wrist,142,'#c35059',6)
      oval(wrist+4,142,5,5,'#ffb488')
      line(wrist+3,141,wrist+8,137+r(sin(t*4)),'#ffd3a1',3)
      line(240+gap-26,150,266,154,'#286169',10)
      oval(266,157,5,5,'#ffbc94')
      break
    case 'car':
      mountain(t);wheels(268,178,'car',1.64);person(2,156,182,1.6,t,false)
      box(158,128,26,24,'#394859');line(179,130,194,144,ink,3);if(t>1)oval(193,145+Math.min(36,(t-1)*36),2,3,'#ffde88');break
    case 'pup':
      mountain(t)
      for(let j=0;j<84;j++)oval(rand(480),140+rand(56),4,2,['#9a4935','#e3a342','#f7d076'][j%3])
      dog(240,185,3.8,t)
      break
    case 'cats':cats(t);break
    case 'cab':
      mountain(t)
      box(88,8,300,188,ink);box(96,17,283,150,'#bf5639')
      box(105,23,265,121,ink);box(111,29,253,108,'#52748b')
      person(0,250,169,2.1,t,false)
      oval(250,148,34,21,ink);oval(250,148,28,16,'#546078')
      box(88,158,300,41,'#be4d3e');box(160,168,155,25,ink)
      for(let j=0;j<3;j++)box(164,172+j*7,147,2,'#847584')
      for(let x of [101,322]){box(x,169,51,21,ink);box(x+4,172,43,14,cream);glow(x+24,177,25,'#ffca6966')}
      break
    case 'pencil':
      room(t);person(2,176,178,2.1,t,false);box(85,163,330,50,'#482538')
      oval(315,117,43,43,ink);oval(315,117,39,39,'#707a88');oval(315,117,17,17,'#414861')
      for(let j=0;j<8;j++)box(315+sin(t*6+j*PI/4)*30,117+cos(t*6+j*PI/4)*30,3,3,'#adb5c2')
      line(205,145,265+sin(t*2)*4,125,'#ffc844',6);box(269+sin(t*2)*4,125,5,4,cream);break
    case 'gift':case 'console':
      room(t);family(211,185,1.74,t,'late',[1,0,2])
      box(320,118,82,60,'#fbedd9');box(320,118,82,6,'#3555b4');label('PS5',361,137,16,ink)
      if(mode==='console'){box(36,43,104,72,ink);box(41,48,94,62,'#594195');glow(94,71,68,'#ed5db994');label('VI',87,57,32,gold)}
      break
    case 'draw':
      room(t,false);family(237,167,1.7,t,false,[2,3])
      oval(209,78,24,14,'#dbc3ab');box(182,76,52,10,'#e7d6bf')
      box(203,132,100,51,cream);box(208,136,90,42,'#93c4ce')
      for(let j=0;j<90;j++)box(208+j,156+sin(j*.11)*6,1,16,'#668440')
      pine(269,171,31,false);break
    case 'karaoke':
      room(t);box(105,10,270,182,ink)
      for(let j=0;j<12;j++){oval(110+j*23,18,4,4,gold);glow(110+j*23,18,12,'#ffc770a0')}
      for(let j=0;j<6;j++)for(let d of [112,367])oval(d,36+j*25,4,4,cream)
      label('FRIENDS DON’T LIE',240,37,15,'#f7d9ad')
      family(222,181,1.34,t,false,[3,0],2);guest(155,183,1.4,t,'#773c32','#4c7a9c');guest(288,181,1.45,t,'#433140','#9786a5');guest(332,181,1.35,t,'#b06039','#dc7043');break
    case 'sweater':
      room(t,false);family(220,190,2,t,false,[1,0]);box(236,136,36,25,cream);box(246,140,9,5,'#285198');box(255,140,8,5,'#e95148');break
    case 'plate':
      kitchen(t,'dinner');oval(234,159,99,29,cream);oval(237,155,83,24,'#f7ce77')
      for(let j=0;j<14;j++)oval(192+rand(84),146+rand(20),12,5,j%2?'#b4604c':'#d99753')
      break
    case 'flowers':
      room(t,false);family(233,194,2,t,'late',[1,0])
      for(let i=0;i<29;i++){let x=179+rand(56),y=141+rand(34);oval(x,y,7,6,'#bc9465');oval(x,y-2,6,5,'#fff0c8');box(x,y,3,2,gold)}
      heart(236,49,2);break
    case 'last':
      room(t);pine(68,166,152,false,true);family(236,176,1.6,t,'late');dog(324,188,1.55,t)
      heart(236,54+sin(t)*3,2);break
  }
  if(['title','fire','rescue'].includes(mode))snow(t)
  if(['rain','bund','kiss'].includes(mode))for(let j=0;j<100;j++){
    const y=(rand(240)+t*74)%240,x=rand(480)-y*.17
    line(x,y,x-1,y+4,'#eaeaff66')
  }
  if(mode==='fire'){
    fireworks(t)
    glow(245,109,113,'#ffaf5f'+(30+r(28*cos((t-.55)*PI/0.6))).toString(16).padStart(2,'0'))
  }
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
function fireworks(t){
  for(let j=0;j<3;j++){
    const x=[113,252,385][j],y=[65,49,72][j],p=(t+j*1.2)%3.6
    const c=['#ff9974','#fff4aa','#73faff'][j]
    if(p<.55){line(x,170-p*205,x,y+107-p*205,gold,2);continue}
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
