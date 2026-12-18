const eventsPanel=document.querySelector('#details'),detailsLink=document.querySelector('#detailsLink');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let linkTimer,returnY=0;
function showDetailsLink(){
 detailsLink.hidden=true;linkTimer=setTimeout(()=>{detailsLink.hidden=false},6460);
 buildEvents();
}
function hideEvents(){
 panel.append(sound);clearTimeout(linkTimer);detailsLink.hidden=true;eventsPanel.hidden=true;
}
function showEvents(open){
 if(open&&eventsPanel.hidden)returnY=window.scrollY;
 panel.hidden=open;
 eventsPanel.hidden=!open;
 (open?eventsPanel:panel).append(sound);
 window.scrollTo({top:open?0:returnY,behavior:'instant'});
 (open?eventsPanel:detailsLink).focus({preventScroll:true});
}
detailsLink.onclick=e=>{
 e.preventDefault();
 if(eventsPanel.hidden)history.pushState({open:true,details:true},'','#details');
 showEvents(true);
};
// One timing cue per printed line, measured in the original design.
const sheets=[['Mansi and Chandan — wedding invitation from the Saraf & Tibrewal Family',
 [[0,104,218,13],[0,128,218,13],[0,149,218,7],[0,157,218,7],
 [0,174,218,24],[0,201,218,7],[0,211,218,7],[0,221,218,7],
 [0,237,218,20],[0,264,218,24],[0,291,218,7],[0,301,218,7],
 [0,311,218,8],[0,333,218,35]]],
 ['Nanihal Ka Ashirwad — Mayra, Thursday 11 February 2027, 1:00 PM onwards, Banquet Hall',
 [[0,75,218,32],[0,108,218,29],[0,144,218,13],[0,158,218,9],[0,168,218,12],
 [0,186,218,42],[0,231,218,14],[0,245,218,23]]],
 ['Crystal Nights, Disco Lights — Thursday 11 February 2027, 7:30 PM onwards, Lawn',
 [[0,108,218,43],[0,151,218,47],[0,201,218,10],[0,213,218,10],[0,233,218,43],[0,279,218,14],[0,293,218,17]]],
 ['Phoolon waali Haldi — Friday 12 February 2027, 10:30 AM onwards, Pool Side',
 [[0,79,218,25],[0,104,218,30],[0,137,218,12],[0,150,218,12],[0,168,218,44],[0,214,218,14],[0,228,218,17]]],
 ['Varmala & Pheras — Friday 12 February 2027, 8:30 PM onwards, Lawn',
 [[0,98,218,26],[0,125,218,24],[0,151,218,11],[0,177,218,41],[0,224,218,12],[0,237,218,17]]]];
