const DATA=[];let level='';
for(const line of F.trim().split('\n')){
  if(line[0]==='#'){level=line.slice(1);continue}
  const parts=line.split('|');
  for(const t of parts)DATA.push({t,level});
}

/* ---------- 1. paint the portrait (only used as a colour guide) ---------- */
const W=1000,H=1200;
const guide=document.createElement('canvas');guide.width=W;guide.height=H;
const g=guide.getContext('2d',{willReadFrequently:true});
let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
const ell=(x,y,rx,ry,c,a=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,7);g.fill()};
const path=(d,c,w)=>{const p=new Path2D(d);if(w){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke(p)}else{g.fillStyle=c;g.fill(p)}};
// shoulders and collar
path('M110 1200 C150 990 320 930 500 930 C680 930 850 990 890 1200Z','#4a5578');
path('M380 930 L500 1110 L620 930 L570 900 L430 900Z','#c9d2e8');
// wild hair: soft mass plus loose strands
for(let i=0;i<620;i++){
  const a=Math.PI*(0.72+rnd()*1.56),r=.55+rnd()*.5;
  const x=500+Math.cos(a)*330*r,y=480+Math.sin(a)*350*r;
  const c=['#ffffff','#dfe3ee','#b9bfd0','#eef0f8'][i%4];
  ell(x,y,38,30,c);
  const ex=x+Math.cos(a+(rnd()-.5))*(30+rnd()*90),ey=y+Math.sin(a+(rnd()-.5))*(30+rnd()*90);
  path(`M${x} ${y} Q${(x+ex)/2+(rnd()-.5)*60} ${(y+ey)/2+(rnd()-.5)*60} ${ex} ${ey}`,c,6+rnd()*8);
}
// ears, face
ell(268,590,42,78,'#d99a7c');ell(732,590,42,78,'#d99a7c');
path('M285 470 C285 300 390 245 500 245 C610 245 715 300 715 470 L712 650 C700 820 610 940 500 940 C390 940 300 820 288 650Z','#e8b08e');
ell(500,370,150,80,'#f5c7a6');ell(365,690,55,45,'#dc8f7a');ell(635,690,55,45,'#dc8f7a');
// forehead lines
for(const [y,w] of [[335,125],[385,155],[435,110]])path(`M${500-w} ${y+10} Q500 ${y-20} ${500+w} ${y+10}`,'#6e3a30',11);
// eyebrows and wide eyes
path('M310 492 Q385 425 472 482','#ffffff',32);path('M528 482 Q615 425 690 492','#ffffff',32);
for(const x of [395,605]){
  ell(x,555,72,52,'#4a241e');ell(x,555,58,39,'#ffffff');ell(x,558,28,30,'#3d2014');ell(x,558,14,15,'#000000');ell(x-10,546,8,8,'#ffffff');
  path(`M${x-65} 618 Q${x} 648 ${x+65} 618`,'#7d4437',10);
}
// nose
path('M478 540 C470 620 440 660 448 695 C465 735 535 735 552 695 C560 660 530 620 522 540Z','#f3bd9c');
path('M472 550 C468 630 432 665 448 700','#a86552',9);ell(470,710,14,9,'#6b3328');ell(530,710,14,9,'#6b3328');
// open mouth, teeth, tongue
path('M385 765 Q500 735 615 765 Q600 875 500 885 Q400 875 385 765Z','#3a0b12');
path('M410 772 Q500 752 590 772 L580 792 Q500 778 420 792Z','#fff6e8');
path('M430 815 C440 790 560 790 570 815 C590 900 590 1030 500 1040 C410 1030 410 900 430 815Z','#ff3f74');
path('M500 820 Q492 920 502 990','#a80f43',10);ell(455,930,16,55,'#ff86a8',.12);
// moustache
path('M500 722 C440 708 375 728 312 815 M688 815 C625 728 560 708 500 722','#2a1512',16);
path('M500 728 C440 715 380 735 330 805 C360 800 370 810 372 820 C400 790 450 785 500 778 C550 785 600 790 628 820 C630 810 640 800 670 805 C620 735 560 715 500 728Z','#f7f7fc');
for(let i=0;i<70;i++){const d=i%2?1:-1,x=500+d*rnd()*120,y=735+rnd()*30;path(`M${x} ${y} q${d*25} 8 ${d*45} ${28+rnd()*14}`,i%3?'#e6e8f2':'#aeb4c6',4)}

