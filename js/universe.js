/* Particle universe hero + scroll language (reference-inspired, original code) */
(function(){
"use strict";
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var canvas=document.getElementById("particles");
if(canvas){
 var ctx=canvas.getContext("2d"),W=0,H=0,parts=[],mouse={x:-9999,y:-9999},running=true,t=0;
 var COLORS=["#F8F2F3","#F8F2F3","#B8A9AD","#DC143C","#ff5c7a"];
 function build(){
  var dpr=Math.min(devicePixelRatio||1,1.6);
  W=canvas.clientWidth;H=canvas.clientHeight;
  canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  var off=document.createElement("canvas"),o=off.getContext("2d");
  off.width=W;off.height=H;
  o.font="800 100px Syne, sans-serif";
  var fs=Math.min(100*(W*0.94)/o.measureText("ANIRUDDH").width,170);
  o.font="800 "+fs+"px Syne, sans-serif";o.textAlign="center";o.textBaseline="middle";
  o.fillStyle="#fff";o.fillText("ANIRUDDH",W/2,H*(W<760?0.20:0.30));
  var data=o.getImageData(0,0,W,H).data,step=W<760?3:2,pts=[];
  for(var y=0;y<H;y+=step)for(var x=0;x<W;x+=step)
    if(data[(y*W+x)*4+3]>128)pts.push([x,y]);
  var max=W<760?1500:4600;
  if(pts.length>max){for(var k=pts.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),tmp=pts[k];pts[k]=pts[j];pts[j]=tmp;}pts=pts.slice(0,max);}
  parts=pts.map(function(p,i){return{tx:p[0],ty:p[1],
    x:p[0]+(Math.random()-.5)*110,y:p[1]+(Math.random()-.5)*80,vx:0,vy:0,
    r:Math.random()*1.6+.7,c:COLORS[i%COLORS.length],ph:Math.random()*6.28};});
  // ambient stars
  for(var j=0;j<(W<760?90:180);j++)parts.push({star:true,tx:Math.random()*W,ty:Math.random()*H*.75,
    x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,r:Math.random()*1.1+.3,
    c:j%5?"#B8A9AD":"#DC143C",ph:Math.random()*6.28});
 }
 function frame(){
  if(!running){requestAnimationFrame(frame);return;}
  t+=.016;ctx.clearRect(0,0,W,H);
  for(var i=0;i<parts.length;i++){var p=parts[i];
   p.x+=(p.tx-p.x)*.22;p.y+=(p.ty-p.y)*.22;
   var mx=p.x-mouse.x,my=p.y-mouse.y,md=mx*mx+my*my;
   if(md<9000&&md>1){var f=(1-Math.sqrt(md)/95)*26;p.x+=mx/Math.sqrt(md)*f*.14;p.y+=my/Math.sqrt(md)*f*.14;}
   var tw=.55+.45*Math.sin(t*2.2+p.ph);
   ctx.globalAlpha=p.star?tw*.7:.35+tw*.65;
   ctx.fillStyle=p.c;ctx.beginPath();
   ctx.arc(p.x,p.y,p.r*(p.star?1:tw+.35),0,6.283);ctx.fill();
  }
  ctx.globalAlpha=1;requestAnimationFrame(frame);
 }
 build();
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(build);
 if(reduced){parts.forEach(function(p){p.x=p.tx;p.y=p.ty;});t=1;
   ctx.clearRect(0,0,W,H);parts.forEach(function(p){ctx.globalAlpha=.85;ctx.fillStyle=p.c;
   ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();});}
 else requestAnimationFrame(frame);
 addEventListener("resize",function(){clearTimeout(canvas._r);canvas._r=setTimeout(build,180);});
 canvas.parentElement.addEventListener("pointermove",function(e){
   var r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;});
 canvas.parentElement.addEventListener("pointerleave",function(){mouse.x=-9999;mouse.y=-9999;});
 new IntersectionObserver(function(en){running=en[0].isIntersecting;}).observe(canvas);
}
var _f=0,_fi=setInterval(function(){document.querySelectorAll('.reveal-hero,.nav,h1 .line span').forEach(function(e){e.style.opacity='1';e.style.transform='none';});if(++_f>8)clearInterval(_fi);},700);
/* GSAP scroll language */
if(window.gsap&&window.ScrollTrigger&&!reduced){
 gsap.registerPlugin(ScrollTrigger);
 gsap.utils.toArray(".section h2").forEach(function(h){
  gsap.from(h,{y:70,opacity:0,filter:"blur(10px)",duration:1.1,ease:"power3.out",
   scrollTrigger:{trigger:h,start:"top 86%"}});
 });
 gsap.utils.toArray(".project-card,.svc,.road-step,.timeline li").forEach(function(el,i){
  gsap.from(el,{y:56,opacity:0,duration:.95,ease:"power3.out",delay:(i%3)*.09,
   scrollTrigger:{trigger:el,start:"top 92%"}});
 });
 gsap.to("#particles",{yPercent:14,opacity:.25,ease:"none",
  scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
 gsap.to(".hero-inner",{y:-46,opacity:.15,ease:"none",
  scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
 gsap.utils.toArray(".studio-glow,.hero-glow").forEach(function(g){
  gsap.fromTo(g,{y:-40},{y:60,ease:"none",
   scrollTrigger:{trigger:g.parentElement,start:"top bottom",end:"bottom top",scrub:true}});
 });
}
})();