function buildEvents(){
 if(eventsPanel.childElementCount)return;
 sheets.forEach(([label,lines],n)=>{
  const el=document.createElement('article'),img=new Image(),overlay=document.createElement('canvas');
  el.className='sheet';img.alt=label;overlay.setAttribute('aria-hidden','true');
  el.append(img,overlay);eventsPanel.append(el);
  let ink=new Image();const b=overlay.getContext('2d');
  // Composite at the exact pixel grid of the original. Only the ink changes.
  let bands,motion,printed=img;
  function reorderFamilies(W,H){
   // Keep the paper and border fixed. Extract the lettering using the original erasure layer.
   printed=document.createElement('canvas');
   printed.width=W;printed.height=H;
   const g=printed.getContext('2d'),sx=W/1026,sy=H/2048;
   g.drawImage(img,0,0);
   const original=g.getImageData(0,0,W,H).data;
   g.drawImage(ink,0,0);
   const paper=g.getImageData(0,0,W,H);
   b.drawImage(printed,0,0);
   const result=b.getImageData(0,0,W,H);
   for(const [from,to] of [[0,823],[1085,1249],[1511,1588],[1727,2048]]){
    const start=Math.round(from*sy)*W*4;
    result.data.set(original.subarray(start,Math.round(to*sy)*W*4),start);
   }
   function move(x,y,w,h,left,top,word=''){
    const dx=Math.round((left-x)*sx),dy=Math.round((top-y)*sy);
    for(let j=Math.round(y*sy);j<(y+h)*sy;j++)for(let i=Math.round(x*sx);i<(x+w)*sx;i++){
     if(word==='Saraf'&&i/sx>660&&j/sy>1609)continue;
     if(word==='Family'&&i/sx<673&&j/sy<1609)continue;
     const k=(j*W+i)*4,d=k+4*(dy*W+dx);
     if(paper.data[k+1]-original[k+1]<5)continue;
     for(let c=0;c<3;c++)result.data[d+c]=original[k+c];
    }
   }
   move(182,823,656,262,182,1249);
   move(182,1249,656,262,182,823);
   move(475,1588,198,139,182,1588,'Saraf');
   move(422,1588,53,139,365,1588);
   move(168,1588,252,139,424,1588);
   move(660,1588,200,139,680,1588,'Family');
   g.putImageData(result,0,0);
   ink=document.createElement('canvas');ink.width=W;ink.height=H;
   ink.getContext('2d').putImageData(paper,0,0);
   b.drawImage(printed,0,0);
  }
  function prepare(){
   const W=overlay.width=img.naturalWidth,H=overlay.height=img.naturalHeight;
   b.drawImage(img,0,0);
   if(n===0)reorderFamilies(W,H);
   if(n===1)motion=mayraMotion(img,b);
   if(n===2)motion=discoMotion(img,b);
   if(n===3)motion=haldiMotion(img,b);
   if(n===4)motion=weddingMotion(img,b,el);
   bands=lines.map(([x,y,w,h],i)=>{
    const top=i?Math.round((y+lines[i-1][1]+lines[i-1][3])*H/870):Math.round(y*H/435)-4;
    const bottom=i+1<lines.length?Math.round((y+h+lines[i+1][1])*H/870):Math.round((y+h)*H/435)+4;
    return [0,top,W,bottom-top]
   });
  }
  const sprigs=[[0,17,43,42],[1,46,44,52],[0,87,34,43],[1,128,35,56],[0,180,37,75],[1,251,45,49],[0,305,36,58],[1,319,28,40]];
  function leaves(t){
   for(const [right,y,w,h] of sprigs){
    const phase=t*1.35*1.30-y*.003-right*.36;
    const lean=.069*Math.sin(phase*1.42)+.018*Math.sin(phase*2.19+.5);
    const root=right?210:8,x=right?218-w:0;
    b.save();b.beginPath();b.rect(x,y,w,h);b.clip();
    // A single transform for the entire branch keeps every leaf attached.
    b.transform(1,lean,0,1,0,-root*lean);b.imageSmoothingQuality="high";
    b.drawImage(img,0,0,218,435);b.restore()
   }
  }
  let visible=false,ready=false,raf=0,last=-100,started=[],finished=[],painted=[];
  function frame(now){
   if(!ready||!visible||calm)return;img.style.opacity='1';
   raf=requestAnimationFrame(frame);if(now-last<(n===2?28:40))return;last=now;
   const rect=el.getBoundingClientRect();

   const complete=now>=started[lines.length-1]+1450;

   lines.forEach(([x,y,w,h],i)=>{
    if(started[i]==null&&rect.top+y*rect.height/435<innerHeight*.96){
     started[i]=Math.max(now+150,(started[i-1]??now-500)+540)
    }
    const f=Math.max(0,Math.min(1,(now-(started[i]??Infinity))/1450));
    if(finished[i]||(!f&&painted[i]))return;painted[i]=true;
    const band=bands[i];
    b.drawImage(printed,...band,...band);
    if(f>=1){finished[i]=true;return}
    b.globalAlpha=1-f*f*(3-2*f);
    b.drawImage(ink,...band,...band);
    b.globalAlpha=1
   });
   if(n===0){b.save();b.scale(img.naturalWidth/218,img.naturalHeight/435);leaves(now/1000);b.restore()}
   if(motion)motion(now*(n===1?.9:1)/1000);
   if(complete)ink=null;
  }
  const watcher=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;cancelAnimationFrame(raf);
   if(visible&&ready)frame(performance.now())
  });
  img.onload=async()=>{
   if(calm&&n!==0)return;
   ink.src='ink'+n+'.png';
   try{await ink.decode()}catch{img.style.opacity='1';return}
   prepare();
   if(calm)return;
   // Paint the paper, frame and artwork before scrolling starts.
   b.drawImage(ink,0,0);
   img.style.opacity='1';ready=true;frame(performance.now())
  };
  if(!calm||n===0)img.style.opacity='0';img.loading='eager';img.src='Invite-0'+(n+1)+'.png';
  watcher.observe(el);
 })
}
// Each detail turns as a rigid piece about its own attachment point.
// Feather only the surrounding paper, leaving the center fully opaque.
function paintedPiece(img,x,y,w,h,core=.76){
 const sx=img.naturalWidth/1026,sy=img.naturalHeight/2048;
 const c=document.createElement('canvas');
 c.width=Math.round(w*sx);c.height=Math.round(h*sy);
 const g=c.getContext('2d');
 g.drawImage(img,x*sx,y*sy,w*sx,h*sy,0,0,c.width,c.height);
 g.scale(c.width/2,c.height/2);
 const mask=g.createRadialGradient(1,1,core,1,1,1);
 mask.addColorStop(0,'white');mask.addColorStop(1,'transparent');
 g.globalCompositeOperation='destination-in';g.fillStyle=mask;g.fillRect(0,0,2,2);
 return b=>b.drawImage(c,x,y,w,h)
}
function mayraMotion(img,b){
 const parts=[];
 function pivot(x,y,w,h,px,py,degrees,period,phase,nod=false){
  const paint=paintedPiece(img,x,y,w,h);
  parts.push((t)=>{
   const a=t*6.283185/period+phase;
   const turn=nod?Math.pow((1+Math.sin(a))/2,3):.85*Math.sin(a)+.15*Math.sin(1.73*a);
   b.save();b.translate(px,py);b.rotate(turn*degrees*Math.PI/180);b.translate(-px,-py);paint(b);b.restore()
  })
 }
 for(let side=0;side<2;side++){
  const dir=side?-1:1;
  function plant(x,y,w,h,px,py,d,p,f,n){
   pivot(side?1026-x-w:x,y,w,h,side?1026-px:px,py,dir*d,p+side*.47,f+side*2.45,n)
  }
  plant(66,279,75,249,99,319,3,3.4,1);
  plant(120,96,145,143,157,119,4,4.5,2);
  plant(283,75,128,142,338,98,4.6,3.8,.6);
  plant(376,76,115,89,402,97,4,3,3);
 }
 const drawGarden=garden(img,b);
 return t=>{
  b.save();b.scale(img.naturalWidth/1026,img.naturalHeight/2048);
  b.beginPath();
  for(const [x,y,w,h] of [[64,73,898,190],[64,263,90,275],[872,263,90,275]]){
   b.rect(x,y,w,h)
  }
  b.clip();b.drawImage(img,0,0,1026,2048);
  for(const move of parts)move(t);
  b.restore();b.save();b.scale(img.naturalWidth/1026,img.naturalHeight/2048);drawGarden(t);
  b.restore()
 }
}
function haldiMotion(img,b){
 const seat=articulation(img,b,105,1240,395,433);
 // Pivot at the rail. Motion dies away at the front apron, above the legs.
 function weight(x,y){
  const ropes=Math.max(easeEdge(1-Math.abs(x-(151+.08*(y-1250)))/23),easeEdge(1-Math.abs(x-(421-.095*(y-1250)))/23));
  const back=easeEdge((y-1440)/65);
  return (ropes+(1-ropes)*back)*easeEdge((x-109)/43)*easeEdge((490-x)/62)*easeEdge((1660-y)/51)*Math.min(1,Math.max(0,(y-1250)/258))
 }
 seat.add(109,1250,490,1660,(x,y)=>{
  const f=weight(x,y);return [-(x-295)*.039*f,-(4+(y-1540)*.021)*f]
 },t=>Math.sin(1.78*t));
 seat.add(109,1450,490,1660,(x,y)=>[0,5*weight(x,y)*easeEdge((y-1450)/80)],t=>Math.sin(1.78*t)**2);
 const top=articulation(img,b,281,75,464,305);
 const left=articulation(img,b,75,296,158,394),right=articulation(img,b,793,296,158,394);
 function flowers(m,x,start,end){
  m.add(x-24,start,x+24,end+20,(i,j)=>{
   const f=easeEdge((24-Math.abs(i-x))/13)*easeEdge((end+20-j)/19);
   return [-f*.033*(j-start),0]
  },t=>.66*Math.sin(t*1.95-x*.003)+.29*Math.sin(t*2.57+x))
 }
 for(const [x,start,end] of [[315,142,355],[365,78,298],[420,78,235],[475,78,167],[552,78,163],[608,78,235],[660,78,298],[710,142,355]])flowers(top,x,start,end);
 for(const [x,start,end] of [[104,377,659],[153,366,516],[206,327,447]]){
  flowers(left,x,start,end);flowers(right,1026-x,start,end)
 }
 return t=>{
  b.save();b.scale(img.naturalWidth/1026,img.naturalHeight/2048);
  seat.draw(t);top.draw(t);left.draw(t);right.draw(t);
  b.restore()
 }
}
// Move the original painted lights with their cords pinned to the top rail.
function discoMotion(img,b){
 const sx=img.naturalWidth/1026,sy=img.naturalHeight/2048;
 const lights=[],sin=Math.sin;
 const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
 function light(cx,cy,r,kind){
  const fire=kind==='fire',ball=kind==='ball';
  const rx=fire?16:ball?r+17:Math.min(23,r);
  const top=fire?cy-42:Math.max(72,cy-(ball?r+52:70));
  const h=fire?44:cy-top+(ball?r+28:57),w=2*rx,x=cx-rx;
  const src=document.createElement('canvas');src.width=w;src.height=h;
  const p=src.getContext('2d');
  p.drawImage(img,x*sx,top*sy,w*sx,h*sy,0,0,w,h);
  const orig=p.getImageData(0,0,w,h),d=orig.data,out=p.getImageData(0,0,w,h);
  const offsets=[];
  for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
   const u=i-rx,v=j+top-cy;
   const edge=smooth((rx-Math.abs(u))/(fire?8:ball?14:Math.min(rx-6,11)));
   const vertical=fire?smooth((j)/14)*smooth(-v/19):
    smooth(j/Math.max(3,cy-top-(ball?r+10:25)))*smooth((h-1-j)/(ball?26:33));
   const weight=edge*vertical;
   if(weight)offsets.push(i,j,weight);
  }
  const phase=Math.random()*6.28,rate=1.24+Math.random()*.86;
  lights.push(t=>{
   const wave=.72*sin(t*rate+phase)+.28*sin(t*.83+phase*3);
   const lift=fire?0:Math.min(ball?13:14,(cy-72)*.16)*wave;
   const zoom=ball?.061*sin(t*1.96+phase):0;
   const wind=fire?4.6*sin(4.4*t-cx*.003)+2.1*sin(8*t+phase)+1.2*sin(13*t+phase):0;
   const flicker=fire?3.1*sin(t*7+phase)+1.9*sin(t*12.7+phase):0;
   const data=out.data;
   for(let k=0;k<offsets.length;k+=3){
    const i=offsets[k],j=offsets[k+1],weight=offsets[k+2];
    const X=Math.min(w-1.001,Math.max(0,i-weight*(wind+(i-rx)*zoom)));
    const Y=Math.min(h-1.001,Math.max(0,j-weight*(lift+flicker+(j+top-cy)*zoom)));
    const l=X|0,m=Y|0,fx=X-l,fy=Y-m,s=(m*w+l)*4,q=s+w*4;
    for(let c=0;c<3;c++)data[(j*w+i)*4+c]=(1-fy)*(d[s+c]*(1-fx)+d[s+4+c]*fx)+fy*(d[q+c]*(1-fx)+d[q+4+c]*fx)
   }
   p.putImageData(out,0,0);
   b.drawImage(src,x,top,w,h);
   if(fire){
    const a=.18+.07*sin(7*t+phase)+.035*sin(t*11);
    const glow=b.createRadialGradient(cx+wind,cy-18,0,cx,cy-15,34);
    glow.addColorStop(0,'rgba(255,240,157,'+a+')');glow.addColorStop(1,'rgba(255,159,35,0)');
    b.fillStyle=glow;b.fillRect(cx-35,cy-51,70,72);
   }
  })
 }
 for(const [x,y,r] of [[116,175],[164,222,18],[194,261,16],[202,100],[241,220],[294,145],[398,105,16],[419,324,18],[482,128],[567,131],[618,145,15],[636,324],[649,99,15],[763,143],[815,220],[848,100],[862,260,14],[886,217,14],[928,173]])light(x,y,r||23,'bulb');
 for(const [x,y,r] of [[345,246,37],[524,275,71],[701,245,36]])light(x,y,r,'ball');
 for(const [x,y] of [[112,1751],[177,1642],[854,1642],[918,1751]])light(x,y,0,'fire');
 return t=>{
  b.save();b.scale(sx,sy);
  for(const x of [73,814])b.drawImage(img,x*sx,1578*sy,139*sx,200*sy,x,1578,139,200);
  for(const render of lights)render(t);
  b.restore()
 }
}

