import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

/* =========================================================
   DATA â€” pulled from Harini's original portfolio content
========================================================= */
const ROLES = ['Full Stack Developer', 'Oracle APEX Developer', 'Web Developer', 'UI/UX Enthusiast'];

const SKILLS = [
  { name:'HTML', icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name:'CSS', icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name:'JavaScript', icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name:'Java', icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { name:'SQL', icon:'https://img.icons8.com/ios-filled/50/sql.png' },
  { name:'PL/SQL', icon:'https://img.icons8.com/color/96/source-code.png' },
  { name:'RESTful APIs', icon:'https://img.icons8.com/ios-filled/50/api.png' },
  { name:'Git', icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name:'AWS', icon:'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/aws-icon.svg' },
];

const PROJECTS = [
  {
    title:'PingIt: Ping. Chat. Repeat.',
    medium:'Java Â· Sockets Â· Multithreading Â· JavaFX',
    short:'A real-time chat application using Java Socketsâ€¦',
    full:'Designed and developed a real-time chat application using Java Sockets and OOP concepts, supporting private and group messaging, secure registration, and file sharing. Features a responsive JavaFX UI; multithreading enables simultaneous client interactions.',
    link:'https://github.com/HarinideviD/Chat_App_Java'
  },
  {
    title:'Cardiovascular Disease Risk & Alert System',
    medium:'Python Â· ML Â· Random Forest Â· Scikit-Learn',
    short:'Early detection of heart disease using ML on vital parametersâ€¦',
    full:'Focuses on early detection of heart disease using the Random Forest algorithm on vital health parameters. Uses the Cleveland dataset and chi-square feature selection to pick the 13 most significant features, reaching 88.5% validation accuracy. Sends real-time alerts with location details to healthcare providers and guardians.',
    link:'https://github.com/HarinideviD/CVD_Prediction'
  },
  {
    title:'Vortex Photography',
    medium:'HTML Â· CSS Â· JavaScript Â· SQL',
    short:'A user-friendly photography booking platformâ€¦',
    full:'A photography booking platform enabling customers to select service packages, view personalised previews, and schedule appointments automatically. Optimised for cross-browser compatibility and responsive design â€” achieved a 25% increase in booking conversions.',
    link:'https://harinidevid.github.io/photography-/'
  },
  {
    title:'Expense Reimbursement System',
    medium:'Oracle APEX Â· SQL Â· PL/SQL Â· JavaScript',
    short:'Automated multi-level approval workflow for expensesâ€¦',
    full:'An automated multi-level approval system for expense submissions â€” streamlining workflow, reducing manual processing, and ensuring timely reimbursements with real-time status updates for improved transparency.',
    link:'https://apex.oracle.com/pls/apex/r/harinidevi/expense-reimbursement/home?session=103792793417803'
  },
];

const CHAT_ANSWERS = [
  { keys:['skill','tech','stack','know'], a:`My core stack: ${SKILLS.map(s=>s.name).join(', ')}.` },
  { keys:['project','work','build','built'], a:`A few things I've built: ${PROJECTS.map(p=>p.title).join(' Â· ')}. Scroll to the Projects hall for details!` },
  { keys:['contact','reach','email','hire'], a:'Best way is email â€” hariniduraipandi003@gmail.com â€” or the guestbook form at the end of the gallery.' },
  { keys:['resume','cv'], a:'Yes! Tap "Check RÃ©sumÃ©" in the entrance hall to download it.' },
  { keys:['experience','job','intern'], a:'I interned as an Oracle APEX Developer at ProwessIQ, and I currently work as Senior Executive - COS at SRF Limited.' },
  { keys:['education','study','degree'], a:'B.Tech in Information Technology from Jeppiaar Engineering College, Chennai â€” 8.21 CGPA.' },
];

/* =========================================================
   POPULATE DOM
========================================================= */
const skillsGrid = document.getElementById('skills-grid');
SKILLS.forEach(s=>{
  const el = document.createElement('div');
  el.className = 'skill-chip';
  el.innerHTML = `<img src="${s.icon}" alt="${s.name}" loading="lazy"/><span>${s.name}</span>`;
  skillsGrid.appendChild(el);
});

const projectsGrid = document.getElementById('projects-grid');
PROJECTS.forEach(p=>{
  const el = document.createElement('article');
  el.className = 'project-card';
  el.innerHTML = `
    <h3>${p.title}</h3>
    <p class="project-medium">${p.medium}</p>
    <p class="project-desc short">${p.short}</p>
    <p class="project-desc full">${p.full}</p>
    <button class="toggle-desc">Read more</button>
    <div class="project-actions">
      <button class="like-btn"><i class='bx bx-heart'></i> <span class="like-count">0</span></button>
      <button class="send-icon" data-link="${p.link}" aria-label="Open project"><i class='bx bx-link-external'></i></button>
    </div>`;
  projectsGrid.appendChild(el);
});

document.getElementById('year').textContent = new Date().getFullYear();

/* =========================================================
   TYPEWRITER â€” hero role text
========================================================= */
(function typewriter(){
  const el = document.getElementById('typed-role');
  let roleIdx = 0, charIdx = 0, deleting = false;
  function tick(){
    const word = ROLES[roleIdx];
    if(!deleting){
      charIdx++;
      el.textContent = word.slice(0, charIdx);
      if(charIdx === word.length){ deleting = true; setTimeout(tick, 1400); return; }
    } else {
      charIdx--;
      el.textContent = word.slice(0, charIdx);
      if(charIdx === 0){ deleting = false; roleIdx = (roleIdx+1) % ROLES.length; }
    }
    setTimeout(tick, deleting ? 45 : 85);
  }
  tick();
})();

/* =========================================================
   TABS (About hall)
========================================================= */
document.querySelectorAll('.tab-link').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.tab-link').forEach(b=>b.classList.remove('active-link'));
    document.querySelectorAll('.tab-contents').forEach(c=>c.classList.remove('active-tab'));
    btn.classList.add('active-link');
    document.getElementById(btn.dataset.tab).classList.add('active-tab');
  });
});

