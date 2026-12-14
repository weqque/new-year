'use strict'
// Side-facing poses share the same scale and foot origin as person().
function profile(id,x,y,s,t,dir,shirt,kiss=false){
  at(x,y,s,()=>{
    ctx.scale(dir,1)
    const hair=['#733d2f','#352638','#865139','#542638'][id]
    box(-9,-16,20,16,ink);box(-8,-15,17,14,'#45526c')
    box(-11,-29,22,22,ink);box(-10,-28,20,20,shirt)
    box(-9,-12,18,3,'#49304231')
    if(id===3){box(-15,-27,8,19,'#262638');line(-10,-27,-3,-12,ink,2)}
    line(-4,-24,1,-14,'#00000023',6);line(-3,-25,2,-15,shirt,5)
    line(3,-14,11,-14,'#efaa82',4)
    ctx.translate(0,r(.65*sin(2*t+id)))
    oval(-1,-41,15,15,ink);oval(-1,-41,14,14,hair)
    oval(4,-37,10,11,'#e99872');oval(5,-38,9,10,'#ffd3a1')
    box(13,-37,3,3,'#ffb586');box(6,-34,5,2,'#ee967a')
    box(9,-39,3,kiss||t%4<.16?1:4,ink)
    if(!id){box(6,-41,8,1,ink);box(6,-40,1,7,ink);box(13,-40,1,7,ink);box(6,-34,8,1,ink);box(-2,-39,8,1,ink)}
    box(12,-32,kiss?5:3,2,'#a64445')
    if(id===2)for(let j=0;j<7;j++)box(j*2,-28-r(j*j/12),1,2,'#a06247')
    for(let i=0;i<9;i++){
      const u=.22+i*.31
      oval(13*cos(u)-2,-44-9*sin(u),4,4,hair)
      box(12*cos(u)-3,-46-9*sin(u),2,1,'#ffffff3b')
    }
    oval(-3,-35,2,3,'#f3af80')
    if(id===3||id===1)for(let j=0;j<11;j++)oval(-11+2*sin(j),-43+2.6*j,4,4,hair)
    if(id===1)box(-12,-44,8,26,hair)
  })
}
function crowd(t,y,n){
  for(let i=0;i<n;i++){
    const x=(i*530/n+55+(i%2?1:-1)*t*7)%530
    const a=20+((x+530)%530)-45,b=y-i%3*3
    for(let d of [-1,1])line(a+d*2,b-8,a+d*(3+sin(t*6+i)*2),b,ink,2)
    box(a-4,b-20,10,14,['#b04b58','#efc887','#46768c','#514764'][i%4])
    oval(a,b-23,5,6,'#352438');oval(a+1,b-21,4,4,'#ffc397')
  }
}
function traffic(x,y,s,dir,color){
  at(x,y,s,()=>{
    ctx.scale(dir,1)
    oval(0,0,45,3,'#17162780')
    poly(ink,-40,-3,-40,-19,-25,-22,-14,-32,12,-32,26,-20,41,-16,41,-3)
    poly(color,-38,-5,-38,-18,-24,-20,-13,-30,11,-30,25,-18,39,-15,39,-5)
    poly('#42556f',-21,-20,-11,-28,10,-28,21,-20)
    box(-1,-29,2,11,color);box(-36,-16,70,2,'#ffffff59')
    for(let d of [-24,24]){oval(d,-5,8,8,ink);oval(d,-5,4,4,'#b4b1b8')}
    box(32,-14,8,4,cream);glow(37,-12,13,'#fff692aa');box(-39,-17,5,5,'#ff5349')
  })
}
function trackDay(t){
  fade(0,110,'699eca','ffedc3')
  for(let i=0;i<32;i++)oval(rand(480),rand(57),rand(32)+3,4,'#fff3de90')
  for(let i=0;i<110;i++)oval(rand(480),86+rand(16),11,9+rand(14),'#4a6947')
  fade(92,178,'8fa149','736037')
  box(42,64,190,43,'#675046')
  for(let i=0;i<4;i++){
    box(39,77+i*9,196,3,'#c6af8e')
    for(let j=0;j<31;j++){
      const x=45+j*6,y=72+i*9
      box(x,y,5,6,['#f6cb86','#93443d','#366071','#e7e2ca'][rand(4)]);box(x+1,y-3,3,3,'#edac83')
    }
  }
  poly('#993838',28,61,45,48,224,48,245,61)
  for(let x of [25,259,385,441]){
    box(x,45,2,68,ink)
    for(let j=0;j<26;j++)box(x+j,45+sin(j*.21-t*4)*2,1,14,x===259?cream:'#e65f36')
  }
  box(0,107,480,26,'#a56b43');oval(425,136,68,28,'#a56b43')
  for(let i=0;i<33;i++){
    const x=i*15
    box(x,130,15,10,i%2?cream:'#b04435');box(x,138,15,3,'#57392f')
  }
  for(let x=0;x<480;x++){
    const y=147-16*Math.exp(-((x-293)**2)/1170)
    box(x,y,1,80,'#ba7746')
    box(x,y,1,3,'#edaf6c');box(x,y+25,1,2,'#9b5535')
  }
  for(let i=0;i<520;i++)box(rand(480),151+rand(61),rand(9),1,'#77442f77')
  traffic(540-t*81%610,124,.68,-1,'#eac657')
  const x=t*122%650-90,y=178-17*Math.exp(-((x-303)**2)/1860)
  for(let i=0;i<42;i++)oval(x-47-rand(87),y-rand(18),rand(9)+3,3+rand(4),'#ffdfae85')
  wheels(x,y,'race');label('31',x,y-24,12,ink)
  for(let j=0;j<17;j++)for(let k=0;k<2;k++){
    const a=j*29,b=203-k*6
    oval(a,b,13,5,ink);oval(a,b,8,2,'#4e4044')
  }
}
function truck(t){
  fade(0,155,'8b9dae','fff0ca');fade(144,126,'d6ae77','a67655')
  for(let j=0;j<36;j++)oval(rand(480),128,17,rand(32)+5,'#69754c')
  for(let i=0;i<380;i++)box(rand(480),154+rand(60),rand(9),1,'#89573577')
  oval(267,192,226,10,'#523d38aa')
  box(55,124,425,42,'#373238')
  poly('#51453b',245,54,480,47,480,130,267,130)
  poly('#8c805d',251,59,480,52,480,123,271,123)
  for(let i=0;i<6;i++)line(259+i*40,59,276+i*40,119,'#62573f',6)
  box(241,45,239,10,'#a59467')
  poly('#443e38',54,139,64,76,102,18,230,18,230,140)
  poly('#a3926c',60,135,68,78,106,22,226,22,226,135)
  poly('#425365',74,76,106,27,122,27,116,76)
  box(127,26,91,66,'#403d39');box(132,30,81,56,'#5e5950')
  person(0,173,116,1.4,t,'trail')
  box(123,86,99,49,'#78674e');box(126,88,92,44,'#a3926c')
  box(192,97,18,4,ink);box(191,96,18,2,cream)
  box(119,31,5,53,ink);box(111,38,12,20,'#484242')
  for(let j=0;j<6;j++)box(73,91+j*5,35,3,'#544634')
  box(39,132,95,20,'#645744');box(43,135,19,12,gold)
  for(let x of [155,348,420]){
    oval(x,164,34,34,ink);oval(x,164,28,28,'#353136');oval(x,164,19,19,'#948267')
    oval(x,164,11,11,'#655943')
    for(let i=0;i<8;i++)oval(x+cos(i*.785)*14,164+sin(i*.785)*14,2,2,ink)
  }
  for(let j=0;j<4;j++)box(206,139+j*13,36,5,'#b09772')
  box(206,136,4,48,'#493930');box(239,136,4,48,'#493930')
}
function workshop(t){
  fade(0,270,'4a4850','938276')
  for(let y=5;y<161;y+=12)box(0,y,480,2,'#29273566')
  for(let x of [0,311]){
    box(x,0,147,165,'#292932')
    for(let y=12;y<165;y+=42){
      for(let j=0;j<6;j++){
        const h=12+rand(22),a=x+8+j*22
        box(a,y+35-h,18,h,['#a94334','#426d8e','#587055','#d3c4a4'][rand(4)])
        box(a+2,y+39-h,14,6,cream);box(a+4,y+32-h,9,3,ink)
      }
      box(x,y+35,147,6,'#696566')
    }
  }
  box(137,8,183,6,'#fffcdd');glow(225,14,115,'#fff9c1aa')
  person(2,161,197,2.52,t,'work')
  box(21,157,442,97,'#302b34');box(20,157,444,14,'#a77348')
  for(let i=0;i<5;i++){box(26+i*87,176,83,27,'#475762');box(49+i*87,181,38,4,'#a6abaf')}
  box(250,148,116,10,ink);box(276,124,59,25,'#4a616e')
  box(281,96,75,43,'#527486');box(342,92,17,50,'#2d3640')
  for(let j=0;j<6;j++)box(303+6*j,101,3,34,'#354554')
  oval(273,115,35,35,'#25323d');oval(273,115,30,30,'#9dabad')
  for(let j=0;j<12;j++)box(273+cos(t*6+j*.524)*24,115+sin(t*6+j*.524)*24,3,3,'#c6d1bf')
  oval(273,115,10,10,'#536071');oval(273,115,5,5,ink)
  const a=235+sin(t*3)*4
  line(183,139,a,124,'#f1a832',5);line(a,124,a+6,123,cream,3)
  oval(196,137,9,7,'#ffba88')
}
function palace(t){
  fade(0,160,'69afd2','f9e6bf');fade(144,126,'cdb8a2','928588')
  for(let i=0;i<36;i++)oval(rand(480),rand(76),5+rand(38),2+rand(5),'#fffdf384')
  for(let i=-9;i<10;i++)line(240,128,240+i*86,216,'#857776')
  for(let y of [152,166,189])box(0,y,480,1,'#eee0ca')
  function pavilion(a,b,w){
    box(a-w+13,b,2*w-26,53,'#8e302a')
    for(let i=a-w+19;i<a+w-15;i+=16){
      box(i,b+9,13,39,'#4e2531');box(i,b+14,11,16,'#9b493e')
      for(let j=0;j<3;j++)box(i+j*4,b+14,1,16,'#e1a94d')
      box(i-3,b+6,3,44,'#e04b32')
    }
    for(let k=0;k<2;k++){
      const n=w-15*k
      for(let j=-n;j<=n;j++){
        const d=Math.abs(j)/n,y=b-25*k-7-16*(1-Math.min(1,d*1.6))-12*d**9
        box(a+j,y,1,22,'#15565e');box(a+j,y,1,14,j%4?'#dd862e':'#ffb444')
        box(a+j,y,1,2,'#ffde72');box(a+j,y+13,1,2,'#ffe294')
        if(j%6===0)box(a+j,y+17,3,3,'#75ae8e')
      }
    }
    box(a-17,b-4,34,11,'#194760');label('太和殿',a,b-3,8,gold)
  }
  pavilion(33,94,83);pavilion(446,94,83);pavilion(240,64,128)
  for(let j=0;j<3;j++){
    const x=104-j*20,y=111+j*11
    box(x,y,480-2*x,12,'#b3a297');box(x,y,480-2*x,4,'#fff6dc')
    for(let i=x;i<=480-x;i+=13){box(i,y-9,3,11,cream);oval(i+1,y-9,2,2,cream)}
    box(x,y-6,480-2*x,2,'#ebdfce')
  }
  for(let j=0;j<9;j++)box(217-j*2,111+j*4,46+j*4,3,cream)
  crowd(t,155,13);family(236,199,1.31,t,'summer')
}
function greatWall(t){
  fade(0,180,'899ba2','dde1d6')
  for(let i=0;i<4;i++){
    for(let x=0;x<480;x++){
      const y=49+24*i+18*sin(x/48+i*2)+7*cos(x/17)+rand(3)
      box(x,y,1,185,['#91a7a4','#77958c','#58776f','#355c54'][i])
    }
    for(let j=0;j<17;j++)oval((rand(600)+t*3)%600-60,51+i*22+rand(22),60,6,'#efefed26')
  }
  for(let i=0;i<160;i++){
    const x=80+i*1.33,y=55+i*.23+sin(i/21)*8
    box(x,y,2,9,'#736f67');box(x,y,2,3,'#c7beb0')
    if(i%5===0)box(x,y-2,3,3,'#9b9686')
  }
  for(let [x,y,w] of [[85,57,12],[165,69,15],[276,95,32]]){
    box(x-w,y-w,2*w,w+9,'#726c63')
    for(let j=0;j<w;j+=5)box(x-w,y-j,2*w,1,'#948d7f')
    for(let j=-w;j<w;j+=6)box(x+j,y-w-4,4,5,'#968c78')
    box(x-w-2,y-w,2*w+4,3,'#cdc2b0');oval(x,y-5,w/4,w*.35,'#253336')
    box(x-w/4,y-5,w/2,w/2,'#253336')
  }
  for(let j=0;j<22;j++){
    const u=j/21,y=93+u*52+u*u*73,x=276-78*u+28*sin(u*4),w=12+u*81,h=4+u*7
    box(x-w,y,2*w,h,'#716960');box(x-w,y,2*w,h*.47,'#d7cdb5')
    for(let k=1;k<5;k++)box(x-w+2*w*k/5+j%2*4,y,1,h,'#847861')
    for(let d of [-1,1]){
      const a=x+d*(w+8+u*14),b=10+25*u
      box(a-b/2,y-b,b,b+h+2,'#615f57')
      for(let i=0;i<4;i++)box(a-b/2,y-b+b*i/4,b,1,'#968d7e')
      box(a-b/2,y-b,b,3,'#c1b6a2')
      if(j%3!==0)box(a-b/2,y-b*1.35,b,b*.35,'#898478')
      for(let k=0;k<4;k++)box(a-b/4+(k%2)*b/2,y-b+3+k*b/4,1,b/4,'#423f3b')
    }
  }
  family(388,193,1.23,t,'summer')
  for(let i=0;i<96;i++){
    const x=rand(480),y=(rand(240)+t*81)%240
    line(x,y,x-1,y+4,'#edf6ff55')
  }
}
function travel(t,train){
  fade(0,270,'dad0c1','fdf5db')
  for(let j=0;j<4;j++){
    const x=j*120
    box(x+3,23,114,97,'#84787a');box(x+6,26,108,91,'#b5dfef')
    for(let i=0;i<108;i++){
      const u=x+i+t*(train?57:9)
      const y=train?69+sin(u*.018)*11+sin(u*.08)*5:86+sin(u*.06)*4
      box(x+i+6,y,1,118-y,train?'#658c78':'#fff7e6')
      if(train)box(x+i+6,89+sin((x+i+t*105)*.05)*6,1,35,'#99ac55')
    }
    if(train){box(x+6,105,108,3,'#655f60');box(x+6,110,108,8,'#aaaa8a')}
    box(x,10,120,7,'#fffce9');box(x,18,120,3,'#ab9e92')
    box(x,121,120,9,'#998777')
  }
  if(!train){
    for(let x of [142,207,272,337]){
      oval(x,105,31,15,'#2d4863');box(x-31,105,63,82,'#2d4863')
      box(x-23,91,46,22,'#f7f6ec')
    }
    family(240,191,1.8,t,'summer');return
  }
  for(let j=0;j<4;j++){
    const x=20+j*112
    box(x,84,30,113,'#243348');box(x+4,85,25,109,'#3a5b74');box(x+3,83,27,24,cream)
    box(x,163,91,36,'#27354e')
    profile([2,1,3,0][j],x+54,193,1.98,t,1,['#96c4b8',cream,'#df9f9e','#f7f1df'][j])
    box(x+30,164,64,26,'#35405b');box(x+30,164,64,6,'#5e758c')
    box(x+20,154,61,6,'#9b989b')
  }
}
function stores(t,night){
  for(let x of [0,369]){
    box(x,47,111,85,night?'#393054':'#a39080')
    for(let j=0;j<5;j++){
      box(x+4+j*21,54,17,27,night?'#7c5788':'#535963')
      box(x+5+j*21,56,14,2,'#ffe5a7')
      box(x+4+j*21,98,17,31,night?'#ffb97a':'#52424a')
      box(x+7+j*21,101,2,25,'#ffffff6b')
    }
    box(x,81,111,15,night?'#a43378':'#412632')
    label(x?'上海商店':'百货商场',x+55,82,12,cream)
    for(let i=0;i<6;i++)box(x+i*18,96,17,3,i%2?gold:cream)
  }
}
function shanghai(t,bund){
  city(t,bund?'bund':'rain')
  if(bund){
    for(let i=0;i<360;i++)box(rand(480)+sin(t*3+i)*4,143+rand(54),3+rand(12),1,'#ffeac355')
    box(0,177,480,93,'#433249')
    for(let x=0;x<480;x+=28)box(x,156,3,26,ink)
    box(0,154,480,4,ink);box(0,154,480,1,'#efbd87')
    family(234,204,2,t,'summer',[3,1,2,0])
    line(355,172,412,72,ink,3);oval(354,172,6,6,'#ffb786')
    box(397,53,34,22,ink);box(400,55,28,17,'#5683a6');box(427,55,2,2,cream)
    return
  }
  stores(t,true)
  box(0,132,480,38,'#292744');box(0,170,480,4,'#786785')
  for(let j=0;j<15;j++)box(j*33,151,14,2,'#e3bf99')
  for(let j=0;j<3;j++)traffic((t*64+j*210)%630-80,147,.55,1,j?'#95cde1':'#cd7290')
  traffic(562-t*94%650,166,.82,-1,'#e7d6a5')
  for(let x of [69,135,360,447]){
    box(x,76,3,58,ink);box(x-8,73,19,4,ink);oval(x+1,81,7,9,'#fc5343')
    box(x-4,90,11,2,gold);glow(x,82,23,'#ff904ead')
  }
  family(232,200,1.56,t,'city')
}
function birthday(t){
  fade(0,146,'b7c8dc','fce5cc');fade(146,124,'d7c5ad','94867f')
  for(let j=0;j<8;j++){
    const x=189+j*16,h=38+rand(61)
    box(x,147-h,14,h,'#9294a1')
  }
  for(let i=0;i<4;i++)box(215+i*4,28-i*11,47-i*8,99,'#687d91')
  for(let i=0;i<7;i++)box(222+i*5,25,2,82,'#a8b7c4')
  for(let d of [-1,1])for(let i=0;i<6;i++){
    const x=232+d*(52+i*33)-16,y=85-i*15
    box(x,y,35,147-y,i%2?'#ad998e':'#e7ddd0')
    for(let a=0;a<3;a++)for(let b=y+7;b<138;b+=16)box(x+3+a*10,b,7,11,'#545562')
    box(x,y,35,3,cream)
  }
  stores(t,false)
  for(let i=-5;i<6;i++)line(240+i*25,145,240+i*65,216,'#908483')
  crowd(t,161,19)
  person(1,240,219,2.77,t,'white')
  const gap=107-Math.min(1,t/1.45)*35
  profile(3,240-gap,218,2.68,t,1,'#f8f6f1',true)
  profile(0,240+gap,220,2.83,t,-1,'#fff9ed',true)
  if(t>1.3)heart(240,30+sin(t*3)*3,2)
}
function fitting(t){
  fade(0,270,'f3f0ed','bdbfd0')
  box(87,0,306,235,'#776c87');box(91,1,298,231,'#fffaf5');box(95,5,290,220,'#e6e9f2')
  box(95,20,290,5,'#62586d');box(95,172,290,61,'#878597')
  for(let i=0;i<15;i++){
    box(300+i*6,12,6,202,['#3d2049','#6e4082','#52255e','#311b3a'][i%4])
    box(302+i*6,14,2,3,cream)
  }
  for(let x of [83,392]){box(x,0,3,211,cream);glow(x,86,33,'#fffce7ba')}
  for(let i=0;i<4;i++)line(96+i*17,65,123+i*17,28,'#ffffffac',2)
  box(0,60,78,33,'#902693');label('WB',39,65,21,'#fffaff')
  person(1,182,208,2.44,t,'denim');person(0,262,213,2.92,t,'denim')
  box(259,150,8,4,'#303a6b');box(267,150,7,4,'#ca363f')
  line(296,172,275,138,'#fdfaf2',11);oval(276,136,9,7,'#ffc397')
  box(255,111,22,32,ink);box(257,113,18,28,'#4e4b59');oval(261,117,3,3,ink)
  line(212,161,222,141,'#ffc394',7)
}
function pineWood(t,november=false){
  fade(0,161,november?'9aabb5':'99b9ba','eddca4')
  for(let i=0;i<58;i++){
    const x=rand(480),y=100+rand(39)
    box(x,0,3,y,november?'#636867':'#708369')
    pine(x,y,60+rand(78),false)
  }
  fade(134,136,november?'938268':'9b854c','534435')
  poly('#caa66d',218,133,244,133,410,222,79,222)
  for(let j=0;j<20;j++){
    const x=j*26+rand(13),w=4+rand(7),h=135+rand(17)
    box(x,0,w,h,'#503733');box(x,0,3,h,'#a46a42')
    for(let i=0;i<17;i++)box(x+rand(w),rand(h),2,7,'#37273166')
    for(let d of [-1,1]){
      const y=25+rand(45)
      line(x+3,y,x+d*22,y-20,'#644433',3)
      for(let k=0;k<8;k++)oval(x+d*21+rand(19)-9,y-20-rand(35),12,7,november?'#354e4a':['#2b5442','#43613c','#697740'][rand(3)])
    }
  }
  for(let j=0;j<1100;j++){
    const x=rand(480),y=135+rand(74)
    line(x,y,x+rand(5),y+rand(3),['#683d29','#dbad59','#ebcb90','#9a522a'][rand(4)])
  }
  for(let x of [14,65,421,463])pine(x,179,128+rand(74),false)
  if(november){
    fade(136,44,'768b90','a6b6b6')
    for(let i=0;i<115;i++)box(rand(480)+sin(i+t)*3,137+rand(39),12,1,'#eed3bd77')
  }
}
function stopover(t){
  fade(0,270,'fffdf6','ddd8cd')
  for(let x of [0,99,198,297,396]){
    box(x,18,94,105,'#cfcbc4');box(x+3,21,88,98,'#d7eaf0')
    for(let j=0;j<12;j++)oval(x+11+rand(73),109-rand(38),8,10,'#b1c28e')
    box(x+45,20,4,103,'#fffcf4');box(x,58,95,5,'#fffdf7')
    box(x,121,94,10,'#e8dfd3')
  }
  for(let x of [82,237,390]){
    box(x,0,2,36,'#aa8a6c');oval(x,40,17,7,'#dacbb8');oval(x,44,15,4,cream);glow(x,44,34,'#fff3b7c5')
  }
  box(0,134,480,88,'#c9b9a2')
  for(let x of [107,363]){box(x-35,115,70,75,'#ad9887');box(x-31,118,62,70,'#efe3d6')}
  profile(1,173,149,1.58,t,1,'#765254');profile(3,303,149,1.58,t,-1,'#e6ae9b')
  profile(2,106,201,1.97,t,1,'#638e83');profile(0,369,201,1.97,t,-1,'#39495a')
  poly('#a48970',173,127,301,127,352,218,122,218)
  poly('#fffdf3',174,127,300,127,346,208,128,208)
  for(let x of [193,278]){
    oval(x,141,21,8,'#c8bda8');oval(x,139,21,8,'#fffefa')
    for(let j=0;j<20;j++)box(x-12+rand(22),134+rand(8),5,3,j%3?'#acb959':'#cd673f')
  }
  oval(236,177,49,23,'#b3a497');oval(236,174,49,23,'#fdfaf5');oval(236,173,44,19,'#ede3d2')
  for(let i=0;i<12;i++)oval(251+rand(15),167+rand(14),9,5,'#f4cd74')
  oval(223,169,22,11,'#aa563b');oval(223,167,21,10,'#f4cc70')
  for(let x of [212,222,232]){oval(x,166,6,5,'#cb5042');oval(x,166,5,4,'#f6d692')}
  for(let i=0;i<32;i++)box(207+rand(27),179+rand(7),5,2,i%4?'#a6b568':'#e99542')
}
function mirrorNight(t){
  fade(0,270,'743f39','1e1724')
  for(let j=0;j<20;j++)for(let i=0;i<16;i++)
    box(i*33-j%2*16,j*13,31,11,['#743832','#8f4435','#553038'][rand(3)])
  box(111,5,258,216,'#301d25');box(115,9,250,210,'#6e413c')
  box(136,23,208,194,'#110f1c')
  for(let j=0;j<7;j++)for(let x of [125,355]){
    oval(x,16+j*29,5,5,'#fff7dd');glow(x,16+j*29,18,'#ffb573c9')
  }
  for(let x of [166,203,240,277,314]){
    oval(x,15,4,4,cream);glow(x,15,13,'#ffdcac9c')
  }
  label('FRIENDS',240,28,12,cream);label('DON’T LIE',240,46,12,cream)
  for(let j=0;j<11;j++)box(200+j*8,42,4,3,['#dd444e',gold,'#75a09c'][j%3])
  for(let x of [179,235,290])for(let d of [-1,1])box(x+d*8-6,117,13,64,'#262333')
  guest(290,136,1.52,t,'#553c36','#376649')
  box(277,105,28,30,'#376649')
  for(let d of [-1,1])line(288+d*16,100,288+d*18,126,'#df9771',6)
  person(0,234,141,1.42,t,'city')
  person(3,181,146,1.48,t,'denim')
  box(233,104,10,16,ink);box(235,106,3,3,cream)
  line(249,119,242,111,'#f1ae89',4)
  for(let d of [-1,1]){
    line(207+d*4,174,197+d*10,204,'#877160',11)
    line(279+d*4,168,269+d*8,208,'#d7d2c7',13)
  }
  guest(212,178,1.01,t,'#92613c','#eee8d2')
  box(202,160,20,16,'#eee8d2');box(208,162,7,5,'#816c53')
  guest(281,174,1.18,t,'#493031','#543636')
  box(268,151,27,19,'#543636')
  line(202,167,183,154,cream,5);line(183,153,196,144,'#ffbd91',4)
  for(let d of [-1,1])line(278+13*d,144,278+6*d,139,'#ffd3ac',4)
  for(let x of [132,345])oval(x,221,47,37,'#30202a')
}
function september(t){
  pineWood(t)
  person(0,174,165,1.99,t,'work')
  quad(182,189,1.4,t,false)
  for(let d of [-1,1]){
    line(170+d*11,132,170+d*22,153,'#353444',11)
    line(170+d*22,153,170+d*19,183,'#373a44',10)
    box(166+d*19,184,16,6,ink)
  }
  for(let d of [-1,1])box(347+d*11,143,12,43,'#363846')
  guest(352,159,1.78,t,'#412f30','#59685a')
  for(let x of [305,403]){oval(x,171,21,21,ink);oval(x,171,15,15,'#999697');oval(x,171,9,9,'#3f3841')}
  line(305,171,359,140,'#d73736',7);line(356,139,402,171,'#912534',6)
  line(305,171,328,106,ink,5);box(312,103,30,5,ink)
  box(320,125,50,14,'#dc3436');box(355,125,37,5,ink)
}
