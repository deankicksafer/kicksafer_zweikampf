(()=>{'use strict';
const script=document.currentScript;
const BASE=new URL('.',script.src).href;
window.KickSaferBall={image:null,draw(c,x,y,rotation){
  if(!this.image)return;
  c.save();c.translate(x,y);c.rotate(rotation);
  c.beginPath();c.arc(0,0,35,0,Math.PI*2);c.clip();
  c.drawImage(this.image,132,27,216,216,-35,-35,70,70);c.restore();
}};

const host=document.getElementById('kicksafer-animation');
if(!host || host.dataset.ksReady)return;
host.dataset.ksReady='1';
const style=document.createElement('style');style.textContent="\n#kicksafer-animation{margin:0!important;padding:0!important;border:0!important;min-height:0!important}\n#ks-runway-anim{position:relative;width:100%;height:580svh;margin:0;padding:0;border:0;background:#fff;color:#161616;font-family:system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif}\n#ks-runway-anim .ks-story-spacer{height:0;pointer-events:none}\n#ks-runway-anim .ks-story-steps{position:relative;z-index:1}\n#ks-runway-anim .ks-story-note{box-sizing:border-box;width:min(760px,100%);margin:0 auto;padding:24px clamp(22px,6vw,72px) 36px;opacity:.38;transition:opacity .25s ease}\n#ks-runway-anim .ks-story-note:last-child{padding-bottom:12px}\n#ks-runway-anim .ks-story-note.ks-active{opacity:1}\n#ks-runway-anim .ks-story-number{display:block;margin:0 0 20px;color:#285d40;font-size:clamp(13px,3vw,17px);font-weight:900;letter-spacing:.15em}\n#ks-runway-anim .ks-story-note h3{margin:0 0 22px;font-size:clamp(30px,8.5vw,58px);line-height:1.1;letter-spacing:-.035em;font-weight:450;color:#161616}\n#ks-runway-anim .ks-story-note p{margin:0;max-width:38ch;font-size:clamp(18px,4.7vw,25px);line-height:1.53;color:#252525}\n#ks-portal-anim,#ks-portal-anim *{box-sizing:border-box}\n#ks-portal-anim{position:fixed;left:0;top:0;z-index:30;display:none;overflow:hidden;pointer-events:none;background:transparent}\n#ks-portal-anim .ks-pin{width:100%;height:100%;display:flex;align-items:flex-start;justify-content:center;padding:0;margin:0}\n#ks-portal-anim .ks-stage{position:relative;width:100%;height:100%;overflow:hidden;background:#91c7e9;box-shadow:0 10px 24px rgba(0,0,0,.12)}\n#ks-portal-anim canvas{display:block;width:100%;height:100%;object-fit:cover;object-position:center}\n#ks-portal-anim .ks-brand{--bw:clamp(126px,16.8vw,228px);position:absolute;z-index:2;top:3%;left:50%;transform:translateX(-50%);width:var(--bw);height:calc(var(--bw)*.45);overflow:hidden;mix-blend-mode:screen;pointer-events:none}\n#ks-portal-anim .ks-brand img{display:block;position:absolute;top:calc(var(--bw)*-.85);width:100%;height:auto;filter:invert(1)}";document.head.appendChild(style);
host.innerHTML='<section id="ks-runway-anim" aria-label="KickSafer Scroll-Animation"><div class="ks-story-spacer" aria-hidden="true"></div><div class="ks-story-steps"><section class="ks-story-note"><span class="ks-story-number">01 / DAS SPIEL</span><h3>Fußball macht Spaß.</h3><p>In einer normalen Spielsituation kommt es zwischen dem weißen Spieler (Angreifer) und dem roten Spieler (Verteidiger) zum Zweikampf.</p></section><section class="ks-story-note"><span class="ks-story-number">02 / DER TRITT</span><h3>Ein Tritt kann alles verändern.</h3><p>Beim Kampf um den Ball tritt der Verteidiger dem Angreifer auf den Fußrücken. Der Angreifer bleibt liegen, und der Verteidiger übernimmt den Ball.</p></section><section class="ks-story-note"><span class="ks-story-number">03 / DER SPANNSCHUTZ</span><h3>Dafür gibt es KickSafer: einen flexiblen Spannschutz für den Fußrücken.</h3><p>Der Angreifer legt den Spannschutz zwischen Socke und Fußballschuh ein.</p></section><section class="ks-story-note"><span class="ks-story-number">04 / DER ZWEITE ZWEIKAMPF</span><h3>Für Kinder entwickelt. Auch von Erwachsenen tragbar.</h3><p>Mit dem Spannschutz im Schuh geht der Angreifer erneut in den Zweikampf. Nach dem Kontakt bleibt er am Ball und zieht am Gegner vorbei.</p></section><section class="ks-story-note"><span class="ks-story-number">05 / KICKSAFER</span><h3>Schutz für deinen Spann.</h3><p>Der KickSafer-Spannschutz soll Tritte auf den Fußrücken abmildern und Schmerzen verringern. Damit der Spaß am Fußball im Vordergrund bleibt.</p></section></div></section>';
const portal=document.createElement('div');portal.id='ks-portal-anim';
portal.innerHTML='<div class="ks-pin"><div class="ks-stage"><canvas id="ks-scene-anim" width="1440" height="760" role="img" aria-label="Fußballszene mit Foul, Spannschutz und zweitem Zweikampf"></canvas><div class="ks-brand" aria-hidden="true"><img alt=""></div></div></div>';
document.body.appendChild(portal);
portal.querySelector('.ks-brand img').src=BASE+'kicksafer-logo-original.png';
const section=host.querySelector('#ks-runway-anim');
const notes=[...section.querySelectorAll('.ks-story-note')];
const spacer=section.querySelector('.ks-story-spacer');
const beats=[0,.12,.30,.50,.76,1];
let scrollParent=section.parentElement;
while(scrollParent&&scrollParent!==document.body){
  const o=getComputedStyle(scrollParent).overflowY;
  if((o==='auto'||o==='scroll')&&scrollParent.scrollHeight>scrollParent.clientHeight+1)break;
  scrollParent=scrollParent.parentElement;
}
if(scrollParent===document.body)scrollParent=null;
function viewport(){
  if(scrollParent){const r=scrollParent.getBoundingClientRect();return {top:r.top,left:r.left,width:scrollParent.clientWidth,height:scrollParent.clientHeight}}
  return {top:0,left:0,width:document.documentElement.clientWidth,height:innerHeight};
}
let stageHeight=0;
let noteLayoutKey='';
function headerOffset(v,r){
  let bottom=v.top;
  for(const el of document.querySelectorAll('.dmHeaderContainer,#hcontainer,header,[role="banner"],nav')){
    if(el.contains(section)||section.contains(el))continue;
    const b=el.getBoundingClientRect();
    if(b.width<100||b.height>240||b.top>v.top+32||b.bottom<=v.top)continue;
    bottom=Math.max(bottom,Math.min(v.top+220,b.bottom));
  }
  return Math.max(bottom-v.top,v.width<700?90:0);
}
function size(){
  const v=viewport();
  const isMobile=v.width<700;
  section.style.height='auto';
  portal.classList.toggle('ks-mobile',isMobile);
  const parent=host.parentElement.getBoundingClientRect();
  section.style.width=v.width+'px';
  section.style.marginLeft=(v.left-parent.left)+'px';
  const r=section.getBoundingClientRect();
  const offset=headerOffset(v,r);
  stageHeight=Math.min(r.width/(isMobile?1.45:1440/760),v.height-offset);
  const distance=Math.max(1,(isMobile?5.1:5.8)*v.height-(v.height-offset));
  const key=[stageHeight,distance].join(':');
  if(key!==noteLayoutKey){
    noteLayoutKey=key;
    spacer.style.height=stageHeight+'px';
    notes.forEach((note,i)=>{note.style.minHeight=i===notes.length-1?'0px':((beats[i+1]-beats[i])*distance)+'px'});
  }
  return {r:section.getBoundingClientRect(),v,offset};
}
let layoutPending=false;
function layout(){
  layoutPending=false;const {r,v,offset}=size(),anchor=v.top+offset;
  const visible=r.bottom>anchor&&r.top<v.top+v.height;
  portal.style.display=visible?'block':'none';
  if(!visible)return;
  const y=Math.min(Math.max(r.top,anchor),r.bottom-stageHeight);
  portal.style.top=y+'px';portal.style.left=r.left+'px';
  portal.style.width=r.width+'px';portal.style.height=stageHeight+'px';
}
function requestLayout(){if(!layoutPending){layoutPending=true;requestAnimationFrame(layout)}}
document.addEventListener('scroll',requestLayout,{passive:true,capture:true});
addEventListener('scroll',requestLayout,{passive:true});
addEventListener('resize',requestLayout);requestLayout();
(function(root){'use strict';
 const W=1440,H=760,clamp=x=>Math.max(0,Math.min(1,x));
 function draw(ctx,p,white,red,pitch){
   p=clamp(p);ctx.clearRect(0,0,W,H);ctx.drawImage(pitch,0,0,W,H);
   const travel=p,mobile=document.getElementById('ks-runway-anim').getBoundingClientRect().width<700;
   const lx=mobile?500+150*travel:200+420*travel;
   const rx=mobile?940-40*travel:1240-270*travel;
   const frame=p>=.998?0:Math.floor(p*8)%4;
   const cw=white.width/2,ch=white.height/2,rw=red.width/2,rh=red.height/2;
   // Each cell is drawn into the same box. Neither boy grows or shrinks.
   function sprite(img,cellW,cellH,x,y){const col=frame%2,row=Math.floor(frame/2);ctx.drawImage(img,col*cellW,row*cellH,cellW,cellH,x-220,y,440,440);}
   const bob=p>=.998?0:Math.sin(p*8*Math.PI)*3;
   const foot=641;
   ctx.save();ctx.filter='blur(8px)';ctx.fillStyle='rgba(20,54,30,.24)';ctx.beginPath();ctx.ellipse(lx,foot,76,11,0,0,Math.PI*2);ctx.ellipse(rx,foot,76,11,0,0,Math.PI*2);ctx.fill();ctx.restore();
   sprite(white,cw,ch,lx,197+bob);sprite(red,rw,rh,rx,197-bob);
   // The ball rolls forward on the long stride and stays near the leading foot
   // while the player gathers his legs for the following step.
   const bx=lx+125+16*Math.cos(p*8*Math.PI),by=605+(p>=.998?0:Math.max(0,Math.sin(p*8*Math.PI))*-5);
   root.KickSaferBall.draw(ctx,bx,by,p*5*Math.PI);
 }
 root.KickSaferApproach={width:W,height:H,draw};
})(typeof window==='undefined'?globalThis:window);

(function(root){'use strict';
 let upperBody=null;
 const W=1440,H=760,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 function draw(ctx,p,white,red,pitch,legWhite,legRed){
   p=clamp(p);
   if(p<=.57){root.KickSaferApproach.draw(ctx,p/.57,white,red,pitch);return}
   // A short camera transition joins the established wide shot to the shoe detail.
   const mix=smooth((p-.57)/.075);
   if(mix<1){root.KickSaferApproach.draw(ctx,1,white,red,pitch);ctx.globalAlpha=mix}
   else ctx.clearRect(0,0,W,H);
   const q=clamp((p-.645)/.355),impact=smooth((q-.73)/.27);
   ctx.save();
   // The original pitch is retained in the background, enlarged for the close-up.
   ctx.drawImage(pitch,0,180,W,580,0,0,W,H);
   ctx.fillStyle='rgba(16,54,30,.10)';ctx.fillRect(0,0,W,H);
   const scale=.62,wy=-105,whiteX=290;
   ctx.save();ctx.filter='blur(12px)';ctx.fillStyle='rgba(14,42,18,.24)';ctx.beginPath();ctx.ellipse(715,612,290,20,0,0,Math.PI*2);ctx.fill();ctx.restore();
   // The existing close-up frame clips the upper body naturally at the top.
   // It sits behind the original planted leg, whose position and scale stay fixed.
   if(upperBody)ctx.drawImage(upperBody,-100,-420,upperBody.width*.62,upperBody.height*.62);
   // Opponent's planted instep. Identical asset and dimensions in every frame.
   ctx.drawImage(legWhite,whiteX,wy,legWhite.width*scale,legWhite.height*scale);
   // Red shoe advances from the right and descends. No body part scales during impact.
   const advance=smooth(q),rx=835-230*advance,ry=-370+163*advance;
   ctx.drawImage(legRed,rx,ry,legRed.width*scale,legRed.height*scale);
   if(impact>0){
     ctx.save();ctx.globalAlpha=.38*impact;ctx.strokeStyle='#e9e9c7';ctx.lineWidth=3;
     for(let i=0;i<9;i++){let a=Math.PI+(i+1)*Math.PI/10,rad=42+23*(i%3);ctx.beginPath();ctx.moveTo(750+Math.cos(a)*18,455+Math.sin(a)*14);ctx.lineTo(750+Math.cos(a)*rad,455+Math.sin(a)*rad);ctx.stroke()}
     ctx.restore();
   }
   ctx.restore();ctx.globalAlpha=1;
 }
 root.KickSaferContact={width:W,height:H,draw,setUpperBody:image=>{upperBody=image}};
})(typeof window==='undefined'?globalThis:window);

(function(root){'use strict';
 const W=1440,H=760,clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 function drawBall(ctx,x,y,spin){root.KickSaferBall.draw(ctx,x,y,spin)}
 function draw(ctx,p,white,red,pitch,legWhite,legRed,fallen){
   p=clamp(p);if(p<=.65){root.KickSaferContact.draw(ctx,p/.65,white,red,pitch,legWhite,legRed);return}
   const mix=ease((p-.65)/.055),q=clamp((p-.705)/.295),travel=q,redX=800-435*travel;
   if(mix<1){root.KickSaferContact.draw(ctx,1,white,red,pitch,legWhite,legRed);ctx.globalAlpha=mix}
   else ctx.clearRect(0,0,W,H);
   ctx.save();ctx.drawImage(pitch,0,0,W,H);
   ctx.save();ctx.filter='blur(8px)';ctx.fillStyle='rgba(15,46,25,.24)';ctx.beginPath();ctx.ellipse(1080,637,190,17,0,0,Math.PI*2);ctx.ellipse(redX,640,86,12,0,0,Math.PI*2);ctx.fill();ctx.restore();
   // The injured boy remains on the same spot; the figure has exactly two legs.
   const fallenScale=.32;ctx.drawImage(fallen,820,633-fallen.height*fallenScale,fallen.width*fallenScale,fallen.height*fallenScale);
   const frame=q>=.998?0:Math.floor(q*8)%4,cw=red.width/2,ch=red.height/2;
   let bob=q>=.998?0:Math.sin(q*8*Math.PI)*3;
   ctx.drawImage(red,(frame%2)*cw,Math.floor(frame/2)*ch,cw,ch,redX-220,197+bob,440,440);
   const ballX=redX-145+10*Math.cos(q*8*Math.PI);drawBall(ctx,ballX,605,12*q);
   ctx.restore();ctx.globalAlpha=1;
 }
 root.KickSaferStory={width:W,height:H,draw};
})(typeof window==='undefined'?globalThis:window);

(()=>{'use strict';
  const W=1440,H=760,PAD_W=1616,PAD_H=973;
  const canvas=document.getElementById('ks-scene-anim'),ctx=canvas.getContext('2d');
  const section=document.getElementById('ks-runway-anim');
  const brand=document.querySelector('#ks-portal-anim .ks-brand');
  const padCanvas=document.createElement('canvas');padCanvas.width=W;padCanvas.height=H;
  const padCtx=padCanvas.getContext('2d');
  const replayCanvas=document.createElement('canvas');replayCanvas.width=W;replayCanvas.height=H;
  const replayCtx=replayCanvas.getContext('2d');
  const impactCanvas=document.createElement('canvas');impactCanvas.width=W;impactCanvas.height=H;
  const impactCtx=impactCanvas.getContext('2d');
  const logoCanvas=document.createElement('canvas');logoCanvas.width=W;logoCanvas.height=H;
  const logoCtx=logoCanvas.getContext('2d');
  const paths=['/approach-white.webp','/approach-red.webp','/kicksafer-stadion.webp','/contact-white.png','/contact-red.png','/fallen-white.png','/contact-upper-body.png','/offener-schuh.png','/kicksafer-pad.png','/kicksafer-schlussbild.png','/kicksafer-ball.webp'];
  let football=null,shoe=null,pad=null,queued=false,last=-1;
  const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
  const image=src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=BASE+src.slice(1)});
  function progress(){
    const {r,v,offset}=size();
    const scrolled=Math.max(0,v.top+offset-r.top);
    const end=Math.max(1,r.height-(v.height-offset));
    const lead=Math.max(0,(v.height-offset-stageHeight)*.4);
    const positions=[0];
    let before=0;
    for(let i=0;i<notes.length-1;i++){
      before+=notes[i].offsetHeight;
      positions.push(Math.min(end,Math.max(positions[i]+1,before-lead)));
    }
    positions.push(end);
    for(let i=0;i<notes.length;i++){
      if(scrolled<=positions[i+1])return beats[i]+(beats[i+1]-beats[i])*clamp((scrolled-positions[i])/Math.max(1,positions[i+1]-positions[i]));
    }
    return 1;
  }
  function foreground(c){
    c.save();c.beginPath();c.moveTo(875,727);c.lineTo(980,670);c.lineTo(1080,690);
    c.lineTo(1080,760);c.lineTo(910,790);c.lineTo(860,756);c.closePath();
    c.clip();c.drawImage(shoe,0,0,PAD_W,PAD_H);c.restore();
  }
  function renderPad(p){
    const c=padCtx,travel=ease(p),scale=H/PAD_H,offsetX=0;
    c.clearRect(0,0,W,H);
    // The stadium fills the fixed frame. Align the cutout's left edge with the frame edge.
    c.drawImage(football[2],0,0,W,H);
    c.save();c.translate(offsetX,0);c.scale(scale,scale);
    c.save();c.filter='blur(12px)';c.fillStyle='rgba(15,35,18,.28)';
    c.beginPath();c.ellipse(850,932,318,19,0,0,Math.PI*2);c.fill();c.restore();
    c.drawImage(shoe,0,0,PAD_W,PAD_H);
    c.save();c.translate(814,240+349*travel);
    c.shadowColor='rgba(6,21,21,.18)';c.shadowBlur=12*(1-travel);c.shadowOffsetY=9*(1-travel);
    c.drawImage(pad,-245/2,-343/2,245,343);c.restore();
    if(p>.35)foreground(c);
    c.restore();
  }
  function renderBefore(p){
    const firstEnd=matchMedia('(max-width:700px)').matches ? .38 : .41;
    const padStart=firstEnd+.02,padEnd=.64,replayStart=.66;
    // Two strides after the foul: half of the established ball-taking run cycle.
    const firstFinal=.705+.295*.5;
    if(p<=firstEnd){KickSaferStory.draw(ctx,firstFinal*p/firstEnd,...football);return}
    if(p<padStart){
      KickSaferStory.draw(ctx,firstFinal,...football);renderPad(0);
      ctx.save();ctx.globalAlpha=ease((p-firstEnd)/(padStart-firstEnd));ctx.drawImage(padCanvas,0,0);ctx.restore();return;
    }
    if(p<=padEnd){renderPad((p-padStart)/(padEnd-padStart));ctx.clearRect(0,0,W,H);ctx.drawImage(padCanvas,0,0);return}
    if(p<replayStart){
      renderPad(1);KickSaferContact.draw(replayCtx,0,...football.slice(0,5));
      ctx.clearRect(0,0,W,H);ctx.drawImage(padCanvas,0,0);
      ctx.save();ctx.globalAlpha=ease((p-padEnd)/(replayStart-padEnd));ctx.drawImage(replayCanvas,0,0);ctx.restore();return;
    }
    KickSaferContact.draw(ctx,(p-replayStart)/(1-replayStart),...football.slice(0,5));
  }
  function playerSprite(c,img,frame,x,bottom,scaleX=1){
    const cw=img.width/2,ch=img.height/2;
    c.save();c.translate(x,0);c.scale(scaleX,1);
    c.drawImage(img,(frame%2)*cw,Math.floor(frame/2)*ch,cw,ch,-220,bottom-440,440,440);
    c.restore();
  }
  function ball(c,x,y,rotation){window.KickSaferBall.draw(c,x,y,rotation)}
  function renderFinish(q){
    q=clamp(q);
    const [white,red,pitch]=football,travel=ease(q),lx=850+350*travel,rx=620+320*travel;
    const whiteFrame=q>=.998?2:Math.floor(q*6)%4;
    const redFrame=q>=.998?1:Math.floor(q*5)%4;
    ctx.clearRect(0,0,W,H);ctx.drawImage(pitch,0,0,W,H);
    ctx.save();ctx.filter='blur(8px)';ctx.fillStyle='rgba(20,54,30,.24)';ctx.beginPath();
    ctx.ellipse(lx,646,76,11,0,0,Math.PI*2);
    ctx.ellipse(rx,634,76,11,0,0,Math.PI*2);ctx.fill();ctx.restore();
    // Both are already facing right in this shot; the red player's sprite is mirrored throughout.
    playerSprite(ctx,red,redFrame,rx,632+(q>=.998?0:Math.sin(q*5*Math.PI)*3),-1);
    playerSprite(ctx,white,whiteFrame,lx,644+(q>=.998?0:Math.sin(q*6*Math.PI)*3));
    ball(ctx,lx+125+12*Math.cos(q*6*Math.PI),609-4*Math.max(0,Math.sin(q*6*Math.PI)),q*7);
  }
  function renderStory(p){
    const storyEnd=.758,cutEnd=storyEnd+.015;
    if(p<=storyEnd){renderBefore(p/storyEnd);return}
    if(p<cutEnd){
      KickSaferContact.draw(impactCtx,1,...football.slice(0,5));
      renderFinish(0);ctx.save();ctx.globalAlpha=1-ease((p-storyEnd)/(cutEnd-storyEnd));ctx.drawImage(impactCanvas,0,0);ctx.restore();return;
    }
    renderFinish((p-cutEnd)/(1-cutEnd));
  }
  function logoTiming(){
    const mobile=matchMedia('(max-width:700px)').matches;
    const start=mobile?580/630:660/720;
    return {start,full:start+(mobile?10/630:12/720)};
  }
  function render(p){
    const {start,full}=logoTiming();
    if(p<=start){renderStory(p/start);return}
    if(p<full){
      renderFinish(1);ctx.save();ctx.globalAlpha=ease((p-start)/(full-start));ctx.drawImage(logoCanvas,0,0);ctx.restore();return;
    }
    ctx.clearRect(0,0,W,H);ctx.drawImage(logoCanvas,0,0);
  }
  function update(){
    queued=false;const p=progress();
    if(football&&Math.abs(p-last)>.0001){render(p);last=p}
    const {start,full}=logoTiming();
    const logoMix=ease((p-start)/(full-start));
    brand.style.opacity=1-logoMix;
    let active=0;
    for(let i=1;i<notes.length;i++)if(p>=beats[i])active=i;
    notes.forEach((note,i)=>note.classList.toggle('ks-active',i===active));
  }
  function request(){if(!queued){queued=true;requestAnimationFrame(update)}}
  Promise.all(paths.map(image)).then(a=>{
    football=a.slice(0,6);KickSaferContact.setUpperBody(a[6]);shoe=a[7];pad=a[8];window.KickSaferBall.image=a[10];
    const endLogo=a[9],scale=Math.max(W/endLogo.width,H/endLogo.height)*1.08;
    logoCtx.fillStyle='#000';logoCtx.fillRect(0,0,W,H);
    logoCtx.drawImage(endLogo,(W-endLogo.width*scale)/2,(H-endLogo.height*scale)/2,endLogo.width*scale,endLogo.height*scale);
    request();
  }).catch(()=>{canvas.setAttribute('aria-label','Bilder konnten nicht geladen werden')});
  document.addEventListener('scroll',request,{passive:true,capture:true});
  addEventListener('scroll',request,{passive:true});
  addEventListener('resize',()=>{last=-1;request()});request();
})();

})();