/* =========================================================
   PROJECT CARD INTERACTIONS
========================================================= */
projectsGrid.addEventListener('click', (e)=>{
  const toggle = e.target.closest('.toggle-desc');
  if(toggle){
    const card = toggle.closest('.project-card');
    const short = card.querySelector('.project-desc.short');
    const full = card.querySelector('.project-desc.full');
    const showingFull = full.classList.toggle('show');
    short.classList.toggle('hide', showingFull);
    toggle.textContent = showingFull ? 'Read less' : 'Read more';
  }
  const like = e.target.closest('.like-btn');
  if(like){
    const countEl = like.querySelector('.like-count');
    const liked = like.classList.toggle('liked');
    countEl.textContent = liked ? Number(countEl.textContent)+1 : Number(countEl.textContent)-1;
  }
  const send = e.target.closest('.send-icon');
  if(send){ window.open(send.dataset.link, '_blank'); }
});

/* =========================================================
   CONTACT FORM
========================================================= */
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  status.textContent = 'Sendingâ€¦';
  try{
    const res = await fetch(form.action, { method:'POST', body:new FormData(form), headers:{ 'Accept':'application/json' } });
    const data = await res.json();
    status.textContent = data.success ? 'Message sent â€” thank you!' : 'Something went wrong. Please try again.';
    if(data.success) form.reset();
  }catch(err){
    status.textContent = 'Network error â€” please email me directly.';
  }
});

/* =========================================================
   CHATBOT (rule-based, no backend)
========================================================= */
const chatToggle = document.getElementById('chat-toggle');
const chatbot = document.getElementById('chatbot');
const chatClose = document.getElementById('chat-close');
const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');
const chatSend = document.getElementById('chat-send');

