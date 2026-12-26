/* Particle universe hero + scroll language (reference-inspired, original code) */
(function(){
"use strict";
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var canvas=document.getElementById("particles");
if(canvas){
 var ctx=canvas.getContext("2d"),W=0,H=0,parts=[],shots=[],mouse={x:-9999,y:-9999},running=true,t=0;
 var COLORS=["#F8F2F3","#B8A9AD","#B8A9AD","#DC143C","#ff5c7a"];
 function build(){
  var dpr=Math.min(devicePixelRatio||1,1.6),mob=innerWidth<760;
  W=canvas.clientWidth;H=canvas.clientHeight;
  canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  parts=[];
  var n=mob?130:340;
  for(var j=0;j<n;j++)parts.push({tx:Math.random()*W,ty:Math.random()*H,
    x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.14,vy:(Math.random()-.5)*.1,
    r:Math.random()*(j%9?1.15:2)+.35,c:COLORS[j%COLORS.length],ph:Math.random()*6.28,sp:.5+Math.random()*1.6});
 }
 function frame(){
  if(!running){requestAnimationFrame(frame);return;}
  t+=.016;ctx.clearRect(0,0,W,H);
  for(var i=0;i<parts.length;i++){var p=parts[i];
   p.x+=p.vx+Math.sin(t*p.sp+p.ph)*.12;p.y+=p.vy+Math.cos(t*p.sp*.8+p.ph)*.08;
   if(p.x<-4)p.x=W+4;if(p.x>W+4)p.x=-4;if(p.y<-4)p.y=H+4;if(p.y>H+4)p.y=-4;
   var mx=p.x-mouse.x,my=p.y-mouse.y,md=mx*mx+my*my;
   if(md<11000&&md>1){var d=Math.sqrt(md),f=(1-d/105)*2.4;p.x+=mx/d*f;p.y+=my/d*f;}
   var tw=.45+.55*Math.abs(Math.sin(t*p.sp+p.ph));
   ctx.globalAlpha=.18+tw*.72;ctx.fillStyle=p.c;
   ctx.beginPath();ctx.arc(p.x,p.y,p.r*(0.7+tw*.5),0,6.283);ctx.fill();
   if(p.r>1.9){ctx.globalAlpha*=.35;ctx.beginPath();ctx.arc(p.x,p.y,p.r*3.2,0,6.283);ctx.fill();}
  }
  if(W>=1024&&Math.random()<.006&&shots.length<2)
   shots.push({x:W*(.35+Math.random()*.6),y:H*Math.random()*.35,vx:-(7+Math.random()*5),vy:3.2,life:1});
  for(var k=shots.length-1;k>=0;k--){var s=shots[k];s.x+=s.vx;s.y+=s.vy;s.life-=.018;
   var g=ctx.createLinearGradient(s.x,s.y,s.x-s.vx*11,s.y-s.vy*11);
   g.addColorStop(0,"rgba(248,242,243,"+(.9*s.life)+")");g.addColorStop(1,"rgba(220,20,60,0)");
   ctx.globalAlpha=1;ctx.strokeStyle=g;ctx.lineWidth=2;ctx.beginPath();
   ctx.moveTo(s.x,s.y);ctx.lineTo(s.x-s.vx*11,s.y-s.vy*11);ctx.stroke();
   if(s.life<=0)shots.splice(k,1);}
  ctx.globalAlpha=1;requestAnimationFrame(frame);
 }
 build();
 
 if(reduced){ctx.clearRect(0,0,W,H);parts.forEach(function(p){ctx.globalAlpha=.7;ctx.fillStyle=p.c;
   ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();});ctx.globalAlpha=1;}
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
  gsap.from(h,{y:70,opacity:0,filter:"blur(10px)",duration:1.1,ease:"power3.out",immediateRender:false,
   scrollTrigger:{trigger:h,start:"top 98%"}});
 });
 gsap.utils.toArray(".project-card,.svc,.road-step,.timeline li").forEach(function(el,i){
  gsap.from(el,{y:56,opacity:0,duration:.95,ease:"power3.out",delay:(i%3)*.09,immediateRender:false,
   scrollTrigger:{trigger:el,start:"top 98%"}});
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
