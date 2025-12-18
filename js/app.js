const swiper = new Swiper('.swiper-main',{
  speed:1400,
  mousewheel:true,
  pagination:{el:'.swiper-pagination',clickable:true},
  navigation:{nextEl:'.swiper-button-next',prevEl:'.swiper-button-prev'}
});

// GSAP cinematic effect
gsap.to(".video-background",{scale:1.15,duration:20,ease:"none",repeat:-1,yoyo:true});
// Smooth scroll for navbar links
document.querySelectorAll('.nav-links a').forEach(link=>{
  link.addEventListener('click', e=>{
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if(target){
      target.scrollIntoView({behavior:'smooth'});
    }
  });
});
