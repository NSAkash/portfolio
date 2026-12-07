// 3D "orbit": ring of work cards -> scroll dive -> curved gallery wall with Akash on a glowing disc.
// Loaded only on wide screens with a fine pointer, WebGL and no reduced-motion preference.
import * as THREE from 'three';

const C = { night: '#0F1D22', depth: '#17303A', signal: '#43D89B', lamp: '#F0B44C', paper: '#E6EEEC', mist: '#8DA5A2' };
const kindLabel = { client: 'Client', own: 'My brand', site: 'Website', concept: 'Concept' };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

function loadImg(src) {
  return new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
}
function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function wrap(g, text, x, y, maxW, lh, maxLines) {
  const words = text.split(' '); let line = '', lines = 0;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (g.measureText(test).width > maxW && line) { g.fillText(line, x, y); y += lh; line = w; if (++lines >= maxLines - 1) break; }
    else line = test;
  }
  if (line) g.fillText(line, x, y);
}

function cardTexture(p, img) {
  const W = 768, H = 480, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  roundRect(g, 0, 0, W, H, 30); g.save(); g.clip();
  g.fillStyle = C.depth; g.fillRect(0, 0, W, H);
  if (img) {
    const s = Math.max(W / img.width, H / img.height);
    g.globalAlpha = 0.9; g.drawImage(img, (W - img.width * s) / 2, 0, img.width * s, img.height * s); g.globalAlpha = 1;
    const grad = g.createLinearGradient(0, H * 0.15, 0, H); grad.addColorStop(0, 'rgba(15,29,34,0.05)'); grad.addColorStop(0.55, 'rgba(15,29,34,0.88)'); grad.addColorStop(1, 'rgba(15,29,34,0.98)');
    g.fillStyle = grad; g.fillRect(0, 0, W, H);
  } else {
    g.strokeStyle = 'rgba(141,165,162,0.10)'; g.lineWidth = 1;
    for (let x = 48; x < W; x += 48) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  }
  // kind chip
  g.font = '500 24px "IBM Plex Sans"'; const label = kindLabel[p.kind]; const lw = g.measureText(label).width + 36;
  roundRect(g, 36, 34, lw, 44, 22); g.fillStyle = 'rgba(15,29,34,0.75)'; g.fill();
  g.strokeStyle = p.kind === 'client' ? C.lamp : 'rgba(141,165,162,0.5)'; g.lineWidth = 2; g.stroke();
  g.fillStyle = p.kind === 'client' ? C.lamp : C.mist; g.fillText(label, 54, 64);
  // metric + title
  g.fillStyle = C.signal; g.font = '600 96px "Space Grotesk Variable"'; g.fillText(p.metric, 36, H - 150);
  g.fillStyle = C.paper; g.font = '600 34px "Space Grotesk Variable"'; wrap(g, p.title, 36, H - 92, W - 72, 40, 2);
  g.restore();
  g.strokeStyle = 'rgba(67,216,155,0.55)'; g.lineWidth = 3; roundRect(g, 1.5, 1.5, W - 3, H - 3, 29); g.stroke();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function portraitTexture(img) {
  const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d');
  const glow = g.createRadialGradient(S / 2, S / 2, S * 0.3, S / 2, S / 2, S / 2); glow.addColorStop(0, 'rgba(240,180,76,0.55)'); glow.addColorStop(1, 'rgba(240,180,76,0)');
  g.fillStyle = glow; g.fillRect(0, 0, S, S);
  g.save(); g.beginPath(); g.arc(S / 2, S / 2, S * 0.36, 0, Math.PI * 2); g.clip();
  if (img) g.drawImage(img, S / 2 - S * 0.36, S / 2 - S * 0.36, S * 0.72, S * 0.72); g.restore();
  g.strokeStyle = C.lamp; g.lineWidth = 6; g.beginPath(); g.arc(S / 2, S / 2, S * 0.37, 0, Math.PI * 2); g.stroke();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function discTexture() {
  const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d');
  const r = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  r.addColorStop(0, 'rgba(67,216,155,0.85)'); r.addColorStop(0.35, 'rgba(67,216,155,0.35)'); r.addColorStop(1, 'rgba(67,216,155,0)');
  g.fillStyle = r; g.fillRect(0, 0, S, S);
  return new THREE.CanvasTexture(cv);
}

export async function startOrbit({ projects, openCase }) {
  const stage = document.getElementById('stage');
  const canvas = document.getElementById('orbit');
  const hero = document.getElementById('orbitHero');
  const hint = document.getElementById('orbitHint');
  const galleryHint = document.getElementById('galleryHint');

  await Promise.all([document.fonts.load('600 96px "Space Grotesk Variable"'), document.fonts.load('500 24px "IBM Plex Sans"')]);
  const [portrait, ...imgs] = await Promise.all([loadImg('/img/akash.jpg'), ...projects.map((p) => (p.images ? loadImg(p.images[0].src) : null))]);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(C.night);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(C.night, 12.5, 19);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);

  // ----- cards -----
  const textures = projects.map((p, i) => cardTexture(p, imgs[i]));
  const geo = new THREE.PlaneGeometry(2.4, 1.5);
  const rings = [{ z: 0, n: 12, off: 0, dir: 1 }, { z: -2.8, n: 12, off: Math.PI / 12, dir: -1 }, { z: -5.6, n: 12, off: 0, dir: 1 }];
  const R = 4.0, WALL = { r: 11, cx: 0, cz: -7.5, step: 0.235, rows: [{ y: 2.0, n: 4 }, { y: 0.3, n: 3 }], scale: 1 };
  const n = projects.length;
  const cards = [];
  const dummy = new THREE.Object3D();
  let k = 0;
  rings.forEach((ring, ri) => {
    for (let i = 0; i < ring.n; i++, k++) {
      const pi = k % projects.length;
      const mat = new THREE.MeshBasicMaterial({ map: textures[pi], transparent: true, side: THREE.DoubleSide, depthWrite: true });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData = { project: projects[pi].id, ring: ri, base: ring.off + (i / ring.n) * Math.PI * 2, wall: null };
      if (k < n) { // each project once: 4 on top, the rest below
        const row = k < WALL.rows[0].n ? 0 : 1, idx = row ? k - WALL.rows[0].n : k, cnt = row ? n - WALL.rows[0].n : WALL.rows[0].n;
        const phi = (idx - (cnt - 1) / 2) * WALL.step, y = WALL.rows[row].y;
        const pos = new THREE.Vector3(WALL.cx + WALL.r * Math.sin(phi), y, WALL.cz - WALL.r * Math.cos(phi));
        dummy.position.copy(pos); dummy.lookAt(WALL.cx, y, WALL.cz);
        mesh.userData.wall = { pos, quat: dummy.quaternion.clone() };
      }
      scene.add(mesh); cards.push(mesh);
    }
  });

  // ----- portrait, disc, particles -----
  const spriteMat = new THREE.SpriteMaterial({ map: portraitTexture(portrait), transparent: true, opacity: 0, depthWrite: false });
  const sprite = new THREE.Sprite(spriteMat); sprite.scale.set(2.3, 2.3, 1); sprite.position.set(0, -1.45, -13); scene.add(sprite);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(4.2, 64), new THREE.MeshBasicMaterial({ map: discTexture(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  disc.rotation.x = -Math.PI / 2; disc.position.set(0, -2.6, -13); scene.add(disc);
  const N = 700, pts = new Float32Array(N * 3), speed = new Float32Array(N);
  for (let i = 0; i < N; i++) { const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 4.2; pts[i * 3] = Math.cos(a) * r; pts[i * 3 + 1] = -2.3 + Math.random() * 2.6; pts[i * 3 + 2] = -13 + Math.sin(a) * r; speed[i] = 0.1 + Math.random() * 0.35; }
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  const pMat = new THREE.PointsMaterial({ color: C.signal, size: 0.018, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  scene.add(new THREE.Points(pGeo, pMat));

  // ----- state -----
  let progress = 0, mouseX = 0, mouseY = 0, running = false, hovered = null, last = performance.now(), spin = 0;
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(-9, -9);
  const tmpQ = new THREE.Quaternion(), qz = new THREE.Quaternion(), qx = new THREE.Quaternion(), zAxis = new THREE.Vector3(0, 0, 1), xAxis = new THREE.Vector3(1, 0, 0);
  const ringPos = new THREE.Vector3();

  function readScroll() {
    const r = stage.getBoundingClientRect();
    progress = clamp(-r.top / (r.height - window.innerHeight));
  }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; spin += dt * 0.07;
    const p = progress;
    const dive = smooth(0, 0.55, p), toWall = smooth(0.4, 0.8, p), show = smooth(0.5, 0.75, p);

    camera.position.set(mouseX * 0.35, lerp(0, 0.35, dive) + mouseY * -0.2, lerp(11.5, -7.5, dive));
    camera.lookAt(mouseX * 0.15, lerp(0, -0.1, dive), camera.position.z - 10);

    for (const m of cards) {
      const u = m.userData, ring = rings[u.ring];
      const a = u.base + spin * ring.dir;
      ringPos.set(R * Math.cos(a), R * Math.sin(a), ring.z);
      qz.setFromAxisAngle(zAxis, a - Math.PI / 2); qx.setFromAxisAngle(xAxis, 0.5); tmpQ.copy(qz).multiply(qx);
      if (u.wall) {
        m.position.lerpVectors(ringPos, u.wall.pos, toWall);
        m.quaternion.slerpQuaternions(tmpQ, u.wall.quat, toWall);
        m.material.opacity = 1;
      } else {
        m.position.copy(ringPos); m.quaternion.copy(tmpQ);
        m.material.opacity = 1 - toWall;
      }
      const target = (u.wall ? lerp(1, WALL.scale, toWall) : 1) * (m === hovered ? 1.07 : 1);
      m.scale.setScalar(lerp(m.scale.x, target, 0.2));
      m.visible = m.material.opacity > 0.01;
    }

    spriteMat.opacity = show; disc.material.opacity = show * 0.9; pMat.opacity = show * 0.8;
    const arr = pGeo.attributes.position.array;
    for (let i = 0; i < N; i++) { arr[i * 3 + 1] += speed[i] * dt; if (arr[i * 3 + 1] > 0.4) arr[i * 3 + 1] = -2.3; }
    pGeo.attributes.position.needsUpdate = true;
    sprite.position.y = -1.45 + Math.sin(now / 1400) * 0.06;

    hero.style.opacity = 1 - smooth(0.02, 0.12, p);
    hint.style.opacity = 1 - smooth(0.02, 0.1, p);
    galleryHint.style.opacity = smooth(0.78, 0.88, p);

    // hover picking
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(cards.filter((c) => c.visible && c.material.opacity > 0.6), false)[0];
    hovered = hit ? hit.object : null;
    canvas.style.cursor = hovered ? 'pointer' : 'default';

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  // ----- events -----
  window.addEventListener('scroll', readScroll, { passive: true });
  window.addEventListener('resize', () => { resize(); readScroll(); });
  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    mouseX = ndc.x; mouseY = ndc.y;
  });
  canvas.addEventListener('pointerleave', () => { ndc.set(-9, -9); hovered = null; });
  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    const at = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(at, camera);
    const hit = ray.intersectObjects(cards.filter((c) => c.visible && c.material.opacity > 0.6), false)[0];
    if (hit) openCase(hit.object.userData.project);
  });

  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    else if (!e.isIntersecting) running = false;
  }).observe(stage);

  // reveal only once everything is ready
  stage.hidden = false;
  document.body.classList.add('has-orbit');
  resize(); readScroll();
}
