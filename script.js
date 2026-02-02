/* =========================================
   INITIALIZATION
========================================= */
document.addEventListener('DOMContentLoaded', () => {
    // Set current year
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* =========================================
       MOBILE MENU
    ========================================= */
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenu = document.getElementById('close-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('translate-x-full');
        });
    }

    if (closeMenu && mobileMenu) {
        closeMenu.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
        });
    }

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu?.querySelectorAll('a');
    mobileLinks?.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
        });
    });

    /* =========================================
       NAVBAR SCROLL EFFECT
    ========================================= */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-[#0a0e27]/80', 'backdrop-blur-md', 'shadow-2xl');
        } else {
            navbar.classList.remove('bg-[#0a0e27]/80', 'backdrop-blur-md', 'shadow-2xl');
        }
    });

    /* =========================================
       REVEAL ANIMATIONS
    ========================================= */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    revealElements.forEach(el => revealObserver.observe(el));

    /* =========================================
       SKILL BARS ANIMATION
    ========================================= */
    const skillBars = document.querySelectorAll('.skill-bar');
    
    const skillObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const targetWidth = bar.dataset.width;
                    setTimeout(() => {
                        bar.style.width = targetWidth;
                    }, 200);
                    skillObserver.unobserve(bar);
                }
            });
        },
        { threshold: 0.5 }
    );

    skillBars.forEach(bar => skillObserver.observe(bar));

    /* =========================================
       SMOOTH SCROLLING
    ========================================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

/* =========================================
   THREE.JS 3D BACKGROUND
========================================= */
const canvas = document.getElementById('three-canvas');

if (canvas) {
    // Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    camera.position.z = 5;

    /* =========================================
       PARTICLES SYSTEM
    ========================================= */
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 2000;
    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);

    // Create particles with random positions and colors
    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 15;
        
        // Blue to purple gradient colors
        if (i % 3 === 0) colorArray[i] = 0.23 + Math.random() * 0.3; // R
        else if (i % 3 === 1) colorArray[i] = 0.51 + Math.random() * 0.2; // G
        else colorArray[i] = 0.96; // B
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    /* =========================================
       GEOMETRIC SHAPES
    ========================================= */
    // Create floating geometric shapes
    const shapes = [];
    
    // Torus
    const torusGeometry = new THREE.TorusGeometry(0.7, 0.2, 16, 100);
    const torusMaterial = new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.set(-3, 2, -2);
    scene.add(torus);
    shapes.push(torus);

    // Icosahedron
    const icoGeometry = new THREE.IcosahedronGeometry(0.8, 0);
    const icoMaterial = new THREE.MeshBasicMaterial({
        color: 0x8b5cf6,
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });
    const icosahedron = new THREE.Mesh(icoGeometry, icoMaterial);
    icosahedron.position.set(3, -2, -3);
    scene.add(icosahedron);
    shapes.push(icosahedron);

    // Octahedron
    const octaGeometry = new THREE.OctahedronGeometry(0.6);
    const octaMaterial = new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });
    const octahedron = new THREE.Mesh(octaGeometry, octaMaterial);
    octahedron.position.set(0, 3, -2);
    scene.add(octahedron);
    shapes.push(octahedron);

    /* =========================================
       MOUSE INTERACTION
    ========================================= */
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    /* =========================================
       ANIMATION LOOP
    ========================================= */
    const clock = new THREE.Clock();
    
    function animate() {
        requestAnimationFrame(animate);
        
        const elapsedTime = clock.getElapsedTime();
        
        // Animate particles
        particlesMesh.rotation.y = elapsedTime * 0.05;
        particlesMesh.rotation.x = elapsedTime * 0.03;
        
        // Wave effect on particles
        const positions = particlesMesh.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            const x = positions[i];
            const y = positions[i + 1];
            positions[i + 2] = Math.sin(elapsedTime + x) * 0.5 + Math.cos(elapsedTime + y) * 0.5;
        }
        particlesMesh.geometry.attributes.position.needsUpdate = true;
        
        // Animate geometric shapes
        shapes.forEach((shape, index) => {
            shape.rotation.x = elapsedTime * (0.2 + index * 0.1);
            shape.rotation.y = elapsedTime * (0.3 + index * 0.1);
            shape.position.y += Math.sin(elapsedTime + index) * 0.001;
        });
        
        // Smooth mouse following
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;
        
        camera.position.x += (targetX * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (targetY * 0.5 - camera.position.y) * 0.05;
        
        renderer.render(scene, camera);
    }

    animate();

    /* =========================================
       HANDLE RESIZE
    ========================================= */
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });
}

/* =========================================
   LOADING SCREEN (Optional Enhancement)
========================================= */
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

/* =========================================
   PERFORMANCE OPTIMIZATION
========================================= */
// Reduce animation complexity on low-performance devices
if (window.innerWidth < 768 || navigator.connection?.saveData) {
    const particlesMesh = scene?.children.find(child => child.type === 'Points');
    if (particlesMesh) {
        particlesMesh.material.size = 0.03;
        const geometry = particlesMesh.geometry;
        const newCount = 500;
        const newPosArray = new Float32Array(newCount * 3);
        for (let i = 0; i < newCount * 3; i++) {
            newPosArray[i] = (Math.random() - 0.5) * 15;
        }
        geometry.setAttribute('position', new THREE.BufferAttribute(newPosArray, 3));
    }
}