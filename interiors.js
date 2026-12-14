'use strict'
// Each angle has its own vanishing lines, with the bottom 60px reserved for the reader.
function walls(hall=true){
  plaster()
  if(hall)for(let y=24;y<155;y+=17)for(let x=(y%2)*10;x<480;x+=20){
    for(let d of [-1,1]){
      line(x,y,x+d*6,y+7,'#673c3921')
      line(x+d*6,y+7,x,y+14,'#fff6db42')
      oval(x+d*2,y+7,2,2,'#77484219')
    }
  }
  fade(0,20,'65545a','998378')
  box(0,20,480,3,'#f9dfbe')
  for(let x=28;x<480;x+=62){
    oval(x,14,5,2,'#51454c');box(x-3,13,7,2,'#fffdec')
    glow(x,14,22,'#fff4c48f')
  }
  for(let i=0;i<420;i++)box(rand(480),158+rand(58),rand(18),1,'#ffb46532')
}
function drapes(x,w,pink=false){
  const colors=pink?['#754955','#ac7276','#c88f8a','#8e5c66']:['#242334','#474152','#565465','#373347']
  box(x,23,w,135,'#555162');box(x+7,38,w-14,85,'#373345')
  box(x+w/2,36,4,91,'#b3a19b');box(x,122,w,36,'#aa9489')
  for(let j=0;j<w;j+=3)box(x+j,24,3,133,j%2?'#f8e6d090':'#ffeadb75')
  for(let j=0;j<320;j++)box(x+rand(w),27+rand(127),1,3,'#fffaf933')
  for(let d of [x-6,x+w-24])for(let i=0;i<12;i++)
    box(d+3*i,22,3,137+sin(i)*2,colors[i%4])
}
function chandelier(kitchen=false){
  glow(240,15,73,kitchen?'#ffebc4bd':'#dbdbff9a')
  oval(240,6,16,5,'#725962');oval(240,5,14,4,cream)
  if(kitchen){
    for(let [x,y,a,b] of [[214,14,24,8],[266,14,24,8],[228,21,15,6],[252,21,15,6],[240,26,10,5]]){
      for(let j=0;j<110;j++)box(x+cos(j*.06)*a,y+sin(j*.06)*b,2,2,'#fff9ed')
    }
  }else for(let j=0;j<17;j++){
    const x=241+(j-8)*6,y=24+sin(j*2.7)*6
    line(240,8,x,y,'#b6aabf');oval(x,y,4,4,'#c7c3ed');oval(x-1,y-1,2,2,'#fffaff')
    glow(x,y,11,'#ebebff91')
  }
}
function tree(x,y,t){
  oval(x,y,54,9,'#432a3588')
  pine(x,y,161,false,false)
  for(let j=0;j<6;j++){
    const w=10+j*6
    for(let i=-w;i<=w;i++){
      const b=y-125+j*20+7*(1-i*i/(w*w))
      box(x+i,b,1,1,'#dac8a6')
      if((i+w)%13===4){
        oval(x+i,b+3,3,4,[cream,'#df8a97','#e9b377'][rand(3)])
        box(x+i-1,b+1,2,2,'#ffffff')
        if(sin(t*2+i+j)>.35)glow(x+i,b,10,'#ffe4a8ba')
      }
    }
    const a=x+(j%2?1:-1)*w*.55,b=y-128+j*20
    for(let d of [-1,1]){
      oval(a+d*3,b,3,3,cream);line(a,b,a+d*3,b+6,cream,2)
    }
  }
  for(let d of [-1,1])oval(x+d*5,y-145,5,4,cream)
}
function sofaView(t,holiday){
  walls()
  drapes(89,139);drapes(308,150)
  chandelier()
  poly('#d9ac72',155,153,374,153,480,210,40,210)
  for(let j=0;j<3;j++){
    line(155+8*j,154,44+10*j,209,'#fff0c1',2)
    line(374-8*j,154,479-10*j,209,'#996038',2)
  }
  for(let i=0;i<20;i++){
    const a=i*PI/10
    oval(262+cos(a)*61,193+sin(a)*14,12,4,'#a87149')
    oval(262+cos(a)*60,192+sin(a)*14,9,3,'#f1cb93')
  }
  oval(261,192,42,11,'#ffe3ae');oval(261,192,34,8,'#b68150')
  // Upholstered modules wrap around the corner between the two windows.
  for(let i=0;i<6;i++){
    const x=104+i*52,y=70+Math.abs(i-2.5)*11
    oval(x+26,y,27,11,'#fae2c9')
    box(x,y,54,69,'#917271');box(x,y,52,47,'#e1c4b1')
    const rise=i<3?-11:11
    for(let k=0;k<53;k++){
      const b=y+40+r((k-26)*rise/52)
      box(x+k,b,1,16,'#f8ddbf');box(x+k,b+16,1,12,'#be9e96')
      box(x+k,b+28,1,6,'#765047')
      if(k===0)box(x+k,b,1,27,'#967c75')
    }
    for(let j=0;j<3;j++){line(x+8+j*16,y-4,x+11+j*16,y+26,'#d0b1a3');box(x+9+j*16,y+8,2,2,'#a7847c')}
  }
  for(let x of [98,411]){
    oval(x,131,12,9,'#fae0c3');box(x-11,132,22,35,'#c5a799')
    poly('#343446',x-11,121,x+19,113,x+27,136,x-4,139)
  }
  oval(452,151,16,16,ink);oval(452,151,13,13,'#796e6b');oval(452,151,4,4,ink)
  line(453,165,480,165,ink,4);line(465,164,476,91,ink,3);line(475,106,464,117,ink,3)
  poly('#51627b',360,132,390,112,407,125,381,143)
  for(let i=0;i<8;i++)line(364+i*3,132-i*2,380+i*3,142-i*2,'#67768e')
  if(holiday)tree(57,184,t)
}
function tvView(t,mode){
  walls();drapes(-33,102)
  box(84,34,83,20,'#886d60');box(83,31,82,19,'#fff1d8')
  box(87,46,74,3,'#ac9586');box(117,43,16,2,ink)
  box(74,86,109,74,'#181520');box(77,88,103,23,'#312536')
  box(71,112,115,8,ink);box(76,114,104,4,cream)
  for(let i=0;i<26;i++)box(76+i*4,114,1,4,ink)
  box(85,125,89,27,'#2c2130');box(77,90,3,17,'#5b4550')
  box(228,32,118,60,ink);box(231,35,112,54,'#252341')
  if(mode==='feast'){
    glow(288,55,43,'#e33c9ca1');label('МУЗ-ТВ',287,45,17,'#fff7dd')
    for(let i=0;i<21;i++){
      const h=10+sin(t*4+i*.7)*7
      box(235+i*5,86-h,4,h,i%2?'#4edbef':'#ee729e')
    }
  }else if(mode==='console'){
    glow(290,57,51,'#ce59bfba');label('VI',286,45,30,gold)
  }
  for(let i=0;i<120;i++){
    const y=42+36*(1-Math.sqrt(1-((i-60)/61)**2))
    box(368+i,y,1,159-y,'#53475a');box(368+i,y,1,4,'#f6dfc2')
  }
  box(403,63,52,74,'#231c29');box(405,67,48,66,'#312332');box(409,97,5,2,gold)
  for(let j=0;j<3;j++){box(370,80+j*25,14,22,'#92a2c9');box(373,81+j*25,11,19,'#3b344a')}
  if(mode==='feast')chandelier()
}
function passThrough(t,holiday){
  walls()
  box(202,31,257,131,'#66504d');box(208,36,244,125,'#dacca9')
  drapes(322,120,true)
  for(let j=0;j<4;j++){box(208+j*28,41,27,42,'#ab9788');box(209+j*28,42,25,40,'#d4c2b0')}
  box(205,95,162,69,'#d5b9a2');box(202,92,169,6,'#ffe9c9')
  box(36,38,132,79,'#503138');box(39,41,126,72,'#b68a50')
  box(43,44,118,64,'#8294a8');box(43,78,118,30,'#686540');box(43,92,118,13,'#466578')
  for(let x of [55,73,137,148]){
    box(x,62,3,29,'#603c30');oval(x,65,10,14,'#525938')
  }
  box(79,67,48,22,'#ac6b40');poly('#683825',71,69,105,49,133,69)
  box(95,73,10,16,'#412932');oval(119,87,9,10,'#482929');oval(119,87,6,7,'#ad764b')
  for(let j=0;j<12;j++)box(55+rand(88),93+rand(10),8,1,'#c7ae83')
  if(!holiday)return
  for(let j=0;j<20;j++){
    const x=213+j*12,h=14+rand(24)
    box(x,34,1,h,'#fff5d897')
    oval(x,34+h,1,2,cream)
    if(sin(t*2+j)>0)glow(x,34+h,9,'#ffb8559a')
  }
  for(let i=0;i<133;i++)box(36+i,35+5*sin(i/42)+rand(6),3,3,i%2?gold:'#996231')
  for(let x of [227,345])pine(x,92,33,false,true)
  box(271,78,13,14,'#dc9f77')
  for(let j=0;j<7;j++){
    const x=260+j*6,y=61+rand(14)
    line(277,81,x,y,'#2c6949',2);oval(x,y,3,4,j%2?'#df3151':'#fb9489')
  }
  for(let j=0;j<93;j++){
    let x=205+Math.min(79,j)*2,y=95+Math.max(0,j-79)*3
    oval(x,y+rand(5),4,4,j%2?'#153b31':'#295443')
    if(j%6===0)oval(x,y+5,3,4,j%12?'#edb746':'#ba4252')
  }
}
function chair(x,y,w){
  oval(x,y,w,12,'#dc9f9e');box(x-w,y,w*2+1,60,'#a16c74')
  for(let i=-w;i<=w;i++)for(let j=-7;j<54;j++){
    if((i+j)%18===0||(i-j)%18===0)box(x+i,y+j,1,1,'#714652')
    else if((i+j)%18===1)box(x+i,y+j,1,1,'#d29494')
  }
}
function diningWall(t){
  walls(false)
  box(0,40,96,79,'#5d474a');box(0,46,87,68,'#27202d')
  for(let j=0;j<8;j++){
    box(6+j*11,45,1,21+j%3*7,'#77626a')
    glow(6+j*11,66+j%3*7,6,'#ffc46094')
  }
  pine(36,112,35,false,true);box(0,111,108,5,'#ffedcd')
  box(407,29,73,130,'#af9484');box(413,34,67,119,'#d8c2ad')
  box(422,55,58,27,cream);box(426,58,38,20,ink)
  box(421,85,59,46,ink);box(423,94,57,3,'#a59894')
  chandelier(true)
  for(let j=0;j<4;j++){
    const x=174+44*j,y=33+10*(j%2)
    box(x-17,y,36,44,'#67545a');box(x-15,y+1,32,40,'#fff2dc')
    const pencil='#917367'
    oval(x,y+16,9,11,pencil)
    if(j===0||j===3)box(x-9,y+16,19,15,pencil)
    oval(x,y+18,7,9,'#fae2c6')
    for(let d of [-1,1]){
      box(x+d*3-1,y+17,3,1,pencil)
      if(j===1){box(x+d*3-2,y+15,5,4,pencil);box(x+d*3-1,y+16,3,2,cream)}
      line(x+d*2,y+27,x+d*11,y+34,pencil)
    }
    box(x-2,y+22,4,1,pencil)
    if(j===0)box(x-7,y+10,15,4,pencil)
  }
  for(let x of [104,161,319,376])chair(x,121,30)
}
function cabinets(){
  walls(false)
  box(4,26,472,140,'#625150')
  for(let j=0;j<6;j++){
    for(let y of [28,56])box(72+j*55,y,54,27,'#c9b3a3')
    box(72+j*55,84,55,44,'#a49282')
    box(72+j*55,128,54,35,'#c2a897')
  }
  box(6,27,65,136,'#c8af9e');box(10,55,57,27,cream);box(14,58,39,20,ink)
  box(10,84,57,41,ink);box(13,91,51,3,'#a3a0a9');box(16,98,45,21,'#2e2832')
  box(404,27,69,27,'#b8a094');box(404,57,69,75,'#ad9381');box(404,134,69,30,'#ad9381')
  for(let j=0;j<22;j++)box(412+rand(53),62+rand(58),4,5,['#923647','#3e6168','#535086',gold][j%4])
  box(404,104,4,25,ink);box(404,136,4,19,ink)
  box(71,122,332,6,'#ffebc9');box(79,99,28,23,ink);box(84,103,10,7,'#92868a')
  oval(124,113,10,9,cream)
  for(let i=0;i<35;i++)box(160+cos(i*.094)*9,115-sin(i*.094)*16,2,3,'#594e4d')
  box(133,120,56,4,'#75696b')
  for(let x of [269,306,365]){
    oval(x,115,13,9,ink);box(x-13,108,27,8,'#27222b');box(x-11,107,23,2,cream)
  }
  for(let x of [122,255,353])glow(x,96,55,'#ffde9870')
  for(let x of [91,161,319,389])chair(x,132,29)
}
function kitchenView(mode,t){
  if(mode==='rolls'||mode==='cats')cabinets()
  else if(mode==='home'){
    walls(false);drapes(113,285,true)
    oval(56,73,26,26,'#2f4538');oval(63,68,16,17,'#b47a4a')
    line(56,73,40,80,cream);line(56,73,63,59,cream)
    chandelier(true)
    for(let x of [102,182,302,378])chair(x,117,32)
  }else diningWall(t)
}
