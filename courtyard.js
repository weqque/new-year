'use strict'
// January courtyard. The street is behind the ironwork and the near facade.
function garland(x,y,u,v,t,sag=4){
  const n=Math.ceil(Math.hypot(u-x,v-y)/6)
  let a=x,b=y
  for(let j=1;j<=n;j++){
    const p=j/n,h=x+(u-x)*p,k=y+(v-y)*p+sin(PI*p)*sag
    line(a,b,h,k,'#27324a')
    const c=['#ffdc8a','#ff927c','#ffefc0','#83d9ec'][j%4]
    const rad=6+2*sin(t*2+j*.82)
    glow(h,k+2,rad,c+'9e');box(h-1,k+1,2,2,c)
    a=h;b=k
  }
}
function warmWindow(x,y,w,h){
  box(x-3,y-3,w+6,h+6,'#424057');box(x-1,y-1,w+2,h+2,'#efe0c7')
  box(x,y,w,h,'#ed915b');box(x+2,y+2,w-4,h-4,'#ffde8a')
  box(x+3,y+1,3,h-2,'#ffb45c');box(x+w-6,y+1,3,h-2,'#ffb45c')
  box(x+w/2-1,y,2,h,'#755057');box(x,y+h*.32,w,2,'#875651')
  box(x-4,y+h+1,w+8,3,'#e6f4ff');glow(x+w/2,y+h*.5,w*1.25,'#ffc0568a')
}
function newYearYard(t){
  winterSky(t)
  for(let j=0;j<110;j++){
    const x=rand(480),y=rand(98)
    if(sin(t*1.7+j)>.56)glow(x,y,4,'#e4faff73')
    box(x,y,1,1,'#e6f6ff')
  }
  for(let i=0;i<80;i++){
    const x=rand(480),y=119+rand(18)
    line(x,y,x,159,'#142444',2)
    for(let d of [-1,1])line(x,143,x+9*d,y+rand(12),'#223458')
  }
  // Lit apartment windows beyond the garages.
  box(194,97,125,61,'#1c2b47')
  for(let i=0;i<10;i++)for(let j=0;j<5;j++){
    const x=197+i*12,y=102+j*9
    box(x,y,9,6,'#121d37')
    if(rand(5)===0){box(x+1,y+1,6,4,'#ffd895');glow(x+4,y,8,'#ffbf594c')}
    box(x+4,y,1,6,'#354056')
  }
  for(let i=0;i<6;i++){
    const x=148+i*30
    box(x,134,30,22,'#647092');box(x+2,136,26,20,'#3f4e70')
    box(x,131,30,3,'#bbd6f1')
  }
  for(let [x,y,w,c] of [[349,79,64,'#643943'],[384,97,63,'#82473f']]){
    box(x-w,y+35,w*2,53,c)
    poly(c,x-w,y+36,x,y,x+w,y+36)
    for(let d of [-1,1]){line(x,y,x+d*w,y+36,'#22223c',5);line(x,y-2,x+d*w,y+34,'#c7ddff',3)}
    warmWindow(x-10,y+19,19,15)
  }
  box(144,149,336,27,'#27304c')
  for(let x=145;x<480;x+=5)box(x,149,1,27,'#414767')
  box(142,147,338,3,'#cedff9')
  fade(168,102,'abc8ed','5675b2')
  for(let j=0;j<370;j++)box(rand(480),168+rand(63),rand(11),1,j%2?'#deedff88':'#43599135')
  for(let x of [192]){
    line(x,77,x,163,'#28324c',3)
    line(x,79,x-30,163,'#353953',2)
    line(x,80,x+15,80,'#3b3b56',2)
  }
  for(let i=0;i<286;i++)box(194+i,78+12*sin(i*.011)+i*.06,1,1,'#15214177')
  for(let [x,y,c] of [[222,154,'#182032'],[283,161,'#6581a6']])traffic(x,y,.74,1,c)
  homeFacade(t)
  // Birch and decorated spruce inside the fence.
  line(341,175,334,78,'#b3c2d6',4)
  for(let i=0;i<22;i++){
    const y=85+rand(72),a=334+(y-78)*.07,b=a+(i%2?1:-1)*(10+rand(29))
    line(a,y,b,y-27,'#a9b5cb');line(b,y-27,b+3,y-42,'#8796b7');box(a,y,3,2,'#41415a')
  }
  poly('#bab8c7',422,112,480,100,480,185,422,178)
  for(let j=0;j<14;j++)line(422,119+j*4,480,110+j*4,'#74778f')
  poly('#d6e8fe',403,112,480,73,480,108,403,117)
  line(403,116,480,106,'#493044',4)
  warmWindow(440,126,31,34);garland(407,118,479,109,t)
  oval(391,181,48,7,'#586b9b');pine(391,182,114,true,true)
  for(let i=0;i<9;i++){
    const x=10+i*18,y=206-i*4
    box(x,y-25,2,31,'#151931');oval(x+1,y-25,2,2,'#e6f1ff')
    for(let j=0;j<33;j++){
      const a=j*.21,rad=1+j*.2
      box(x+9+cos(a)*rad,y-15+sin(a)*rad,2,2,'#313550')
    }
  }
  line(0,182,164,146,ink,3);line(0,180,164,144,'#dcf2ff',2)
  garland(0,183,163,147,t,2)
  for(let i=0;i<34;i++)oval(rand(166),201+rand(8),9,4,'#c9ddf9')
  for(let i=0;i<4;i++)oval(180+i*42,195,19,3,'#4d6395')
  family(243,194,1.26,t,true,undefined,1)
}

// Render the title house at native resolution before fitting it behind the fence.
const yardHouse=document.createElement('canvas')
yardHouse.width=240
yardHouse.height=210
function homeFacade(t){
  const dest=ctx
  ctx=yardHouse.getContext('2d')
  ctx.clearRect(0,0,240,210)
  try{at(-204,0,1,()=>titleHouse(t))}finally{ctx=dest}
  ctx.drawImage(yardHouse,0,38,168,147)
}
