'use strict'
function snowSpray(t){
  for(const x of [160,295]){
    const depth=Math.min(t/3,1)
    for(let i=0;i<46;i++){
      const p=(t*1.35+i*.618)%1
      const dx=(24+rand(58))*p
      const y=174-(33+rand(46))*4*p*(1-p)+p*16
      const w=1+rand(4)
      box(x-17-dx,y,w,w,i%3?'#fbfeff':'#b8d5eb')
    }
    for(let j=0;j<20;j++){
      const a=x-36+rand(41),b=183+rand(9)-depth*(20-rand(9))
      oval(a,b+2,11,6,'#a4c4e3');oval(a,b,11,6,'#edfaff')
    }
  }
}
function juiceSpill(t){
  const u=Math.min(1,Math.max(0,(t-.4)*1.7)),tilt=u*Math.min(1,Math.max(0,(2.25-t)*2))
  for(let i=0;i<27;i++){
    const dx=tilt*i*.8
    box(199+dx,187-i,23,1,'#fff2dd')
    if(i<21-u*15)box(201+dx,187-i,19,1,'#ff8728')
  }
  for(let j=0;j<72;j++){
    const p=j/71
    if(t<.93+p*.48||t>1.82+p*.48)continue
    const a=238+p*53,b=162-18*sin(p*PI)+8*p+sin(t*12+p*7)*2
    box(a,b,4,6,'#fa7819');box(a,b,3,2,'#ffcf47')
  }
  if(t>1.4){
    const w=Math.min(1,(t-1.4)*3)
    oval(290,169,12*w,4*w,'#ee7823');oval(296,183,17*w,3*w,'#ffab25')
    for(let j=0;j<6;j++)box(283+j*3,170,2,w*(4+j%3*5),'#ea771e')
  }
}
function bayTraffic(t){
  for(let i=0;i<22;i++){
    const x=269+i*10,y=111+sin(i)*5
    glow(x,y,9,'#ffce6580');box(x,y,2,2,cream)
  }
  for(let d of [-1,1]){
    const x=d>0?(t*35+192)%620-70:549-(t*24+110)%620,y=d>0?179:151
    at(x,y,d>0?1:.7,()=>{
      ctx.scale(d,1)
      for(let j=0;j<32;j++)box(-55+rand(38),rand(7),6,1,'#f8ffffb0')
      poly(cream,-23,-7,26,-9,16,1,-18,1)
      box(-18,-3,36,3,'#c64543');poly('#28506e',-13,-8,-11,-16,3,-16,13,-8)
      box(-14,-17,19,2,cream);box(-5,-16,2,8,cream)
    })
  }
  const x=(t*26+155)%620-70,y=32+sin(t)*4
  oval(x,y,15,7,'#253449');oval(x+7,y-1,6,4,'#a6d9e3')
  line(x-11,y,x-33,y-4,'#39495a',3);box(x-33,y-9,3,10,'#c43c36')
  line(x-9,y+10,x+12,y+10,ink,2);box(x,y+5,2,6,ink)
  box(x-1,y-11,3,6,ink)
  const w=5+23*Math.abs(cos(t*18))
  box(x-w,y-11,w*2,2,ink)
}
function iceCart(t){
  oval(417,176,44,4,'#60374994')
  for(let x of [391,441]){
    oval(x,170,8,8,ink);oval(x,170,5,5,'#ffdfa1')
    box(x,117,3,44,'#813545')
  }
  box(383,143,69,25,'#84344d');box(385,145,65,21,'#ffd7af')
  box(388,149,59,13,'#c54963');label('ICE CREAM',417,151,8,cream)
  for(let i=0;i<6;i++){
    const x=394+9*i
    poly('#c68140',x-4,134,x+4,134,x,145)
    oval(x,133,4,4,['#ffd8db','#fffacd','#ae7551'][i%3])
  }
  box(379,142,76,4,cream)
  poly('#d34c61',377,116,392,102,443,102,457,116)
  for(let j=0;j<8;j++){
    const x=377+j*10,c=j%2?'#f68e8c':'#fff4cf'
    poly(c,x,116,x+10,116,399+j*6,103,393+j*6,103)
    box(x,116,10,5,c);oval(x+5,120,5,3,c)
    glow(x+4,122,6,'#ffca5680')
  }
}
function tire(x,y,w,spokes=false){
  oval(x,y,w,w,'#161525');oval(x,y,w-3,w-3,'#353441')
  oval(x,y,w-5,w-5,'#969591');oval(x,y,w-7,w-7,spokes?'#665b49':'#333543')
  for(let i=0;i<12;i++){
    const a=i*PI/6
    line(x,y,x+cos(a)*(w-6),y+sin(a)*(w-6),'#cecac0',spokes?1:2)
  }
  oval(x,y,5,5,ink);oval(x,y,3,3,'#a8a6a7')
}
function suv(x,y){
  at(x,y,1,()=>{
    oval(0,0,96,7,'#241d3088')
    poly('#171823',-92,-8,-91,-51,-77,-73,28,-73,55,-50,89,-43,95,-9)
    poly('#424357',-84,-46,-75,-68,24,-68,49,-46)
    for(let a of [-47,-7])box(a,-69,5,25,ink)
    line(-74,-71,25,-71,'#bebdc1',2)
    box(-83,-44,132,2,'#a9b0ba');box(-83,-36,131,19,'#242634')
    for(let a of [-43,3])box(a,-36,9,2,'#afa89f')
    box(65,-42,25,31,'#15141c')
    for(let j=0;j<7;j++)box(66,-40+j*4,24,1,'#a2a3a2')
    oval(78,-26,6,5,'#c6c1b6');label('L',78,-30,8,ink)
    box(48,-41,18,5,cream);box(-91,-44,6,9,'#cd4741')
    for(let a of [-56,36])tire(a,-16,19)
  })
}
function workshop(t){
  fade(0,270,'4a4850','938276')
  for(let y=5;y<161;y+=12)box(0,y,480,2,'#29273566')
  fade(160,110,'817875','454650')
  box(359,9,121,5,'#312c37')
  for(let i=0;i<5;i++){
    const x=365+i*23,y=18
    box(x,y,16,22,['#5a704e','#9f5342','#426281'][i%3]);box(x+2,y+7,12,8,cream)
  }
  box(163,13,180,6,'#fffcdd');glow(262,26,105,'#fff9c1aa')
  lexusFront(98,171)
  person(2,238,192,2.4,t,'work',3)
  line(256,129,268,146,ink,14);line(258,130,270,146,'#564e45',10)
  poly('#96613d',295,142,480,123,480,149,295,167)
  box(295,167,185,10,'#4c3733');box(301,177,12,48,'#323345');box(456,177,12,48,'#323345')
  benchTools()
  box(315,147,50,5,ink);box(327,129,25,18,'#395669')
  box(327,119,35,18,'#537181');box(355,118,7,21,ink)
  oval(324,130,16,16,'#25323d');oval(324,130,13,13,'#b7b9b8')
  for(let i=0;i<7;i++)box(324+9*cos(t*8+i),130+9*sin(t*8+i),2,2,'#767f89')
  oval(324,130,4,4,ink)
  const a=306+sin(t*3)*2
  line(267,151,a,132,'#f4af27',4);line(a,132,a+4,131,cream,2);oval(274,149,8,6,'#ffba88')
}
function dirtBike(x,y){
  at(x,y,1,()=>{
    oval(0,0,76,5,'#40252a75')
    for(let a of [-53,48]){
      tire(a,-22,23,true)
      for(let i=0;i<24;i++)box(a+22*cos(i*PI/12)-2,-24+22*sin(i*PI/12),4,4,ink)
    }
    line(-53,-22,-21,-84,'#bd8e42',5);line(-50,-22,-18,-84,cream,2)
    line(-19,-87,-5,-80,ink,4);box(-10,-85,14,4,ink)
    line(48,-22,0,-25,'#9b9993',6);line(48,-22,17,-52,'#818583',4)
    line(31,-54,0,-23,ink,6);line(-24,-62,0,-23,ink,6)
    oval(3,-34,14,13,'#47444a');oval(7,-32,7,7,'#838184')
    for(let j=0;j<4;j++)box(-11,-49+4*j,18,2,'#b1b1a7')
    poly('#cb1d32',-36,-72,-6,-64,21,-60,69,-68,37,-50,6,-45,-18,-54)
    poly('#f73e34',-31,-70,0,-60,-22,-44)
    poly('#f0e2d3',12,-56,46,-60,30,-46,7,-46)
    line(-5,-66,30,-63,ink,5);line(30,-63,57,-69,ink,5)
    line(37,-54,59,-59,'#96999c',6);box(-38,-81,14,18,'#ea2631')
    poly('#f32e32',-79,-56,-49,-62,-22,-57,-35,-53)
    box(-34,-78,9,11,cream)
  })
}
function september(t){
  pineWood(t)
  const x=119,bob=r(sin(2.4*t)*1.5)
  person(0,x,165+bob,1.96,t,'work')
  quad(x,187,1.36,t,false)
  for(let d of [-1,1]){
    const knee=x+d*19+5,y=145+bob,ankle=knee-5+2*sin(2*t+d)
    line(x+d*5-6,128+bob,knee-6,y,'#2d2b37',13)
    line(knee-5,y,ankle-5,170,'#363742',11)
    line(knee-3,y,ankle-3,169,'#53515a',2)
    box(ankle-5,175,18,7,ink);box(ankle-4,181,17,2,cream)
  }
  for(const d of [-1,1]){
    box(225+d*10,143,14,39,'#343441');box(224+d*11,179,17,7,ink)
  }
  guest(232,161,1.82,t,'#452e2c','#57654e')
  at(232,161,1.82,()=>{
    const dy=r(sin(t*2+232))
    box(-1,-33+dy,3,2,'#b55c45');box(-1,-34+dy,2,2,'#f29a70')
    for(const d of [-1,1]){
      const lean=r(sin(t*2.4+d)*2.5)
      const elbow=17*d,hand=18*d+lean,h=-4+dy
      for(const [w,c] of [[7,ink],[5,'#57654e']]){
        const v=(w-1)/2
        line(11*d-v,-20-v,elbow-v,-13-v,c,w)
        line(elbow-v,-13-v,hand-v,h-v,c,w)
      }
      oval(hand,h,3,3,ink);oval(hand,h,2,2,'#ffc091')
      box(hand-d*2,h-1,2,2,'#ffcb94')
    }
  })
  dirtBike(370,188)
}
function airSeats(t){
  for(let i=0;i<6;i++){
    const x=12+i*89
    box(x,0,85,19,'#ccc8c2');box(x+27,11,26,4,'#99918a')
    oval(x+32,77,29,43,'#e3ded8');oval(x+32,77,25,39,'#9b9698')
    oval(x+32,77,22,36,'#91d5f7')
    for(let j=0;j<13;j++)oval(x+18+(j*19+96-r(t*4)%30)%30,85+sin(j)*9,6,3,'#ecfbff')
    guest(x+4,133,.99,t,'#513139',['#b96750','#3792a2','#a8687c'][i%3])
  }
  box(0,125,480,100,'#67687b')
  for(let i=0;i<6;i++){
    const a=85*i-30
    poly('#24283f',a-8,83,a+15,83,a+32,166,a+66,166,a+66,183,a+9,183)
    line(a-4,83,a+10,159,'#4e6588',13)
    box(a-7,83,23,23,'#f9ebce')
    if(i>0&&i<5)profile([0,2,1,3,0][i],a+39,183,1.64,t,1,['', '#9ec8bb',cream,'#f09b9a','#f7f0da'][i])
    else guest(a+38,165,1.42,t,'#412932','#705272')
    box(a+23,158,53,24,'#353953');box(a+23,158,53,6,'#636d87')
    box(a+19,148,49,6,'#a5a1a1');box(a+31,182,8,24,ink)
  }
}
function masonry(t){
  // Separate ridge, entrance plaza and stairs. Each has its own ground line.
  const ridge=x=>r(51+sin(x/36)*10+cos(x/19)*4+x*.058)
  for(let x=0;x<480;x++){
    const y=ridge(x)
    box(x,y,1,160,'#3b5b51')
    box(x,y,1,17,'#696e68')
    for(let j=0;j<16;j+=4)box(x,y+j,1,1,'#535956')
    box(x,y,1,2,'#adb1a6')
    if(x%6<4)box(x,y-3,1,3,'#858e85')
  }
  for(let i=0;i<580;i++){
    const x=rand(480),y=ridge(x)+19+rand(45)
    oval(x,y,4+rand(6),3+rand(3),['#3c594c','#375444','#50684d','#587453'][i%4])
  }
  function blocks(x,y,w,h,step,c){
    box(x,y,w,h,c)
    for(let j=0;j<h;j+=step){
      box(x,y+j,w,1,'#363d4085')
      for(let k=j%(step*2);k<w;k+=step*2)box(x+k,y+j,1,Math.min(step,h-j),'#38353570')
    }
  }
  function tower(x,y,s){
    at(x,y,s,()=>{
      blocks(-32,-42,64,47,5,'#737570')
      blocks(32,-42,12,47,5,'#505856')
      box(-35,-44,81,4,'#adb0a5')
      for(let k=-32;k<44;k+=11){
        box(k,-51,7,8,'#767972');box(k,-51,7,2,'#c4c6b7')
      }
      for(let d of [-1,1]){
        box(d*21-4,-28,8,11,'#232f32');oval(d*21,-28,4,4,'#232f32')
        box(d*21-5,-17,10,2,'#aeb1a6')
      }
      for(const [w,c] of [[14,'#9b9b8b'],[11,'#252e32']]){
        oval(0,-16,w,w,c);box(-w,-16,w*2+1,19,c)
      }
    })
  }
  function tourist(x,y,s,i){
    at(x,y,s,()=>{
      const c=['#b85c50','#ecae54','#4485a1','#323f57','#b06781','#674b62','#ddd7c3'][i%7]
      for(const d of [-1,1])line(d*2,-9,d*3,-2+sin(t*3+i)*d,ink,3)
      box(-6,-22,13,14,c);box(-4,-20,8,9,'#292d43')
      oval(0,-26,6,7,'#4a3432');box(-4,-24,8,3,'#e0a57b')
      if(i%3===0)box(-7,-30,15,3,cream)
    })
  }
  for(const x of [37,125,287,421])tower(x,ridge(x)+4,.42)
  for(const x of [61,69,87,253,269,321,330,335,371,386,453]){
    const a=x+2*sin(t*.4+x)
    tourist(a,ridge(a)-1,.26,x)
  }
  box(0,0,480,118,'#acbac430')
  fade(133,137,'898d88','535d61')
  for(let y=147;y<224;y+=9)blocks(0,y,480,9,9,'#94958e')
  // Shops and a road below the forest, behind the family.
  for(let x of [301,370,439]){
    box(x,96,64,41,'#723d33')
    for(let j=0;j<3;j++){
      box(x+4+j*20,106,17,27,'#332f32')
      for(let k=0;k<6;k++)box(x+6+j*20+k%3*5,112+8*Math.floor(k/3),3,5,[gold,'#e98a56',cream][(j+k)%3])
    }
    poly('#273436',x-6,88,x+4,91,x+14,81,x+50,81,x+60,91,x+70,88,x+62,99,x+2,99)
    for(let j=0;j<4;j++)box(x+13-j*3,82+j*3,39+j*6,1,'#637577')
    box(x+10,97,44,10,'#542c25')
    label('礼 品',x+32,97,9,gold)
    for(let j of [4,60]){box(x+j,99,1,18,gold);oval(x+j,108,4,6,'#ce4535');box(x+j-1,104,2,7,'#ff9354')}
  }
  box(232,137,248,19,'#444e54')
  for(let x=270;x<480;x+=26)box(x,146,14,1,'#ebdfbd')
  traffic(514-t*20%330,149,.48,-1,'#c7cbcb')
  for(let i=0;i<7;i++)tourist(302+i*25,136,.46,i)
  for(let i=0;i<42;i++){
    const x=230+rand(61)
    oval(x,123+rand(10),8,5,['#455947','#62774b','#798452'][i%3])
  }
  tower(169,82,1)
  // Project all four edges from the arch to the foot of the stairs.
  const edge=(u,d)=>169-44*u+d*(11+67*u)
  for(let j=0;j<20;j++){
    const u=j/20,v=(j+1)/20,y=82+r(108*u*u+12*u),bottom=82+r(108*v*v+12*v)
    const l=edge(v,-1),w=edge(v,1)-l
    box(l,y,w,bottom-y,'#595957');box(l,y,w,Math.max(1,(bottom-y)*.54),'#97978d')
    box(l,y,w,1,'#c1c1b6')
    for(let k=1;k<6;k++)box(l+w*(k+(j%2)*.4)/6,y,1,bottom-y,'#494c4a')
  }
  for(const d of [-1,1]){
    // Fill each scanline to the stair tread and extend the outer masonry to the plaza.
    for(let y=75;y<218;y++){
      const u=Math.min(1,(y-75)/95),x=edge(u,d),outer=x+d*(5+16*u)
      const inner=edge(Math.max(0,(y-82)/120),d)
      const l=r(Math.min(inner,outer)),right=r(Math.max(inner,outer))
      const course=Math.floor(y/5)
      box(l,y,right-l+1,1,y%5?'#636867':'#404748')
      for(let k=l+((course%2*6-l)%12+12)%12;k<right;k+=12)box(k,y,1,1,'#404748')
      if(d===1){
        const width=r(9+u*30)
        box(right,y,width,1,y%5?'#494e50':'#303738')
        for(let k=right+course%2*6;k<right+width;k+=12)box(k,y,1,1,'#303738')
        box(right,y,1,1,'#858985')
      }
    }
    for(let j=0;j<15;j++){
      const u=j/15,v=(j+1)/15,x=edge(u,d),a=edge(v,d),y=75+95*u,h=75+95*v,w=5+16*u,k=5+16*v
      for(let i=6;i<39;i+=6)line(x,y+i,x+d*w,y+i,'#414544')
      poly('#9a9c92',x,y,x+d*w,y,a+d*k,h,a,h)
      line(x,y,a,h,'#d0cdc1',2);line(x+d*w,y,a+d*k,h,'#383f3d',2)
      if(j%2===0){
        const left=Math.min(x,x+d*w)
        blocks(left,y-w,w,w,Math.ceil(w/3),'#757771')
        box(left,y-w,w,2,'#c3c4b8')
      }
    }
  }
  for(let i=0;i<17;i++){
    const u=(i+1)/19
    tourist(169-44*u+[-.55,.47,0,.62,-.3][i%5]*(11+67*u),82+120*u,.34+.61*u,i)
  }
  for(let i=0;i<56;i++){
    const x=rand(30)
    oval(x,152+rand(28),7,6,['#384d39','#536647','#6f7746'][i%3])
  }
  family(369,195,1.35,t,'summer',[1,0,3,2])
}
function skyline(t){
  for(let [x,w,y,style] of [[10,35,19,0],[64,29,48,1],[119,53,37,2],[199,33,8,1],[266,41,20,3],[311,24,57,0],[403,43,22,2],[460,25,53,1]]){
    const c=['#b977ff','#62cef5','#ffaa6c','#ff62a6'][style]
    for(let i=0;i<w;i++){
      const top=y+(style===0?i*.6:style===1?Math.abs(i-w/2)*1.6:style===2?Math.floor(Math.abs(i-w/2)/7)*6:7*cos(i*.15))
      box(x+i,top,1,139-top,i<w*.72?'#292441':'#443675');box(x+i,top,1,2,c)
      if(i%6===1)for(let k=top+6;k<135;k+=7)box(x+i,k,3,2,rand(3)?c:'#625580')
    }
    if(style===1)box(x+w/2,y-8,1,9,cream)
    glow(x+w/2,y+5,28,c+'50')
  }
}
function cafeExtras(front){
  if(!front){
    for(let x of [38,441]){
      box(x-22,85,44,38,'#caaf94');box(x-32,109,66,8,'#faf3d8');box(x-6,117,12,22,'#977c68')
      oval(x,108,15,4,'#c6bdb0');oval(x,107,14,3,cream)
      box(x+15,95,6,13,'#c57a48')
    }
  }else{
    for(let x of [178,297]){
      oval(x,189,19,8,'#cabba7');oval(x,187,18,8,'#f6ead7');oval(x,186,14,5,'#fbfff7')
      box(x-6,149,13,20,'#bcdee3');box(x-5,153,11,14,'#de8737');box(x-4,151,2,14,'#fffada')
      line(x+24,175,x+27,197,'#827c79',2)
    }
  }
}
function yard(t){
  fade(0,111,'529fdb','d1edf9')
  for(let x=0;x<480;x+=12){
    box(x,66,11,61,'#93705b');box(x,66,2,59,'#b69172')
  }
  for(let x=0;x<480;x+=93)box(x,60,7,71,'#614536')
  for(let i=0;i<104;i++){
    const x=rand(480),y=100+rand(23)
    line(x,125,x+3,y,'#5b742b',2);oval(x,y,6,4,i%2?'#42713a':'#73993e')
    if(i%6===0)oval(x,y,3,3,'#d1512e')
  }
  for(let j=0;j<14;j++)for(let i=-1;i<23;i++){
    const x=i*24+j%2*12
    box(x,126+j*11,24,11,'#aa8e82');box(x,126+j*11,23,10,(i+j)%3?'#dacabd':'#c8897e')
  }
  // Rear three-quarter view. The window sill, belt line and rocker converge to the right.
  oval(319,175,149,14,'#63505980')
  oval(210,160,17,23,ink)
  poly('#171d30',177,151,175,111,192,69,190,61,214,55,322,55,349,60,393,90,440,101,454,115,457,145,445,157,279,174,191,165)
  poly('#24518b',180,147,179,112,196,70,275,71,286,112,282,167,191,159)
  poly('#3269a6',282,166,285,106,267,65,338,62,392,93,439,104,452,117,453,143,441,151)
  poly('#5587bb',192,64,211,57,319,57,348,62,269,68)
  poly('#13273e',185,105,198,70,266,72,278,108)
  poly('#354a63',190,102,201,74,263,76,273,104)
  poly('#4c617a',192,102,202,75,231,76,204,102)
  line(208,104,238,99,ink,2)
  line(191,66,270,68,'#131d31',5);box(218,68,31,2,'#ee5356')
  poly('#152238',276,70,339,65,350,68,389,95,293,104)
  poly('#435971',285,73,338,69,348,72,380,93,297,100)
  poly('#64748c',345,72,372,92,360,93,342,80)
  line(306,70,316,100,'#172337',4);line(336,68,344,98,'#101d2f',5)
  line(292,104,389,95,'#bcc6d0',2)
  line(288,111,437,104,'#7fa6cb',2)
  line(283,158,451,143,'#193d72',4)
  for(const x of [345,388])line(x,100,x+4,153,'#193860')
  for(const x of [319,354]){box(x,114,13,3,'#193456');box(x,114,12,1,'#a4c4e0')}
  oval(384,97,10,5,ink);oval(384,96,9,3,'#477ab0')
  poly('#edf7ff',428,105,443,108,451,118,435,115)
  for(const [x,y,w] of [[325,161,23],[416,151,20]]){
    oval(x,y,w+4,w+4,'#1c2435');tire(x,y,w)
  }
  poly('#16263b',179,144,281,151,289,169,278,173,189,164)
  line(193,159,278,166,'#959eaf',2)
  for(const x of [188,266]){
    oval(x,117,10,6,'#7c1835');oval(x,117,7,4,'#fc494a');oval(x,117,4,2,'#82253d')
  }
  poly('#b42b41',267,111,302,107,290,116,270,121)
  line(269,112,293,110,'#ff7461',2)
  oval(228,117,8,5,'#c7c8cf');oval(228,117,6,4,'#1b3558')
  for(const d of [-1,1])line(228,118,228+d*6,114,cream)
  box(207,127,45,13,'#152c50');box(209,129,41,9,'#e1ebeb');label('CX-5',229,129,8,ink)
  box(287,122,16,14,ink);oval(295,129,6,6,'#858799');oval(295,129,4,4,ink)
  poly('#183763',286,122,275,119,275,133,286,136)
  person(2,146,193,2.38,t,'work',3)
  const rise=Math.min(1,t/1.3)
  line(168,141,188,144,ink,14);line(170,141,181,114-rise*10,'#59413a',12)
  line(171,141,181,115-rise*10,'#946d50',4)
  poly('#555763',174,128-rise*17,235,114,252,143,190,154-rise*12)
  for(let i=0;i<3;i++)line(199+i*12,121,204+i*12,138-rise*8,'#6e7078',3)
  line(186,117-rise*10,215,110,ink,6);oval(185,118-rise*10,8,7,'#f6bb91')
  line(237,119,284,120,'#464751',8);line(284,120,293,128,'#464751',7)
  if(t>1.3){
    const u=Math.min(1,(t-1.3)*2)
    for(let i=0;i<10;i++){
      const x=289+i
      box(x,132,2,u*(47+sin(t*11+i)*6),'#ffdf899c')
    }
    oval(290,187,40*u,7*u,'#795d4a9e');oval(294,185,31*u,4*u,'#ecbd6691')
    for(let j=0;j<10;j++)box(297+sin(t*5+j)*17,182+cos(j+t*8)*5,3,2,cream)
  }
}
function tomsk(t,mode){
  const first=mode==='arrival',last=mode==='farewell'
  fade(0,147,last?'615f90':'7794b5',last?'ffc08a':'f4e3c9')
  for(let i=0;i<24;i++)oval(rand(480)+sin(t*.4)*3,rand(60),19+rand(25),3,'#fff8ed55')
  for(let j=0;j<35;j++){
    const x=rand(480),y=40+rand(52)
    line(x,144,x,y,'#50404a',2)
    for(let i=0;i<7;i++)line(x,86+i*7,x+rand(40)-20,y+rand(36),'#534853')
  }
  if(!first){
    for(let i=0;i<5;i++){
      const x=105*i-26,y=54+(i*19+(last?12:0))%28
      box(x,y,100,143-y,['#68554b','#4a777b','#ae774d','#648389','#7f5346'][i])
      for(let j=y;j<141;j+=5)box(x,j,100,1,'#30263c36')
      poly('#4b3b40',x-6,y,x+50,y-31,x+107,y)
      for(let d of [-1,1])line(x+49,y-29,x+50+d*55,y,cream,2)
      oval(x+50,y-12,7,7,cream);oval(x+50,y-12,5,5,'#433542')
      for(let k=0;k<4;k++){
        const a=x+6+24*k
        box(a,y+13,17,31,cream);box(a+2,y+15,13,26,last?gold:'#495369')
        box(a+8,y+15,1,29,cream);box(a,y+24,16,2,cream)
        poly(cream,a-2,y+14,a+8,y+8,a+18,y+14)
      }
    }
    if(!last){
      box(172,61,138,76,'#edc399')
      box(221,32,41,90,'#fff0c8');poly('#34726c',216,35,241,8,267,35)
      box(240,1,2,10,gold);oval(241,49,10,12,'#573f43')
      for(let x=181;x<301;x+=22){oval(x,85,6,9,ink);box(x-6,85,13,23,ink)}
    }
  }
  box(0,132,480,91,'#57505a');box(0,159,480,67,'#9b8982')
  for(let i=0;i<13;i++)box(i*41,150,22,2,'#efe0c6')
  for(let i=0;i<110;i++)box(rand(480),160+rand(44),4,2,i%2?'#96533a':'#d99a45')
  if(!first)crowd(t,133,12)
  traffic((t*42+274)%630-72,148,.65,1,'#ab5954')
  for(let x of [20,452]){
    box(x,62,3,101,ink);oval(x,63,5,7,cream);glow(x,63,20,'#ffb748aa')
  }
  const a=last?414:62
  box(a-10,46,21,121,'#e5e6d3')
  for(let i=0;i<8;i++)for(let d of [-1,1])line(a,83+i*10,a+d*9,77+i*10,'#1b645f',4)
  box(a-46,45,92,27,'#164c49');label('ТОМСК',a,49,18,'#fcf9e6')
  oval(a,80,13,12,'#154b44');label('1604',a,76,8,cream)
  suv(last?102:380,177)
  family(last?277:193,196,1.53,t,'late',[3,1,2,0])
}
function settings(y){
  for(let x of [62,420]){
    oval(x+9,y+33,7,7,cream);oval(x+9,y+33,4,4,'#494247')
    box(x-8,y+22,17,17,'#d7c6ad');oval(x,y+22,8,4,cream);oval(x,y+22,6,3,'#6f3a29')
  }
  for(let x of [99,193,287,381]){
    oval(x,y+50,12,6,cream);oval(x,y+49,10,4,'#462321')
    for(let d of [0,4])line(x+24+d,y+21,x+33+d,y+50,'#f1c99a',2)
  }
}
function gameScreen(t){
  for(let i=0;i<54;i++)box(231,35+i,112,1,'rgb('+(91+3*i)+',72,'+(155+i)+')')
  oval(312,63,14,14,'#ffc091')
  for(let x of [237,325]){
    line(x,88,x+7,53,'#392147',2)
    for(let i=0;i<8;i++)line(x+7,52,x+7+cos(i)*12,54+sin(i)*6,'#392147',2)
  }
  for(let i=0;i<3;i++){
    const c=['#ff69ad','#ff9761','#ffda7d'][i]
    line(261+i,44,274+i,76,c,4);line(274+i,76,288+i,44,c,4);box(298+i,44,4,36,c)
  }
  for(let i=0;i<3;i++){
    const title=['grand','theft','auto'][i]
    label(title,284,44+i*11,12,ink);label(title,283,43+i*11,12,'#fffdfa')
  }
  glow(280,62,46,'#ff8b9530')
}
function present(t,mode){
  tvView(t,mode)
  if(mode==='console')gameScreen(t)
  const lift=5*Math.min(1,t)
  person(1,111,193,1.79,t,'denim',2)
  person(0,190,194,1.9,t,'city',2)
  person(3,288,191,1.67,t,'summer',2)
  person(2,363,193,1.68,t,'cafe',2)
  const y=141-lift
  box(143,y,99,66,ink);box(145,y+2,94,62,'#f7f6f1');box(145,y+2,94,5,'#2342a2')
  poly('#d4d7e3',146,y+8,177,y+8,205,y+64,189,y+64)
  box(213,y+14,12,44,ink)
  poly('#a3abcc',208,y+10,215,y+14,215,y+58,211,y+57)
  poly('#e7e9ef',219,y+14,232,y+10,227,y+56,220,y+58)
  line(220,y+34,230,y+31,ink)
  label('PS5',174,y+21,15,'#152033')
  label('SONY',224,y+3,4,cream)
  for(let d of [-1,1]){
    oval(181+d*8,y+49,6,7,'#8792b0');oval(181+d*8,y+48,5,6,'#fffefe')
    oval(181+d*5,y+49,2,2,ink)
  }
  box(176,y+44,11,4,'#354362');box(150,y+55,6,7,'#357948')
  for(let x of [145,239]){
    oval(x,y+30,6,7,'#ffbe8e')
    for(let i=0;i<3;i++)box(x-3,y+26+i*3,7,1,'#e79970')
  }
  if(mode==='gift')heart(252,52+3*sin(t*2),2)
}
// Fur, markings, tail and face are separate so breathing never distorts the chair.
function kitty(x,y,s,t,tabby,sleep){
  at(x,y,s,()=>{
    if(tabby){ctx.scale(-1,1);t+=1.3}
    const dark=tabby?'#312926':'#38343e',base=tabby?'#685344':'#eee6d7'
    const light=tabby?'#a88360':'#fff9e9',stripe=tabby?'#333e2e':'#57555e'
    const breath=r(sin(2.2*t))
    oval(0,0,40,4,'#1c112b59')
    const h=sleep?-13:-16
    for(let j=0;j<28;j++){
      const a=-20-j,b=h+3+sin(j*.14+t*1.6)*4-j*(sleep?0:.64)
      oval(a,b,tabby?4:6,tabby?4:6,dark)
      if(j%8<4)oval(a,b-2,4,3,stripe)
    }
    oval(-7,h,30,15+breath,dark);oval(-6,h,28,14+breath,base)
    oval(-12,h-5,21,10+breath,stripe)
    for(let j=0;j<6;j++){
      const a=-30+j*6
      line(a,h-10,a+4,h-1+(j%3)*2,dark,3)
      if(tabby)line(a+3,h-9,a+5,h-3,'#73543a',2)
    }
    if(!tabby)for(let i=0;i<15;i++){
      const a=i*.19+2.7
      line(-7+cos(a)*27,h+sin(a)*14,-7+cos(a)*31,h+sin(a)*17,i%3?stripe:dark,2)
    }
    oval(-19,h+6,10,7,base);oval(-12,-4,9,4,light)
    oval(13,h,12,12,tabby?'#e7d3b6':light)
    for(let j=0;j<2;j++){
      line(11+j*7,h+2,19+j*8,-4,base,6)
      oval(22+j*8,-3,6,3,light)
    }
    ctx.translate(22,(sleep?-14:-30)+breath)
    for(let d of [-1,1]){
      poly(dark,d*14,-2,d*14,-19,d*3,-9)
      poly('#c88f83',d*12,-6,d*12,-15,d*6,-8)
    }
    oval(0,0,15,12,dark);oval(0,0,14,11,base)
    oval(-6,-5,7,6,stripe);oval(6,-6,7,5,dark)
    if(tabby)for(let j of [-3,0,3])line(j,-10,j,-4,dark,2)
    for(let d of [-1,1]){
      const a=d*6
      if(sleep||t%4<.22){
        line(a-3,-1,a,1,ink);line(a,1,a+3,-1,ink)
      }else{
        oval(a,0,4,3,ink);oval(a,0,3,2,'#d4cb83');box(a,-2,2,5,ink);box(a-1,-1,1,1,cream)
      }
      oval(3*d,5,5,4,'#fff2dc')
      for(let j=0;j<3;j++)line(6*d,5+j,d*19,3+j*3,'#fbedd9b0')
    }
    poly('#99565a',-3,3,3,3,0,6)
    box(0,6,1,2,ink)
  })
}
function catPortrait(t){
  sofaView(t,false)
  box(0,117,480,103,'#b49788')
  for(let i=0;i<150;i++){
    const x=rand(480),y=126+rand(88)
    oval(x,y,13,8,'#765651');oval(x,y-3,12,6,'#96726b')
  }
  poly('#496b83',40,62,172,46,180,136,54,151)
  for(let i=0;i<15;i++)line(44+8*i,65-i,59+8*i,144-i,'#688ca2')
  kitty(148,162,1.96,t,false,false);kitty(328,166,1.95,t,true,false)
}
function cats(t){
  kitchenView('cats',t)
  oval(242,192,119,10,'#34223070')
  for(let x of [154,328]){
    line(x,118,x,181,'#382235',7);line(x,132,x+(x<240?-11:11),192,'#341d28',8)
  }
  box(133,38,215,88,'#774354');box(137,40,207,80,'#b37784')
  for(let j=0;j<12;j++){
    line(137+j*14,40,188+j*14,117,'#92596c')
    line(188+j*14,40,137+j*14,117,'#e1a4ac')
  }
  box(125,115,233,27,'#88515c');box(125,115,233,18,'#e2a2a3')
  for(let x of [123,343]){box(x,95,16,46,'#945565');oval(x+8,95,8,5,'#db9a9d')}
  kitty(192,123,1.26,t,false,true);kitty(288,122,1.22,t,true,true)
}

