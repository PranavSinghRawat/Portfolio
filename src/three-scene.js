import * as THREE from 'three';

/**
 * Three.js 3D Tech Stack Scene Module
 */
export function initThreeScene() {
    const container = document.getElementById('canvas-container');
    if (!container) return null;

    // Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080808, 0.08);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x080808, 0);
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffffff, 1.5, 50);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x888888, 1, 30);
    pointLight2.position.set(-5, -5, 2);
    scene.add(pointLight2);

    // Central Group
    const techStackGroup = new THREE.Group();
    scene.add(techStackGroup);

    // Helper to create texture labels
    function createTextSprite(text) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 256;
        canvas.height = 64;

        // Transparent background
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw text
        ctx.fillStyle = '#ffffff';
        ctx.font = 'Bold 28px Space Grotesk';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);

        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
        const sprite = new THREE.Sprite(material);
        sprite.scale.set(3, 0.75, 1);
        return sprite;
    }

    // --- CREATE 3D OBJECT NODES FOR THE TECH STACK ---

    // Node 0: Core Stack (Central Wireframe Sphere)
    const coreGeometry = new THREE.SphereGeometry(1.5, 16, 16);
    const coreMaterial = new THREE.MeshPhongMaterial({
        color: 0x444444,
        wireframe: true,
        transparent: true,
        opacity: 0.4
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    techStackGroup.add(coreMesh);

    const coreLabel = createTextSprite('WEBGPU & GL');
    coreLabel.position.set(0, 2, 0);
    coreMesh.add(coreLabel);

    // Node 1: Next.js Node (Torus Orbit)
    const nextGroup = new THREE.Group();
    nextGroup.position.set(4, 2, -3);
    techStackGroup.add(nextGroup);

    const nextGeometry = new THREE.TorusGeometry(0.8, 0.15, 8, 32);
    const nextMaterial = new THREE.MeshPhongMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.6
    });
    const nextMesh = new THREE.Mesh(nextGeometry, nextMaterial);
    nextGroup.add(nextMesh);

    const nextLabel = createTextSprite('NEXT.JS 16');
    nextLabel.position.set(0, 1.3, 0);
    nextGroup.add(nextLabel);

    // Node 2: Python / AI Node (Glowing Octahedron)
    const pythonGroup = new THREE.Group();
    pythonGroup.position.set(-4.5, -1, -4);
    techStackGroup.add(pythonGroup);

    const pythonGeometry = new THREE.OctahedronGeometry(0.8, 0);
    const pythonMaterial = new THREE.MeshPhongMaterial({
        color: 0x888888,
        flatShading: true,
        wireframe: true,
        transparent: true,
        opacity: 0.7
    });
    const pythonMesh = new THREE.Mesh(pythonGeometry, pythonMaterial);
    pythonGroup.add(pythonMesh);

    const pythonLabel = createTextSprite('REACT 19');
    pythonLabel.position.set(0, 1.3, 0);
    pythonGroup.add(pythonLabel);

    // Node 3: Three.js / WebGL Node (Torus Knot)
    const threeGroup = new THREE.Group();
    threeGroup.position.set(2, -3, -2);
    techStackGroup.add(threeGroup);

    const threeGeometry = new THREE.TorusKnotGeometry(0.55, 0.15, 64, 8, 2, 3);
    const threeMaterial = new THREE.MeshPhongMaterial({
        color: 0xcccccc,
        wireframe: true,
        transparent: true,
        opacity: 0.8
    });
    const threeMesh = new THREE.Mesh(threeGeometry, threeMaterial);
    threeGroup.add(threeMesh);

    const threeLabel = createTextSprite('FLUTTER & DART');
    threeLabel.position.set(0, 1.2, 0);
    threeGroup.add(threeLabel);


    // --- CREATE FLOATING BACKGROUND POINT PARTICLES ---
    const particlesCount = 250;
    const positions = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
        // Distribute particles in a large box
        positions[i] = (Math.random() - 0.5) * 25;     // X
        positions[i + 1] = (Math.random() - 0.5) * 20; // Y
        positions[i + 2] = (Math.random() - 0.5) * 15; // Z
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Small square particles
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.04,
        color: 0xffffff,
        transparent: true,
        opacity: 0.4,
        sizeAttenuation: true
    });

    const particleSystem = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particleSystem);


    // --- DYNAMIC STATE FOR GSAP SCROLLTRIGGER TO ANIMATE ---
    // GSAP will animate these properties, and our render loop will copy them to the camera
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
        // Normalize coordinates: -0.5 to 0.5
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

        // 1. Rotate individual meshes slowly
        coreMesh.rotation.y = elapsedTime * 0.15;
        coreMesh.rotation.x = elapsedTime * 0.08;

        nextMesh.rotation.y = -elapsedTime * 0.25;
        nextMesh.rotation.x = elapsedTime * 0.15;

        pythonMesh.rotation.y = elapsedTime * 0.2;
        pythonMesh.rotation.z = elapsedTime * 0.1;

        threeMesh.rotation.y = -elapsedTime * 0.3;
        threeMesh.rotation.x = elapsedTime * 0.2;

        // 2. Auto rotate background particles & the techStackGroup slightly
        particleSystem.rotation.y = elapsedTime * 0.02;
        techStackGroup.rotation.y += (animState.autoRotateSpeed - techStackGroup.rotation.y) * 0.05;

        // 3. Smoothly interpolate mouse coordinates for parallax
        mouseX += (targetMouseX - mouseX) * 0.08;
        mouseY += (targetMouseY - mouseY) * 0.08;

        // 4. Update camera position using animated animState combined with mouse parallax
        camera.position.x = animState.cameraX + mouseX * 2.0;
        camera.position.y = animState.cameraY - mouseY * 2.0;
        camera.position.z = animState.cameraZ;

        // 5. Build target lookAt coordinates and apply to camera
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

    // Return animState and node positions so that main.js can access them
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
