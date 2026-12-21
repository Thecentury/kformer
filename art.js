const canvas=document.querySelector('canvas'), c=canvas.getContext('2d')
let W,H,t=0,L=0,cam=0
const tau=Math.PI*2, {sin,cos,abs,min,max,round}=Math
function seed(n){return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}}
function at(x,y,s=1,sy=s,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(s,sy)}
function end(){c.restore()}
function paint(f,b,w=2){if(f){c.fillStyle=f;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke()}}
function oval(x,y,r,h,f,b,w,a=0){c.beginPath();c.ellipse(x,y,r,h,a,0,tau);paint(f,b,w)}
function box(x,y,w,h,r,f,b,d){c.beginPath();c.roundRect(x,y,w,h,r);paint(f,b,d)}
function path(p,f,b,w){let q=new Path2D(p);if(f){c.fillStyle=f;c.fill(q)}if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke(q)}}
function grad(y,h,...colors){let g=c.createLinearGradient(0,y,0,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function star(x,y,r,f='#fff8a0',n=4,b,a=0){
 c.beginPath();for(let j=0;j<n*2;j++){let v=a+j*Math.PI/n,k=r*(j%2?(n==4?.31:.55):1);c.lineTo(x+sin(v)*k,y-cos(v)*k)}c.closePath();paint(f,b,2)}
function flower(x,y,r,f){for(let i=0;i<5;i++)oval(x+cos(i*tau/5)*r*.68,y+sin(i*tau/5)*r*.68,r*.55,r*.55,f);oval(x,y,r*.45,r*.45,'#ffb535')}
function label(txt,x,y,size,color='#553650',outline=null){
 c.font='900 '+size+'px "Trebuchet MS", Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
 if(outline){c.strokeStyle=outline;c.lineWidth=5;c.strokeText(txt,x,y)}
 c.fillStyle=color;c.fillText(txt,x,y)}
const palettes=[
 ['#72d5ee','#fffbcd','#b2d8ca','#75c3ac','#429c91','#256679','#c6f668','#76ce55','#429d57'],
 ['#443569','#af89bb','#8c76ad','#67588d','#55437c','#383465','#96fae6','#4bc9cb','#447ba0'],
 ['#87c4ee','#ffebda','#c1bee2','#92afd7','#7399c5','#53699d','#fff','#cdfaff','#8ccce9'],
 ['#fa9ca2','#ffe7a8','#eda691','#ce8292','#a56987','#765584','#fff6a2','#ffbc65','#de805c']]
let P=palettes[0]
function castle(x,y,s){
 at(x,y,s)
 const wall=grad(-180,180,'#fff6dc','#f9d6cb','#c0aace')
 function tower(x,y,r,h){
 at(x,y);box(-r,0,r*2,h,3,wall,'#bc93b1');box(0,1,r,h,0,'#a983ba44')
 for(let j=-1;j<2;j++)box(j*r*.57-3,12,6,16,3,'#9377a1')
 box(-r-3,0,r*2+6,7,3,'#fff0ce')
 at(0,0,r/20)
 path(L===3?'M-21 0Q-42 -24 0 -49Q42 -24 21 0Z':'M-25 0Q-8 -21 0 -65Q8 -21 25 0Z',grad(-59,61,L===3?'#fff39c':'#ffb4bc',L===3?'#ed934b':'#df719a','#b46194'),'#c97a98',1.5)
 path('M0 -59V-86',null,'#b07892');path('M0 -86Q10 -92 24 -83Q14 -84 0 -76Z','#ef608b')
 oval(0,-62,3,3,'#ffde72');end();end()}
 tower(-57,-111,17,113);tower(49,-143,16,148);tower(-7,-182,24,190)
 box(-71,-75,142,85,5,wall)
 for(let i=-60;i<=60;i+=15)box(i,-83,9,13,1,'#ffe9d9')
 tower(-83,-77,20,90);tower(82,-87,21,100);tower(0,-95,30,110)
 box(-14,-42,28,60,14,'#98729a');end()
}
function cloud(x,y,s){
 at(x,y,s);path('M-110 0Q-108 -19 -72 -17C-73 -40 -53 -52 -32 -46C-20 -99 61 -83 60 -34Q87 -40 95 -12Q126 -11 130 0Z','#fffdf0');end()}
function pine(x,y,h,f){
 at(x,y,h/100);path('M0 -100Q-5 -73 -19 -58L-11 -60Q-17 -43 -28 -32L-17 -35Q-20 -20 -37 -5Q0 5 37 -5Q20 -20 17 -35L28 -32Q17 -43 11 -60L19 -58Q5 -73 0 -100',f);end()}
function bush(x,y,r,f,light){
 oval(x,y,r,r*.77,f)
 if(light)for(let i=-2;i<=2;i++)oval(x+i*r*.31,y-r*(.58-.075*i*i),r*.17,r*.088,light,null,0,i*.38)}
function tree(x,y,s,front=false){
 at(x,y,s);let bark=front?'#80516a':P[5],leaf=front?'#297e69':P[4]
 path('M-123 10Q-48 -32 -70 -235Q-75 -321 -168 -398Q-91 -366 -69 -336L-89 -620H51L15 -379Q49 -415 159 -430Q45 -390 17 -328C-9 -261 -22 -59 64 -21L117 8Z',bark)
 path('M10 -352Q-39 -175 20 -35Q-23 -61 -33 -151Q-33 -289 10 -352M-54 -118Q-42 -55 -78 -18Q-58 -56 -54 -118',front?'#ad6a72':'#ffffff21')
 let rand=seed(41)
 for(let i=0;i<23;i++){let X=rand()*500-240,Y=-430-rand()*132
 bush(X,Y,60+rand()*55,leaf)
 bush(X,Y-38,71,front?'#45ad70':P[3],front?'#84cf69':P[2])
 if(front&&i%2===0){bush(X,Y+17,42,'#398f62','#75c864');flower(X+9,Y+38,8,'#ffb6bc')}}
 if(front)for(let a of [104,161,212,-101,-163]){
 let h=80+rand()*145
 for(let j=0;j<h;j+=5){let X=a+sin(j*.033)*8,Y=j-435
 oval(X,Y,2,4,'#458961')
 if(j%20===0)oval(X+(j%40?6:-6),Y,7,14,j%40?'#94dc5e':'#64c96d',null,0,j%40?-.7:.7)}
 flower(a+sin(h*.033)*8,h-435,9,'#ffabc1')}
 end()}
function sky(){
 box(0,-H,W,H*2,0,grad(0,500,P[0],P[1]))
 if(L!==1)for(let i=0;i<8;i++)cloud((i*311-cam*.055-t*2+4000)%2200-240,115+i%3*54,.6+i%4*.23)
 else for(let i=0;i<24;i++)pine(i*84-cam*.12%84,-13,-(75+sin(i*7)*43),P[3])
 for(let l=0;l<3;l++){
 let d=[.1,.19,.34][l],f=P[2+l],rand=seed(l+9)
 for(let i=Math.floor(cam*d/120)-2;i<cam*d/120+W/120+3;i++){
 rand=seed(i*317+l);let x=i*120-cam*d,y=367+l*79+sin(i*2.9)*30
 if(!l&&L===2){at(x,y);path('M-190 85L0 -211L190 85',f);path('M-66 -108L0 -211L66 -108L20 -133L2 -108L-22 -139','#fdf7ff');end()}
 oval(x,y+100,176,145,f)
 if(l)for(let j=0;j<4;j++){
 let a=x+j*32,h=80+rand()*162
 if(L===1){
 at(a,y+61,h/150)
 path('M-24 0L-17 -110L0 -150L21 -105L24 0Z',f)
 path('M-17 -110L0 -150L-5 -100L-12 0H-24Z','#9cdcff40');end()
 }else if(L===3){
 box(a-31,y+12-h*.58,65,h,5,f)
 oval(a,y+14-h*.58,31,34,f)
 box(a-2,y-36-h*.58,4,21,2,f)
 }else pine(a,y+61,h,f)
 }
 }
 if(!l&&L!==1){let x=860-cam*.1%1800;for(;x<W+140;x+=1800){oval(x,422,161,97,P[3]);castle(x,345,.9)}}
 }
 for(let i=0;i<14;i++){let x=i*144-cam*.5%144;bush(x,534+sin(i)*28,90,P[5],P[4])}
 if(L===2)for(let i=0;i<105;i++)oval((i*149+sin(i+t)*16+1800-cam*.14%1800)%1800,(i*67+t*44)%570,3,3,'#ffffffaa')
 if(L===0){tree(99-cam*.68%1950,538,1.08,true);tree(1450-cam*.68%1950,555,1.16,true)}
 for(let i=0;i<48;i++){let x=(i*157+t*12)%1800-70,y=180+(i*59)%368+sin(t+i)*13;star(x,y,3+sin(t*3+i)*2,'#fffdd1')}
}
function ground(g){
 let {x,y,w,air}=g,h=air?63:1100,rand=seed(x+31)
 at(x,y)
 if(!air)for(let i=12;i<w-10;i+=23){
 let r=rand(),v=rand()
 if(r>.64)bush(i,-6,16+v*27,P[4],P[3])
 for(let j=-1;j<2;j++)oval(i+j*6,-7,4,8+v*10,j?'#58af54':'#94da4d',null,0,j*.63)
 if(v>.72)flower(i,-16-r*17,5+r*6,r>.45?'#fffef1':'#ff91b6')
 if(r<.09||x===-400&&(i===495||i===955)){box(i-6,-23,12,24,5,'#ffecbb');oval(i,-24,16,11,'#ff686e','#ae495a');oval(i-6,-27,4,3,'white');oval(i+6,-23,3,3,'white')}
 }
 let soil=grad(0,193,'#b57673','#805167','#503952','#392d50')
 box(0,5,w,h,air?26:14,soil,'#523451',3)
 for(let i=0;i<w/23;i++)oval(16+rand()*(w-32),air?46:44+rand()*132,3+rand()*10,2+rand()*4,'#43213d44',null,0,rand()-.5)
 for(let l=0;l<2;l++){
 let Y=24-l*9,col=P[8-l]
 box(-3,l?0:4,w+6,Y+4,10,col)
 for(let i=14;i<w;i+=25)oval(min(i,w-10),Y,17,8+rand()*11,col)}
 box(-4,-3,w+8,15,8,P[6])
 for(let i=9;i<w;i+=19){oval(i,9,10,5+rand()*4,P[6]);if(rand()<.43)oval(i,1,6,2,'#ffffcd')}
 end()}
function gem(x,y,s=1){
 at(x,y,s);path('M-16 -5L-9 -14H9L16 -5L0 15Z','#01c3a2','#146a75',3)
 path('M-16 -5L-9 -14H9L16 -5Z','#6affde');path('M-7 -5H7L0 15Z','#20f5bf');path('M7 -5H16L0 15Z','#009e9b')
 path('M-7 -5L0 -14L7 -5Z','#caffed');star(-9,-9,6,'white');end()}
function heart(x,y,s=1,empty=false){
 at(x,y,s);path('M0 15C-31 -5 -11 -23 0 -11C11 -23 31 -5 0 15Z',empty?'#dfcfc4':grad(-15,30,'#ff8697','#ff3965','#db295c'),empty?'#c1a8ac':'#b83858',2)
 oval(-7,-8,4,2.4,'#fff9ec',null,0,-.55);end()}
const ink='#442d48',skin='#ffdab2'
function eyes(x,y,s=1){
 at(x,y,s);for(let i of [-1,1]){
 oval(11*i,5,5,2.7,'#ff9390')
 if(t%4<.12)oval(i*8,0,3,1,ink)
 else {oval(i*8,0,3.4,5.1,ink);oval(i*8+1,-2,1.35,1.65,'white')}}
 path('M-3 5Q0 9 3 5',null,ink,1.6);end()}
function wand(x,y,n,a){
 at(x,y,1,1,a)
 box(-3,-34,6,41,3,'#fec15b','#94436a')
 if(n==1)gem(0,-37,.88)
 else if(n===2){path('M0 -63L9 -28L0 -19L-9 -28Z','#adfaff','#557fc2',3);box(-15,-23,30,6,3,'#ffcc57',ink)}
 else {star(0,-37,17,'#ffcf35',5,'#ac5934');star(0,-38,11,'#fff48c',5)}
 end()}
function girl(p){
 let run=abs(p.v)>5&&p.floor,step=run?sin(t*16)*8:p.floor?0:7
 at(p.x,p.y,p.dir*1.1,1.1)
 path('M-13 -60Q-24 -23 -40 -17Q-30 -6 9 -14L8 -59Z','#d63667',ink,2.5)
 for(let i of [-1,1]){at(i*7+step*i,-10-abs(step)*.35);box(-4,-8,9,16,4,'#fff8ed',ink);box(-6,2,15,8,4,'#a23855',ink);end()}
 c.translate(0,-abs(step)*.35+sin(t*3))
 oval(-18,-36,6,7,skin,ink)
 path('M-12 -52Q-9 -40 -26 -18Q-4 -5 25 -17Q11 -34 11 -52Z','#fff2da',ink,3)
 path('M-12 -53Q-11 -37 -25 -22Q0 -11 24 -22L11 -52Z',grad(-53,40,'#ffabb5','#f45382'),'#973458')
 path('M-5 -39L-10 -19Q-1 -16 10 -19L5 -39Z','#ffb3bb')
 oval(0,-39,14,3,'#ffcd58');star(0,-40,6,'#fffdb1')
 oval(0,-68,34,32,'#332840',ink,3)
 oval(-22,-55,16,13,'#392c49',ink);oval(23,-55,13,12,'#392c49',ink)
 oval(4,-66,26,22,skin,ink)
 oval(-21,-63,6,7,skin,ink)
 path('M-28 -65C-35 -110 29 -112 31 -69Q19 -74 11 -85Q5 -72 -17 -70L-16 -60Z','#362943',ink)
 path('M-24 -77Q-19 -95 3 -92Q-10 -89 -15 -79Z','#624966')
 eyes(7,-62,1.17)
 at(-18,-92,1,1,-.38)
 path('M0 0Q-25 -22 -18 6Q-17 16 0 5Q17 18 19 3Q22 -18 0 0Z','#fa4970',ink,2.5);oval(0,2,6,6,'#ffcc5d',ink);end()
 oval(13,-43,8,8,'#ffb3ba',ink)
 wand(22,-35,p.weapon,p.swing>0?1.32:.46+sin(t*4)*.06);oval(21,-35,6,6,skin,ink)
 end()}
function buddy(x,y,carrot=false){
 at(x,y+sin(t*5)*2)
 if(carrot){
 for(let i=-1;i<=1;i++)oval(i*11,-66,7,17,'#8bd553',ink,2,i*.62)
 path('M-20 -39Q-20 -60 3 -55Q32 -53 6 -5Q0 7 -6 -5Z','#ff993d',ink,3)
 for(let i of [-1,1])oval(i*20,-28,5,8,'#ffb45c',ink,2,i)
 eyes(1,-37)
 }else{
 for(let i=0;i<4;i++)star(-8-i*6,-52+i*12,10,'#ffc460',5,ink)
 path('M-13 -39Q-14 -18 -39 -23Q-32 -6 -15 -7Q-16 3 -4 0L1 -5Q18 3 15 -7L12 -28Z','#52cfa1',ink,2.5)
 oval(4,-17,9,11,'#fcf3af')
 path('M-20 -38C-22 -66 20 -65 21 -45Q35 -43 27 -30Q19 -22 -5 -26Q-20 -27 -20 -38Z','#66e4af',ink,2.5)
 eyes(4,-41,.92);oval(22,-39,1.7,1.7,ink)}
 end()}
function enemy(o){
 at(o.x,o.y,1,1)
 if(o.kind==='guard'){
 box(-21,-56,42,55,14,'#5e518e',ink,3);box(-17,-46,34,17,8,ink);oval(-7,-38,4,3,'#ffbc5f');oval(7,-38,4,3,'#ffbc5f')
 box(-25,-60,50,12,6,'#ffc15a',ink);star(0,-57,12,'#fa6584',4,ink);box(-22,-21,44,7,3,'#faca63');end();return}
 let f=o.good?'#74d8f6':'#b283de'
 for(let i=0;i<6;i++)oval(-24-10*sin(i*.88),-19-i*8,7,8,f,ink)
 for(let i of [-1,1]){
 oval(i*13,-6,10,6,ink)
 oval(i*28,-22+sin(t*5)*3,10,12,f,ink)
 }
 oval(0,-19,23,17,f,ink,3);eyes(0,-20)
 if(o.good){heart(0,-54+sin(t*4)*3,.7);oval(10,-16,3,5,'#278cdc')}
 else path('M-14 -28L-4 -24M14 -28L4 -24',null,ink,3)
 end()}