function addMsg(text, who){
  const div = document.createElement('div');
  div.className = `chat-msg ${who}`;
  div.textContent = text;
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}
function answerFor(q){
  const lower = q.toLowerCase();
  const hit = CHAT_ANSWERS.find(c=>c.keys.some(k=>lower.includes(k)));
  return hit ? hit.a : "I'm not sure about that â€” try asking about my skills, projects, experience, or how to contact me!";
}
function ask(q){
  addMsg(q, 'user');
  setTimeout(()=>addMsg(answerFor(q), 'bot'), 350);
}
chatToggle.addEventListener('click', ()=>{
  chatbot.classList.toggle('hidden');
  if(!chatbot.classList.contains('hidden') && !chatWindow.dataset.greeted){
    addMsg("Hi! I'm Harini's assistant. Ask me anything about her work.", 'bot');
    chatWindow.dataset.greeted = '1';
  }
});
chatClose.addEventListener('click', ()=>chatbot.classList.add('hidden'));
chatSend.addEventListener('click', ()=>{ if(userInput.value.trim()){ ask(userInput.value.trim()); userInput.value=''; } });
userInput.addEventListener('keydown', (e)=>{ if(e.key==='Enter' && userInput.value.trim()){ ask(userInput.value.trim()); userInput.value=''; } });
document.getElementById('suggestions').addEventListener('click', (e)=>{
  const btn = e.target.closest('button[data-q]');
  if(btn) ask(btn.dataset.q);
});

/* =========================================================
   MOBILE NAV TOGGLE
========================================================= */
const navToggle = document.getElementById('nav-toggle');
const navbar = document.querySelector('.navbar');
navToggle.addEventListener('click', ()=>navbar.classList.toggle('open'));
document.querySelectorAll('.navbar a, .rail-dot').forEach(el=>{
  el.addEventListener('click', ()=>navbar.classList.remove('open'));
});

/* =========================================================
   SCROLL â†’ HALL PROGRESS (drives both overlay + camera)
========================================================= */
const HALL_COUNT = 6;
const scrollTrack = document.getElementById('scroll-track');
const halls = Array.from(document.querySelectorAll('.hall'));
const railDots = Array.from(document.querySelectorAll('.rail-dot'));
const navLinks = Array.from(document.querySelectorAll('.navbar a'));
const scrollCue = document.getElementById('scroll-cue');

let progress = 0; // 0..HALL_COUNT-1 (continuous "which hall + how far")

function getProgress(){
  const max = scrollTrack.offsetHeight - window.innerHeight;
  const t = Math.min(Math.max(window.scrollY / max, 0), 1);
  return t * (HALL_COUNT - 1);
}

function updateOverlay(){
  progress = getProgress();
  const activeHall = Math.round(progress);
  halls.forEach((h)=>{
    const idx = Number(h.dataset.hall);
    h.classList.toggle('visible', idx === activeHall);
  });
  railDots.forEach(d=> d.classList.toggle('active', Number(d.dataset.hall) === activeHall));
  navLinks.forEach(a=> a.classList.toggle('active', Number(a.dataset.hall) === activeHall));
  scrollCue.classList.toggle('hide', window.scrollY > 60);
}

// Click nav / rail to jump to a hall
function goToHall(idx){
  const max = scrollTrack.offsetHeight - window.innerHeight;
  window.scrollTo({ top: (idx/(HALL_COUNT-1)) * max, behavior:'smooth' });
}
[...railDots, ...navLinks].forEach(el=>{
  el.addEventListener('click', (e)=>{
    e.preventDefault();
    goToHall(Number(el.dataset.hall));
  });
});

window.addEventListener('scroll', updateOverlay, { passive:true });
window.addEventListener('resize', updateOverlay);

