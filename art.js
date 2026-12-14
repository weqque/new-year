'use strict'
const $ = selector => document.querySelector(selector)
let ctx=$('canvas').getContext('2d')
ctx.imageSmoothingEnabled=false
const {round:r,sin,cos,PI}=Math
let seed=4
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(r(x),r(y),r(w),r(h))}
function oval(x,y,a,b,c){
  for(let i=-b;i<=b;i++){
    const dx=r(a*Math.sqrt(1-i*i/(b*b)))
    box(x-dx,y+i,2*dx+1,1,c)
  }
}
function line(x,y,u,v,c,t=1){
  const n=Math.max(Math.abs(x-u),Math.abs(y-v),1)
  for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,t,t,c)
}
function fade(y,h,a,b){
  const start=a.match(/../g).map(z=>parseInt(z,16)),end=b.match(/../g).map(z=>parseInt(z,16))
  for(let i=0;i<h;i++)box(0,y+i,480,1,'rgb('+start.map((v,k)=>r(v+(end[k]-v)*i/h)).join(',')+')')
}
function glow(x,y,radius,color){
  const g=ctx.createRadialGradient(x,y,0,x,y,radius)
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
  box(x-radius,y-radius,2*radius,2*radius,g)
}
// Draw scaled sprites on an integer grid before nearest-neighbour compositing.
const sprite=document.createElement('canvas')
sprite.width=128;sprite.height=96
function at(x,y,s,fn){
  if(!Number.isInteger(s)){
    const dest=ctx
    ctx=sprite.getContext('2d')
    ctx.clearRect(0,0,128,96)
    ctx.save();ctx.translate(64,72)
    try{fn()}finally{ctx.restore();ctx=dest}
    ctx.drawImage(sprite,r(x-64*s),r(y-72*s),r(128*s),r(96*s))
    return
  }
  ctx.save();ctx.translate(r(x),r(y));ctx.scale(s,s);fn();ctx.restore()
}
const ink='#20192c', cream='#ffebce', gold='#ffca70'
const coats=[['#293859','#445e88','#839fbc'],['#863349','#c35059','#ff9880'],['#245560','#38838a','#85c6bc'],['#724568','#ae648e','#ffa9b1']]
function person(id,x,y,scale,t,winter=true,pose=0){
  // Origin at the feet. Separate timed poses keep eyes, scarves and hands independent.
  const outfit=typeof winter==='string'&&winter!=='late'?winter:''
  const short=['beach','cafe','park','picnic','summer','white'].includes(outfit)
  if(outfit)winter=false
  const colors={
    knit:['#9e384b','#3b7476','#3d5074','#a55877'],
    summer:['#ecdfba','#fff4dc','#93c4bd','#eed7d4'],
    city:['#b8c5dd','#f8dfc7','#508b84','#aa708a'],
    white:['#fcf6ec','#f9efd6','#7da8a2','#f7f3ed'],
    denim:['#fffdfa','#6591b2','#596870','#766881'],
    autumn:['#b48751','#704843','#587266','#ccb384'],
    work:['#b48c56','#a7725b','#59413a','#585a63'],
    beach:['#ec7759','#fff1d2','#59b8bd','#f2a4b0'],
    cafe:['#f5f0e2','#69afd7','#88b8bc','#eee9ba'],
    park:['#688ec9','#f5e3bf','#e9a257','#df778c'],
    trail:['#77794b','#736766','#554756','#927055'],
    picnic:['#d23346','#efdbc1','#ab2944','#f2dda2'],
    flight:['#373b51','#eeeae4','#336678','#a484c6']
  }
  const [shade,cloth,light]=coats[id], girl=id===3, mom=id===1,dad=id===2
  const hair=['#733d2f','#352638','#865139','#542638'][id]
  const shine=['#b66d40','#69424a','#ce9050','#954945'][id]
  const height=[0,3,-2,5][id]
  at(x,y,scale,()=>{
    oval(0,0,14,2,'#14172c65')
    for(let side of [-1,1]){
      const leg=side*5
      box(leg-4,-14,8,14,ink);box(leg-3,-14,5,10,'#38415a')
      box(leg-4,-4,9,4,ink);box(leg-3,-3,7,2,'#b4b2be')
    }
    if(['park','beach'].includes(outfit))for(let side of [-1,1]){
      box(side*5-3,-9,6,6,'#efaa81')
      box(side*5-3,-3,7,2,'#63394b')
    }
    const bob=r(sin(t*2+id*2)*.7)
    ctx.translate(0,height+bob)
    if(girl||mom){
      oval(0,-29,15,17,ink);oval(0,-29,14,16,hair)
      if(girl)for(let i=0;i<15;i++)for(let d of [-1,1])oval(d*(13+r(sin(i)*2)),-43+i*2,3,4,i%3?hair:shine)
    }
    box(-10,-29,21,21-height,ink);box(-9,-27,19,17-height,shade)
    box(-8,-27,16,15-height,cloth);box(-7,-25,2,12-height,light)
    for(let a=-21;a<-12-height;a+=5)box(-8,a,17,1,shade)
    box(0,-26,1,16-height,ink);box(1,-26,1,15-height,light)
    if(outfit){
      box(-9,-27,19,17-height,colors[outfit][id])
      box(-9,-14-height,19,3,'#20192c39')
      if(outfit==='trail'||outfit==='cafe'&&dad)
        for(let i=0;i<21;i++)box((13*i)%16-8,-24+i%11,3,2,i%2?'#36242b60':'#f5dfa465')
      if(outfit==='beach')for(let i=0;i<4;i++)box(-8,-23+i*3,17,1,'#ffffff8a')
      if(outfit==='knit'){
        box(-8,-24,17,1,'#fff0c1')
        for(let x=-6;x<=6;x+=6){
          box(x-1,-21,3,1,cream)
          box(x,-22,1,3,cream)
          box(x+3,-21,1,1,gold)
        }
        box(-8,-18,17,1,'#f1bd84')
      }
      if(outfit==='flight')box(-6,-24,13,12,'#faf1ea')
    }
    for(let d of [-1,1]){
      if(pose===3&&d===1)continue
      const raised=pose===1&&d===1
      const end=raised?-33:-15
      line(d*9-3,-25,d*13-3,end,ink,7)
      line(d*9-2,-25,d*13-2,end,outfit?colors[outfit][id]:cloth,5)
      if(short)line(d*11-2,-19,d*13-2,end,'#f7b089',5)
      oval(d*13,end+2,3,3,ink);oval(d*13,end+1,2,2,winter?shade:'#f7b089')
    }
    if(winter){
      box(-10,-29,21,6,ink);box(-9,-28,19,4,girl?'#f4af5e':id===0?'#d35446':'#e5d6bd')
      box(-6,-25,4,8,girl?'#ffcd77':id===0?'#ba3937':'#f4e3bf')
    }
    oval(0,-40,15,15,ink);oval(0,-41,14,14,hair)
    oval(0,-37,12,11,'#cc7663');oval(0,-37,11,10,'#ffb88a');oval(-1,-36,10,8,'#ffd3a1')
    if(dad)for(let i=-7;i<=7;i++)box(i,-28-Math.floor(i*i/16),1,2,'#a7644c')
    for(let d of [-1,1]){
      const eye=d*5
      box(eye-4,-34,6,2,'#f8937a')
      box(eye-2,-40,5,1,hair)
      const blink=(t+id*.81)%3.7<.15
      box(eye-1,-37,3,blink?1:4,ink)
      if(!blink)box(eye-1,-37,1,1,'#fff6df')
      if(!id){
        box(eye-4,-40,9,1,ink);box(eye-4,-39,1,6,ink);box(eye+4,-39,1,6,ink)
        box(eye-3,-33,7,1,ink);box(-1,-39,3,1,ink)
      }
    }
    box(-2,-30,5,1,'#983c43');box(-3,-31,1,1,'#983c43');box(3,-31,1,1,'#983c43')
    if(pose===2&&sin(t*5)>0)box(-2,-31,5,3,'#883441')
    if(mom){
      box(-13,-49,27,8,hair)
      for(let d of [-1,1]){
        box(d<0?-15:12,-44,4,22,ink)
        box(d<0?-14:12,-45,3,22,hair)
        box(d*13,-41,1,16,shine)
      }
      for(let i=-11;i<12;i++){
        box(i,-47,1,5+(i%5!==0?1:0),hair)
        if(i%3===0)box(i,-50+r(i*i/54),1,4,shine)
      }
    }else for(let i=0;i<10;i++){
      const dx=-12+i*2.7,dy=-49+r(Math.abs(dx)*.34)+[1,0,-1,1][i%4]
      const curl=girl||!id
      oval(dx,dy,4,curl?6:5,ink);oval(dx,dy+1,4,curl?5:4,hair)
      line(dx-2,dy-2,dx+1,dy-3,shine,2)
      if(curl)box(dx-2,dy+3,2,2,'#462330')
    }
    if(girl)for(let d of [-1,1])for(let i=0;i<5;i++){
      oval(d*(13+i%2),-43+i*4,3,4,hair);box(d*14,-44+i*4,2,2,shine)
    }
    if(mom&&['white','summer'].includes(outfit)){
      const hat=outfit==='white'?'#f4dfbb':'#98cde2'
      oval(0,-51,14,9,hat);oval(0,-47,19,4,hat)
      for(let j=0;j<4;j++)for(let k=-10;k<11;k+=3)box(k+j%2,-56+j*3,2,1,'#ffffffaa')
      box(-16,-46,33,1,'#fff6df')
    }
    if(outfit==='denim'&&mom)box(-5,-25,11,15,cream)
    if(outfit==='work'&&dad){box(-6,-23,13,8,'#977355');box(-4,-21,9,4,'#563d32')}
    if(winter===true&&id===2){box(-14,-54,29,9,ink);oval(0,-54,12,5,'#233348');box(-14,-51,29,5,'#3b4d62');box(-11,-50,20,1,'#77879a')}
    if(winter===true&&id===3){box(-12,-52,25,3,'#dd6085');oval(13,-43,3,5,'#ff8393')}
  })
}
function dog(x,y,s,t,turn=0){
  at(x,y,s,()=>{
    oval(0,0,16,2,'#20234165')
    const wag=r(sin(t*5)*3)
    oval(12+wag,-11,6,8,'#c7c9dd');oval(12+wag,-13,5,6,'#fff6dc')
    oval(0,-12,11,12,'#b5bdd4');oval(0,-13,10,10,'#fffbef')
    for(const d of [-1,1]){
      box(d*6-3,-6,6,6,'#fff7e2')
      for(let j=0;j<10;j++)box(d*9-j/2,-35+j,j+1,1,'#fff4d8')
      box(d*9-1,-31,3,6,'#e3ac9d')
    }
    ctx.translate(turn,0)
    oval(0,-21,14,11,'#e4dfea');oval(-1,-23,12,10,'#fff7e3')
    for(let d of [-1,1])box(d*6-1,-24,3,3,ink)
    oval(0,-20,3,2,ink);box(-2,-17,5,3,ink);box(-1,-16,3,3+r(sin(t*6)),'#ef8180')
  })
}
function family(x,y,s,t,winter=true,ids=[0,1,2,3],pose=0){
  ids.forEach((id,i)=>person(id,x+(i-(ids.length-1)/2)*33*s,y,s,t,winter,pose))
}
function pine(x,y,h,snow=true,festive=false,green=false){
  box(x-2,y-h*.8,4,h*.8,'#292035')
  for(let j=7;j>=1;j--){
    let w=h*(.055+j*.029),tip=y-h+j*h*.091
    for(let i=0;i<h*.24;i++){
      const b=r((i/(h*.24))*w)+rand(3)
      box(x-b,tip+i,2*b+1,1,green?(i<h*.17?'#1e5139':'#103727'):i<h*.17?'#174054':'#102338')
      if(snow&&i<h*.15)box(x-b,tip+i,b+rand(4),1,i<h*.09?'#a3c4df':'#517ca5')
      if(i%4===0)box(x+b/3,tip+i,b*.55,1,green?'#47734d':'#336073')
    }
    if(festive)for(let k=0;k<j+2;k++){
      const px=x-w*.82+rand(w*1.6),py=tip+h*.15+rand(h*.06)
      const c=[gold,'#ff6557','#fff8b6','#7dffed'][k%4]
      glow(px,py,6,c+'8b');box(px,py,2,2,c)
    }
  }
  if(festive){glow(x,y-h+6,15,'#ffbc47ac');line(x-4,y-h+6,x+4,y-h+6,gold,2);line(x,y-h+1,x,y-h+11,cream,2)}
}
function winterSky(t,moonX=390){
  fade(0,160,'0b1332','436599')
  for(let i=0;i<200;i++){
    const x=rand(480),y=rand(145)
    box(x,y,1,1,i%4?'#a0b7df88':'#fff4d8')
    if(i%19===0){glow(x,y,5,'#94d4f67a');box(x-1,y,3,1,cream);box(x,y-1,1,3,cream)}
  }
  glow(moonX,45,62,'#badcfe65');oval(moonX,45,15,15,'#fff1c9');oval(moonX+6,40,14,14,'#233958')
  for(let j=0;j<3;j++)for(let x=0;x<480;x++){
    let y=127+12*j+sin(x/43+j)*12+sin(x/12)*5+rand(4)
    box(x,y,1,70,['#466394','#314773','#172849'][j])
  }
  fade(170,100,'8daed2','355483')
  for(let i=0;i<450;i++)box(rand(480),172+rand(98),rand(9)+1,1,i%2?'#b8d7e867':'#32477557')
}
function house(x,y,w,h){
  box(x,y,w,h,'#32273b');box(x+4,y,w-8,h,'#693e3b')
  for(let j=0;j<h;j+=5){box(x,y+j,w,2,'#422a36');box(x+3,y+j+2,w-6,1,'#985848')}
  for(let j=0;j<w/2;j++){
    const top=y-6-j*.56
    for(const px of [x+j,x+w-j]){
      box(px,top,1,y-top,'#292840');box(px,top,1,7,'#6885b6');box(px,top,1,3,'#c1d9ed')
    }
  }
  for(let j=0;j<3;j++){
    const wx=x+7+j*w*.31,wy=y+8
    box(wx-2,wy-2,w*.23+3,h*.61+5,ink)
    box(wx,wy,w*.23,h*.61,'#ed8047');box(wx+2,wy+2,w*.23-4,h*.61-4,'#ffdb7b')
    box(wx+w*.1,wy,2,h*.61,'#71383b');box(wx,wy+h*.22,w*.23,2,'#71383b')
    box(wx-3,wy+h*.61+1,w*.23+6,3,'#c0d8ec')
    glow(wx+w*.1,wy+h*.3,w*.26,'#ffb3497a')
  }
  for(let i=0;i<w;i+=6)box(x+i,y,2,2,i%4?gold:'#fff1bc')
}
// The title shows the full side elevation, beyond the January scene's crop.
function titleHouse(t){
  oval(326,188,119,10,'#4e6493')
  poly('#797d96',224,110,282,92,282,197,224,182)
  for(let j=0;j<18;j++)line(224,112+j*4,282,99+j*5,'#60647e')
  box(224,111,4,71,'#493747')
  warmWindow(235,127,12,22);warmWindow(259,121,14,26)
  // Cream siding, with a triangular gable centred above the two windows.
  poly('#d6c6b6',282,96,344,23,406,96,406,187,282,197)
  for(let y=34;y<194;y+=5){
    const inset=Math.max(0,r((96-y)*.85))
    line(282+inset,y,406-inset,y-r((y-28)*.05),'#a2969b')
  }
  box(280,95,5,101,'#583b47');box(402,91,5,97,'#583b47')
  // Each standing seam runs the whole way from the ridge to the eave.
  poly('#512c41',277,41,344,22,279,99,215,116)
  for(let j=0;j<9;j++){
    const u=j/9
    line(277+67*u,41-19*u,215+64*u,116-17*u,'#863d50',3)
    line(277+67*u,41-19*u,215+64*u,116-17*u,'#ab5560')
  }
  line(216,115,279,98,'#3b283d',5)
  line(216,113,279,96,'#bfd6f1',3)
  line(277,39,344,20,'#d7eaff',5)
  for(const d of [-1,1]){
    line(343,22,343+d*67,97,'#4d293c',7)
    line(344,20,344+d*67,95,'#edf6ff',4)
  }
  warmWindow(318,71,20,24);warmWindow(357,73,17,21)
  box(298,119,48,74,'#473643');box(301,123,42,68,'#614552')
  for(let j=0;j<11;j++)box(301,125+j*6,42,2,'#382b3e')
  box(362,123,30,57,'#422c3a');warmWindow(369,130,15,20)
  box(385,161,3,3,gold)
  poly('#603648',348,108,406,102,429,117,359,124)
  poly('#e2f1ff',346,105,406,99,430,114,359,120)
  for(const x of [359,421])box(x,119,5,63,'#69404a')
  for(let j=0;j<3;j++){
    box(353-j*3,178+j*5,77+j*5,5,'#54516b')
    box(353-j*3,178+j*5,77+j*5,2,'#d7efff')
  }
  garland(217,118,280,101,t,2)
  garland(281,100,345,26,t,0);garland(345,26,409,99,t,0)
  garland(359,123,427,117,t)
  glow(390,135,36,'#ffb95a75')
  oval(245,185,28,5,'#c7dcf8')
}
function outside(t){
  winterSky(t,405)
  for(let j=0;j<17;j++)pine(j*32,171+rand(8),27+rand(25))
  for(let j=0;j<5;j++)house(j*100-22,149+rand(9),57,29)
  titleHouse(t)
  pine(449,207,144,true,true);pine(216,198,66)
  pine(11,223,105);pine(43,217,73)
  for(let i=0;i<13;i++){
    box(i*37,193,5,20,'#253953');box(i*37-1,191,7,3,'#d7e6f4')
  }
  box(0,200,480,4,'#314160');box(0,199,480,2,'#b0cfe7')
  for(let i=0;i<200;i++)box(rand(480),212+rand(58),rand(10),1,'#bcd9ee69')
  glow(129,100,174,'#0b112ee0')
  family(338,236,1.35,t);dog(349,257,1.25,t)
}

function guest(x,y,s,t,hair,coat){
  at(x,y,s,()=>{
    const dy=r(sin(t*2+x))
    oval(0,-13,15,17,ink);oval(0,-13,14,16,coat)
    oval(0,-37+dy,15,16,ink);oval(0,-37+dy,14,15,hair)
    oval(0,-35+dy,12,11,'#e69b75');oval(0,-36+dy,11,10,'#ffc091')
    for(let i=0;i<5;i++)oval(i*5-10,-45+i%2+dy,4,4,hair)
    for(let d of [-1,1])box(d*5-1,-37+dy,3,3,ink)
    box(-2,-30+dy,5,1,'#963d43')
  })
}
