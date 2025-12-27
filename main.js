// ============================================
// CONFIGURACIÓN INICIAL DE LA ESCENA 3D
// ============================================

// Crear la escena - El universo donde vivirán todos los objetos
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);

// Configurar la cámara con perspectiva personalizada
// Parámetros: FOV (75°), aspect ratio, near plane, far plane
const camera = new THREE.PerspectiveCamera(
    75, // Campo de visión personalizado (no el default de 50)
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

// Posicionar la cámara en el espacio (NO en 0,0,0)
camera.position.z = 15;
camera.position.y = 3;
camera.position.x = 2;

// Crear el renderizador WebGL
const renderer = new THREE.WebGLRenderer({ 
    antialias: true // Activar suavizado de bordes
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true; // Habilitar sombras
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// ============================================
// SISTEMA DE ILUMINACIÓN MIXTO
// ============================================

// Luz Ambiental - Iluminación general suave
const ambientLight = new THREE.AmbientLight(0x404040, 1.5);
scene.add(ambientLight);

// Luz Direccional - Simula luz solar desde un ángulo específico
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
directionalLight.position.set(10, 10, 5);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
scene.add(directionalLight);

// Luz Puntual - Crea un punto de luz específico con color
const pointLight = new THREE.PointLight(0x00ffff, 0.8, 50);
pointLight.position.set(-5, 5, -5);
scene.add(pointLight);

// Luz Puntual adicional para mayor dinamismo
const pointLight2 = new THREE.PointLight(0xff00ff, 0.6, 50);
pointLight2.position.set(5, -3, 5);
scene.add(pointLight2);

// ============================================
// CREACIÓN DE GEOMETRÍAS Y MATERIALES
// ============================================

// OBJETO 1: Esfera Central (Representando un "sol" o núcleo)
const sphereGeometry = new THREE.SphereGeometry(2, 32, 32);
const sphereMaterial = new THREE.MeshStandardMaterial({
    color: 0xff6b35,
    roughness: 0.3,
    metalness: 0.7,
    emissive: 0xff4500,
    emissiveIntensity: 0.2
});
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.castShadow = true;
sphere.receiveShadow = true;
sphere.position.set(0, 0, 0);
scene.add(sphere);

// OBJETO 2: Cubo orbitante (Representando un "planeta")
const cubeGeometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
const cubeMaterial = new THREE.MeshPhongMaterial({
    color: 0x4ecdc4,
    shininess: 100,
    specular: 0x00ffff
});
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
cube.castShadow = true;
cube.receiveShadow = true;
cube.position.set(5, 0, 0);
scene.add(cube);

// OBJETO 3: Toro (Representando un "anillo orbital")
const torusGeometry = new THREE.TorusGeometry(3.5, 0.3, 16, 100);
const torusMaterial = new THREE.MeshStandardMaterial({
    color: 0x95e1d3,
    roughness: 0.4,
    metalness: 0.6,
    wireframe: false
});
const torus = new THREE.Mesh(torusGeometry, torusMaterial);
torus.castShadow = true;
torus.receiveShadow = true;
torus.rotation.x = Math.PI / 3;
scene.add(torus);

// OBJETO 4: Cono (Representando un "satélite" o elemento decorativo)
const coneGeometry = new THREE.ConeGeometry(0.8, 2, 8);
const coneMaterial = new THREE.MeshStandardMaterial({
    color: 0xf38181,
    roughness: 0.5,
    metalness: 0.3
});
const cone = new THREE.Mesh(coneGeometry, coneMaterial);
cone.castShadow = true;
cone.receiveShadow = true;
cone.position.set(-4, 2, 2);
scene.add(cone);

// OBJETO 5: Cilindro (Elemento adicional para enriquecer la composición)
const cylinderGeometry = new THREE.CylinderGeometry(0.5, 0.5, 3, 16);
const cylinderMaterial = new THREE.MeshPhongMaterial({
    color: 0xaa96da,
    shininess: 80,
    specular: 0x9d84ca
});
const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
cylinder.castShadow = true;
cylinder.receiveShadow = true;
cylinder.position.set(3, -3, -2);
cylinder.rotation.z = Math.PI / 4;
scene.add(cylinder);

// ============================================
// FUNCIÓN DE ANIMACIÓN
// ============================================

function animate() {
    // Solicitar el siguiente frame de animación
    requestAnimationFrame(animate);
    
    // Rotación de la esfera central en múltiples ejes
    sphere.rotation.x += 0.005;
    sphere.rotation.y += 0.01;
    
    // Rotación del cubo con velocidad diferente
    cube.rotation.x += 0.02;
    cube.rotation.y += 0.015;
    
    // Hacer orbitar el cubo alrededor de la esfera
    const cubeOrbitSpeed = 0.01;
    cube.position.x = Math.cos(Date.now() * cubeOrbitSpeed * 0.001) * 5;
    cube.position.z = Math.sin(Date.now() * cubeOrbitSpeed * 0.001) * 5;
    
    // Rotación del toro (anillo orbital)
    torus.rotation.z += 0.003;
    torus.rotation.y += 0.002;
    
    // Rotación del cono
    cone.rotation.x += 0.008;
    cone.rotation.y += 0.012;
    
    // Movimiento ondulatorio del cono
    cone.position.y = 2 + Math.sin(Date.now() * 0.002) * 0.5;
    
    // Rotación del cilindro
    cylinder.rotation.x += 0.006;
    cylinder.rotation.z += 0.01;
    
    // Animación de las luces puntuales (crear efecto dinámico)
    pointLight.position.x = Math.sin(Date.now() * 0.001) * 8;
    pointLight.position.z = Math.cos(Date.now() * 0.001) * 8;
    
    pointLight2.position.x = Math.cos(Date.now() * 0.0015) * 6;
    pointLight2.position.z = Math.sin(Date.now() * 0.0015) * 6;
    
    // Renderizar la escena desde la perspectiva de la cámara
    renderer.render(scene, camera);
}

// ============================================
// RESPONSIVIDAD
// ============================================

// Ajustar el renderizador cuando se cambia el tamaño de la ventana
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ============================================
// INICIAR LA ANIMACIÓN
// ============================================

animate();