/* =========================================================
   THREE.JS â€” THE GALLERY CORRIDOR
========================================================= */
const canvas = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x08080b);
scene.fog = new THREE.FogExp2(0x08080b, 0.028);

const camera = new THREE.PerspectiveCamera(52, window.innerWidth/window.innerHeight, 0.1, 200);
camera.position.set(0, 3.4, 6);

// Lighting
scene.add(new THREE.AmbientLight(0x2a2a35, 1.1));
const hemi = new THREE.HemisphereLight(0x3a3a55, 0x0a0a0c, 0.5);
scene.add(hemi);

const brassColor = 0xc8a24d;
const cyanColor = 0x5fe1d9;

function makeSpot(x, z, color=brassColor, intensity=26){
  const spot = new THREE.SpotLight(color, intensity, 16, Math.PI/6, 0.5, 1.4);
  spot.position.set(x, 6, z);
  const target = new THREE.Object3D();
  target.position.set(x, 0, z);
  scene.add(target);
  spot.target = target;
  scene.add(spot);
  return spot;
}

// Materials
const floorMat = new THREE.MeshStandardMaterial({ color:0x0e0e13, roughness:0.35, metalness:0.4 });
const wallMat = new THREE.MeshStandardMaterial({ color:0x131318, roughness:0.85, metalness:0.05 });
const columnMat = new THREE.MeshStandardMaterial({ color:0x1c1c22, roughness:0.6, metalness:0.2 });
const trimMat = new THREE.MeshStandardMaterial({ color:brassColor, roughness:0.35, metalness:0.8, emissive:0x2a1f08, emissiveIntensity:0.4 });

const CORRIDOR_LENGTH = 130;
const CORRIDOR_WIDTH = 9;

// Floor
const floor = new THREE.Mesh(new THREE.PlaneGeometry(CORRIDOR_WIDTH, CORRIDOR_LENGTH), floorMat);
floor.rotation.x = -Math.PI/2;
floor.position.set(0, 0, -CORRIDOR_LENGTH/2 + 10);
scene.add(floor);

// Ceiling
const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(CORRIDOR_WIDTH, CORRIDOR_LENGTH), wallMat);
ceiling.rotation.x = Math.PI/2;
ceiling.position.set(0, 7.2, -CORRIDOR_LENGTH/2 + 10);
scene.add(ceiling);

// Side walls
[-1,1].forEach(side=>{
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(CORRIDOR_LENGTH, 7.2), wallMat);
  wall.position.set(side * CORRIDOR_WIDTH/2, 3.6, -CORRIDOR_LENGTH/2 + 10);
  wall.rotation.y = side > 0 ? -Math.PI/2 : Math.PI/2;
  scene.add(wall);
});

// Columns + spotlights along the corridor
const columnGeo = new THREE.BoxGeometry(0.5, 7.2, 0.5);
const spots = [];
for(let i=0;i<13;i++){
  const z = 6 - i*10;
  [-1,1].forEach(side=>{
    const col = new THREE.Mesh(columnGeo, columnMat);
    col.position.set(side * (CORRIDOR_WIDTH/2 - 0.3), 3.6, z);
    scene.add(col);
    const trimTop = new THREE.Mesh(new THREE.BoxGeometry(0.55,0.12,0.55), trimMat);
    trimTop.position.set(side*(CORRIDOR_WIDTH/2-0.3), 7.1, z);
    scene.add(trimTop);
  });
  if(i % 2 === 0){
    const s = makeSpot(0, z, i%4===0?brassColor:cyanColor, 22);
    spots.push(s);
  }
}

// Floating dust particles
const particleGeo = new THREE.BufferGeometry();
const PCOUNT = 260;
const positions = new Float32Array(PCOUNT*3);
for(let i=0;i<PCOUNT;i++){
  positions[i*3] = (Math.random()-0.5) * CORRIDOR_WIDTH;
  positions[i*3+1] = Math.random() * 6.8;
  positions[i*3+2] = 6 - Math.random() * CORRIDOR_LENGTH;
}
particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particleMat = new THREE.PointsMaterial({ color:0xe8c874, size:0.02, transparent:true, opacity:0.5 });
const particles = new THREE.Points(particleGeo, particleMat);
scene.add(particles);

