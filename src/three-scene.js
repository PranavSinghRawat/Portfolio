import * as THREE from 'three';

/**
 * Three.js 3D Tech Stack Scene Module
 * Implements high-end 3D spinning glass discs containing pixel-perfect,
 * vector-drawn tech stack logos (Next.js, React, Flutter, WebGPU) using
 * MeshPhysicalMaterial for authentic frosted glass transmission and refraction.
 */
export function initThreeScene() {
  const container = document.getElementById('canvas-container');
  if (!container) return null;

  // Scene & Camera
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x030305, 0.08);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 8;

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x030305, 0);
  container.appendChild(renderer.domElement);

  // Lights (Enhanced specifically for glass refraction and clearcoat shininess)
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0xffffff, 2.0, 50);
  pointLight1.position.set(5, 5, 5);
  scene.add(pointLight1);

  // Colored light source overlays for premium glass reflections
  const violetLight = new THREE.PointLight(0x8b5cf6, 5.0, 30);
  violetLight.position.set(3, 4, 3);
  scene.add(violetLight);

  const cyanLight = new THREE.PointLight(0x0ea5e9, 5.0, 30);
  cyanLight.position.set(-3, -4, 3);
  scene.add(cyanLight);

  // Central Group
  const techStackGroup = new THREE.Group();
  scene.add(techStackGroup);

  // --- DYNAMIC LOGO VECTOR CANVAS GENERATORS ---

  // 1. Next.js Logo Canvas
  function getNextjsCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Background circle
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(256, 256, 240, 0, Math.PI * 2);
    ctx.fill();

    // Stylized "N"
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // Left vertical bar
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 36;
    ctx.beginPath();
    ctx.moveTo(180, 360);
    ctx.lineTo(180, 152);
    ctx.stroke();

    // Diagonal bar (with white-to-transparent gradient)
    const diagGrad = ctx.createLinearGradient(180, 152, 332, 360);
    diagGrad.addColorStop(0, '#ffffff');
    diagGrad.addColorStop(0.7, '#ffffff');
    diagGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.strokeStyle = diagGrad;
    ctx.beginPath();
    ctx.moveTo(180, 152);
    ctx.lineTo(332, 360);
    ctx.stroke();

    // Right vertical bar (fading up)
    const rightGrad = ctx.createLinearGradient(332, 360, 332, 152);
    rightGrad.addColorStop(0, '#ffffff');
    rightGrad.addColorStop(1, 'rgba(255, 255, 255, 0.1)');
    ctx.strokeStyle = rightGrad;
    ctx.beginPath();
    ctx.moveTo(332, 360);
    ctx.lineTo(332, 152);
    ctx.stroke();

    return canvas;
  }

  // 2. React Logo Canvas
  function getReactCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, 512, 512);

    ctx.strokeStyle = '#61dafb';
    ctx.lineWidth = 14;

    // Draw three intersecting ellipses
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.translate(256, 256);
      ctx.rotate((i * 60 * Math.PI) / 180);
      ctx.beginPath();
      ctx.ellipse(0, 0, 210, 76, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Central Nucleus Dot
    ctx.fillStyle = '#61dafb';
    ctx.beginPath();
    ctx.arc(256, 256, 24, 0, Math.PI * 2);
    ctx.fill();

    return canvas;
  }

  // 3. Flutter Logo Canvas
  function getFlutterCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, 512, 512);

    // Center coordinates
    ctx.translate(256, 256);

    // Top chevron (light blue)
    ctx.fillStyle = '#40c4ff';
    ctx.beginPath();
    ctx.moveTo(0, -140);
    ctx.lineTo(-110, -30);
    ctx.lineTo(-40, 40);
    ctx.lineTo(70, -70);
    ctx.closePath();
    ctx.fill();

    // Bottom-right chevrons
    ctx.fillStyle = '#0288d1'; // Medium Blue
    ctx.beginPath();
    ctx.moveTo(-40, 40);
    ctx.lineTo(70, 150);
    ctx.lineTo(0, 220);
    ctx.lineTo(-110, 110);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#01579b'; // Dark Blue overlay
    ctx.beginPath();
    ctx.moveTo(-40, 40);
    ctx.lineTo(70, 150);
    ctx.lineTo(20, 200);
    ctx.lineTo(-40, 140);
    ctx.closePath();
    ctx.fill();

    return canvas;
  }

  // 4. WebGPU Logo Canvas
  function getWebGPUCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, 512, 512);

    // Golden Shield border
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 18;
    
    // Transparent shield fill
    ctx.fillStyle = 'rgba(245, 158, 11, 0.08)';

    ctx.beginPath();
    ctx.moveTo(256, 90);
    ctx.lineTo(390, 150);
    ctx.lineTo(390, 310);
    ctx.quadraticCurveTo(390, 400, 256, 450);
    ctx.quadraticCurveTo(122, 400, 122, 310);
    ctx.lineTo(122, 150);
    ctx.closePath();
    ctx.stroke();
    ctx.fill();

    // Central GPU Processor Symbol
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(216, 216, 80, 80);

    // Connector pins
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 8;
    for (let i = 0; i < 3; i++) {
      const pinOffset = 226 + i * 24;
      // Horizontal pins (left/right)
      ctx.strokeRect(196, pinOffset, 20, 2);
      ctx.strokeRect(296, pinOffset, 20, 2);
      // Vertical pins (top/bottom)
      ctx.strokeRect(pinOffset, 196, 2, 20);
      ctx.strokeRect(pinOffset, 296, 2, 20);
    }

    return canvas;
  }

  // Helper to create small typography text sprite overlays above the nodes
  function createTextSprite(text) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 256;
    canvas.height = 64;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 22px Space Grotesk'; // Restrained font size
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);
    
    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(2.4, 0.6, 1);
    return sprite;
  }

  // --- GLASS COIN / DISC MESH BUILDER ---

  const discGeometry = new THREE.CylinderGeometry(1.0, 1.0, 0.08, 32);

  // Frosted Translucent Glass base material (utilizing physical shaders)
  const glassBaseMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    transmission: 0.85,  // Highly transmissive
    opacity: 0.9,
    roughness: 0.22,     // Frosted matte texture
    metalness: 0.05,
    ior: 1.52,           // Refraction index of glass
    thickness: 0.5,
    clearcoat: 1.0,      // Shiny glaze coat
    clearcoatRoughness: 0.1,
    depthWrite: false
  });

  function createTechDisc(logoCanvas) {
    const logoTexture = new THREE.CanvasTexture(logoCanvas);
    logoTexture.minFilter = THREE.LinearFilter;
    
    // Front face material displaying the vector canvas (physically refractive)
    const frontFaceMaterial = new THREE.MeshPhysicalMaterial({
      map: logoTexture,
      transparent: true,
      transmission: 0.65,
      opacity: 0.95,
      roughness: 0.15,
      metalness: 0.08,
      ior: 1.45,
      thickness: 0.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
      depthWrite: true
    });

    // Materials array: 0: cylinder side, 1: top cap (front face), 2: bottom cap (back face)
    const materials = [glassBaseMaterial, frontFaceMaterial, glassBaseMaterial];
    
    const discMesh = new THREE.Mesh(discGeometry, materials);
    
    // Cylinder is built vertically, rotate so the top cap faces the camera
    discMesh.rotation.x = Math.PI / 2;
    
    return discMesh;
  }

  // --- NODES CREATION & POSITIONING ---

  // Node 0: Central Core (WebGPU & GL Shield)
  const coreGroup = new THREE.Group();
  techStackGroup.add(coreGroup);
  
  const coreDisc = createTechDisc(getWebGPUCanvas());
  coreGroup.add(coreDisc);

  const coreLabel = createTextSprite('WEBGPU & GL');
  coreLabel.position.set(0, 1.6, 0);
  coreGroup.add(coreLabel);

  // Node 1: Next.js Node
  const nextGroup = new THREE.Group();
  nextGroup.position.set(4, 2, -3);
  techStackGroup.add(nextGroup);

  const nextDisc = createTechDisc(getNextjsCanvas());
  nextGroup.add(nextDisc);

  const nextLabel = createTextSprite('NEXT.JS 16');
  nextLabel.position.set(0, 1.6, 0);
  nextGroup.add(nextLabel);

  // Node 2: React Node
  const reactGroup = new THREE.Group();
  reactGroup.position.set(-4.5, -1, -4);
  techStackGroup.add(reactGroup);

  const reactDisc = createTechDisc(getReactCanvas());
  reactGroup.add(reactDisc);

  const reactLabel = createTextSprite('REACT 19');
  reactLabel.position.set(0, 1.6, 0);
  reactGroup.add(reactLabel);

  // Node 3: Flutter Node
  const flutterGroup = new THREE.Group();
  flutterGroup.position.set(2, -3, -2);
  techStackGroup.add(flutterGroup);

  const flutterDisc = createTechDisc(getFlutterCanvas());
  flutterGroup.add(flutterDisc);

  const flutterLabel = createTextSprite('FLUTTER');
  flutterLabel.position.set(0, 1.6, 0);
  flutterGroup.add(flutterLabel);


  // --- CREATE FLOATING BACKGROUND POINT PARTICLES ---
  const particlesCount = 200;
  const positions = new Float32Array(particlesCount * 3);
  
  for (let i = 0; i < particlesCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 25;
    positions[i + 1] = (Math.random() - 0.5) * 20;
    positions[i + 2] = (Math.random() - 0.5) * 15;
  }

  const particlesGeometry = new THREE.BufferGeometry();
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const particlesMaterial = new THREE.PointsMaterial({
    size: 0.03,
    color: 0x64748b,
    transparent: true,
    opacity: 0.2,
    sizeAttenuation: true
  });

  const particleSystem = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particleSystem);


  // --- DYNAMIC STATE FOR GSAP SCROLLTRIGGER TO ANIMATE ---
  const animState = {
    cameraX: 0,
    cameraY: 0,
    cameraZ: 7,
    lookAtX: 0,
    lookAtY: 0,
    lookAtZ: 0,
    autoRotateSpeed: 0.005
  };

  // Mouse Parallax values
  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;

  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / window.innerWidth) - 0.5;
    targetMouseY = (e.clientY / window.innerHeight) - 0.5;
  });

  // Handle Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Render Loop
  const clock = new THREE.Clock();
  
  function tick() {
    const elapsedTime = clock.getElapsedTime();

    // Rotate individual glass discs around their spinning axes Y (which is Z due to cylinder rotation)
    const spinSpeed = 0.3;
    coreDisc.rotation.y = elapsedTime * spinSpeed;
    nextDisc.rotation.y = -elapsedTime * spinSpeed;
    reactDisc.rotation.y = elapsedTime * spinSpeed;
    flutterDisc.rotation.y = -elapsedTime * spinSpeed;

    // Slowly pitch the disc groups slightly so recruiters see the 3D depth of the coins
    const wobbleSpeed = 0.4;
    const wobbleAngle = 0.12;
    coreDisc.rotation.x = Math.PI / 2 + Math.sin(elapsedTime * wobbleSpeed) * wobbleAngle;
    nextDisc.rotation.x = Math.PI / 2 + Math.cos(elapsedTime * wobbleSpeed) * wobbleAngle;
    reactDisc.rotation.x = Math.PI / 2 + Math.sin(elapsedTime * wobbleSpeed + 1) * wobbleAngle;
    flutterDisc.rotation.x = Math.PI / 2 + Math.cos(elapsedTime * wobbleSpeed + 1) * wobbleAngle;

    // Auto rotate background particles & the techStackGroup slightly
    particleSystem.rotation.y = elapsedTime * 0.01;
    techStackGroup.rotation.y += (animState.autoRotateSpeed - techStackGroup.rotation.y) * 0.05;

    // Smoothly interpolate mouse coordinates for a slower, cinematic camera glide
    mouseX += (targetMouseX - mouseX) * 0.04;
    mouseY += (targetMouseY - mouseY) * 0.04;

    // Update camera position using animated animState combined with mouse parallax
    camera.position.x = animState.cameraX + mouseX * 2.0;
    camera.position.y = animState.cameraY - mouseY * 2.0;
    camera.position.z = animState.cameraZ;

    // Build target lookAt coordinates and apply to camera
    const currentLookAt = new THREE.Vector3(
      animState.lookAtX + mouseX * 0.5,
      animState.lookAtY - mouseY * 0.5,
      animState.lookAtZ
    );
    camera.lookAt(currentLookAt);

    // Render frame
    renderer.render(scene, camera);

    requestAnimationFrame(tick);
  }

  // Start tick loop
  tick();

  return {
    animState,
    nodePositions: {
      core: { x: 0, y: 0, z: 0 },
      next: { x: 4, y: 2, z: -3 },
      python: { x: -4.5, y: -1, z: -4 },
      three: { x: 2, y: -3, z: -2 }
    }
  };
}