/* ---------- 2. lay formulas in rows; each letter takes the colour under it ---------- */
const img=g.getImageData(0,0,W,H).data;
const px=(x,y)=>{const i=((y|0)*W+(x|0))*4;return x>=0&&x<W&&y>=0&&y<H&&img[i+3]>120?`rgb(${img[i]},${img[i+1]},${img[i+2]})`:null};
const ROW=9,FONT='bold 9px Consolas,"DejaVu Sans Mono",monospace',SS=4;
const measure=document.createElement('canvas').getContext('2d');measure.font=FONT;
const bag=[];let n=0;
function next(){ if(!bag.length){bag.push(...DATA);for(let i=bag.length-1;i>0;i--){const j=rnd()*(i+1)|0;[bag[i],bag[j]]=[bag[j],bag[i]]}} return bag.pop()}
// depth: rounded head, with nose and tongue sticking out
function depth(x,y){
  const b=(cx,cy,rx,ry,h)=>{const d=1-((x-cx)/rx)**2-((y-cy)/ry)**2;return d>0?h*Math.sqrt(d):0};
  return (b(500,560,420,480,190)+b(500,660,80,110,90)+b(500,930,100,160,150)+b(500,770,180,70,60)-110)*.6;
}
const items=[];
const tonguePath=new Path2D('M430 815 C440 790 560 790 570 815 C590 900 590 1030 500 1040 C410 1030 410 900 430 815Z');
const isTongue=(x,y)=>g.isPointInPath(tonguePath,x,y);
const dust=Array.from({length:260},()=>({x:rnd(),y:rnd(),v:.01+rnd()*.03,r:.5+rnd()*1.6,p:rnd()*6}));
for(let y=ROW;y<H-4;y+=ROW){
  let x=rnd()*20;
  while(x<W){
    const f=next(),text=f.t+' ';
    const chars=[...text].map(ch=>({ch,w:measure.measureText(ch).width}));
    let cx=x,any=false;
    for(const c of chars){c.x=cx-x;c.col=px(cx+c.w/2,y);if(c.col&&c.ch!==' ')any=true;cx+=c.w}
    const w=cx-x;
    if(any)for(const tongue of [false,true]){
      const own=chars.filter(c=>c.col&&c.ch!==' '&&isTongue(x+c.x+c.w/2,y)===tongue);
      if(!own.length)continue;
      const from=own[0].x,wid=own.at(-1).x+own.at(-1).w-from;
      const sp=document.createElement('canvas');sp.width=Math.ceil(wid*SS);sp.height=(ROW+4)*SS;
      const k=sp.getContext('2d');k.scale(SS,SS);k.font=FONT;k.textBaseline='middle';
      for(const c of chars)if(c.col&&isTongue(x+c.x+c.w/2,y)===tongue){const q=c.x-from;k.fillStyle=c.col;k.globalAlpha=.38;k.fillRect(q,2,c.w+.3,ROW);k.globalAlpha=1;k.fillText(c.ch,q,(ROW+4)/2)}
      const mid=x+from+wid/2,a=rnd()*6.283,r=650+rnd()*700;
      // seconds: shoulders, face, hair, eyes, moustache, and the tongue last
      const inEye=((Math.abs(mid-500)-105)/95)**2+((y-540)/100)**2<1;
      const start=tongue?13+(y-790)/250*2.5:y>950?.3+rnd()*2:inEye?9+rnd()*1.5:y>700&&y<840&&Math.abs(mid-500)<190?11+rnd()*1.5:Math.hypot(mid-500,y-590)<300?2.5+rnd()*4:5.5+rnd()*4;
      items.push({f,sp,w:wid,tongue,start,x:mid-W/2,y:y-H/2,z:depth(mid,y),sx:Math.cos(a)*r,sy:Math.sin(a)*r,sz:(rnd()-.5)*600,swirl:(rnd()-.5)*500});
    }
    x=cx; n++;
  }
}

