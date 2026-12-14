'use strict'
// Planar shapes rasterized on the same grid as the character sprites.
function poly(c,...p){
  let y0=Infinity,y1=-Infinity
  for(let i=1;i<p.length;i+=2){y0=Math.min(y0,p[i]);y1=Math.max(y1,p[i])}
  for(let y=Math.ceil(y0);y<y1;y++){
    let xs=[]
    for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
      const a=p[i+1],b=p[j+1]
      if((a>y)!==(b>y))xs.push(p[i]+(y-a)*(p[j]-p[i])/(b-a))
    }
    xs.sort((a,b)=>a-b)
    for(let i=0;i<xs.length;i+=2)box(xs[i],y,r(xs[i+1])-r(xs[i])+1,1,c)
  }
}
function terminal(t){
  fade(0,270,'aea699','f8eee0')
  for(let i=0;i<6;i++)line(i*104-20,0,240+(i-2.5)*56,78,'#716960',2)
  for(let i=0;i<3;i++)box(0,12+i*25,480,3,'#897e77')
  for(let x of [51,381]){box(x,42,63,5,cream);glow(x+30,44,45,'#fff6b08c')}
  box(0,73,480,129,'#7c7b74')
  box(0,77,480,116,'#e5e0d6')
  box(163,78,154,121,'#918777');box(170,82,140,105,'#fff4d8')
  for(let i=0;i<5;i++){
    box(175+i*27,108,25,53,'#646364')
    box(176+i*27,111,22,49,i===2?'#f8e9ba':'#b0c1ba')
    box(177+i*27,102,21,5,'#275e51')
  }
  poly('#d4cbb6',170,159,309,159,440,230,30,230)
  for(let i=-2;i<3;i++)line(240+i*31,160,240+i*88,229,'#afa496')
  for(let x of [181,211,276]){
    box(x-6,146,5,16,ink);box(x+2,146,5,16,ink)
    guest(x,151,.76,t,'#40323c','#4f5063')
  }
  for(let x of [54,319]){
    box(x,78,106,114,'#918e88');box(x+3,81,100,109,'#e9e9df')
    box(x+12,90,81,80,'#bbc3c1');box(x+14,92,77,76,'#d7dcda')
    box(x+22,111,59,31,'#286453')
    for(let k=0;k<4;k++)box(x+29,117+k*5,45,2,'#c7ddd4')
  }
  box(132,5,216,67,'#484749');box(135,7,210,63,'#e6f0e9')
  box(135,7,210,23,'#125748')
  label('ТАМОЖЕННЫЙ КОНТРОЛЬ',240,10,10,cream)
  label('CUSTOMS CONTROL',240,21,7,'#c4edcb')
  oval(168,49,10,10,'#16805d')
  label('ЗЕЛЁНЫЙ КОРИДОР',257,40,11,'#194d40')
  label('GREEN CHANNEL',257,55,7,'#3b786b')
  person(1,111,230,2.88,t,'flight',2)
  person(0,340,245,2.65,t,'flight')
  line(72,166,19,88,ink,18);line(73,167,20,89,'#ece6d8',16)
  oval(27,89,10,10,'#ffb689');line(20,88,15,82,'#ffc091',5)
  for(let k=0;k<4;k++)box(20+k*4,72+k%2*2,3,14,'#ffc091')
}
function cabin(t){
  fade(0,270,'bdbabd','fdf0dc')
  for(let i=0;i<5;i++){
    const x=99*i-7
    box(x,0,97,27,'#ede7df');box(x,23,97,4,'#aaa8ac')
    box(x+37,16,23,5,'#928f95');box(x+39,19,19,2,'#d1ced0')
    oval(x+48,82,31,45,'#a4a4b1');oval(x+48,82,28,42,'#fff8e6')
    oval(x+48,82,23,37,'#6fb9df')
    for(let j=0;j<20;j++){
      const k=(j*19+80-r(t*10)%36)%36
      oval(x+31+k,86+sin(j*3)*11,4,3,'#e7f6f7')
    }
  }
  box(0,132,480,76,'#797e98')
  for(let x of [3,172,307,475]){
    oval(x,103,63,22,'#1e2b45');box(x-63,103,127,99,'#1e2b45')
    box(x-58,105,116,91,'#354667');box(x-39,86,78,29,'#ebedf0')
    box(x-39,109,78,4,'#82a3b2')
  }
  person(0,172,220,2.48,t,'flight',2);person(3,307,213,2.6,t,'flight',2)
  box(78,188,323,14,'#9394a2');box(78,188,323,4,'#ddd8ce')
  const u=Math.min(1,t/1.5)
  for(let i=0;i<26;i++){
    const dx=sin(u*PI)*i*.38
    box(199+dx,187-i,23,1,'#fff2dd');if(i<19)box(201+dx,187-i,19,1,'#ff8728')
  }
  if(u>.3)oval(208+u*79,164-sin(u*PI)*33+5*u,2,3,'#f9821c')
}
function barbecue(t){
  fade(0,195,'2c2732','896346')
  for(let x=0;x<480;x+=28)box(x,2,2,48,'#493538')
  for(let i=0;i<8;i++){
    const x=26+61*i
    box(x,0,2,19,ink);oval(x,20,8,4,'#181824');box(x-5,23,11,2,cream);glow(x,25,23,'#ffc87586')
  }
  for(let x of [0,350]){
    box(x,46,130,94,'#deb880')
    for(let i=0;i<17;i++)box(x+8*i,46,2,91,'#9b633e')
    box(x,49,130,49,'#7b5541')
    for(let i=0;i<4;i++){
      box(x+32*i,52,29,44,'#e7b371')
      for(let j=0;j<4;j++)box(x+32*i+3,56+j*10,24,7,j%2?'#ce743c':'#663538')
    }
  }
  box(197,0,84,135,'#987863');box(204,0,71,135,'#bb956e')
  box(214,27,51,81,ink);box(217,30,45,75,'#82635c')
  label('한식',239,46,17,cream)
  box(0,123,480,37,'#532c31')
  person(2,141,174,2.19,t,'cafe');person(0,337,174,2.19,t,'cafe')
  poly('#ad6b3b',43,138,434,138,480,202,480,270,0,270,0,202)
  for(let i=0;i<50;i++)box(rand(408)+36,142+rand(66),rand(45),1,'#64312163')
  for(let d of [-1,1]){
    for(let i=0;i<3;i++){
      const x=239+d*(114+34*i),y=153+(i%2)*26
      oval(x,y+3,19,8,'#412936');oval(x,y,19,8,'#e8d8c6');oval(x,y,15,6,['#bb5033','#8c9a50','#602c21'][i])
    }
    const dy=sin(t*2+d)*7
    for(let i=0;i<2;i++)line(239+d*71,124+dy+i*5,239+d*27,157+i*2,'#402928',2)
    oval(239+d*75,123+dy,7,6,'#fab386')
  }
  for(let [y,a,b,c] of [[178,84,26,ink],[169,78,26,'#56505b'],[163,79,26,'#fff1c8'],[163,73,23,'#a79478'],[165,65,19,'#d38731']])oval(239,y,a,b,c)
  for(let i=0;i<65;i++)oval(193+rand(92),156+rand(18),4,2,['#6d8b3c','#ffc748','#b43c28','#edd286'][rand(4)])
  for(let k=0;k<4;k++)for(let j=0;j<36;j++)box(210+k*18+sin(j*.21-t*3+k)*4,150-j,3,1,'#fffbea80')
}
function bay(t,cable){
  fade(0,128,'4898cc','fae6c4')
  for(let i=0;i<36;i++)oval(rand(480),rand(68),8+rand(26),2+rand(3),'#fffaf16b')
  for(let j=0;j<3;j++)for(let x=0;x<480;x++){
    const y=76+j*14+sin(x/73+j*.36)*21+sin(x/17)*3+rand(2)
    box(x,y,1,80,['#6994a6','#477c88','#2e6965'][j])
  }
  for(let i=0;i<42;i++){
    const x=260+rand(220),h=4+rand(17)
    box(x,119-h,9,h,'#e1ccac');box(x,117-h,9,3,'#af6746')
    for(let k=4;k<h;k+=5)box(x+1,119-k,7,2,'#705856')
  }
  fade(119,151,'32799b','5adacf')
  for(let i=0;i<530;i++)box(rand(480)+sin(t+i)*4,120+rand(108),2+rand(10),1,'#acfff7a6')
  if(cable){
    label('VINPEARL',362,71,13,'#264553');label('VINPEARL',361,70,13,'#fffada')
    // Both carrier positions and support heights come from the cable curve.
    const posts=[[-52,-23,239],[103,39,193],[233,64,151],[309,81,131],[478,111,120]]
    for(let i=1;i<4;i++){
      const [x,y,b]=posts[i],w=22-i*4
      oval(x,b+3,w+7,3,'#183b5688')
      box(x-w,b-6,w*2,9,'#a93236')
      for(let j=0;j<8;j++){
        const a=y+(b-y)*j/8,h=(b-y)/8,v=w*(j+2)/10
        const c=j%3?'#ece2d5':'#b83438'
        for(let d of [-1,1]){
          line(x+d*v,a,x-d*(v+1),a+h,c)
          line(x+d*v,a,x+d*(v+1),a+h,'#8e3437',2)
        }
        box(x-v,a,v*2,2,c)
      }
      box(x-w,y-2,w*2,5,'#702536')
    }
    function track(x){
      const i=posts.findIndex(p=>p[0]>=x)
      const [a,b]=posts[i-1],[u,v]=posts[i],k=(x-a)/(u-a)
      return b+(v-b)*k+sin(PI*k)*4
    }
    for(let x=0;x<478;x++)box(x,track(x),1,2,ink)
    for(let i=0;i<6;i++){
      const x=477-((i*93+t*15)%558)
      if(x< -35)continue
      const y=track(x),w=r(18-x*.028)
      box(x-3,y-1,7,3,ink);line(x,y,x-w*.2,y+w*.65,ink,2)
      const top=y+w*.65
      box(x-w,top,w*2,w*1.52,ink)
      box(x-w+2,top+2,2*w-4,w*.78,'#51758b');box(x,top,2,w,ink)
      box(x-w+1,top+w,2*w-2,w*.33,'#b53540')
    }
    return
  }
  fade(151,119,'f7c988','feebc1')
  for(let x=0;x<480;x++){
    let y=148+sin(x*.07+t*1.6)*2
    box(x,y,1,4,'#e6fff1')
  }
  for(let i=0;i<200;i++)box(rand(480),155+rand(50),3,1,'#e5af72')
  for(let x of [70,405]){
    box(x,102,3,74,'#6b4c37')
    for(let i=0;i<6;i++)poly(i%2?'#ee8257':cream,x,87,x-54+i*18,109,x-36+i*18,109)
    for(let j of [0,1]){
      const a=x-47+j*44,b=174+j*4
      oval(a+22,b+8,25,3,'#c68653')
      line(a,b-19,a+10,b,'#674537',4);box(a+10,b,32,4,'#69473d')
      box(a+10,b+4,3,4,'#644438');box(a+37,b+4,3,4,'#644438')
      line(a+2,b-19,a+12,b-3,cream,5);box(a+11,b-3,33,4,cream)
    }
  }
  for(let x of [0,480]){
    const a=x?446:34
    line(x,191,a,46,'#694534',9)
    for(let j=0;j<13;j++){
      const dx=cos(j*2.4)*78
      for(let i=0;i<36;i++)box(a+dx*i/36,46+sin(j*3)*i-16*sin(i*.09),6,9-i*.17,['#286057','#42885b','#75ad5c'][j%3])
    }
  }
  family(240,190,1.66,t,'beach')
}
function park(t){
  fade(0,175,'3575aa','ffbd98')
  for(let x=0;x<480;x++)box(x,130+sin(x*.05)*9,1,52,'#284653')
  for(let x=0;x<477;x++){
    const y=90+26*sin(x*.047)
    box(x,y,1,4,'#672f50')
    if(x%13===0)box(x,y,2,150-y,'#61324e')
  }
  const a=328,b=84
  for(let d of [-1,1])line(a,b,a+d*37,164,'#893a52',7)
  for(let i=0;i<28;i++){
    const angle=(i/14+t*.026)*PI,x=a+cos(angle)*72,y=b+sin(angle)*72
    line(a,b,x,y,'#fff0c8')
    line(x,y,a+cos(angle+PI/14)*72,b+sin(angle+PI/14)*72,'#f37160',3)
    box(x-5,y,11,9,ink);box(x-4,y+1,9,6,[gold,'#f46b48','#7bc1db'][i%3])
    glow(x,y,9,'#fff99585')
  }
  oval(a,b,10,10,'#9b3548');oval(a,b,6,6,gold)
  fade(164,106,'d38e72','643953')
  for(let i=0;i<8;i++)box(0,166+i*i*2,480,1,'#9f5b5e')
  for(let i=0;i<15;i++)line(240,130,i*55-110,245,'#e8a47f')
  for(let j=-2;j<3;j++){
    const x=116+j*43,h=[85,106,119][2-Math.abs(j)],y=164-h
    box(x-21,y,43,h,'#58364f')
    poly('#24384e',x-24,y,x,y-36,x+24,y)
    line(x-24,y,x,y-35,'#93ce75',2);line(x+24,y,x,y-35,'#93ce75',2)
    box(x-22,y,45,3,'#95ff64')
    for(let k=0;k<2;k++){
      const v=y+19+k*31
      oval(x,v,10,13,'#8ec960');box(x-10,v,21,15,'#8ec960')
      oval(x,v,7,10,'#232a44');box(x-7,v,15,12,'#293048');box(x,v-9,1,23,'#baff75')
    }
    glow(x,y,30,'#7eff5885')
  }
  oval(116,131,28,32,gold);box(88,131,57,33,gold)
  oval(116,131,25,29,ink);box(91,131,51,33,ink)
  label('Vinpearl',116,88,13,cream)
  for(let x of [12,220,425,453]){
    box(x,132,5,34,'#35253b');oval(x+2,129,5,6,cream);glow(x,130,21,'#ffd262b0')
  }
  family(236,199,1.65,t,'park')
}
function scooters(t){
  fade(0,130,'65aaca','fce5b2')
  for(let j=0;j<7;j++){
    const x=j*85-r(t*22)%85,y=9+j%3*12
    box(x,y,83,151,['#c96e49','#efbf79','#5a9c92'][j%3])
    for(let i=0;i<3;i++){
      box(x+7+i*25,y+7,18,29,'#ffe9b8');box(x+9+i*25,y+9,14,25,'#36516b')
    }
    box(x,54,83,9,'#744238')
    box(x+5,84,72,61,'#3b3747')
    for(let i=0;i<5;i++){
      box(x+8+i*14,94,2,46,'#b69771')
      box(x+9+i*14,112,10,16,i%2?'#cb7956':'#bfa067')
    }
    box(x,63,83,21,['#85374a','#20706e','#314f79'][j%3])
    label(['CÀ PHÊ','BÁNH MÌ','PHỞ'][j%3],x+41,68,11,cream)
    for(let i=0;i<10;i++)box(x+i*8,84,8,7,i%2?cream:'#e5915d')
  }
  box(0,140,480,13,'#c79972');box(0,153,480,117,'#504c58')
  for(let i=0;i<8;i++)box(80*i-r(t*130)%80,193,40,3,'#ffc471')
  for(let j=0;j<2;j++){
    const x=144+j*180+sin(t+j)*8,y=175+j*6
    oval(x,y+12,65,4,'#292537')
    for(let dx of [-37,39]){
      oval(x+dx,y,14,14,ink);oval(x+dx,y,9,9,'#aca8ae');oval(x+dx,y,5,5,'#575064')
      line(x+dx,y,x+dx+cos(t*9)*7,y+sin(t*9)*7,cream,2)
    }
    const c=j?'#cb4746':'#4c95ba'
    person(j?0:2,x-12,y-5,1.46,t,'park')
    box(x-50,y-10,81,5,ink);oval(x-24,y-18,30,13,c)
    box(x-49,y-29,52,6,ink);box(x-49,y-20,8,4,'#ffb78b')
    poly(c,x+12,y-7,x+25,y-44,x+36,y-41,x+34,y-12,x+20,y-5)
    line(x+38,y,x+27,y-27,'#a8aabd',3)
    line(x+21,y-40,x+32,y-52,ink,4);box(x+11,y-52,24,4,ink)
    line(x+3,y-28,x+14,y-50,'#f5b18a',5)
    oval(x+34,y-50,7,6,c);oval(x+38,y-51,3,4,cream)
    line(x+25,y-52,x+20,y-63,ink,2);oval(x+19,y-63,5,3,'#cadfdf')
    line(x-16,y-26,x+3,y-24,ink,8);line(x+3,y-24,x+8,y-10,ink,7)
    box(x+7,y-10,12,4,cream)
    box(x-44,y-23,24,2,'#ffffff77');box(x-42,y-10,25,2,'#252434')
    line(x+28,y-16,x+41,y-18,c,4);line(x+41,y-18,x+49,y-14,c,4)
  }
}
function quad(x,y,s,t,riders){
  if(riders){
    person(2,x-34,y-41,1.88,t,'trail')
    person(0,x+27,y-42,1.88,t,'trail')
    oval(x-34,y-141,33,12,'#293043');box(x-63,y-138,63,8,'#151826')
    box(x-53,y-136,39,2,'#b59254')
    oval(x+27,y-143,31,14,'#52595b')
    box(x-4,y-144,62,7,'#a8b2ae')
    for(let d of [-1,1])box(x+27+25*d-3,y-137,8,35,'#262a36')
    oval(x+27,y-99,21,9,'#292e38');box(x+14,y-102,27,3,'#485259')
  }
  at(x,y,s,()=>{
    oval(0,0,61,6,'#20264166')
    box(-45,-28,89,20,ink)
    box(-54,-51,28,21,'#192331');box(-55,-52,30,5,'#394456')
    box(-48,-44,7,5,'#596273')
    box(-26,-37,38,10,'#252432');box(-26,-37,35,3,'#544f56')
    poly('#2b3541',-57,-33,-29,-35,-16,-26,4,-26,17,-43,43,-42,56,-31,47,-21,-55,-21)
    for(let d of [-1,1]){
      const a=d*35
      oval(a,-15,17,17,'#171922')
      for(let j=0;j<16;j++)box(a+16*cos(j*PI/8)-2,-17+16*sin(j*PI/8),5,5,'#252633')
      oval(a,-15,12,12,'#393a46');oval(a,-15,9,9,ink)
      for(let j=0;j<6;j++)line(a,-15,a+cos(j*PI/3)*8,-15+sin(j*PI/3)*8,'#929296',2)
      oval(a,-15,4,4,'#53525a')
      line(a-20,-24,a-13,-34,'#47505b',4);box(a-12,-34,24,4,'#47505b');line(a+11,-34,a+19,-24,'#47505b',4)
    }
    box(-17,-15,35,4,'#7c8790')
    if(!riders){
      poly('#adc5da9c',18,-42,9,-65,30,-65,38,-42)
      line(9,-65,30,-65,'#536479');line(30,-65,38,-42,'#536479')
    }
    line(16,-38,11,-49,ink,3);box(4,-49,18,3,ink)
    box(30,-41,18,3,'#747780')
    line(44,-38,53,-34,'#fffada',3);glow(51,-35,19,'#fff29a91')
    if(riders)for(let j=0;j<60;j++)box(-48+rand(98),-27+rand(20),2,2,'#967953')
  })
  if(riders){
    for(let dx of [-34,27]){
      line(x+dx-10,y-63,x+dx-6,y-29,'#494338',12)
      box(x+dx-8,y-28,21,8,'#252330')
    }
  }
}
function snowTrip(t,rescue){
  mountain(t,true)
  for(let i=0;i<34;i++){
    const x=rand(480),y=75+rand(33)
    line(x,154,x+4,y,'#504559',2)
    for(let d of [-1,1])line(x+2,126,x+17*d,y+4,'#635469')
  }
  if(!rescue)person(0,212,136,1.91,t,true)
  quad(rescue?133:228,186,rescue?1.52:1.93,t,false)
  for(let i=0;i<70;i++){
    const x=(rescue?133:228)-94+rand(190),y=169+rand(24)
    oval(x,y+3,14,7,'#bdcce6');oval(x,y,14,7,'#eef4ff')
  }
  if(!rescue)return
  const x=385+Math.max(0,1-t*.54)*177
  at(x,174,1.25,()=>{
    oval(-16,-7,34,10,ink)
    for(let j=0;j<4;j++){oval(-38+j*15,-7,6,6,'#79788a');oval(-38+j*15,-7,3,3,ink)}
    line(-20,-14,-44,0,'#444955',3)
    box(-58,0,36,3,'#191725');line(-59,0,-63,-5,ink,3)
    poly('#bf3741',-47,-15,-35,-32,-17,-34,0,-22,46,-22,38,-15,-11,-10)
    poly('#7f9fbd',-35,-32,-28,-48,-16,-48,-18,-32)
    line(-12,-27,-6,-37,ink,3);box(-12,-38,15,3,ink)
    box(0,-26,40,6,ink);box(-39,-26,11,4,cream)
  })
  family(257,189,1.44,t,true,[0,2])
}
function foothills(t){
  fade(0,151,'799dbc','f7e5b7')
  for(let i=0;i<3;i++)for(let x=0;x<480;x++){
    const y=68+21*i+sin(x/47+i)*18+cos(x/26)*11+rand(3)
    box(x,y,1,87,['#777f97','#536953','#849553'][i])
  }
  fade(137,133,'919d46','454a31')
  poly('#a7865b',315,137,325,137,449,221,41,221)
  for(let j=0;j<55;j++){
    const x=rand(480),y=143+rand(61)
    line(x,y,x-3,y-7,'#627037',2);box(x,y,4,2,'#efca6c')
  }
  for(let x of [18,51,100,402,439,461]){
    box(x,60,6,99,'#eadfc1')
    for(let j=0;j<9;j++)box(x,71+9*j,4,3,'#624d4b')
    for(let j=0;j<45;j++)oval(x-24+rand(47),28+rand(75),9,7,['#375841','#56723e','#8d9f47','#aebd55'][rand(4)])
  }
  quad(237,191,1.45,t,true)
}
function picnic(t){
  fade(0,270,'c38950','532a2e')
  for(let i=0;i<29;i++){
    box(i*17,0,2,146,'#5d352d');box(i*17+2,0,1,140,'#efbb7f')
    for(let j=0;j<7;j++)box(i*17+rand(15),rand(107),1,rand(45),'#5727164f')
    oval(i*17+7,rand(77),2,4,'#854020')
  }
  box(0,73,480,126,'#5e2335')
  for(let i=0;i<8;i++){box(i*60+1,76,58,87,'#83394a');box(i*60+1,76,58,3,'#a6515b')}
  for(let x of [0,410])box(x,124,70,72,'#a75258')
  person(2,70,178,2.1,t,'picnic');person(3,151,154,1.87,t,'picnic')
  guest(318,157,1.82,t,'#322333','#364058');guest(401,167,1.9,t,'#764533','#78767b')
  poly('#693423',84,132,391,132,470,235,0,235)
  for(let j=0;j<64;j++)box(83+rand(304),135+rand(74),30,1,'#c072424a')
  for(let x of [117,169,306,363]){
    oval(x,157,23,10,cream)
    for(let i=0;i<14;i++)oval(x+rand(26)-13,152+rand(10),5,3,i%3?'#8f4228':'#678235')
  }
  for(let x of [79,347,412]){box(x,166,19,24,'#dcd7ccbb');oval(x+9,166,10,4,cream);oval(x+9,166,8,3,'#c18a56')}
  person(0,230,264,3.54,t,'picnic',2)
  line(161,180,190,204,'#db8767',15);oval(165,180,13,13,'#eda17d')
  for(let d of [-1,1])line(161,177,163+d*12,147,'#ffc091',7)
}
function plaster(){
  fade(0,177,'ab9281','e4c4a0')
  for(let i=0;i<1800;i++)box(rand(480),rand(174),rand(4),rand(6),i%2?'#76544917':'#fff6dc22')
  box(0,0,480,9,'#f1e0c3')
  for(let x=45;x<480;x+=78){
    oval(x,6,6,2,'#947666');box(x-4,5,9,2,cream);glow(x,7,48,'#ffecaa84')
  }
  fade(158,112,'a3633d','6b392c')
  for(let i=0;i<16;i++)box(0,159+i*7,480,1,'#77452f')
}
function lounge(t,singing){
  plaster()
  const x=singing?168:317
  box(x,14,140,111,'#eedfc7');box(x+6,21,128,95,'#202a49')
  for(let i=0;i<20;i++)box(x+9+rand(117),64+rand(50),3,3,gold)
  box(x+68,18,4,99,'#d7c8b3')
  for(let d of [x-22,x+122])for(let i=0;i<10;i++)box(d+i*5,10,5,149,['#262736','#363744','#494757','#313443'][i%4])
  if(!singing){
    pine(69,154,143,false,true)
    box(138,16,134,69,'#29202b');box(142,20,126,60,'#2c2856')
    for(let i=0;i<22;i++){
      let h=8+sin(t*4+i*.7)*8
      box(144+i*5.6,77-h,4,h,i%2?'#4edbef':'#ee729e')
    }
    glow(207,45,38,'#f23d9abc');label('МУЗ-ТВ',205,32,19,'#fff6e8')
    glow(203,59,90,'#ac78ff35')
  }
  const left=singing?29:265,w=singing?421:205
  box(left,96,w,92,'#96888c')
  for(let i=0;i<4;i++){
    const a=left+i*w/4,b=w/4
    oval(a+b/2,99,b/2,21,'#eee0d5')
    box(a,97,b-2,57,'#ded2c9')
    for(let j=1;j<5;j++){
      line(a+j*b/5,89,a+j*b/5+5,139,'#c7bab7')
      box(a+j*b/5,105,3,2,'#a8989b')
    }
    box(a,150,b-2,20,'#f1ddcf')
  }
  for(let a of [left-9,left+w-24]){box(a,130,34,56,'#ac9b97');box(a,129,34,14,'#efe0d0')}
  if(!singing)return
  for(let a of [75,338]){
    poly('#446689',a,121,a+55,103,a+68,135,a+12,149)
    for(let j=0;j<12;j++)line(a+6+j*4,122-j,a+15+j*4,144-j,'#5b86a0')
  }
  person(2,176,208,2.52,t,'cafe',2);person(1,299,208,2.52,t,'cafe',2)
  for(let a of [176,299])for(let d of [-1,1]){
    oval(a+d*15,178,15,12,'#273149');box(a+d*15-14,179,29,30,'#35415b')
  }
  const dy=sin(t*3)*3
  line(136,155,158,132+dy,ink,8);oval(160,131+dy,9,9,'#4d5366')
  box(155,127+dy,10,3,'#9bacc3');oval(140,155,8,7,'#ffc091')
  box(306,151,46,22,ink);box(310,154,39,16,'#505973');oval(316,159,3,3,ink)
  dog(238,179+sin(t*2)*2,2.03,t,r(3*sin(t)))
  for(let j=0;j<3;j++){
    const h=(t*.35+j/3)%1
    const a=204+sin(h*6)*14,b=106-h*75
    oval(a,b,4,3,'#fff3cd');box(a+3,b-10,2,11,'#fff3cd');box(a+3,b-10,6,2,'#fff3cd')
  }
}
function meal(t,type){
  const cards=type==='cards'
  if(cards){
    plaster()
    for(let x of [25,123,221,319]){
      box(x,15,95,64,'#ede6de');box(x+1,19,91,54,'#d9d4cd');box(x+37,69,23,2,'#827875')
    }
    box(0,82,480,55,'#767171')
    for(let x of [147,212,277,342]){
      oval(x,115,31,34,'#955f71');box(x-31,115,63,38,'#a87485')
      for(let d of [-1,1])for(let i=0;i<4;i++)line(x-20+i*9,99,x-20+i*9+15*d,128,'#835469')
    }
    family(244,161,1.8,t,'cafe')
  }else{
    lounge(t,type==='sing')
    if(type==='sing')return
    family(232,163,1.39,t,'park')
    for(let [x,y,h,c] of [[48,177,'#382539','#799eab'],[107,163,'#7d4630','#c05f51'],[360,163,'#51313e','#876798'],[426,177,'#3b3040','#905036']])guest(x,y,1.42,t,h,c)
  }
  poly('#382e32',57,140,423,140,492,226,-12,226)
  poly(cards?'#494549':'#e8d6b7',58,141,422,141,484,216,-4,216)
  for(let j=0;j<700;j++)box(40+rand(400),142+rand(64),2,1,'#62393224')
  if(cards){
    for(let j=0;j<9;j++){
      const x=162+j*20,y=154+sin(j)*7
      box(x,y,17,25,cream)
      if(j%3){box(x+1,y+1,15,23,'#bc3742');box(x+5,y+6,7,11,'#ef8153')}
      else label(j?'9':'А',x+8,y+5,12,'#932e46')
    }
    const p=Math.min(t,1)
    box(211+38*p,135+42*p,18,23,'#fff8dd');label('9',220+38*p,140+42*p,12,'#cb3442')
    box(98,155,35,27,'#c74649');label('36',115,160,12,cream)
    dog(378,196,1.74,t)
    return
  }
  for(let j=0;j<4;j++){
    const a=86+99*j
    oval(a,196,20,8,'#b89577');oval(a,195,19,8,cream)
    for(let d=-1;d<2;d++){
      oval(a+d*9,193,5,5,'#da7532')
      oval(a+d*9,191,4,4,'#ffab3d')
      box(a+d*9,187,3,2,'#81914a')
    }
  }
  for(let i=0;i<8;i++){
    const x=70+i*48
    oval(x,150,16,6,'#a07b67');oval(x,149,16,6,'#fff4d8')
    box(x+17,143,1,13,'#796756')
    box(x-22,140,7,13,'#e8ae61');box(x-22,140,7,2,cream)
  }
  for(let i=0;i<7;i++){
    const x=53+i*62,y=171+i%2*13
    oval(x,y+3,28,12,'#ad7458');oval(x,y,28,12,'#fff8e6')
    for(let j=0;j<40;j++)oval(x-18+rand(36),y-6+rand(12),4,2,['#7b9637','#c94b34','#ffcd48','#a04d33','#ef9d4f'][(i+rand(3))%5])
    if(i%2){
      oval(x,y,21,8,'#853b29')
      for(let j=0;j<5;j++){
        oval(x-12+6*j,y,5,7,'#c46634');line(x-15+6*j,y-2,x-11+6*j,y+2,'#f9b867')
      }
    }
    if(i%2===0){box(x+22,167,10,22,'#425841');box(x+24,158,6,10,'#385237');box(x+22,174,10,9,'#e3ac63')}
  }
}