function roses(t){
  // The hand follows the same breathing cycle as the mother's sprite.
  const lift=2*r(sin(t*2+2)*.7)
  at(174,172+lift,1,()=>{
    const sway=r(3*sin(t*1.6))
    poly('#52634b',-35+sway,-16,18+sway,-14,4,14,-4,14)
    poly('#bb7880',-31+sway,-10,17+sway,-12,4,15,-3,15)
    line(-20+sway,-10,2,13,'#f1bcac',3)
    for(const [a,y] of [[-33,-25],[-19,-35],[-5,-31],[7,-22],[-30,-14],[-16,-22],[-5,-12]]){
      const x=a+sway
      oval(x,y,10,9,'#876849')
      for(let k=0;k<6;k++){
        const u=x+5*cos(k*PI/3),v=y+4*sin(k*PI/3)
        oval(u,v,5,5,'#dfba80');oval(u,v-1,4,4,'#fff6d8')
      }
      oval(x,y,5,4,'#e1af6e');oval(x+1,y,4,3,'#ffecba');box(x,y-2,2,2,'#bf8956')
    }
    oval(0,0,6,6,ink);oval(0,0,4,4,'#ffbd8b')
    for(const d of [-1,1])line(0,6,d*9,11+sin(t*3)*2,'#fdac97',2)
  })
}

