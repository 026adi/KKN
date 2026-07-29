/* ---------- Render kartu teman dari friends-data.js ---------- */
const friendsGrid = document.getElementById('friendsGrid');

function initials(name){
  return name.replace(/[\[\]]/g,'').trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase() || '?';
}

FRIENDS.forEach((f, i)=>{
  const card = document.createElement('div');
  card.className = 'friend-card';
  card.style.setProperty('--rr', `${(i % 2 === 0 ? -1 : 1) * (1 + (i % 3))}deg`);

  card.innerHTML = `
    <div class="flip-inner">
      <div class="face front">
        <div class="photo">
          <img src="${f.photo}" alt="${f.name}"
               onerror="this.replaceWith(Object.assign(document.createElement('div'),{textContent:'${initials(f.name)}', style:'width:100%;height:100%;display:flex;align-items:center;justify-content:center;'}))">
        </div>
        <div class="name">${f.name}</div>
        <div class="role">${f.role}</div>
        <div class="hint">klik untuk baca pesan</div>
      </div>
      <div class="face back">
        <p>${f.note}</p>
      </div>
    </div>
  `;

  card.querySelector('.flip-inner').addEventListener('click', ()=>{
    card.classList.toggle('flipped');
  });

  friendsGrid.appendChild(card);
});

/* ---------- Reveal on scroll ---------- */
const revealEls = document.querySelectorAll('.journal-entry, .letter-wrap, .friend-card');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); } });
}, { threshold: 0.2 });
revealEls.forEach(el=> io.observe(el));

/* ---------- Fireflies ---------- */
const canvas = document.getElementById('fireflies');
const ctx = canvas.getContext('2d');
let w,h;
function resize(){
  w = canvas.width = canvas.parentElement.offsetWidth;
  h = canvas.height = canvas.parentElement.offsetHeight;
}
resize();
window.addEventListener('resize', resize);

const flies = Array.from({length: 26}, ()=>({
  x: Math.random()*w, y: Math.random()*h,
  r: 1 + Math.random()*1.8,
  a: Math.random()*Math.PI*2,
  speed: 0.15 + Math.random()*0.35,
  phase: Math.random()*Math.PI*2
}));

let t = 0;
function draw(){
  t += 0.02;
  ctx.clearRect(0,0,w,h);
  flies.forEach(f=>{
    f.x += Math.cos(f.a)*f.speed;
    f.y += Math.sin(f.a)*f.speed*0.6;
    f.a += (Math.random()-0.5)*0.15;
    if(f.x<0) f.x=w; if(f.x>w) f.x=0;
    if(f.y<0) f.y=h; if(f.y>h) f.y=0;
    const glow = (Math.sin(t*2 + f.phase)+1)/2;
    ctx.beginPath();
    ctx.fillStyle = `rgba(201,162,39,${0.15 + glow*0.55})`;
    ctx.shadowColor = 'rgba(201,162,39,0.8)';
    ctx.shadowBlur = 6 + glow*8;
    ctx.arc(f.x, f.y, f.r, 0, Math.PI*2);
    ctx.fill();
  });
  requestAnimationFrame(draw);
}
draw();

/* ---------- Background Music MP3 ---------- */

const bgMusic = new Audio("assets/foto/music/Hindia - Kita ke Sana (Official Lyric Video).mp3");

bgMusic.loop = true;
bgMusic.volume = 0.5;

let playing = false;

const toggle = document.getElementById('musicToggle');
const label = document.getElementById('musicLabel');
const icon = document.getElementById('cassetteIcon');

function toggleMusic(){

  if(!playing){

    bgMusic.play();

    playing = true;

    label.textContent = 'sedang diputar';

    icon.classList.add('playing');

  }else{

    bgMusic.pause();

    playing = false;

    label.textContent = 'putar lagu';

    icon.classList.remove('playing');

  }
}

toggle.addEventListener('click', toggleMusic);

toggle.addEventListener('keypress', (e)=>{
  if(e.key === 'Enter' || e.key === ' '){
    toggleMusic();
  }
});

const targetDate = new Date("2026-07-30T09:00:00");

function updateCountdown(){

  const now = new Date();

  const diff = targetDate - now;

  if(diff <= 0){

    document.querySelector(".countdown").innerHTML =
      "<h3>Kami sudah pulang, tapi kenangannya tetap tinggal ❤️</h3>";

    return;
  }

  const days = Math.floor(diff / (1000*60*60*24));

  const hours = Math.floor(
    (diff % (1000*60*60*24))
    /(1000*60*60)
  );

  const minutes = Math.floor(
    (diff % (1000*60*60))
    /(1000*60)
  );

  const seconds = Math.floor(
    (diff % (1000*60))
    /1000
  );

  document.getElementById("days").textContent =
    String(days).padStart(2,'0');

  document.getElementById("hours").textContent =
    String(hours).padStart(2,'0');

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2,'0');

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2,'0');
}

setInterval(updateCountdown,1000);

updateCountdown();