/* ---------- 3. animate, rotate, zoom ---------- */
const cv=document.getElementById('c'),ctx=cv.getContext('2d'),tip=document.getElementById('tip');
let yaw=0,pitch=0,zoom=1,panX=0,panY=0,drag=null,mouse=null,t0=performance.now(),dpr=1;
const resize=()=>{dpr=Math.min(devicePixelRatio,2);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr};
addEventListener('resize',resize);resize();
function frame(now){
  ctx.globalAlpha=1;
  const T=(now-t0)/1000;
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#05040a';ctx.fillRect(0,0,cv.width,cv.height);
  const fit=Math.min(innerWidth/W,innerHeight/H)*.98;
  const ry=yaw+Math.sin(T*.5)*.05;
  const cy=Math.cos(ry),sy=Math.sin(ry),cp=Math.cos(pitch),sp=Math.sin(pitch);
  ctx.fillStyle='#ffc9a8';
  for(const d of dust){
    ctx.globalAlpha=.2+.3*Math.sin(T*1.5+d.p)**2;
    ctx.beginPath();ctx.arc((d.x+Math.sin(T*.2+d.p)*.02)*cv.width,(((d.y-T*d.v)%1+1)%1)*cv.height,d.r*dpr,0,7);ctx.fill();
  }
  const breathe=Math.sin(T*1.6)*4, wag=Math.min(1,Math.max(0,(T-17)/1.5));
  const wave=((T-18)%6)*520-900; // a band of light that sweeps across the face
  let hit=null;
  for(const it of items){
    const u=Math.min(1,Math.max(0,(T-it.start)/2.4));if(!u)continue;
    const e=1-(1-u)**3, curl=Math.sin(u*Math.PI)*it.swirl;
    let tx=it.x, ty=it.y+breathe;
    if(it.tongue){const drop=Math.max(0,it.y-190)/250;tx+=Math.sin(T*5-drop*2)*38*drop*wag}
    const X=it.sx+(tx-it.sx)*e+curl,Y=it.sy+(ty-it.sy)*e-curl*.5,Z=it.sz+(it.z-it.sz)*e;
    const x1=X*cy+Z*sy,z1=Z*cy-X*sy,y1=Y*cp-z1*sp;
    const k=fit*zoom; // no perspective, so the face stays sharp head-on
    const dx=innerWidth/2+panX+x1*k,dy=innerHeight/2+panY+y1*k,w=it.w*k,h=(ROW+4)*k;
    if(dx+w/2<0||dx-w/2>innerWidth||dy+h<0||dy-h>innerHeight)continue;
    ctx.globalAlpha=Math.min(1,u*3);
    ctx.drawImage(it.sp,(dx-w/2)*dpr,(dy-h/2)*dpr,w*dpr,h*dpr);
    // glow while flying, and again when the light wave passes
    const glow=Math.max(u<1?1-u*u:0, T>18?Math.max(0,1-Math.abs(it.x+it.y*.5-wave)/110)*.8:0);
    if(glow>.02){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=glow*.7;
      const b=1+glow*.25;ctx.drawImage(it.sp,(dx-w*b/2)*dpr,(dy-h*b/2)*dpr,w*b*dpr,h*b*dpr);
      ctx.globalCompositeOperation='source-over'}
    if(mouse&&!drag&&Math.abs(mouse.x-dx)<w/2&&Math.abs(mouse.y-dy)<ROW*k/2)hit=it;
  }
  if(hit){
    tip.style.display='block';tip.textContent=hit.f.t;
    const l=document.createElement('small');l.textContent=hit.f.level;tip.append(l);
    tip.style.left=Math.max(4,Math.min(mouse.x+14,innerWidth-tip.offsetWidth-8))+'px';tip.style.top=(mouse.y+14)+'px';
  } else tip.style.display='none';
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
cv.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
cv.onpointerleave=()=>mouse=null;
cv.onpointermove=e=>{
  mouse={x:e.clientX,y:e.clientY};
  if(!drag)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY};
  if(e.shiftKey){panX+=dx;panY+=dy;return}
  yaw=Math.max(-.8,Math.min(.8,yaw+dx*.005));pitch=Math.max(-.5,Math.min(.5,pitch+dy*.004));
};
cv.onwheel=e=>{ // zoom towards the cursor
  e.preventDefault();
  const z=Math.max(.6,Math.min(9,zoom*Math.exp(-e.deltaY*.0015))),r=z/zoom;
  const mx=e.clientX-innerWidth/2,my=e.clientY-innerHeight/2;
  panX=mx-(mx-panX)*r;panY=my-(my-panY)*r;zoom=z;
  if(z<=1){panX*=.7;panY*=.7}
};
const list=document.getElementById('list'),q=document.getElementById('q'),box=document.getElementById('items');
function show(){
  box.textContent='';let last='';
  const s=q.value.toLowerCase();
  for(const d of DATA){
    if(!(d.t+' '+d.level).toLowerCase().includes(s))continue;
    if(d.level!==last){const h=document.createElement('h3');h.textContent=last=d.level;box.append(h)}
    const r=document.createElement('div');r.textContent=d.t;box.append(r);
  }
}
q.oninput=show;show();
document.getElementById('btn').onclick=()=>list.style.display=list.style.display==='block'?'none':'block';
const replay=()=>{t0=performance.now();yaw=pitch=panX=panY=0;zoom=1};
document.getElementById('again').onclick=replay;
addEventListener('keydown',e=>{if(e.target!==q&&e.key.toLowerCase()==='r')replay()});