/* ---------- Canvas-texture "plaques" hung on the walls ---------- */
function makeArtTexture({ title, sub, accent }){
  const c = document.createElement('canvas');
  c.width = 512; c.height = 640;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#111116';
  ctx.fillRect(0,0,c.width,c.height);
  const grad = ctx.createLinearGradient(0,0,c.width,c.height);
  grad.addColorStop(0, accent);
  grad.addColorStop(1, '#111116');
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = grad;
  ctx.fillRect(30,30,c.width-60,c.height-160);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#c8a24d';
  ctx.lineWidth = 6;
  ctx.strokeRect(15,15,c.width-30,c.height-30);
  ctx.fillStyle = '#ece7da';
  ctx.font = '600 34px Georgia';
  wrapText(ctx, title, 40, c.height-100, c.width-80, 38);
  ctx.fillStyle = '#8b8a94';
  ctx.font = '20px monospace';
  ctx.fillText(sub, 40, c.height-40);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function wrapText(ctx, text, x, y, maxWidth, lineHeight){
  const words = text.split(' ');
  let line = '', lines = [];
  for(const w of words){
    const test = line + w + ' ';
    if(ctx.measureText(test).width > maxWidth && line){ lines.push(line); line = w + ' '; }
    else line = test;
  }
  lines.push(line);
  const startY = y - (lines.length-1)*lineHeight;
  lines.forEach((l,i)=> ctx.fillText(l.trim(), x, startY + i*lineHeight));
}

const ART_ACCENTS = ['#c8a24d','#5fe1d9','#8a6dd6','#c8a24d'];
PROJECTS.forEach((p, i)=>{
  const tex = makeArtTexture({ title:p.title, sub:p.medium, accent: ART_ACCENTS[i % ART_ACCENTS.length] });
  const mat = new THREE.MeshStandardMaterial({ map:tex, roughness:0.5, metalness:0.1 });
  const frame = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.25), mat);
  const side = i % 2 === 0 ? -1 : 1;
  frame.position.set(side * (CORRIDOR_WIDTH/2 - 0.06), 3.8, -78 - i*8);
  frame.rotation.y = side > 0 ? -Math.PI/2 : Math.PI/2;
  scene.add(frame);
});

// Experience plaques on the walls (Hall 2, roughly z -35..-55)
[{title:'ProwessIQ', sub:'Oracle APEX Developer Intern Â· 2024-25', z:-40, side:-1},
 {title:'SRF Limited', sub:'Senior Executive - COS Â· 2025-Present', z:-48, side:1}]
 .forEach(e=>{
    const tex = makeArtTexture({ title:e.title, sub:e.sub, accent:'#5fe1d9' });
    const mat = new THREE.MeshStandardMaterial({ map:tex, roughness:0.5 });
    const frame = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.75), mat);
    frame.position.set(e.side * (CORRIDOR_WIDTH/2 - 0.06), 3.6, e.z);
    frame.rotation.y = e.side > 0 ? -Math.PI/2 : Math.PI/2;
    scene.add(frame);
 });

/* ---------- Signature element: suspended nameplate + rotating gems ---------- */
const nameTex = makeArtTexture({ title:'Harini Devi', sub:'Full-Stack Â· Oracle APEX', accent:'#c8a24d' });
const nameMat = new THREE.MeshStandardMaterial({ map:nameTex, roughness:0.4, metalness:0.2, transparent:true });
const namePlate = new THREE.Mesh(new THREE.PlaneGeometry(1.8,2.25), nameMat);
namePlate.position.set(0, 3.6, -2);
namePlate.visible = false; // kept subtle behind glass overlay, avoid duplicating hero text
scene.add(namePlate);

