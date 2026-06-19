/* ==========================================================================
   AQUAVELT - WebGL & Three.js 3D Graphics Suites (2026 Premium)
   ========================================================================== */

const ThreeScenes = {
  activeInstances: [], // Track renderers, animations, and listeners for clean memory disposal

  // Helper to create basic scene boilerplate
  createSceneBoilerplate(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return null;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Create Scene, Camera, and WebGL Renderer
    const scene = new THREE.Scene();
    
    // Transparent scene background to match light/dark theme overlays
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = ""; // Clear loader if present
    container.appendChild(renderer.domElement);

    // Add Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x10b981, 1.5, 15);
    pointLight.position.set(0, 0, 2);
    scene.add(pointLight);

    // Handle Resize using ResizeObserver
    const resizeHandler = new ResizeObserver(() => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      
      const aspect = w / h;
      camera.aspect = aspect;
      
      // Dynamically adjust Z position to prevent 3D model clipping on narrow viewports
      const baseZ = camera.userData.baseZ || camera.position.z;
      if (aspect < 1.2) {
        camera.position.z = baseZ * (1.2 / aspect);
      } else {
        camera.position.z = baseZ;
      }
      
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeHandler.observe(container);

    return { scene, camera, renderer, container, pointLight, resizeHandler };
  },

  // --------------------------------------------------------------------------
  // Scene 1: Hero 3D Water Tank with Droplet Particle Simulation
  // --------------------------------------------------------------------------
  initHeroScene(containerId) {
    const bp = this.createSceneBoilerplate(containerId);
    if (!bp) return;

    const { scene, camera, renderer, container, resizeHandler } = bp;
    camera.position.set(0, 0, 7);
    camera.userData.baseZ = 7;

    // Tank Group (For mouse-tilt control)
    const tankGroup = new THREE.Group();
    scene.add(tankGroup);

    // 1. Tank Glass Outer Shell
    const shellGeo = new THREE.CylinderGeometry(1.5, 1.5, 3.8, 32, 1, true);
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0x475569, // Neutral slate grey glass
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.2, // glass transparency
      side: THREE.DoubleSide
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    tankGroup.add(shellMesh);

    // 1b. Structural Wireframe Overlay (Glowing Emerald Green Cage)
    const wireframeGeo = new THREE.CylinderGeometry(1.505, 1.505, 3.8, 16, 6, true);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x10b981, // Glowing Emerald
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });
    const wireframeMesh = new THREE.Mesh(wireframeGeo, wireframeMat);
    tankGroup.add(wireframeMesh);

    // 2. Tank Cap and Base
    const capGeo = new THREE.CylinderGeometry(1.52, 1.52, 0.2, 32);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x334155, // Metallic slate gray cap
      roughness: 0.2,
      metalness: 0.8
    });
    
    const topCap = new THREE.Mesh(capGeo, capMat);
    topCap.position.y = 1.95;
    const bottomCap = new THREE.Mesh(capGeo, capMat);
    bottomCap.position.y = -1.95;
    
    tankGroup.add(topCap);
    tankGroup.add(bottomCap);

    // 2b. Cap Wireframe details (creates high-tech grid highlights)
    const capWireGeo = new THREE.CylinderGeometry(1.525, 1.525, 0.2, 16, 1);
    const capWireMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const topCapWire = new THREE.Mesh(capWireGeo, capWireMat);
    topCapWire.position.y = 1.95;
    const bottomCapWire = new THREE.Mesh(capWireGeo, capWireMat);
    bottomCapWire.position.y = -1.95;
    
    tankGroup.add(topCapWire);
    tankGroup.add(bottomCapWire);

    // 3. Inner Liquid Cylinder
    const waterGeo = new THREE.CylinderGeometry(1.45, 1.45, 2.6, 32);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9, // Glowing Aqua Blue
      roughness: 0.2,
      metalness: 0.5,
      transparent: true,
      opacity: 0.65
    });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.y = -0.5; // Filled to ~70% capacity
    tankGroup.add(waterMesh);

    // 4. Rising Droplets Particles
    const particleCount = 60;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speeds = [];

    for (let i = 0; i < particleCount; i++) {
      // Position within the tank cylinder radius
      const theta = Math.random() * Math.PI * 2;
      const r = Math.random() * 1.3;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = (Math.random() * 3.4) - 1.7; // Height bounds
      positions[i * 3 + 2] = Math.sin(theta) * r;
      
      speeds.push(0.01 + Math.random() * 0.02);
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.08,
      transparent: true,
      opacity: 0.8
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    tankGroup.add(particles);

    // Mouse Interaction
    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    container.addEventListener("mousemove", onMouseMove);

    // Animation Loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Rotate group gently
      tankGroup.rotation.y += 0.005;

      // Mouse interactive tilt
      tankGroup.rotation.x = THREE.MathUtils.lerp(tankGroup.rotation.x, mouseY * 0.4, 0.05);
      tankGroup.rotation.z = THREE.MathUtils.lerp(tankGroup.rotation.z, -mouseX * 0.4, 0.05);

      // Animate particles rising
      const posAttr = particles.geometry.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i);
        y += speeds[i];
        
        // Reset if float out of water level
        if (y > 0.8) {
          y = -1.7;
        }
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    // Registry for cleanup
    this.activeInstances.push({
      renderer,
      animId,
      resizeHandler,
      cleanup: () => {
        container.removeEventListener("mousemove", onMouseMove);
        shellGeo.dispose();
        shellMat.dispose();
        wireframeGeo.dispose();
        wireframeMat.dispose();
        capGeo.dispose();
        capMat.dispose();
        capWireGeo.dispose();
        capWireMat.dispose();
        waterGeo.dispose();
        waterMat.dispose();
        particleGeo.dispose();
        particleMat.dispose();
      }
    });
  },

  // --------------------------------------------------------------------------
  // Scene 2: Dynamic Capacity Visualizer (tied to slider parameters)
  // --------------------------------------------------------------------------
  capacityModel: null,
  waterModel: null,
  capacityGroup: null,

  capacityShellMat: null,
  capacityRingMat: null,
  capacityWireMat: null,
  capacityWaterMat: null,

  initCapacityScene(containerId) {
    const bp = this.createSceneBoilerplate(containerId);
    if (!bp) return;

    const { scene, camera, renderer, container, resizeHandler } = bp;
    camera.position.set(0, 0, 8);
    camera.userData.baseZ = 8;

    const group = new THREE.Group();
    scene.add(group);
    this.capacityGroup = group;

    // Create reused materials to avoid massive memory leaks
    this.capacityShellMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.1,
      metalness: 0.8,
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide
    });
    
    this.capacityRingMat = new THREE.MeshStandardMaterial({
      color: 0x059669,
      roughness: 0.3,
      metalness: 0.9
    });

    this.capacityWireMat = new THREE.MeshBasicMaterial({
      color: 0x059669, // Glowing Emerald Green structural grid outline
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });

    this.capacityWaterMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      roughness: 0.1,
      metalness: 0.3,
      transparent: true,
      opacity: 0.7
    });

    // Initial meshes
    this.rebuildCapacityMesh(1.5, 3.0);

    // Mouse control rotation
    let isDragging = false;
    let prevMouseX = 0;
    
    const onMouseDown = (e) => {
      isDragging = true;
      prevMouseX = e.clientX;
    };
    
    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      group.rotation.y += deltaX * 0.01;
      prevMouseX = e.clientX;
    };
    
    const onMouseUp = () => isDragging = false;

    container.addEventListener("mousedown", onMouseDown);
    container.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    // Animation Loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isDragging) {
        group.rotation.y += 0.003; // Gentle spin
      }
      renderer.render(scene, camera);
    };
    animate();

    this.activeInstances.push({
      renderer,
      animId,
      resizeHandler,
      cleanup: () => {
        container.removeEventListener("mousedown", onMouseDown);
        container.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", onMouseUp);
        if (this.capacityShellMat) { this.capacityShellMat.dispose(); this.capacityShellMat = null; }
        if (this.capacityRingMat) { this.capacityRingMat.dispose(); this.capacityRingMat = null; }
        if (this.capacityWireMat) { this.capacityWireMat.dispose(); this.capacityWireMat = null; }
        if (this.capacityWaterMat) { this.capacityWaterMat.dispose(); this.capacityWaterMat = null; }
        this.disposeCapacityMeshes();
      }
    });
  },

  disposeCapacityMeshes() {
    if (this.capacityGroup) {
      while(this.capacityGroup.children.length > 0) {
        const obj = this.capacityGroup.children[0];
        if (obj.geometry) obj.geometry.dispose();
        this.capacityGroup.remove(obj);
      }
    }
  },

  rebuildCapacityMesh(r, h) {
    this.disposeCapacityMeshes();

    // 1. Tank Glass Outer Shell
    const shellGeo = new THREE.CylinderGeometry(r, r, h, 32, 1, true);
    const shellMesh = new THREE.Mesh(shellGeo, this.capacityShellMat);
    this.capacityGroup.add(shellMesh);

    // 1b. Tank Outer Wireframe (glowing structural grid cage)
    const wireGeo = new THREE.CylinderGeometry(r + 0.005, r + 0.005, h, 16, 6, true);
    const wireMesh = new THREE.Mesh(wireGeo, this.capacityWireMat);
    this.capacityGroup.add(wireMesh);

    // 2. Base Cap and Top Cap
    const capGeo = new THREE.CylinderGeometry(r + 0.02, r + 0.02, 0.15, 32);
    const topCap = new THREE.Mesh(capGeo, this.capacityRingMat);
    topCap.position.y = h / 2;
    const bottomCap = new THREE.Mesh(capGeo, this.capacityRingMat);
    bottomCap.position.y = -h / 2;

    this.capacityGroup.add(topCap);
    this.capacityGroup.add(bottomCap);

    // 3. Inner Liquid Plane (Filled to 75% height)
    const waterHeight = h * 0.75;
    const waterGeo = new THREE.CylinderGeometry(r - 0.04, r - 0.04, waterHeight, 32);
    const waterMesh = new THREE.Mesh(waterGeo, this.capacityWaterMat);
    // position base at bottom of tank
    waterMesh.position.y = -h / 2 + waterHeight / 2;
    
    this.capacityGroup.add(waterMesh);
  },

  // Called from Sliders listener
  updateCapacityModel(radius, height) {
    if (!this.capacityGroup) return;
    
    // Scale slider value dimensions to WebGL coordinates scale factor (e.g. max radius is 4m, map to 2.0 max coordinate radius)
    const glRadius = (radius / 4.0) * 1.8;
    const glHeight = (height / 10.0) * 4.0;

    this.rebuildCapacityMesh(glRadius, glHeight);
  },

  // --------------------------------------------------------------------------
  // Scene 3: About Page Organic Droplet Graphic
  // --------------------------------------------------------------------------
  initAboutScene(containerId) {
    const bp = this.createSceneBoilerplate(containerId);
    if (!bp) return;

    const { scene, camera, renderer, container, pointLight, resizeHandler } = bp;
    camera.position.set(0, 0, 6);
    camera.userData.baseZ = 6;

    // Render an organic shape (glowing pulsing morphing droplet)
    const geometry = new THREE.IcosahedronGeometry(1.8, 4);
    
    // Make vertices morphable
    const positionAttribute = geometry.attributes.position;
    const originalPositions = positionAttribute.clone();

    const material = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      roughness: 0.5,
      metalness: 0.1,
      wireframe: true,
      transparent: true,
      opacity: 0.8
    });

    const blob = new THREE.Mesh(geometry, material);
    scene.add(blob);

    // Mouse hover coordinates
    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    container.addEventListener("mousemove", onMouseMove);

    // Animation Loop
    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      blob.rotation.y = elapsedTime * 0.2;
      blob.rotation.x = elapsedTime * 0.1;

      // Pulse vertex noise positions to represent ecological fluid dynamics
      const positions = geometry.attributes.position;
      const count = positions.count;

      for (let i = 0; i < count; i++) {
        const x = originalPositions.getX(i);
        const y = originalPositions.getY(i);
        const z = originalPositions.getZ(i);

        // Compute noise offset based on sine functions
        const wave = Math.sin(x * 2 + elapsedTime * 3) * 0.12 * Math.cos(y * 2 + elapsedTime * 2);
        
        positions.setXYZ(
          i,
          x + (x / 1.8) * wave,
          y + (y / 1.8) * wave,
          z + (z / 1.8) * wave
        );
      }
      positions.needsUpdate = true;

      // Pointlight pulses
      pointLight.position.x = THREE.MathUtils.lerp(pointLight.position.x, mouseX * 3, 0.05);
      pointLight.position.y = THREE.MathUtils.lerp(pointLight.position.y, mouseY * 3, 0.05);

      renderer.render(scene, camera);
    };
    animate();

    this.activeInstances.push({
      renderer,
      animId,
      resizeHandler,
      cleanup: () => {
        container.removeEventListener("mousemove", onMouseMove);
        geometry.dispose();
        material.dispose();
      }
    });
  },

  // --------------------------------------------------------------------------
  // Scene 4: Contact Page Spinning Marker Globe
  // --------------------------------------------------------------------------
  initContactScene(containerId) {
    const bp = this.createSceneBoilerplate(containerId);
    if (!bp) return;

    const { scene, camera, renderer, container, resizeHandler } = bp;
    camera.position.set(0, 0, 5.5);
    camera.userData.baseZ = 5.5;

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Sphere representation
    const globeGeo = new THREE.SphereGeometry(2.0, 32, 32);
    const globeMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.2,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const globe = new THREE.Mesh(globeGeo, globeMat);
    globeGroup.add(globe);

    // Glowing coordinate dots
    const dotGeo = new THREE.SphereGeometry(0.08, 8, 8);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    
    // Add dots corresponding to APAC HQ (Sydney), LA, Europe logistics
    const locations = [
      { name: "Sydney", lat: -33.8, lon: 151.2 },
      { name: "Los Angeles", lat: 34.0, lon: -118.2 },
      { name: "London", lat: 51.5, lon: -0.1 }
    ];

    locations.forEach(loc => {
      const mesh = new THREE.Mesh(dotGeo, dotMat);
      
      // Convert Lat/Lon to 3D Sphere coordinates
      const phi = (90 - loc.lat) * (Math.PI / 180);
      const theta = (loc.lon + 180) * (Math.PI / 180);

      mesh.position.x = -(2.02 * Math.sin(phi) * Math.sin(theta));
      mesh.position.y = 2.02 * Math.cos(phi);
      mesh.position.z = 2.02 * Math.sin(phi) * Math.cos(theta);

      globeGroup.add(mesh);

      // Add simple radar ring
      const ringGeo = new THREE.RingGeometry(0.02, 0.18, 16);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x10b981, side: THREE.DoubleSide, transparent:true, opacity:0.8 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(mesh.position);
      ring.lookAt(0,0,0);
      globeGroup.add(ring);
      
      // store ring in loc for anim
      loc.ring = ring;
    });

    // Mouse control
    let isDragging = false;
    let prevMouseX = 0;
    
    const onMouseDown = (e) => {
      isDragging = true;
      prevMouseX = e.clientX;
    };
    
    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      globeGroup.rotation.y += deltaX * 0.008;
      prevMouseX = e.clientX;
    };
    
    const onMouseUp = () => isDragging = false;

    container.addEventListener("mousedown", onMouseDown);
    container.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    // Animation Loop
    let animId;
    let time = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      
      time += 0.05;

      if (!isDragging) {
        globeGroup.rotation.y += 0.002;
        globeGroup.rotation.x = 0.3; // Angle axis tilt
      }

      // Pulse radar rings
      locations.forEach(loc => {
        if (loc.ring) {
          const scale = 1.0 + Math.sin(time * 3) * 0.5;
          loc.ring.scale.set(scale, scale, 1.0);
          loc.ring.material.opacity = 1.0 - (scale - 0.5) / 1.5;
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    this.activeInstances.push({
      renderer,
      animId,
      resizeHandler,
      cleanup: () => {
        container.removeEventListener("mousedown", onMouseDown);
        container.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", onMouseUp);
        globeGeo.dispose();
        globeMat.dispose();
        dotGeo.dispose();
        dotMat.dispose();
      }
    });
  },

  // --------------------------------------------------------------------------
  // Scene 1B: Commercial Hero Triple Steel Panel Array with Connective Flow
  // --------------------------------------------------------------------------
  initCommercialHeroScene(containerId) {
    const bp = this.createSceneBoilerplate(containerId);
    if (!bp) return;

    const { scene, camera, renderer, container, resizeHandler } = bp;
    camera.position.set(0, 0, 7.5);
    camera.userData.baseZ = 7.5;

    const group = new THREE.Group();
    scene.add(group);

    // Corrugated Steel Panel material (Industrial Zinc style, brighter metallic representation)
    const tankMat = new THREE.MeshStandardMaterial({
      color: 0x475569, // slate grey zinc steel
      roughness: 0.3,
      metalness: 0.8
    });

    const pipeMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.2,
      metalness: 0.9
    });

    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x10b981 // glowing green flow indicators
    });

    const tankWireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8, // Glowing Aqua Blue wireframe
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });

    const pipeWireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8, // Glowing Aqua Blue wireframe for pipes
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });

    // Create 3 Tanks side-by-side
    const tankGeo = new THREE.CylinderGeometry(0.8, 0.8, 2.2, 32);
    const capGeo = new THREE.CylinderGeometry(0.82, 0.82, 0.1, 32);
    const tankWireGeo = new THREE.CylinderGeometry(0.81, 0.81, 2.2, 16, 4, true);
    const capWireGeo = new THREE.CylinderGeometry(0.83, 0.83, 0.1, 16, 1);

    const positions = [-2.2, 0, 2.2];
    const tanks = [];

    positions.forEach((xPos) => {
      const tankGroup = new THREE.Group();
      tankGroup.position.x = xPos;

      const body = new THREE.Mesh(tankGeo, tankMat);
      const wireframeBody = new THREE.Mesh(tankWireGeo, tankWireMat);

      const topCap = new THREE.Mesh(capGeo, pipeMat);
      const topCapWire = new THREE.Mesh(capWireGeo, pipeWireMat);
      topCap.position.y = 1.15;
      topCapWire.position.y = 1.15;

      const bottomCap = new THREE.Mesh(capGeo, pipeMat);
      const bottomCapWire = new THREE.Mesh(capWireGeo, pipeWireMat);
      bottomCap.position.y = -1.15;
      bottomCapWire.position.y = -1.15;

      tankGroup.add(body);
      tankGroup.add(wireframeBody);
      tankGroup.add(topCap);
      tankGroup.add(topCapWire);
      tankGroup.add(bottomCap);
      tankGroup.add(bottomCapWire);

      group.add(tankGroup);
      tanks.push(tankGroup);
    });

    // Connector pipes
    const pipeGeo = new THREE.CylinderGeometry(0.12, 0.12, 2.2, 16);
    const pipeWireGeo = new THREE.CylinderGeometry(0.125, 0.125, 2.2, 8, 4, true);

    const pipe1 = new THREE.Mesh(pipeGeo, pipeMat);
    pipe1.rotation.z = Math.PI / 2;
    pipe1.position.set(-1.1, 0, 0);

    const pipe1Wire = new THREE.Mesh(pipeWireGeo, pipeWireMat);
    pipe1Wire.rotation.z = Math.PI / 2;
    pipe1Wire.position.set(-1.1, 0, 0);

    const pipe2 = new THREE.Mesh(pipeGeo, pipeMat);
    pipe2.rotation.z = Math.PI / 2;
    pipe2.position.set(1.1, 0, 0);

    const pipe2Wire = new THREE.Mesh(pipeWireGeo, pipeWireMat);
    pipe2Wire.rotation.z = Math.PI / 2;
    pipe2Wire.position.set(1.1, 0, 0);

    group.add(pipe1);
    group.add(pipe1Wire);
    group.add(pipe2);
    group.add(pipe2Wire);

    // Flow particles
    const particleCount = 20;
    const particleGeo = new THREE.SphereGeometry(0.06, 8, 8);
    const flowParticles = [];

    for (let i = 0; i < particleCount; i++) {
      const p = new THREE.Mesh(particleGeo, glowMat);
      p.position.set((Math.random() * 4.4) - 2.2, 0, 0);
      group.add(p);
      flowParticles.push({
        mesh: p,
        speed: 0.02 + Math.random() * 0.02,
        direction: Math.random() > 0.5 ? 1 : -1
      });
    }

    // Drag to rotate controls
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const onMouseDown = (e) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      group.rotation.y += deltaX * 0.008;
      group.rotation.x += deltaY * 0.008;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseUp = () => isDragging = false;

    container.addEventListener("mousedown", onMouseDown);
    container.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    // Animation loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (!isDragging) {
        group.rotation.y += 0.004;
        group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0.15, 0.05); // standard visual tilt
      }

      // Animate flow particles
      flowParticles.forEach(p => {
        p.mesh.position.x += p.speed * p.direction;
        if (p.mesh.position.x > 2.2) {
          p.mesh.position.x = -2.2;
        } else if (p.mesh.position.x < -2.2) {
          p.mesh.position.x = 2.2;
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    this.activeInstances.push({
      renderer,
      animId,
      resizeHandler,
      cleanup: () => {
        container.removeEventListener("mousedown", onMouseDown);
        container.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", onMouseUp);
        tankGeo.dispose();
        capGeo.dispose();
        tankWireGeo.dispose();
        capWireGeo.dispose();
        pipeGeo.dispose();
        pipeWireGeo.dispose();
        particleGeo.dispose();
        tankMat.dispose();
        pipeMat.dispose();
        glowMat.dispose();
        tankWireMat.dispose();
        pipeWireMat.dispose();
      }
    });
  },

  // --------------------------------------------------------------------------
  // Cleanup Engine
  // --------------------------------------------------------------------------
  destroyAll() {
    this.activeInstances.forEach(inst => {
      try {
        // Cancel requestAnimationFrame
        if (inst.animId) {
          cancelAnimationFrame(inst.animId);
        }
        
        // Remove resize observers
        if (inst.resizeHandler) {
          inst.resizeHandler.disconnect();
        }

        // Dispose specific geometries/materials
        if (inst.cleanup) {
          inst.cleanup();
        }

        // Dispose webgl context
        if (inst.renderer) {
          inst.renderer.dispose();
          if (inst.renderer.domElement && inst.renderer.domElement.parentNode) {
            inst.renderer.domElement.parentNode.removeChild(inst.renderer.domElement);
          }
        }
      } catch (err) {
        console.warn("Error during WebGL canvas cleanup:", err);
      }
    });
    
    this.activeInstances = [];
    this.capacityGroup = null;
  }
};