// Sample one continuous surface. No cut edges where a flower meets its stalk.
function articulation(img,b,x,y,w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(img,-x,-y,1026,2048);
 const src=g.getImageData(0,0,w,h),out=g.getImageData(0,0,w,h);
 const a=src.data,d=out.data,fields=[];
 function add(l,t,r,bot,field,drive){
  const keys=[],vx=[],vy=[];
  for(let j=Math.max(y+1,t);j<Math.min(y+h-1,bot);j++)
   for(let i=Math.max(x+1,l);i<Math.min(x+w-1,r);i++){
    const [u,v]=field(i,j);
    if(u||v){keys.push((j-y)*w+i-x);vx.push(u);vy.push(v)}
   }
  fields.push([Int32Array.from(keys),Float32Array.from(vx),Float32Array.from(vy),drive])
 }
 const dx=new Float32Array(w*h),dy=new Float32Array(w*h);
 function draw(time){
  dx.fill(0);dy.fill(0);d.set(a);
  for(const [keys,u,v,drive] of fields){
   const f=drive(time);
   for(let n=0;n<keys.length;n++){dx[keys[n]]+=u[n]*f;dy[keys[n]]+=v[n]*f}
  }
  for(let k=0;k<dx.length;k++){
   if(!dx[k]&&!dy[k])continue;
   const i=Math.floor(dx[k]),j=Math.floor(dy[k]),p=(k+i+j*w)*4;
   const u=dx[k]-i,v=dy[k]-j;
   for(let z=0;z<3;z++){
    const q=p+z,r=q+4*w;
    d[k*4+z]=(a[q]*(1-u)+a[q+4]*u)*(1-v)+(a[r]*(1-u)+a[r+4]*u)*v
   }
  }
  g.putImageData(out,0,0);b.drawImage(c,x,y)
 }
 return {add,draw}
}
function easeEdge(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
function garden(img,b){
 const m=articulation(img,b,64,1308,898,642);
 function bloom(px,py,rx,above,below,phase,speed,angle){
  m.add(px-rx,py-above,px+rx,py+below,(x,y)=>{
   const u=x-px,v=y-py;
   // Keep the cow silhouettes clear of the neighboring leaf and petal motion.
   const local=Math.min(x,1026-x);
   const guard=py===1574?easeEdge((1574-y)/18):py===1622?easeEdge((1642-y)/18):py===1894?easeEdge((local-280)/17):1;
   const f=guard*angle*easeEdge((1-Math.abs(u/rx))*4)*easeEdge((1+v/above)*5)*easeEdge(1-v/below);
   return [v*f,-u*f]
  },t=>.84*Math.sin(t*speed+phase)+.16*Math.sin(3.4*t+phase))
 }
 for(let s=0;s<2;s++){
  const X=x=>s?1026-x:x;
  let n=0;
  for(const [x,y,w,h,l] of [[137,1404,82,96,39],[229,1476,34,64,20],[287,1527,56,62,30],[104,1622,52,71,20],[370,1727,70,74,30],[320,1894,58,66,30]]){
   bloom(X(x),y,w,h,l,2.6*n+1.7*s,1.32+.13*n+.21*s,.128);n++
  }
  for(const [x,y,w,h] of [[122,1502,85,65],[205,1574,87,63],[386,1810,92,63]]){
   bloom(X(x),y,w,h,38,n++,1.6+s*.28,.064)
  }
 }
 bloom(513,1868,121,104,49,2,1.23,.079);
 return m.draw
}
function weddingMotion(img,b,el){
 const top=articulation(img,b,107,76,811,481);
 const arch=articulation(img,b,342,1332,338,217);
 const fire=articulation(img,b,458,1607,121,109);
 const wind=t=>.55*Math.sin(1.86*t)+.24*Math.sin(3.1*t)+.62*Math.pow(.5+.5*Math.sin(.97*t),6);
 function string(m,x,start,end,r,amp){
  m.add(x-r,start,x+r,end+24,(i,j)=>[-amp*easeEdge((r-Math.abs(i-x))/(r*.65))*easeEdge((end+24-j)/22)*Math.min(1,(j-start)/(end-start)),0],
   t=>wind(t-x*.00057)+.24*Math.sin(2.55*t+x))
 }
 for(const [x,end] of [[137,528],[177,409],[210,374],[240,294],[270,348],[296,245],[343,295],[376,250],[425,263],[471,226],[542,227],[588,263],[638,250],[670,295],[715,245],[743,348],[775,294],[810,374],[850,409],[890,528]])
  string(top,x,116,end,end>350?20:16,end>350?8:5);
 for(const x of [361,390,419,452,481,512,540,568,601,630,656])
  string(arch,x,1339,x===481||x===540?1521:1482,15,4);
 // Wind bends the tip most. Two travelling ripples rise from the wick.
 function flame(shape,drive){
  fire.add(462,1610,575,1714,(x,y)=>{
   const h=(1714-y)/80;
   const weight=easeEdge(h)*easeEdge((y-1610)/25)*easeEdge((55-Math.abs(x-519))/27);
   const [u,v]=shape(h,x);
   return [u*weight,v*weight]
  },drive)
 }
 flame(()=>[-19,0],t=>wind(t-.28));
 flame(()=>[0,7],t=>Math.sin(7*t+.7*Math.sin(4*t)));
 for(const [freq,amp,pitch] of [[8,5,5],[13,2.8,8]]){
  for(const phase of [0,Math.PI/2]){
   flame((h,x)=>{
    const a=pitch*h+(x-519)*.065+phase;
    return [amp*Math.cos(a),amp*.58*Math.sin(a)]
   },t=>Math.sin(freq*t+.55*Math.sin(3*t)+phase))
  }
 }
 const layer=document.createElement('canvas');layer.width=1026;layer.height=2048;
 layer.setAttribute('aria-hidden','true');el.appendChild(layer);
 const g=layer.getContext('2d');
 const rose=g.createLinearGradient(-10,-9,8,9);
 rose.addColorStop(0,'#ff7d80');rose.addColorStop(.5,'#cd2037');rose.addColorStop(1,'#891624');
 return t=>{
  b.save();b.scale(img.naturalWidth/1026,img.naturalHeight/2048);
  b.save();b.beginPath();b.rect(107,76,811,366);b.rect(107,442,70,115);b.rect(848,442,70,115);b.clip();top.draw(t);b.restore();arch.draw(t);fire.draw(t);b.restore();
  g.clearRect(0,0,1026,2048);
  for(let k=0;k<6;k++){
   const a=(t/(6.5+k%5*.3)+k*.618)%1;
   const y=88+1810*a,phase=t*3+k*31;
   const x=80+(k*257.31%670)+182*a+67*Math.sin(t*.97-1.6)+31*Math.sin(phase*.7);
   if(x<82||x>944)continue;
   g.save();g.translate(x,y);g.rotate(phase*.83);
   const size=.62+(k%4)*.09;
   g.scale(size,size*(.18+.82*Math.abs(Math.sin(phase))));
   g.globalAlpha=easeEdge(a*12)*easeEdge((1-a)*9)*(y>460&&y<1200&&x>200&&x<825?.28:.94);
   g.fillStyle=rose;g.beginPath();g.moveTo(-10,-6);g.bezierCurveTo(2,-14,13,-6,8,9);g.quadraticCurveTo(-6,7,-10,-6);g.fill();g.restore()
  }
 }
}
// Use the two original handwritten words from the family signature.
const signature=document.querySelector('footer h2');
if(signature?.replaceChildren){
 const page=new Image();
 page.onload=()=>{
  const c=document.createElement('canvas');c.width=808;c.height=276;
  const g=c.getContext('2d'),sx=page.naturalWidth/1026,sy=page.naturalHeight/2048;
  for(const [x,w,left] of [[475,198,0],[660,205,398]]){
   g.drawImage(page,x*sx,1588*sy,w*sx,138*sy,left,0,w*2,276);
  }
  g.clearRect(398,0,26,48);
  g.clearRect(370,48,26,228);
  const pixels=g.getImageData(0,0,c.width,c.height),a=pixels.data;
  const [red,green,blue]=getComputedStyle(signature).color.match(/\d+/g).map(Number);
  for(let i=0;i<a.length;i+=4){
   a[i+3]=Math.max(0,(a[i]-a[i+2]-36)*2.1);
   a[i]=red;a[i+1]=green;a[i+2]=blue
  }
  g.putImageData(pixels,0,0);c.setAttribute('aria-hidden','true');
  signature.setAttribute('aria-label','Saraf Family');signature.replaceChildren(c)
 };
 page.src='Invite-01.png'
}
