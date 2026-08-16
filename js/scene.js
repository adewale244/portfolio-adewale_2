// ===== Monde 3D traversé au scroll — "Codex Stellaire" =====
// La caméra avance dans une scène 3D le long d'un chemin (une "étape" par chapitre).
// Le contenu HTML reste par-dessus, dans des panneaux "verre" lisibles, pendant que
// la scène défile en fond.

(function () {
  const canvas = document.getElementById('world-canvas');
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsWebGL = (() => {
    try {
      const test = document.createElement('canvas');
      return !!(window.WebGLRenderingContext &&
        (test.getContext('webgl') || test.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  })();

  // Filet de sécurité : pas de WebGL / mouvement réduit -> pas de 3D, mais le site
  // reste 100% utilisable (fond dégradé statique défini en CSS via .no-3d).
  if (!supportsWebGL || prefersReducedMotion || typeof THREE === 'undefined') {
    document.body.classList.add('no-3d');
    canvas.style.display = 'none';
    return;
  }

  // ---- Niveau de qualité adaptatif (sécurité perf mobile / PC modeste) ----
  const isSmallScreen = window.innerWidth < 768;
  const isLowPower = (navigator.hardwareConcurrency || 4) <= 4;
  const LOW_QUALITY = isSmallScreen || isLowPower;

  const PALETTE = { ember: 0xf2635a, mystic: 0x8b7cf0, aurora: 0x5eead4 };

  // ---- Renderer / Scène / Caméra ----
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !LOW_QUALITY });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, LOW_QUALITY ? 1.3 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (THREE.ACESFilmicToneMapping) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
  }
  if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0a12, 0.042);

  const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 200);

  // ---- Lumières ----
  scene.add(new THREE.AmbientLight(0x6b6478, 0.55));
  const emberLight = new THREE.PointLight(PALETTE.ember, 5, 40);
  emberLight.position.set(4, 2, 5);
  scene.add(emberLight);
  const mysticLight = new THREE.PointLight(PALETTE.mystic, 5, 45);
  mysticLight.position.set(-5, -1, -22);
  scene.add(mysticLight);
  const auroraLight = new THREE.PointLight(PALETTE.aurora, 4, 40);
  auroraLight.position.set(3, 2, -46);
  scene.add(auroraLight);
  const finalLight = new THREE.PointLight(PALETTE.mystic, 5, 40);
  finalLight.position.set(0, 0, -78);
  scene.add(finalLight);

  // ---- Poussière d'étoiles ambiante ----
  const starCount = LOW_QUALITY ? 350 : 1000;
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 60;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 35;
    starPos[i * 3 + 2] = Math.random() * -95 + 10;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
    color: 0xEEEBF2, size: 0.055, transparent: true, opacity: 0.55
  }));
  scene.add(stars);

  // Petit halo "bloom" fait main : sphères translucides superposées, sans pipeline de post-traitement
  function glowSprite(color, scale, opacity) {
    const g = new THREE.Mesh(
      new THREE.SphereGeometry(scale, 12, 12),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
    );
    return g;
  }

  // ---- CHAPITRE 00 : le noyau (prologue) — cristal organique + halo ----
  const coreGroup = new THREE.Group();
  const coreGeo = new THREE.IcosahedronGeometry(1.5, LOW_QUALITY ? 1 : 3);
  // Déplacement léger des sommets pour un effet cristal irrégulier, plus organique qu'un solide parfait
  const posAttr = coreGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(posAttr, i);
    const n = 1 + (Math.sin(v.x * 3) + Math.sin(v.y * 3) + Math.sin(v.z * 3)) * 0.045;
    v.multiplyScalar(n);
    posAttr.setXYZ(i, v.x, v.y, v.z);
  }
  coreGeo.computeVertexNormals();
  const core = new THREE.Mesh(coreGeo, new THREE.MeshStandardMaterial({
    color: 0x14121E, emissive: PALETTE.ember, emissiveIntensity: 0.55, metalness: 0.5, roughness: 0.25
  }));
  coreGroup.add(core);
  const coreWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.85, 1),
    new THREE.MeshBasicMaterial({ color: PALETTE.mystic, wireframe: true, transparent: true, opacity: 0.3 })
  );
  coreGroup.add(coreWire);
  coreGroup.add(glowSprite(PALETTE.ember, 2.4, 0.06));
  coreGroup.add(glowSprite(PALETTE.mystic, 3.2, 0.04));
  scene.add(coreGroup);

  // ---- CHAPITRE 01 : anneaux orbitaux fins (profil) ----
  const profilGroup = new THREE.Group();
  profilGroup.position.set(5, 1, -12);
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.9 + i * 0.55, 0.015, 8, 48),
      new THREE.MeshBasicMaterial({
        color: [PALETTE.ember, PALETTE.mystic, PALETTE.aurora][i % 3],
        transparent: true, opacity: 0.55
      })
    );
    ring.rotation.x = Math.random() * Math.PI;
    ring.rotation.y = Math.random() * Math.PI;
    profilGroup.add(ring);
  }
  profilGroup.add(glowSprite(PALETTE.mystic, 1.6, 0.05));
  scene.add(profilGroup);

  // ---- CHAPITRE 02 : hélice lumineuse de compétences (générée depuis le CV) ----
  const skillsGroup = new THREE.Group();
  skillsGroup.position.set(0, 0, -26);
  const skillSpheres = [];
  let sIndex = 0;
  const allSkills = [];
  (window.SKILL_CATEGORIES || []).forEach(cat => cat.skills.forEach(s => allSkills.push(s)));
  const skillTotal = allSkills.length || 1;
  allSkills.forEach(s => {
    const r = 0.12 + (s.level / 100) * 0.22;
    const angle = (sIndex / skillTotal) * Math.PI * 5;
    const radius = 3.4;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = (sIndex / skillTotal) * 6 - 3;
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(r, 14, 14),
      new THREE.MeshStandardMaterial({
        color: 0x14121E,
        emissive: sIndex % 2 === 0 ? PALETTE.mystic : PALETTE.aurora,
        emissiveIntensity: 0.7, metalness: 0.4, roughness: 0.3
      })
    );
    sphere.position.set(x, y, z);
    skillSpheres.push(sphere);
    skillsGroup.add(sphere);
    sIndex++;
  });
  // Ruban lumineux qui relie l'hélice
  if (skillSpheres.length > 1) {
    const helixPts = skillSpheres.map(s => s.position.clone());
    const helixCurve = new THREE.CatmullRomCurve3(helixPts);
    const helixTube = new THREE.Mesh(
      new THREE.TubeGeometry(helixCurve, 100, 0.018, 6, false),
      new THREE.MeshBasicMaterial({ color: PALETTE.mystic, transparent: true, opacity: 0.35 })
    );
    skillsGroup.add(helixTube);
  }
  scene.add(skillsGroup);

  // ---- CHAPITRE 03 : éclats de cristal flottants (un par projet du CV) ----
  const questsGroup = new THREE.Group();
  questsGroup.position.set(0, 0, -48);
  const questCount = (window.QUESTS || []).length || 5;
  const shardGeos = [
    () => new THREE.IcosahedronGeometry(1, 0),
    () => new THREE.OctahedronGeometry(1.1, 0),
    () => new THREE.DodecahedronGeometry(0.85, 0),
  ];
  for (let i = 0; i < questCount; i++) {
    const geoFn = shardGeos[i % shardGeos.length];
    const mono = new THREE.Mesh(geoFn(), new THREE.MeshStandardMaterial({
      color: 0x14121E,
      emissive: [PALETTE.ember, PALETTE.mystic, PALETTE.aurora][i % 3],
      emissiveIntensity: 0.5, metalness: 0.35, roughness: 0.4
    }));
    const angle = (i / questCount) * Math.PI * 2;
    mono.position.set(Math.cos(angle) * 4.8, Math.sin(angle) * 1.9, i * -2.2);
    mono.userData.floatOffset = Math.random() * Math.PI * 2;
    questsGroup.add(mono);
  }
  scene.add(questsGroup);

  // ---- CHAPITRE 04 : ruban du parcours (une étape par ligne du CV) ----
  const timelineGroup = new THREE.Group();
  timelineGroup.position.set(0, 0, -66);
  const tData = window.TIMELINE || [];
  const timelinePoints = [];
  tData.forEach((_, i) => {
    const a = i * 1.05;
    const p = new THREE.Vector3(Math.cos(a) * 2.3, i * 1.25 - 2, Math.sin(a) * 2.3 - i * 1.5);
    timelinePoints.push(p);
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 14, 14),
      new THREE.MeshStandardMaterial({ color: 0x14121E, emissive: PALETTE.ember, emissiveIntensity: 0.7 })
    );
    node.position.copy(p);
    timelineGroup.add(node);
  });
  if (timelinePoints.length > 1) {
    const curve = new THREE.CatmullRomCurve3(timelinePoints);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 70, 0.022, 6, false),
      new THREE.MeshBasicMaterial({ color: PALETTE.aurora, transparent: true, opacity: 0.5 })
    );
    timelineGroup.add(tube);
  }
  scene.add(timelineGroup);

  // ---- CHAPITRE 05 : balise finale (contact) — anneaux concentriques + particules convergentes ----
  const portalGroup = new THREE.Group();
  portalGroup.position.set(0, 0, -82);
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(2, 0.05, 16, 64),
    new THREE.MeshStandardMaterial({ color: 0x14121E, emissive: PALETTE.ember, emissiveIntensity: 0.8 })
  );
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.55, 0.035, 16, 64),
    new THREE.MeshStandardMaterial({ color: 0x14121E, emissive: PALETTE.mystic, emissiveIntensity: 0.8 })
  );
  const ring3 = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.025, 16, 64),
    new THREE.MeshStandardMaterial({ color: 0x14121E, emissive: PALETTE.aurora, emissiveIntensity: 0.8 })
  );
  ring2.rotation.x = Math.PI / 3;
  ring3.rotation.x = -Math.PI / 4;
  portalGroup.add(ring1, ring2, ring3);
  portalGroup.add(glowSprite(PALETTE.mystic, 2.6, 0.05));
  scene.add(portalGroup);

  // ---- Chemin de caméra : une station par chapitre ----
  const waypoints = [
    new THREE.Vector3(0, 0, 6),
    new THREE.Vector3(6, 1, -9),
    new THREE.Vector3(0, 0.5, -26),
    new THREE.Vector3(2, 0, -48),
    new THREE.Vector3(-1, 1, -66),
    new THREE.Vector3(0, 0, -80),
  ];
  const lookTargets = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(2, 0.5, -14),
    new THREE.Vector3(0, 0, -26),
    new THREE.Vector3(0, 0, -48),
    new THREE.Vector3(0, 0, -66),
    new THREE.Vector3(0, 0, -86),
  ];
  const camCurve = new THREE.CatmullRomCurve3(waypoints);
  const lookCurve = new THREE.CatmullRomCurve3(lookTargets);

  // ---- Progression pilotée par le scroll ----
  let targetProgress = 0;
  let progress = 0;
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    targetProgress = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // ---- Parallax souris léger (desktop uniquement) ----
  let mouseX = 0, mouseY = 0;
  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });
  }

  function handleResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', handleResize);

  // ---- Boucle d'animation ----
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.getElapsedTime();

    progress += (targetProgress - progress) * 0.07;
    const cp = Math.min(Math.max(progress, 0), 0.999);
    const camPos = camCurve.getPoint(cp).clone();
    camPos.x += mouseX * 0.4;
    camPos.y += -mouseY * 0.25;
    camera.position.copy(camPos);
    camera.lookAt(lookCurve.getPoint(cp));

    coreGroup.rotation.y += dt * 0.22;
    coreGroup.rotation.x += dt * 0.07;
    coreWire.rotation.y -= dt * 0.12;

    profilGroup.rotation.y += dt * 0.08;
    profilGroup.children.forEach((c, i) => { if (c.geometry && c.geometry.type === 'TorusGeometry') c.rotation.z += dt * (0.1 + i * 0.03); });

    skillsGroup.rotation.y += dt * 0.035;
    skillSpheres.forEach((s, i) => {
      s.position.y += Math.sin(t * 1.2 + i) * 0.0015;
      s.scale.setScalar(1 + Math.sin(t * 2 + i) * 0.05);
    });

    questsGroup.children.forEach((m, i) => {
      m.rotation.y += dt * (0.18 + i * 0.02);
      m.rotation.x += dt * 0.09;
      if (m.userData.floatOffset !== undefined) {
        m.position.y += Math.sin(t + m.userData.floatOffset) * 0.001;
      }
    });

    ring1.rotation.z += dt * 0.12;
    ring2.rotation.z -= dt * 0.16;
    ring3.rotation.z += dt * 0.2;

    stars.rotation.y += dt * 0.007;

    renderer.render(scene, camera);
  }
  animate();
})();
