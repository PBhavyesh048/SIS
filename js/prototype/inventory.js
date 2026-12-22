(()=>{
 const bomRoot=document.getElementById('component-tools');
 const bomButtons=bomRoot.querySelectorAll('button[aria-controls]');
 bomRoot.addEventListener('click',bomEvent=>{
   const bomHit=bomEvent.target.closest('button[aria-controls]');
   if(!bomHit)return;
   const bomOpen=bomHit.getAttribute('aria-expanded')==='false';
   const bomTop=bomHit.getBoundingClientRect().top;
   for(const bomButton of bomButtons){
     document.getElementById(bomButton.getAttribute('aria-controls')).hidden=true;
     bomButton.setAttribute('aria-expanded','false');
   }
   if(bomOpen){
     document.getElementById(bomHit.getAttribute('aria-controls')).hidden=false;
     bomHit.setAttribute('aria-expanded','true');
   }
   if(bomTop>=0 && bomHit.getBoundingClientRect().top<0)bomHit.scrollIntoView({block:'start'});
 });
})();
