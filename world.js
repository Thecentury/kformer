// Fixed-width layers scroll independently. Only the current world's art is cached.
function glow(x,y,r,f){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00')
 oval(x,y,r,r,g)
}
function cloud(x,y,s){
 at(x,y,s)
 path('M-150 0Q-142 -13 -93 -13Q-89 -38 -57 -31C-44 -99 38 -83 48 -37Q89 -51 99 -13Q133 -13 154 0Z',grad(-75,80,'#fffff8','#fff5dc','#ffedde80'))
 path('M-56 -32Q-50 -77 -4 -74Q33 -73 44 -39Q0 -88 -56 -32M-122 12Q-77 4 -8 12Z','#ffffffbd')
 end()
}
function castle(x,y,s){
 at(x,y,s)
 function tower(x,y,r,h,flag=true){
 at(x,y)
 box(-r,0,r*2,h,3,grad(0,h,'#ffecdb','#ffdfbf','#dcaac1'),'#b87697',1.5)
 box(2,1,r-2,h,0,'#a452913d')
 box(-r+3,1,4,h,0,'#fff5ceaa')
 for(let j=-1;j<2;j++){
 box(j*r*.57-3,13,6,16,3,'#905287')
 box(j*r*.57-2,15,2,12,1,'#ffce99')}
 for(let a of [0,34]){
 box(-r-3,a,r*2+6,7,2,'#d68a9c');box(-r-3,a,r*2+6,4,2,'#fff4bf')}
 at(0,0,r/20)
 path('M-26 0Q-8 -21 0 -62Q8 -21 26 0Z',grad(-59,61,'#ffb79a','#fa6786','#99479b'),'#b65b90',1.5)
 path('M-20 -2Q-8 -20 0 -55L-9 -2Z','#ffd2b399')
 for(let i=1;i<=3;i++)path('M-'+(24-5*i)+' '+(-12*i)+' q'+(24-5*i)+' 4 '+(48-10*i)+' 0',null,'#ffc586',1.5)
 if(flag){
 path('M0 -59V-86',null,'#985776')
 path('M0 -86Q16 -97 35 -83Q18 -88 0 -74Z','#ed4778')
 oval(0,-86,2,2,'#ffe57b')}
 oval(0,-61,3,3,'#ffda5c');end();end()}
 tower(-55,-113,16,120);tower(49,-137,16,148);tower(-7,-173,22,182)
 box(-71,-80,142,85,5,'#ffc8b4')
 for(let i=-68;i<=61;i+=15)box(i,-86,9,13,1,'#fff2cf')
 tower(-83,-77,20,90,false);tower(83,-82,20,95,false);tower(0,-91,30,110,false)
 box(-14,-42,28,60,14,'#905287','#fff5cb',4);star(0,-40,6,'#ffe66c',5)
 end()
}
function hills(rand){
 const winter=L===2
 for(let layer=0;layer<2;layer++){
 for(let i=-2;i<12;i++){
 let k=(i+10)%10,x=i*192+layer*90,y=(winter?108:215)+layer*70+53*sin(13.45*k+layer)
 at(x,y,1,winter?1.4:1)
 path('M-215 220L-106 90L-78 78L-19 10Q-4 -9 11 5L61 48L78 53L197 220Z',grad(0,200,layer?'#9ca1d1':'#c6b8da',winter?'#ffe9ee':'#a0dace'))
 path('M0 0L61 48L78 53L197 220H75L29 90L8 76L22 74Z',layer?'#6565ac33':'#7458a022')
 path('M-78 78L-19 10Q-4 -9 11 5L61 48L78 53L108 94L57 62L60 79L11 39L-2 62L-12 42L-55 94L-42 61Z',winter?'#fff5f4':'#fff4de9c')
 end()}
 }
 if(L===0){
 for(let i=-1;i<=12;i++)oval(i*160,430+sin(i%12*5)*32,199,112,grad(280,160,'#85cead','#479e9c'))
 // Aqueduct and a terraced hill under the castle
 for(let x=550;x<1250;x+=88){
 at(x,334);path('M0 121V0H89V121H76V54C76 4 12 4 12 54V121Z','#c092ad')
 box(0,-4,89,8,2,'#ffd9bd');end()}
 path('M674 506L707 324Q762 280 842 298L914 320L954 506Z',grad(306,180,'#926ca2','#8aaabe'))
 castle(800,302,.8)
 for(let j=0;j<2;j++)for(let i=-6;i<=6;i++){
 let x=800+i*(16+j*4),y=306+j*32+i*i*.49
 bush(x,y,13+rand()*15,j?'#439995':'#61b392','#a5d97e')}
 for(let i=0;i<5;i++){
 let x=814+i*9
 box(x,332+sin(i*4)*4,10,208,6,i%2?'#b6f7ed':'#79e5e9')}
 }else{
 for(let i=-2;i<26;i++){
 const x=i*80,y=395+sin(i%24)*40
 oval(x,y+94,161,135,'#d2def8')
 pine(x,y,110+rand()*109,'#90aadb')}
 for(let i=0;i<5;i++)cottage(543+i*151,380+sin(i)*28,.6+rand()*.36)
 }
}
function cottage(x,y,s){
 at(x,y,s)
 box(-42,-79,84,86,3,'#bb7890');box(-37,-110,16,49,1,'#89557b')
 path('M-57 -64L0 -127L57 -64Z','#a14d71')
 path('M-55 -69L0 -126L55 -69',null,'#fff9f9',14)
 for(let i of [-24,0,24]){
  glow(i,-38,24,'#ffdf7b55')
  box(i-6,-51,12,25,6,'#ffde87','#8c537b',3)
 }
 star(0,-83,9,'#ffebae');end()
}
function palace(x,y,s,far){
 at(x,y,s)
 for(let i=-2;i<=2;i++){
 let h=i===0?166:abs(i)===1?116:198,r=i===0?49:abs(i)===1?34:17
 at(i*71,-h)
 box(-r,0,r*2,h+165,1,far?'#c67396':'#925088')
 box(-r-3,0,r*2+6,7,2,'#ffd183')
 for(let j=-1;j<2;j++)box(j*r*.59-4,17,8,21,4,'#ffbe88')
 at(0,0,r/30)
 path('M-30 0Q-52 -30 0 -62Q52 -30 30 0Z',grad(-60,60,'#ffeda1','#fa9b59','#ce5795'))
 path('M-22 -5Q-35 -24 0 -57Q-18 -26 -12 -5Z','#fff2ab9e')
 box(-1,-81,2,26,1,'#fff2ae');star(0,-82,6,'#fffad4')
 end();end()
 }
 end()
}
function vista(){
 let rand=seed(131)
 box(0,0,1920,720,0,grad(0,440,...[
 ['#4ebcf8','#a5f2f0','#fff3b5','#ffdab4'],[],
 ['#3f5eb5','#7ea4ee','#d4d8ff','#ffdad4'],
 ['#2e1966','#7d3b9e','#ef789e','#ffc678']][L]))
 if(L===3){
 for(let i=0;i<196;i++)star(rand()*1920,rand()*275,1+rand()*3.2,'#fff6b8')
 // Delicate golden constellation lines
 c.save();c.strokeStyle='#fff3ba44';c.lineWidth=1.5
 path('M210 112L264 88L326 118L372 78M1240 130L1298 92L1354 114L1410 74L1462 108',null,'#fff3ba44',1.5)
 c.restore()
 glow(819,150,235,'#ffd18778')
 glow(819,150,125,'#fff7b899')
 path('M844 81A66 66 0 1 0 883 180A73 73 0 0 1 844 81','#fff6b3')
 box(0,426,1920,300,0,'#c67396')
 for(let i=0;i<9;i++)palace(i*240,465+sin(i%8*7)*44,.59+seed(i%8*1277)()*.38,true)
 for(let i=0;i<6;i++)palace(i*384,546+sin(i%5*7)*23,.83,false)
 return}
 if(L===2){
  for(let i=0;i<95;i++)star(rand()*1920,rand()*195,1+rand()*2.4,'#fffef0cc')
 }
 glow(523,177,220,'#fffab6ec')
 oval(523,177,47,47,'#ffffd7')
 for(let i=0;i<8;i++)cloud(130+i*232,122+rand()*115,.54+rand()*.54)
 hills(rand)
 for(let i=0;i<8;i++){
 at(982+i*28,152+sin(i*4)*15,.5+rand()*.68)
 path('M-10 -4Q-4 -5 0 1Q4 -6 11 -7',null,'#707db2',2);end()}
}
function leaves(x,y,s,a,f,light){
 at(x,y,s,s,a)
 path('M0 0Q-16 -23 1 -42Q18 -21 0 0Z',f)
 path('M0 0Q-16 -23 1 -42Z',light)
 end()
}
function rosette(x,y,s,rand,pink=false){
 at(x,y,s)
 for(let i=-4;i<=4;i++)leaves(0,0,.62+rand()*.63,i*.38,
 pink?'#d85e99':'#127577',pink?'#ff9b9d':'#49b673')
 end()
}
function thicket(x,y,r,rand,pink=false){
 let colors=pink?['#a54887','#f07198','#ffb18e']:['#11637a','#218d77','#68c66b']
 at(x,y,r/70)
 oval(0,0,73,62,colors[0])
 for(let i=-3;i<=3;i++){
 let X=i*19,Y=-54+i*i*4
 oval(X,Y,25,24,colors[1])
 for(let j=0;j<5;j++)oval(X+rand()*29-14,Y-23+rand()*17,3+rand()*6,3+rand()*3,colors[2],null,0,rand()*3)}
 for(let i=0;i<6;i++)rosette(rand()*113-55,rand()*44-9,.55+rand()*.45,rand,pink)
 end()
}
function woodland(pink){
 let rand=seed(367)
 box(0,482,1920,190,0,['#11637a','','#acd5f6','#633777'][L])
 for(let i=-2;i<26;i++){
 const k=(i+24)%24,x=i*80,y=468+sin(k*5)*27
 if(L===2){
 let h=80+rand()*160
 pine(x,y+47,h,'#5478ad')
 for(let j=0;j<3;j++){
 at(x,y+47-h+j*h*.23,h/280*(1+j*.33))
 path('M0 0Q-11 60 -49 83Q-22 87 0 73Q20 91 49 83Q13 59 0 0','#e3f6ff')
 end()}
 oval(x,y+100,137,123,'#a2c6e8');oval(x,y+98,136,126,'#dbf7ff')
 }else if(L===0){
 if(k<7||k>11)pine(x,y+34,114+rand()*125,pink?'#927099':'#419f99')
 thicket(x,y+42,56+rand()*44,rand,pink)
 }else{
 at(x,y)
 box(-42,-53,85,200,2,'#633777')
 for(let j=-1;j<2;j++)box(j*25-5,-38,10,26,5,'#ffb170')
 box(-42,-57,85,6,2,'#d58091');end()}
 }
}
function lantern(x,y,s=1){
 at(x,y,s)
 glow(0,0,74,'#ffdc72aa')
 path('M-16 -17H16L11 16H-11Z',grad(-16,32,'#ffac30','#fffab7','#ffc359'),'#753953',3)
 path('M-18 -16L0 -29L18 -16ZM-14 17H14L0 27Z','#b85854','#733953',3)
 star(0,0,12,'#fffdec')
 oval(0,30,3,5,'#ffbf4a');end()
}
function oak(pink){
 let rand=seed(97)
 at(395,552)
 const bark=grad(-442,467,'#412b59','#71405d','#ac5e58','#573358')
 path('M-161 5Q-63 -56 -86 -267Q-89 -359 -215 -420L-85 -389L-109 -466H48L21 -393Q96 -445 258 -471Q82 -399 45 -346C-9 -261 -22 -59 64 -21L117 8Z',bark,'#4d3155',5)
 path('M-26 -45C-6 -124 -75 -297 38 -386C-46 -273 -8 -71 38 -29L2 -38L14 -19Z M-42 -354Q-93 -246 -50 -125Q-63 -264 -42 -354 M-24 -332Q13 -425 194 -448Q35 -419 -24 -332','#ee986656')
 path('M-70 -393C-137 -223 -21 -176 -101 -38M-55 -96Q-82 -268 -19 -329M-34 -267Q-57 -129 19 -29M-36 -344L-64 -422',null,'#492853',5)
 oval(-42,-210,20,43,'#5d3255','#d2785e',5,.13);oval(-42,-210,9,24,'#40274b')
 // A tiny home built into the trunk
 box(-77,-122,85,124,[42,42,3,3],'#55304e','#d38361',6)
 box(-68,-112,68,113,[34,34,0,0],'#9c5251','#482946',4)
 for(let x=-55;x<0;x+=14)box(x,-81,3,81,1,'#70304b')
 glow(-34,-73,68,'#ffc55496')
 oval(-34,-73,21,21,'#ffdf72','#68334a',5)
 path('M-54 -73H-14M-34 -93V-53',null,'#9b4e43',4)
 oval(-12,-37,6,6,'#ffde6e','#70324d',2)
 for(let j=0;j<13;j++)rosette(rand()*230-115,-12,1+rand(),rand)
 for(let i=0;i<38;i++){
 let x=rand()*568-271,y=-478+rand()*78-abs(x)*.13
 thicket(x,y,56+rand()*74,rand,pink)}
 for(let a of [-99,78,129,244,303]){
 let h=82+rand()*163
 for(let j=0;j<h;j+=5){
 let X=a+sin(j*.034+a)*10,Y=j-480
 oval(X,Y,2,4,'#287962')
 if(j%20===0)leaves(X,Y,.62,j%40?2.45:-2.45,'#258557','#85c653')
 if(j>70&&j%55===0)flower(X,Y,9,'#ff9da7')}
 }
 for(let a of [171,339]){
 let y=a===171?-268:-335
 box(a-1,-480,3,y+458,1,'#664061')
 lantern(a,y,a===171?1:.73)}
 for(let i=0;i<30;i++){
 let x=rand()*538-225,y=-427+rand()*46-abs(x)*.17
 flower(x,y,5+rand()*7,i%3?'#ffc2bc':'#ff739b')}
 end()
}
function crystal(x,y,s,a=0){
 at(x,y,s,s,a)
 path('M-11 0L-14 -37L0 -60L13 -37L9 0Z',grad(-55,55,'#fff','#47faef','#7b67ee'),'#48357e',2)
 path('M0 -60L-4 -32L-2 0H9L13 -37L-4 -32Z','#a794ff')
 path('M-14 -37L0 -60L-4 -32Z','#e7ffff')
 end()
}
function arch(){
 at(183,0)
 for(let i of [-1,1]){
 at(i*158,0)
 box(-39,0,78,600,0,grad(0,540,'#4e245f','#693474','#992f65'),'#47235b',5)
 for(let x of [-24,21])box(x,0,4,581,0,'#e79576')
 for(let y of [145,425]){
 box(-48,y,96,39,6,'#df7364','#522259',4)
 box(-50,y+25,100,10,4,'#ffcd68')
 for(let j=-1;j<=1;j++)star(29*j,y+13,11,'#ffdf78')}
 end()}
 path('M-160 0H160V160Q126 156 99 72Q0 161 -99 72Q-126 156 -160 160Z','#502463','#ffa667',6)
 box(-2,115,4,97,2,'#ffb854');lantern(0,218,1.4)
 end()
}
function butterfly(x,y,s,i){
 const pal=[['#ff839b','#ffbc58'],['#76dfff','#b595ff'],['#ffe066','#ff8da8'],['#a3f7b5','#74e3ff']][i%4]
 at(x,y,s,s,.4*sin(t*4+i))
 for(let a of [-1,1]){
 at(0,0,a*(.58+.39*sin(t*13+i)),1)
 oval(7,-4,9,6,pal[0],'#7d3660',1.8,-.7)
 oval(5,5,6,5,pal[1],'#7d3660',1.8,.4)
 oval(10,-6,3,2,'#fff5e4')
 end()}
 oval(0,0,2,6,'#65334b');end()
}
function drawAurora(){
 c.save()
 for(let b=0;b<3;b++){
  c.beginPath()
  let baseY=76+b*42
  c.moveTo(0,baseY+150)
  for(let x=0;x<=W+60;x+=60){
   let y=baseY+sin(x*.0045+t*(.5+b*.18)+b*2)*26+cos(x*.009-t*.4)*14
   c.lineTo(x,y)
  }
  c.lineTo(W+60,baseY+165);c.lineTo(0,baseY+165);c.closePath()
  let cols=[['#42ffca42','#78f0ff22','#78f0ff00'],['#9f7eff38','#65ffd41e','#65ffd400'],['#ff88d430','#8ce8ff1a','#8ce8ff00']][b]
  c.fillStyle=grad(baseY-30,190,...cols);c.fill()
 }
 c.restore()
}
function drawRainbow(alpha){
 if(alpha<=.02)return
 c.save();c.globalAlpha=alpha*.45
 let cx=W*.58,cy=455,cols=['#ff7799','#ffb866','#fff27a','#7eeea8','#78dcff','#b995ff']
 for(let i=0;i<cols.length;i++){
  c.beginPath();c.arc(cx,cy,320-i*14,Math.PI,0)
  c.strokeStyle=cols[i];c.lineWidth=13;c.stroke()
 }
 c.restore()
}
function drawSunbeams(){
 c.save()
 for(let i=0;i<4;i++){
  let x=(140+i*420-cam*.28)%1760
  if(x<-220)x+=1760
  c.beginPath();c.moveTo(x,-40);c.lineTo(x+110,-40);c.lineTo(x+270,560);c.lineTo(x+110,560);c.closePath()
  c.fillStyle=grad(-40,600,'#fff8c426','#fff6c20a','#fff6c200');c.fill()
 }
 c.restore()
}
function sky(offset){
 if(!scenery)scenery={far:sprite(1920,720,L===1?cellar:vista)}
 // Extend the sky above the illustrated frame on tall displays and high jumps.
 if(offset>0){
  box(0,-offset,W,offset+1,0,grad(-offset,offset,['#377add','#11102a','#2c4393','#180d3d'][L],['#4ebcf8','#201c36','#3f5eb5','#2e1966'][L]))
  if(H>920||L>=2)for(let i=0;i<36;i++)star(i*149%W,-i*57%offset,2+i%3,'#ffffff8e')
  if((L===0||L===2)&&offset>260){
   cloud(W*.27,-76,.75);cloud(W*.84,-125,.52)}
 }
 if(H>720)box(0,719,W,H,0,['#392d50','#211d3a','#354a89','#47235b'][L])
 for(let x=-round(cam*(L===1?.56:.19))%1920;x<W;x+=1920){
 c.drawImage(scenery.far,x,0)
 if(L===1)for(let i=43;i<1920;i+=480)if(x+i>-50&&x+i<W+50)fire(x+i)
 // Animated cozy chimney smoke on snowy mountain cottages
 if(L===2){
  for(let i=0;i<5;i++){
   let cx=x+543+i*151-22*(.6+seed(i+9)()*.36),cy=380+sin(i)*28-76
   if(cx>-40&&cx<W+40)for(let k=0;k<3;k++){
    let p=(t*16+k*14+i*7)%44
    oval(cx+sin(t*2+k+i)*7,cy-p,5+p*.18,4+p*.12,'#ffffff44')
   }
  }
 }
 }
 // Magical atmospheric sky phenomena per world!
 if(L===2)drawAurora()
 if(L===3){
  // Occasional graceful shooting star across the twilight sky
  let cycle=t%7.5
  if(cycle<1.1){
   let k=cycle/1.1,sx=W*.85-k*480,sy=42+k*145
   path('M'+sx+' '+sy+'L'+(sx+95)+' '+(sy-28),null,grad(sy-28,28,'#fff8c400','#fffde4cc'),3)
   star(sx,sy,8,'#fffee0',4,null,t*6)
  }
  // Distant rising palace sky-lanterns
  for(let i=0;i<9;i++){
   let lx=(i*213+sin(t*.45+i)*26+W-cam*.24%W)%W
   let ly=440-(t*15+i*58)%440
   glow(lx,ly,26,'#ffcf6a44')
   box(lx-5,ly-7,10,14,4,'#ffe48f','#c66b56',1.5)
  }
 }
 if(L===1){
  // Rising bioluminescent cavern wisps & floating arcane motes
  for(let i=0;i<22;i++){
   let wx=(i*137+sin(t*.8+i)*28+W-cam*.42%W)%W
   let wy=560-(t*24+i*47)%470
   glow(wx,wy,22,i%2?'#4ff6ff44':'#c88aff44')
   oval(wx,wy,2.6,2.6,'#ffffffcc')
  }
  return
 }
 // Blend into the flowering grove as the player approaches the bridge.
 const bloom=L===0?min(1,max(0,(cam-finish*.35)/620,orchardTime===null?0:(t-orchardTime)/3)):0
 if(L===0)drawRainbow(.22+bloom*.78)
 for(let i=0;i<2;i++){
  if(i===1&&!bloom||i===0&&bloom===1)continue
  if(!scenery[i]){
   const middle=sprite(1920,672,()=>woodland(i))
   const near=L===0?sprite(880,820,()=>{c.translate(30,190);oak(i)}):
    L===3?sprite(410,620,()=>{c.translate(22,0);arch()}):null
   scenery[i]={middle,near}
  }
  const {middle,near}=scenery[i]
  c.globalAlpha=i?bloom:1
  for(let x=-round(cam*.39)%1920;x<W;x+=1920)c.drawImage(middle,x,0)
  if(near){
   const interval=L===3?1100:1580
   for(let x=(L===3?-110:-322)-round(cam*.69)%interval;x<W;x+=interval){
    if(x+near.width<=0)continue
    if(L===3&&offset>0)c.drawImage(near,0,0,near.width,1,x,-offset,near.width,offset+1)
    c.drawImage(near,x,L===3?0:-190)
   }
  }
 }
 c.globalAlpha=1
 if(L===0)drawSunbeams()
 if(L===2)for(let i=0;i<115;i++){
  let sx=(i*149+sin(i+t*1.1)*18+W-cam*.14%W)%W,sy=(i*67+t*(38+i%3*12))%580
  if(i%9===0)star(sx,sy,4.2,'#ffffffcc',6,null,t+i)
  else oval(sx,sy,1.2+i%3,1.2+i%3,'#ffffffaa')
 }
 if(!L){
 if(orchardTime!==null&&t-orchardTime<5){
  const age=t-orchardTime
  for(let i=0;i<16;i++){
   butterfly(orchardX-cam+age*(80+i*15)+43*sin(i+age*2),487-age*(70+i*11)+sin(i*4+age*4)*25,.84,i)
  }
 }
 for(let i=0;i<7;i++)butterfly((340+i*331+sin(t*.72+i)*68+W-cam*.83%W)%W,305+sin(t*2+i*21)*44,.72+i%3*.16,i)
 for(let i=0;i<30;i++)oval((i*173+t*26+sin(t+i)*28+W-cam*.61%W)%W,(i*67+t*29)%558,5,2.4,bloom>.5?'#ffacc2':'#fff1a6',null,0,t+i)
 // Warm glowing forest fireflies
 for(let i=0;i<12;i++){
  let fx=(i*197+sin(t*.9+i*2)*42+W-cam*.75%W)%W,fy=280+(i*83)%230+cos(t*1.4+i)*20
  glow(fx,fy,18+sin(t*4+i)*5,'#ffe86f55')
  oval(fx,fy,2.5,2.5,'#fffee0')
 }
 }
 for(let i=0;i<38;i++)star((i*157+t*12)%W,180+(i*59)%368+sin(t+i)*13,3+sin(t*3+i)*2,'#fffdd1')
}
function foreground(){
 // Subtle translucent foreground depth bokeh (never obstructs gameplay)
 for(let i=0;i<6;i++){
  let fx=(i*311+sin(t*.6+i*3)*38+W*2-cam*1.18%W)%W
  if(L===0){
   let fy=545+sin(t*1.2+i)*18
   glow(fx,fy,24,'#ffef8a2c');oval(fx,fy,3,3,'#fffed688')
  }else if(L===1){
   let fy=555-(t*18+i*90)%180
   glow(fx,fy,26,'#57f6ff24');oval(fx,fy,2.5,2.5,'#c7ffff77')
  }else if(L===2){
   let fy=(i*119+t*78)%640
   oval(fx,fy,5.5,5.5,'#ffffff38')
  }else{
   let fy=550-(t*14+i*85)%240
   glow(fx,fy,28,'#ffcf7728');star(fx,fy,4,'#fff4b877',4)
  }
 }
}
function mushroom(x,y,s){
 at(x,y,s,s,.13)
 box(-7,-23,14,24,5,'#ffecbb','#834358',2)
 path('M-25 -22C-24 -51 17 -58 25 -25Q23 -14 -25 -22',grad(-47,30,'#ffab60','#ff5458','#b73155'),'#8f384d',2)
 oval(-10,-36,6,4,'#fffada',null,0,-.7);oval(8,-30,5,4,'#fff2dc')
 oval(5,-40,3,2,'white');end()
}
function meadow(w,air,rand){
 if(!air)for(let i=12;i<w-10;i+=19){
 let r=rand(),v=rand()
 if(r>.68)rosette(i,2,.75+v*.78,rand)
 else for(let j=-1;j<2;j++)leaves(i+j*6,2,.3+v*.42,j*.63,'#39a95b','#8ad749')
 if(v>.55){
 let h=14+r*19
 box(i-2,-h,4,h,2,'#359752')
 flower(i,-h,5+v*5,['#fffef1','#ff91b6','#ffce46'][Math.floor(r*3)])}
 if(r<.047){mushroom(i,-1,.74+v*.64);mushroom(i-23,0,.58)}}
 let h=air?64:340
 box(0,5,w,h,air?26:14,grad(0,190,'#9b4c54','#673950','#422947','#392d50'),air?'#492a4d':null,3)
 for(let i=0;i<w/16;i++){
 let x=16+rand()*(w-32),y=air?44:44+rand()*123,r=3+rand()*11
 oval(x,y,r,r*.54,'#2c193655',null,0,rand()-.5)
 oval(x,y-2,r*.76,r*.36,'#ffb06830')}
 for(let i=36;i<w-45;i+=63+rand()*117){
 at(i,26,.6+rand()*.5,air?.38:.66+rand()*.58)
 path('M-19 0Q12 33 -21 61Q3 45 4 34Q8 62 44 87Q21 61 19 42L50 57Q13 34 22 0','#ba6550')
 path('M-7 0Q20 41 36 42L13 34L14 56Q2 36 -7 0','#e699644f')
 end()}
 for(let l=0;l<3;l++){
 let Y=24-l*10,col=['#14644e','#36a950','#92db37'][l]
 box(-3,0,w+6,Y+4,10,col)
 for(let i=14;i<w;i+=24)oval(min(i,w-10),Y,17,7+rand()*10,col)}
 box(-4,-3,w+8,10,6,'#ddfb72')
 for(let i=9;i<w;i+=19){oval(i,5,10,2+rand()*4,'#ddfb72');if(rand()<.43)oval(i,1,6,2,'#ffffcd')}
 for(let i=22;i<w-25;i+=96+rand()*164){
 let n=air?3:3+rand()*6
 for(let j=0;j<n;j++){
 let a=i+9*sin(j*.7),y=15+j*11
 leaves(a,y,.56,j%2?-2.5:2.5,'#146e59',j%3?'#5abb52':'#a2db48')
 if(j===2&&!air)flower(a-9,y,6,'#ff9b94')}}
}
function masonry(w,air,rand){
 let rows=air?2:11
 box(0,0,w,rows*30,8,'#29223e')
 if(!air)for(let i=36;i<w-23;i+=121+rand()*236){
 glow(i,-14,90,'#27ebed6b')
 for(let j=-1;j<=1;j++)crystal(i+j*9,2,j?.4+rand()*.45:.88+rand()*.5,j*.52)}
 for(let j=0;j<rows;j++)for(let i=j%2?-42:0;i<w;i+=84){
 let x=max(0,i),width=min(i+82,w)-x
 if(width<=0)continue
 box(x,j*30,width,28,5,j?rand()<.4?'#494464':'#393756':'#8c83a6')
 box(x,j*30,width,4,2,j?'#625b7e':'#c4c6de')
 if(!j&&width>40)star(x+width/2,14,9,'#94fff1')
 else if(rand()<.36)oval(x+width*.5,15+j*30,6,3,'#211d392c')}
}
function frost(w,air,rand){
 if(!air)for(let i=29;i<w-28;i+=100+rand()*142){
 oval(i,-2,32,14,'#deefff')
 for(let j=0;j<4;j++)leaves(i-9,-3,.4+rand()*.73,j*.56-1,'#519ecf','#87e8fa')}
 box(0,4,w,air?46:340,9,grad(0,198,'#77c4ef','#566eb1','#354a89'))
 for(let i=0;i<w-28;i+=28){
 at(i,18,1,air?.48:rand()*.8+.6)
 path('M0 0H29L9 79Z','#a0e8ff');path('M0 0L16 0L9 79Z','#d4f7ff')
 end()}
 for(let i=17;i<w;i+=31)oval(min(i,w-10),12,20,7+rand()*12,'#dcf8ff')
 box(-4,-5,w+8,20,10,'#fff')
}
function mosaic(w,air){
 box(0,0,w,air?55:340,9,grad(0,192,'#b74378','#66216b','#47235b'))
 for(let i=24;i<w-21;i+=48){
 at(i,23)
 path('M-24 0L0 -18L24 0L0 19Z','#633884','#feb85b',2)
 star(0,0,11,'#fea556');star(0,0,6,'#fffeca')
 if(!air)path('M-19 26L0 11L19 26V99L0 63L-19 99Z','#53245d','#c75a79')
 end()}
 box(-4,-3,w+8,12,6,'#ffdc69');box(0,-3,w,4,2,'#fff7b5')
 box(0,41,w,7,3,'#fda552')
}
function cloudLedge(g){
 at(g.x,g.y+(g.crumble?g.crumble.sink:0))
 let w=g.w
 glow(w/2,12,w*.55,'#d4f7ff44')
 box(0,0,w,28,16,grad(0,30,'#ffffff','#dcf6ff','#b3dcff'),'#8fbde6',3)
 for(let x=18;x<w-12;x+=30)oval(x,4,22,13,'#ffffff')
 for(let i=0;i<3;i++)star(22+i*(w-44)/2,14,5+sin(t*4+i)*1.5,'#ffefa0')
 end()
}
function ground(g){
 if(g.ride)return ride(g)
 if(g.key)return lightBridge(g)
 if(g.style==='cloud')return cloudLedge(g)
 let dy=g.crumble?g.crumble.sink:0
 if(!g.image)g.image=sprite(g.w+100,104+(g.air?97:360),()=>{
 at(50,104)
 ;[meadow,masonry,frost,mosaic][L](g.w,g.air,seed(g.x+31))
 end()})
 c.save()
 if(g.crumble&&g.crumble.gone)c.globalAlpha=.25
 c.drawImage(g.image,g.x-50,g.y-104+dy)
 // Glistening enchanted ice-skating sheen
 if(g.ice){
  box(g.x,g.y-4+dy,g.w,12,6,grad(g.y-4,12,'#ffffff','#9ef2ff','#57c5f7'),'#d9ffff',2)
  for(let i=20;i<g.w-20;i+=54){
   let sh=(t*42+i)%(g.w-24)
   star(g.x+12+sh,g.y+1+dy,4.5,'#ffffff',4,null,t*2)
  }
 }
 // Runic shimmer on floating sinking/crumbling platforms
 if(g.crumble&&!g.crumble.gone){
  let shake=g.crumble.timer>0?sin(t*36)*2.5:0
  box(g.x+6+shake,g.y+4+dy,g.w-12,8,4,'#7df8ff66')
  for(let i=24;i<g.w-16;i+=36)star(g.x+i+shake,g.y+8+dy,5,'#fffab8',4)
 }
 c.restore()
}
function ride(g){
 at(g.x,g.y)
 const w=g.w
 glow(w*.5,4,98,'#fffba466')
 if(L===0){
 path('M-8 0Q91 76 190 0Z','#219589','#19556a',4)
 oval(91,1,98,12,'#8bd843','#266861',3)
 for(let i=0;i<5;i++)oval(26+i*32,-1,13,4,'#e1fa71')
 for(let x of [6,175])for(let i=-1;i<=1;i++)oval(x+i*7,-10,7,16,i?'#ff8baf':'#ffd9d1','#b74276',2,i*.69)
 }else if(L===1){
 for(let x of [21,160]){
  box(x-3,-640,6,642,2,'#382849')
  for(let i=0;i<24;i++)box(x-5,-i*25,10,16,5,null,'#978394',3)}
 box(-5,0,w+10,34,8,'#90475c',ink,4)
 for(let x=14;x<w;x+=37)star(x,17,10,'#76fff5')
 box(-7,-3,w+14,10,4,'#ffd979',ink,2)
 }else if(L===2){
 frost(w,true,seed(144))
 for(let i=0;i<6;i++)star(i*33,18,8,'#70bcf5',6)
 }else{
 for(let x of [4,178])for(let j=0;j<4;j++)box(x-6+j*4,4,3,28+sin(t*4+j)*5,1,'#ffd880')
 path('M-5 -7Q42 3 91 0T187 -7L182 13Q91 32 0 13Z','#dc3278','#ffcb5c',4)
 for(let x=21;x<179;x+=28)star(x,10,7,'#fff5b6')}
 for(let j=0;j<5;j++)star((j*37+t*32)%w,43+sin(t*4+j)*8,4,'#ffffcd')
 end()
}
function lightBridge(g){
 at(g.x,g.y)
 glow(g.w/2,8,g.w*.65,'#fff59d44')
 box(-3,-2,g.w+6,21,11,grad(0,20,'#fffed4','#ffcb5f','#fa7e83'),'#fffdd1',3)
 for(let j=0;j<5;j++)star(14+j*25,10,8,'#fffbd9',5)
 for(let j=0;j<6;j++)star(7+j*21,30+sin(t*4+j)*8,4,'#ffec93')
 end()
}
function pond(x,b){
 let w=b-x
 at(x,568)
 box(0,0,w,H,0,grad(0,168,...[
 ['#92fff1','#25bad7','#2354aa'],['#80e5ff','#5963d9','#29223e'],
 ['#cbfaff','#47beec','#354a89'],['#ffb4db','#ad62df','#47235b']][L]))
 for(let i=6;i<w;i+=15)oval(i,1+sin(t*4+(x+i)*.06)*3,10,5,'#d7ffff')
 for(let i=0;i<w/19;i++)oval(21+i*79%(w-44),12+i*41%103+sin(t*3+i)*4,8+i%6,2,'#ceffff8f')
 for(let j=0;j<2;j++){
 let a=t*.98+j*2+x
 at(w*.5+(w*.5-29)*sin(a),36+j*33+sin(a*4)*6,cos(a)>0?1:-1,1)
 path('M-8 0L-23 -9V9Z','#ffb956')
 oval(0,0,15,9,'#ff9569');oval(4,3,9,4,'#ffdf95');oval(8,-2,2,2,ink)
 oval(20,-10-(t*15+j*7)%27,3,3,null,'#ceffff',1);end()}
 if(!L||L===3)for(let a of [28,w-32]){
  if(a>w-15||a<15)continue
  at(a,sin(t*3+a)*2)
  oval(0,0,26,6,L===3?'#7b3e82':'#42ad74');oval(0,-2,25,4,L===3?'#cf79c4':'#b1eb55')
  for(let i=-2;i<=2;i++)oval(i*5,-9,4,12,i%2?'#ff81b0':'#ffbcca',null,0,i*.55)
  oval(0,-7,7,4,'#ffde6e')
  if(L===3)glow(0,-10,24,'#ffdf7566')
  end()
 }
 end()
}
function bubble(x,y){
 let r=65+sin(t*4)*2
 oval(x,y,r,r,'#6ffaff26','#a2fffe',3)
 at(x,y,r/65)
 path('M-53 -24Q-45 -44 -24 -52M25 51Q45 43 51 24',null,'#ffffffcd',4)
 for(let i=0;i<3;i++)star(65*cos(t+i*2.1),65*sin(t+i*2.1),7,'#fff')
 end()
}
function beacon(){
 glow(0,-8,88,'#ffde34db')
 box(-10,10,20,40,4,'#814258',ink,3)
 box(-18,37,36,13,3,'#ffbf57',ink,3)
 oval(0,-3,31,31,'#89407e','#ffda7c',5)
 star(0,-5,24+sin(t*5)*3,'#ffcb45',5,'#fff7b2')
 star(0,-6,12,'#fff398',5)
}
function treasure(){
 glow(0,-27,84,'#ffd754a9')
 box(-33,-56,66,55,[17,17,6,6],grad(-56,56,'#ffa04c','#ba4340','#713553'),ink,4)
 for(let x of [-25,16])box(x,-54,9,52,4,'#ffbd50',ink,2)
 box(-35,-34,70,10,3,'#ffdf65',ink,2)
 path('M-13 -35Q0 -43 13 -35L11 -19L0 -12L-11 -19Z','#70ffff',ink,3)
 star(0,-28,8,'#fff')
 for(let i=0;i<4;i++)star(sin(i*42)*29,-70+sin(t*4+i)*8,4+sin(t*4+i)*3)
}
function mushroomPadArt(o){
 let b=o.boing||0,sx=1+sin(b*Math.PI*3)*b*.32,sy=1-sin(b*Math.PI*3)*b*.26
 at(0,0,sx,sy)
 glow(0,-28,68,L===1?'#4dfaff66':'#ff8cb666')
 box(-14,-28,28,28,8,'#fff1cc',ink,3)
 path('M-46 -24C-46 -64 46 -64 46 -24Q0 -10 -46 -24Z',L===1?grad(-60,42,'#7cfaff','#6a7bff','#5543a8'):grad(-60,42,'#ff96ba','#ff4e79','#c92d65'),ink,3.5)
 oval(-19,-42,8,5,'#fff8e6',null,0,-.45);oval(18,-40,7,4.5,'#fff8e6',null,0,.35);oval(0,-49,6,3.5,'#ffffff')
 path('M-11 -31L0 -41L11 -31',null,'#fffbe6',4)
 end()
}
function updraftArt(o){
 let w=o.w||92,h=o.h||260
 const cols=[['#9effa844','#fff6a088','#ffffff'],['#54f7ff44','#b58cff88','#e2ffff'],['#4effca48','#8ee4ff88','#ffffff'],['#ffd77844','#ff9be488','#fffad6']][L]
 box(-w/2,-h,w,h,w/2,grad(-h,h,cols[0].slice(0,7)+'00',cols[0],cols[0].slice(0,7)+'18'))
 for(let i=0;i<4;i++){
  let p=(t*1.2+i*.25)%1,yy=-p*h,xx=sin(p*8+i*2)*(w*.26)
  c.save();c.globalAlpha=sin(p*Math.PI)*.85
  path('M'+(xx-12)+' '+(yy+26)+'Q'+(xx+10)+' '+yy+' '+(xx-6)+' '+(yy-26),null,cols[1],3.5)
  star(xx+sin(i*3)*14,yy,5,cols[2],4)
  c.restore()
 }
 // Glowing floor ring
 oval(0,-2,w*.42,8,cols[1],cols[2],2)
}
function blossomArt(o){
 let open=o.open?min(1,(t-o.open)*2.8):0
 glow(0,-30,52+open*35,'#ff9ed477')
 box(-5,-26,10,26,4,'#38a866',ink,2.5)
 leaves(-4,-10,.7,-1.1,'#278e59','#7ee058')
 leaves(4,-10,.7,1.1,'#278e59','#7ee058')
 at(0,-28)
 for(let i=-2;i<=2;i++){
  let spread=i*(.18+open*.52)
  at(0,0,1,1,spread)
  path('M0 0Q-14 -18 0 -38Q14 -18 0 0Z',i%2?'#ff75a8':'#ffb4d2','#a6386e',2.5)
  end()
 }
 if(open>.3)star(0,-16,12*open,'#fff585',5)
 else oval(0,-20,6,6,'#ffe878')
 end()
}
function icicleArt(o){
 let shake=o.state==='shake'?sin(t*48)*4:0
 at(shake,0)
 glow(0,22,42,'#8fe8ff55')
 path('M-18 0H18L6 48L0 68L-7 46Z',grad(0,68,'#ffffff','#9aeaff','#58a4e6'),'#3d6da8',2.5)
 path('M-8 0H4L0 58Z','#e6fdff')
 if(o.state==='shake'){
  star(sin(t*20)*16,28,6,'#ffffff',6)
  oval(0,-16,13,13,'#ea335a',ink,2);label('!',0,-15,18,'white')
 }
 end()
}
function wingedFoe(o){
 at(0,-31)
 let swoop=o&&o.swoop>0
 if(swoop)glow(0,0,46,'#d88cff66')
 for(let j of [-1,1]){
 at(0,0,j,1)
 at(12,0,1,1,sin(t*(swoop?24:16))*.55)
 path('M0 0Q13 -34 40 -27Q27 -17 38 1Q22 -3 19 13Q9 5 0 15Z',o?.chill>0?'#7ed9f5':'#a26be5',ink,3)
 path('M2 -1Q10 -17 28 -21Q11 -15 19 9',null,'#65459c',2)
 end();end()}
 path('M-20 -7L-24 -32L-5 -20H5L24 -32L20 -7Q29 19 0 20Q-29 19 -20 -7Z',o?.chill>0?'#5997bf':'#694888',ink,3)
 for(let a of [-1,1]){oval(a*9,-3,5,6,swoop?'#ff759b':'#ffdd5f');oval(a*8,-3,2,4,ink)}
 path('M-10 6L-5 14L-2 6H2L5 14L10 6Z','white')
 end()
}
function vent(phase){
 const color=['#6ff5a8','#ff7031','#60d8ff','#ff66ad'][L]
 const active=phase>2.73,warn=phase>1.8
 if(warn){
 glow(0,-19,94,color+'bc')
 for(let j=0;j<6;j++)star(24*sin(9*j+t),-8-(t*84+j*51)%(active?137:50),5,'#fff4bf')
 if(active){
 at(0,0,1,1+.07*sin(t*19))
 path('M-28 0Q-43 -36 -21 -78L-17 -50Q6 -67 -5 -120Q24 -93 20 -53L30 -72Q44 -27 28 0Z',color,ink,2)
 path('M-15 0Q-24 -26 -7 -53L-5 -28Q13 -45 11 -77Q26 -29 14 0','#fffac5')
 end()
 }else{
 oval(0,-67,16,16,'#ea335a',ink,2);label('!',0,-66,23,'white')}
 }
 box(-39,-9,78,17,6,'#54415d',ink,3)
 for(let j=-2;j<=2;j++)box(j*14-4,-6,8,11,3,warn?color:'#d99d8b')
}
function snowBoulder(){
 at(0,-54,1,1,t*4.2)
 oval(0,0,56,56,grad(-56,112,'#ffffff','#dbf8ff','#7ac1ed'),'#5072aa',4)
 for(let j=0;j<7;j++){
 at(0,0,1,1,j*tau/7)
 oval(0,-46,16,8,'#ffffff')
 oval(0,-31,6,3,'#9cccf2');end()}
 star(0,0,24,'#92d8ff',6)
 end()
}
function moonKnight(o){
 const phase2=o.hp<=7
 const charge=o.when===undefined?0:max(0,t-o.when-(phase2?1.3:1.6))
 const hover=phase2?-18-sin(t*4)*14:0
 if(phase2){
  glow(0,-95+hover,148,'#ff90e044')
  for(let i=0;i<4;i++){
   let a=t*2.4+i*tau/4
   star(cos(a)*82,-95+hover+sin(a)*54,10,'#fff095',4,null,a)
  }
 }
 at(0,hover)
 for(let s of [-1,1]){
 at(s*39,-42,s,1)
 path('M-25 -60Q6 -50 39 -66L23 -42L34 -39L16 -23L28 -20L-12 -2Z',phase2?'#e08cff':'#ad83e2',ink,4)
 box(-31,11,45,30,11,'#645399',ink,4)
 box(-33,25,48,13,5,'#ffae46',ink,3)
 end()}
 at(0,-15+sin(t*3)*4)
 box(-45,-93,90,90,26,grad(-91,88,phase2?'#c77df0':'#9f74d1','#57489b'),ink,5)
 box(-48,-34,96,12,4,'#ffc450',ink,3)
 box(-55,-147,110,101,41,grad(-145,97,phase2?'#b572e6':'#9066bd','#50428a'),ink,5)
 box(-45,-116,90,43,20,'#31224d',ink,3)
 for(let j of [-1,1]){
 oval(j*19,-95,7,10,phase2?'#ff76b2':'#ffc640')
 box(j*52-14,-61,32,39,12,'#ffc64f',ink,4)}
 path('M-54 -118L-68 -165L-28 -146L0 -179L29 -146L68 -165L54 -118Z','#ffbf4a',ink,4)
 star(0,-141,17,'#ff5199',4,ink)
 path('M-6 -15A24 24 0 1 1 14 -56A21 21 0 0 0 -6 -15','#fff39b')
 end()
 end()
 box(-60,-224+hover,120,14,7,ink)
 box(-57,-221+hover,114*max(0,o.hp)/14,8,4,phase2?'#ffb84d':'#ff709a')
 if(charge>0){glow(-65,-42+hover,74*charge,'#ff5252ee');star(-65,-42+hover,24*charge,'#ffec75',8,null,t*5)}
}
