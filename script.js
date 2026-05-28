for(let i=0;i<25;i++) document.write('<span></span>')


const cur = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove', e => {
  mx=e.clientX; my=e.clientY;
  cur.style.left=mx+'px'; cur.style.top=my+'px';
});
(function animRing(){
  rx+=(mx-rx)*0.1; ry+=(my-ry)*0.1;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(animRing);
})();
document.querySelectorAll('a,button,.svc-card,.port-card,.tl-card,.soft-tag').forEach(el=>{
  el.addEventListener('mouseenter',()=>{
    cur.style.transform='translate(-50%,-50%) scale(2.2)';
    ring.style.width='50px'; ring.style.height='50px'; ring.style.opacity='0.3';
  });
  el.addEventListener('mouseleave',()=>{
    cur.style.transform='translate(-50%,-50%) scale(1)';
    ring.style.width='32px'; ring.style.height='32px'; ring.style.opacity='0.6';
  });
});

// Scroll reveal
const obs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.style.opacity='1';
      e.target.style.transform='translateY(0)';
    }
  });
},{threshold:0.1});
document.querySelectorAll('.tl-card,.port-card,.c-link,.about-img-wrap,.about-content,.contact-left,.contact-form,.skills-col,.skill-bar-item').forEach(el=>{
  el.style.opacity='0';
  el.style.transform='translateY(24px)';
  el.style.transition='opacity 0.7s ease, transform 0.7s ease';
  obs.observe(el);
});

// Animate skill bars when visible
const skillObs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.querySelectorAll('.skill-fill').forEach(fill=>{
        const w = fill.style.width;
        fill.style.width = '0';
        setTimeout(()=>{ fill.style.width = w; }, 200);
      });
    }
  });
},{threshold:0.3});
const skillsSection = document.querySelector('.skills');
if(skillsSection) skillObs.observe(skillsSection);
