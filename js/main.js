/* ---------------- Mobile nav toggle ---------------- */
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');
if(navToggle){
  navToggle.addEventListener('click', ()=>{
    navList.classList.toggle('open');
  });
}

/* ---------------- Reveal on scroll ---------------- */
const revealEls = document.querySelectorAll('.reveal, .t-item');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in-view');
      io.unobserve(e.target);
    }
  });
}, {threshold:.15});
revealEls.forEach(el=>io.observe(el));

/* ---------------- Confetti (canvas, ambient on every page) ---------------- */
const canvas = document.getElementById('confetti-canvas');
if(canvas){
  const ctx = canvas.getContext('2d');
  let W, H;
  function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#C9A24B', '#E8C77A', '#E6A3AE', '#F7D9DE', '#FFFDFB'];
  let particles = [];

  function spawnConfetti(count){
    for(let i=0;i<count;i++){
      particles.push({
        x: Math.random()*W,
        y: -20 - Math.random()*200,
        w: 6+Math.random()*6,
        h: 8+Math.random()*10,
        color: colors[Math.floor(Math.random()*colors.length)],
        speedY: 1.5+Math.random()*2.5,
        speedX: -1+Math.random()*2,
        rot: Math.random()*360,
        rotSpeed: -6+Math.random()*12
      });
    }
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function loop(){
    ctx.clearRect(0,0,W,H);
    particles.forEach(p=>{
      p.y += p.speedY;
      p.x += p.speedX;
      p.rot += p.rotSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot*Math.PI/180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
      ctx.restore();
    });
    particles = particles.filter(p=>p.y < H+30);
    if(!reduceMotion) requestAnimationFrame(loop);
  }

  if(!reduceMotion){
    spawnConfetti(110);
    loop();
    setTimeout(()=>spawnConfetti(50), 1200);
  } else {
    spawnConfetti(40);
    ctx.clearRect(0,0,W,H);
    particles.forEach(p=>{
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, 40, p.w, p.h);
    });
  }
}
