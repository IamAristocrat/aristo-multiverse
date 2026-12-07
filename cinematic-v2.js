/* Career First Quest visual extension — v2
 * Non-transactional demo controls. No data collection, no hidden form actions.
 * All original Quest, subject, enrolment and WhatsApp code remains in the main HTML.
 */
(()=>{
 'use strict';
 const windowEl=document.getElementById('cf-demo-window');
 const tabs=[...document.querySelectorAll('[data-cf-scene]')];
 const status=document.getElementById('cf-scene-text');
 const face=windowEl?.querySelector('.cf-face-label');
 const filename=windowEl?.querySelector('.cf-editor-title');
 const labels={
  1:{status:'An illustrative look at online mentoring.',face:'Mentor-guided concept',file:'project / applied-learning.js'},
  2:{status:'An illustrative look at guided practical labs.',face:'Practical lab concept',file:'lab / test-and-improve.py'},
  3:{status:'An illustrative look at a portfolio review.',face:'Portfolio review concept',file:'portfolio / project-notes.md'}
 };
 function selectScene(value,focus){
  if(!windowEl||!labels[value])return;
  windowEl.dataset.scene=value;
  tabs.forEach(btn=>{
    const selected=btn.dataset.cfScene===String(value);
    btn.setAttribute('aria-selected',String(selected));
    btn.tabIndex=selected?0:-1;
    if(selected&&focus)btn.focus();
  });
  if(status)status.textContent=labels[value].status;
  if(face)face.textContent=labels[value].face;
  if(filename)filename.textContent=labels[value].file;
 }
 tabs.forEach((btn,i)=>{
  btn.addEventListener('click',()=>selectScene(btn.dataset.cfScene,false));
  btn.addEventListener('keydown',event=>{
   if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight'&&event.key!=='Home'&&event.key!=='End')return;
   event.preventDefault();
   let next=i;
   if(event.key==='ArrowRight')next=(i+1)%tabs.length;
   if(event.key==='ArrowLeft')next=(i-1+tabs.length)%tabs.length;
   if(event.key==='Home')next=0;
   if(event.key==='End')next=tabs.length-1;
   selectScene(tabs[next].dataset.cfScene,true);
  });
 });
 // Images are illustrative. When a privacy filter blocks third-party images,
 // preserve meaningful graphic panels rather than broken-image icons.
 document.querySelectorAll('.cf-gallery-card img,.cf-location-photo img').forEach(img=>{
  const fallback=()=>{
   img.hidden=true;
   img.parentElement?.classList.add('cf-image-fallback');
   img.parentElement?.setAttribute('data-image-state','illustrative graphics fallback');
  };
  img.addEventListener('error',fallback,{once:true});
  if(img.complete&&img.naturalWidth===0)fallback();
 });
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduce&&window.matchMedia('(hover: hover) and (pointer: fine)').matches){
  document.querySelectorAll('.cf-gallery-card').forEach(card=>{
   const pic=card.querySelector('img');
   if(!pic)return;
   card.addEventListener('pointermove',e=>{
    if(pic.hidden)return;
    const rect=card.getBoundingClientRect();
    const x=((e.clientX-rect.left)/rect.width-.5)*6;
    const y=((e.clientY-rect.top)/rect.height-.5)*6;
    pic.style.transform='scale(1.07) translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';
   },{passive:true});
   card.addEventListener('pointerleave',()=>pic.style.transform='');
  });
 }
})();