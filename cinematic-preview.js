/* Career First Quest — optional progressive visual enhancement.
 * No changes to source copy, enrolment, form submission, or quiz answers.
 */
(()=>{'use strict';
  const root=document.documentElement;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const supportsIntersection='IntersectionObserver' in window;
  const hero=document.querySelector('.career-hero');
  const nav=document.querySelector('.header');
  if(!hero)return;
  const progress=document.createElement('div');
  progress.id='cf-scroll-track';
  progress.setAttribute('aria-hidden','true');
  document.body.appendChild(progress);
  let scrollScheduled=false;
  const updateScroll=()=>{
    const height=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
    progress.style.transform='scaleX('+Math.max(0,Math.min(1,window.scrollY/height)).toFixed(4)+')';
    nav?.classList.toggle('is-scrolled',window.scrollY>25);
    scrollScheduled=false;
  };
  window.addEventListener('scroll',()=>{
    if(!scrollScheduled){scrollScheduled=true;requestAnimationFrame(updateScroll);}
  },{passive:true});
  updateScroll();
  const revealed=document.querySelectorAll('.career-proof-card,.purpose-statement,.purpose-channel,.path-tile,.method-card,.route-card,.section-head,.family-layout,.career-for');
  if(supportsIntersection&&!reduce.matches){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add('cf-revealed');observer.unobserve(entry.target);}
      });
    },{rootMargin:'0px 0px 45px 0px',threshold:.055});
    revealed.forEach((el,i)=>{
      el.classList.add('cf-reveal');
      if(el.getBoundingClientRect().top<window.innerHeight*.95)el.classList.add('cf-revealed');
      else observer.observe(el);
    });
    root.classList.add('motion-ready');
  }
  const cardTargets=document.querySelectorAll('.career-proof-card');
  if(!reduce.matches&&matchMedia('(hover: hover) and (pointer: fine)').matches){
    cardTargets.forEach(card=>{
      card.addEventListener('pointermove',e=>{
        const rect=card.getBoundingClientRect();
        card.style.setProperty('--cf-x',((e.clientX-rect.left)/rect.width*100).toFixed(1)+'%');
        card.style.setProperty('--cf-y',((e.clientY-rect.top)/rect.height*100).toFixed(1)+'%');
      },{passive:true});
    });
    const canvasCard=hero.querySelector('.canvas');
    let mouseScheduled=false,px=0,py=0;
    hero.addEventListener('pointermove',event=>{
      const rect=hero.getBoundingClientRect();
      px=Math.min(1,Math.max(-1,(event.clientX-rect.left-rect.width/2)/(rect.width/2)));
      py=Math.min(1,Math.max(-1,(event.clientY-rect.top-rect.height/2)/(rect.height/2)));
      if(!mouseScheduled){mouseScheduled=true;requestAnimationFrame(()=>{
        canvasCard?.style.setProperty('--cf-hero-x',(px*-13).toFixed(1)+'px');
        canvasCard?.style.setProperty('--cf-hero-y',(py*-10).toFixed(1)+'px');
        mouseScheduled=false;
      });}
    },{passive:true});
    hero.addEventListener('pointerleave',()=>{
      canvasCard?.style.setProperty('--cf-hero-x','0px');
      canvasCard?.style.setProperty('--cf-hero-y','0px');
    });
  }
  // Original, transparent generative light-field, drawn behind the site copy.
  if(reduce.matches)return;
  const visual=document.createElement('canvas');
  visual.setAttribute('aria-hidden','true');
  visual.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1;opacity:.48;mix-blend-mode:screen';
  hero.prepend(visual);
  const ctx=visual.getContext('2d',{alpha:true});
  if(!ctx)return;
  let W=0,H=0,scale=1;
  const randomSeed=n=>(Math.sin(n*127.1+78.233)*43758.5453)%1;
  const points=Array.from({length:35},(_,i)=>({
    x:Math.abs(randomSeed(i+8)),
    y:Math.abs(randomSeed(i+50)),
    r:1.2+Math.abs(randomSeed(i+121))*2,
    speed:.0008+Math.abs(randomSeed(i+207))*.0016
  }));
  const resize=()=>{
    const rect=hero.getBoundingClientRect();
    W=Math.max(1,rect.width);H=Math.max(1,rect.height);
    scale=Math.min(2,window.devicePixelRatio||1);
    visual.width=Math.round(W*scale);visual.height=Math.round(H*scale);
    ctx.setTransform(scale,0,0,scale,0,0);
  };
  resize();
  let tick=0,visible=true,last=0;
  if(supportsIntersection){
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;},{threshold:0}).observe(hero);
  }
  window.addEventListener('resize',resize,{passive:true});
  const frame=(time)=>{
    requestAnimationFrame(frame);
    if(!visible||document.hidden||time-last<33)return;
    last=time;
    ctx.clearRect(0,0,W,H);tick+=1;
    const loc=points.map((p,i)=>({
      x:p.x*W+Math.sin(tick*p.speed+i)*19,
      y:p.y*H+Math.cos(tick*p.speed*.8+i)*19,
      r:p.r
    }));
    for(let i=0;i<loc.length;i++){
      for(let j=i+1;j<loc.length;j++){
        const a=loc[i],b=loc[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.sqrt(dx*dx+dy*dy);
        if(d<185){ctx.beginPath();ctx.strokeStyle='rgba(184,196,255,'+(Math.max(0,(1-d/185))*.14).toFixed(3)+')';ctx.lineWidth=.8;ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
      }
      const p=loc[i];ctx.beginPath();ctx.fillStyle=i%4===0?'rgba(171,255,225,.6)':'rgba(196,181,255,.42)';
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
    }
  };
  requestAnimationFrame(frame);
})();