function lexusFront(x,y){
  at(x,y,1,()=>{
    oval(0,0,95,9,'#241d3088')
    for(const d of [-1,1]){
      box(d*60-11,-38,22,40,'#12111a')
      box(d*81-10,-79,21,11,'#181928');box(d*81-8,-77,17,2,'#8e98a3')
      line(d*81,-70,d*65,-63,ink,5)
    }
    poly('#111420',-75,-12,-77,-63,-65,-78,-53,-108,-43,-113,43,-113,53,-108,65,-78,77,-63,75,-12)
    poly('#39455b',-60,-77,-49,-106,49,-106,60,-77)
    poly('#647389',-57,-79,-48,-104,-8,-104,-42,-79)
    box(-8,-105,16,6,ink);box(-42,-111,85,2,'#858994')
    for(const d of [-1,1]){
      box(d*32-13,-91,26,13,'#262938')
      line(d*59,-75,d*39,-61,'#596172',2)
      poly('#bec9cf',d*72,-61,d*37,-57,d*43,-48,d*68,-50)
      line(d*68,-58,d*49,-56,'#ecffff',3)
      line(d*49,-56,d*44,-51,cream,2)
      line(d*67,-44,d*62,-24,'#464957',4)
      line(d*68,-19,d*51,-17,'#ccd2d7',2)
    }
    for(const [w,c] of [[0,'#a1a7ad'],[3,'#161925']]){
      poly(c,-42+w,-65+w,42-w,-65+w,37-w,-46,50-w,-13-w,-50+w,-13-w,-37+w,-46)
    }
    for(let i=0;i<8;i++){
      const w=33+Math.abs(i-2)*2
      box(-w,-60+i*6,w*2,3,'#606677');box(-w,-60+i*6,w*2,1,'#c2c7cb')
    }
    oval(0,-47,13,10,'#c4c9cf');oval(0,-47,11,8,ink)
    line(1,-54,-5,-44,cream,2);box(-5,-44,13,2,cream)
    box(-21,-32,42,11,'#dddfe0');label('LX 600',0,-31,9,ink)
  })
}
function benchTools(){
  // Pegboard, spanners, pliers and screwdrivers above the work surface.
  box(363,33,117,91,'#302c33');box(366,36,114,85,'#92694c')
  for(let x=369;x<480;x+=6)for(let y=39;y<121;y+=6)box(x,y,2,2,'#533f36')
  for(let i=0;i<4;i++){
    const x=378+i*13,y=90-i*6
    box(x-2,52,5,y-52,'#aeafb0');box(x-1,53,1,y-53,cream)
    oval(x,52,5,6,'#cac9bd');box(x-2,46,5,7,'#684a39')
    oval(x,y,4,4,'#bebaba');oval(x,y,2,2,'#564034')
  }
  for(const d of [-1,1]){
    line(438,59,438+d*6,48,'#c9bda6',3)
    line(438,59,438+d*7,84,'#bd4937',4)
  }
  for(let i=0;i<3;i++){
    box(454+i*9,46,2,34,'#cbc6ae');box(452+i*9,68,6,19,i%2?gold:'#31516a')
  }
  box(422,100,49,32,ink);box(425,103,43,26,'#9b3b32')
  box(425,112,43,4,'#4e3034');box(443,111,8,7,'#e5b16a')
  box(376,109,23,26,'#454857');box(380,104,15,5,'#c6a678')
  box(383,99,9,5,'#a43734');box(376,117,23,10,gold)
  line(388,149,414,139,'#562e25',6);line(389,149,415,139,'#d39450',3)
  line(410,132,418,146,ink,7);line(411,132,419,146,'#939599',4)
  for(const x of [371,379,446,459]){oval(x,143,3,2,'#c3c4c6');box(x-1,142,2,2,ink)}
}
