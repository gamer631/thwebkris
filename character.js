(() => {
  const stage = document.getElementById('character-stage');
  if (!stage) return;
  const fallback = () => { stage.querySelector('.character-fallback').style.display = 'block'; };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const smooth = (current, target, amount) => current + (target - current) * amount;
  async function start() {
    try {
      const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js');
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
      camera.position.set(0, 1.55, 7.3);
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      renderer.domElement.setAttribute('aria-hidden', 'true');
      stage.appendChild(renderer.domElement);
      scene.add(new THREE.HemisphereLight(0xc9dcff, 0x172039, 2.0));
      const keyLight = new THREE.DirectionalLight(0xe5f2ff, 3.0);
      keyLight.position.set(-3, 5, 5); scene.add(keyLight);
      const rimLight = new THREE.PointLight(0xa8f36b, 16, 8, 2);
      rimLight.position.set(2, 2, 2); scene.add(rimLight);
      const fillLight = new THREE.PointLight(0x657cff, 12, 8, 2);
      fillLight.position.set(-2, 1, -2); scene.add(fillLight);
      const character = new THREE.Group(); scene.add(character);
      const mat = (color, roughness = 0.42, metalness = 0.12, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
      const shell = mat(0xdce7f5, 0.3, 0.28);
      const dark = mat(0x17243b, 0.32, 0.48);
      const lime = mat(0xa8f36b, 0.28, 0.22, { emissive: 0x315d18, emissiveIntensity: 0.65 });
      const glass = mat(0x101b31, 0.16, 0.55, { emissive: 0x172b4b, emissiveIntensity: 0.45 });
      const eyeMat = new THREE.MeshStandardMaterial({ color: 0xc8ff9f, emissive: 0x9cf56b, emissiveIntensity: 2.4, roughness: 0.18 });
      const sphere = (parent, material, position, scale, width = 32, height = 24) => { const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, width, height), material); mesh.position.set(...position); mesh.scale.set(...scale); parent.add(mesh); return mesh; };
      const box = (parent, material, position, size, radiusSegments = 2) => { const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material); mesh.position.set(...position); parent.add(mesh); return mesh; };
      const capsule = (parent, material, position, radius, length) => { const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 5, 12), material); mesh.position.set(...position); parent.add(mesh); return mesh; };
      // Compact rounded robot body and illuminated chest emblem.
      capsule(character, shell, [0, 1.12, 0], 0.43, 0.52);
      sphere(character, dark, [0, 1.2, 0.365], [0.245, 0.27, 0.095]);
      sphere(character, lime, [0, 1.22, 0.455], [0.075, 0.075, 0.025]);
      box(character, dark, [0, 0.73, 0], [0.42, 0.16, 0.34]);
      // Head pivot: pointer tracking rotates this independently from the body.
      const head = new THREE.Group(); head.position.set(0, 1.95, 0); character.add(head);
      sphere(head, shell, [0, 0.16, 0], [0.52, 0.48, 0.43], 40, 32);
      sphere(head, glass, [0, 0.12, 0.355], [0.39, 0.255, 0.105], 32, 24);
      sphere(head, eyeMat, [-0.145, 0.14, 0.45], [0.052, 0.075, 0.026]);
      sphere(head, eyeMat, [0.145, 0.14, 0.45], [0.052, 0.075, 0.026]);
      box(head, lime, [0, -0.015, 0.463], [0.105, 0.018, 0.018]);
      sphere(head, dark, [-0.52, 0.12, 0], [0.12, 0.17, 0.17]);
      sphere(head, dark, [0.52, 0.12, 0], [0.12, 0.17, 0.17]);
      sphere(head, lime, [0.52, 0.12, 0.01], [0.055, 0.075, 0.08]);
      capsule(head, dark, [0, 0.65, 0], 0.045, 0.18);
      sphere(head, lime, [0, 0.77, 0], [0.09, 0.09, 0.09]);
      // Shoulder pivots, articulated arms, hip joints and short boots.
      const arms = [];
      [-1, 1].forEach(side => {
        const arm = new THREE.Group(); arm.position.set(side * 0.48, 1.48, 0); character.add(arm);
        sphere(arm, dark, [0, 0, 0], [0.16, 0.17, 0.17]);
        capsule(arm, shell, [side * 0.045, -0.28, 0], 0.12, 0.34);
        sphere(arm, lime, [side * 0.07, -0.53, 0.015], [0.14, 0.14, 0.14]);
        arms.push({ arm, side });
      });
      const legs = [];
      [-1, 1].forEach(side => {
        const leg = new THREE.Group(); leg.position.set(side * 0.2, 0.68, 0); character.add(leg);
        capsule(leg, dark, [0, -0.2, 0], 0.13, 0.28);
        box(leg, shell, [0, -0.43, 0.1], [0.28, 0.16, 0.4]);
        legs.push({ leg, side });
      });
      // Soft floating shadow beneath the character.
      const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.85, 48), new THREE.MeshBasicMaterial({ color: 0x6478c8, transparent: true, opacity: 0.16, depthWrite: false }));
      shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.04; character.add(shadow);
      character.position.y = -0.35;
      const pointer = { x: 0, y: 0 }, target = { x: 0, y: 0 };
      const updatePointer = event => { const rect = stage.getBoundingClientRect(); target.x = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1); target.y = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1); };
      const resetPointer = () => { target.x = 0; target.y = 0; };
      if (finePointer && !reducedMotion) { stage.addEventListener('pointermove', updatePointer, { passive: true }); stage.addEventListener('pointerleave', resetPointer); }
      const resize = () => { const width = Math.max(1, stage.clientWidth); const height = Math.max(1, stage.clientHeight); renderer.setSize(width, height, false); camera.aspect = width / height; camera.position.z = width < 420 ? 8.2 : 7.3; camera.updateProjectionMatrix(); };
      const observer = new ResizeObserver(resize); observer.observe(stage); resize();
      const clock = new THREE.Clock();
      let frame = 0;
      const render = () => {
        frame = requestAnimationFrame(render);
        const t = clock.getElapsedTime();
        pointer.x = smooth(pointer.x, target.x, 0.075); pointer.y = smooth(pointer.y, target.y, 0.075);
        if (!reducedMotion) {
          character.position.y = -0.35 + Math.sin(t * 1.5) * 0.055;
          character.rotation.y = smooth(character.rotation.y, pointer.x * 0.38 + Math.sin(t * 0.45) * 0.045, 0.055);
          character.rotation.z = smooth(character.rotation.z, -pointer.x * 0.045, 0.055);
          head.rotation.y = smooth(head.rotation.y, pointer.x * 0.48, 0.09);
          head.rotation.x = smooth(head.rotation.x, -pointer.y * 0.25, 0.09);
          arms.forEach(({ arm, side }) => { arm.rotation.z = Math.sin(t * 1.7 + side) * 0.09 + side * -0.08; arm.rotation.x = Math.cos(t * 1.25 + side) * 0.07; });
          legs.forEach(({ leg, side }) => { leg.rotation.x = Math.sin(t * 1.7 + side * Math.PI) * 0.035; });
          rimLight.position.x = 1.8 + pointer.x * 1.7; rimLight.position.y = 2.2 - pointer.y * 1.3;
          fillLight.position.x = -2 + pointer.x * 0.6;
        }
        renderer.render(scene, camera);
      };
      render();
      document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(frame); else { clock.getDelta(); render(); } });
      window.addEventListener('pagehide', () => { cancelAnimationFrame(frame); observer.disconnect(); renderer.dispose(); }, { once: true });
    } catch (error) { console.warn('3D character could not initialize:', error); fallback(); }
  }
  start();
})();