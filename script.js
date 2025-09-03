/* PARTICLES (lightweight, no external libs) */
// Fade-in animation for sections
document.querySelectorAll('.fade-in').forEach(el => {
  const observer = new window.IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) el.classList.add('visible');
  }, { threshold: 0.2 });
  observer.observe(el);
});
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
window.addEventListener('resize', resize);
resize();

let particles = [];
const PCOUNT = Math.round((canvas.width * canvas.height) / 90000); // scale with screen

function rand(min,max){return Math.random()*(max-min)+min}

function makeParticles(){
  particles = [];
  for(let i=0;i<Math.max(30, PCOUNT); i++){
    particles.push({
      x: rand(0, canvas.width),
      y: rand(0, canvas.height),
      r: rand(0.7, 2.6),
      vx: rand(-0.25,0.25),
      vy: rand(-0.2,0.2),
      alpha: rand(0.12,0.6)
    });
  }
}
makeParticles();

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{
    p.x += p.vx; p.y += p.vy;
    if(p.x < 0) p.x = canvas.width;
    if(p.x > canvas.width) p.x = 0;
    if(p.y < 0) p.y = canvas.height;
    if(p.y > canvas.height) p.y = 0;

    ctx.beginPath();
    ctx.fillStyle = `rgba(182,43,255,${p.alpha})`;
    ctx.shadowColor = 'rgba(255,102,255,0.5)';
    ctx.shadowBlur = 8;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fill();
  });

  // optional subtle links between close particles (very subtle)
  for(let i=0;i<particles.length;i++){
    for(let j=i+1;j<particles.length;j++){
      const a = particles[i], b = particles[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(182,43,255,${(1 - dist/120) * 0.06})`;
        ctx.lineWidth = 1;
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(draw);
}
draw();

/* MODAL / LIGHTBOX LOGIC */
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const closeBtn = document.querySelector('.modal-close');
const discordBtn = document.getElementById('modal-discord');

function openModal(img, title, desc){
  modalImg.src = img;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

function closeModal(){
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

/* wire preview buttons */
document.querySelectorAll('.card').forEach(card=>{
  const btn = card.querySelector('.btn-preview');
  btn.addEventListener('click', ()=>{
    const img = card.dataset.img || (card.querySelector('img') && card.querySelector('img').src);
    const title = card.dataset.title || card.querySelector('h4').textContent;
    const desc = card.dataset.desc || card.querySelector('.short').textContent;
    openModal(img, title, desc);
  });
});

/* close handlers */
closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e)=>{
  if(e.target === modal) closeModal();
});
window.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeModal(); });

/* responsive tweak: regenerate particles on resize for best density */
let resizeTimer;
window.addEventListener('resize', ()=>{
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(()=>{ makeParticles(); }, 250);
});