const gemGeo = new THREE.IcosahedronGeometry(0.45, 0);
const gemMat = new THREE.MeshStandardMaterial({ color:brassColor, roughness:0.2, metalness:0.7, emissive:0x241a06, emissiveIntensity:0.5 });
const gem = new THREE.Mesh(gemGeo, gemMat);
gem.position.set(2.2, 2.4, -20);
scene.add(gem);

// Skills constellation (Hall 3, z ~ -55..-75)
const constellation = new THREE.Group();
SKILLS.forEach((s,i)=>{
  const angle = (i / SKILLS.length) * Math.PI * 2;
  const r = 1.6;
  const node = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.16, 0),
    new THREE.MeshStandardMaterial({ color: i%2===0?brassColor:cyanColor, emissive: i%2===0?0x241a06:0x0a2e2c, emissiveIntensity:0.6, roughness:0.3, metalness:0.5 })
  );
  node.position.set(Math.cos(angle)*r, Math.sin(angle)*r, 0);
  constellation.add(node);
});
constellation.position.set(0, 3.6, -64);
scene.add(constellation);

// End-of-corridor glow (Contact hall)
const endGlow = new THREE.PointLight(cyanColor, 30, 14, 2);
endGlow.position.set(0, 3, -122);
scene.add(endGlow);

/* ---------- Camera path ---------- */
// waypoints roughly aligned with hall centers (z decreasing as we progress)
const WAYPOINTS = [
  { z: 6,    y: 3.4, look: 0  },   // Hall 0
  { z: -14,  y: 3.4, look: 1  },   // Hall 1
  { z: -42,  y: 3.3, look: 2  },   // Hall 2
  { z: -64,  y: 3.5, look: 3  },   // Hall 3
  { z: -90,  y: 3.4, look: 4  },   // Hall 4
  { z: -118, y: 3.2, look: 5  },   // Hall 5
];

let targetCamZ = WAYPOINTS[0].z;
let targetCamY = WAYPOINTS[0].y;
let mouseX = 0, mouseY = 0;
window.addEventListener('mousemove', (e)=>{
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

function updateCameraTarget(){
  const p = progress; // 0..5 continuous
  const i = Math.floor(p);
  const f = p - i;
  const a = WAYPOINTS[Math.min(i, WAYPOINTS.length-1)];
  const b = WAYPOINTS[Math.min(i+1, WAYPOINTS.length-1)];
  targetCamZ = THREE.MathUtils.lerp(a.z, b.z, f);
  targetCamY = THREE.MathUtils.lerp(a.y, b.y, f);
}

function onResize(){
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', onResize);

/* ---------- Render loop ---------- */
const clock = new THREE.Clock();
function animate(){
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  updateCameraTarget();
  camera.position.z += (targetCamZ - camera.position.z) * 0.06;
  camera.position.y += (targetCamY + mouseY*0.15 - camera.position.y) * 0.06;
  camera.position.x += (mouseX*0.35 - camera.position.x) * 0.05;
  camera.lookAt(camera.position.x*0.3, camera.position.y - mouseY*0.1, camera.position.z - 12);

  particles.rotation.y = t * 0.01;
  gem.rotation.x = t * 0.6;
  gem.rotation.y = t * 0.8;
  constellation.rotation.y = t * 0.15;
  spots.forEach((s,i)=>{ s.intensity = 20 + Math.sin(t*1.4 + i)*4; });

  renderer.render(scene, camera);
}
animate();

/* =========================================================
   INIT
========================================================= */
updateOverlay();
window.addEventListener('load', ()=>{
  setTimeout(()=>document.getElementById('loading-screen').classList.add('hide'), 600);
});
// Fallback in case 'load' already fired
setTimeout(()=>document.getElementById('loading-screen').classList.add('hide'), 2500);
