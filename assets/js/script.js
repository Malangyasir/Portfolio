// Wait for DOM
document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // PREMIUM 3D LOADER LOGIC
    // =========================================
    const loader = document.getElementById('loader');
    const percentText = document.querySelector('.loader-percent');
    const progressFill = document.querySelector('.loader-progress-fill');
    const body = document.body;

    // Prevent scrolling while loading
    body.style.overflow = 'hidden';

    let count = 0;
    const loadingDuration = 2500; // 2.5 seconds total loading time
    const interval = loadingDuration / 100;

    const updateLoader = () => {
        if (count <= 100) {
            percentText.textContent = count.toString().padStart(2, '0');
            progressFill.style.width = count + '%';
            count++;
            setTimeout(updateLoader, interval);
        } else {
            finishLoading();
        }
    };

    const finishLoading = () => {
        if (typeof gsap !== 'undefined') {
            const tl = gsap.timeline();
            
            tl.to(".loader-content", {
                y: -50,
                opacity: 0,
                duration: 0.8,
                ease: "power4.inOut"
            })
            .to(loader, {
                y: "-100%",
                duration: 1,
                ease: "expo.inOut"
            }, "-=0.4")
            .set(body, { overflow: 'auto' }) // Re-enable scrolling
            .set(loader, { display: 'none' });
            
            // Trigger hero animations after loader exit
            gsap.fromTo(".animate-hero", 
                { y: 30, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", delay: -0.2 }
            );
        } else {
            loader.classList.add('loaded');
            body.style.overflow = 'auto';
        }
    };

    // Start loading sequence
    updateLoader();

    // =========================================
    // MENU LOGIC
    // =========================================
    const sidemenu = document.getElementById("sidemenu");
    const navbar = document.querySelector('.navbar');
    
    window.openmenu = function() {
        sidemenu.classList.add("active");
    };
    
    window.closemenu = function() {
        sidemenu.classList.remove("active");
    };

    // Add scrolled class to navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu close on click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            window.closemenu();
        });
    });

    // =========================================
    // SCROLL ANIMATIONS (Intersection Observer)
    // =========================================
    // 1. Generic Fade Up
    const fadeElements = document.querySelectorAll('.fade-up');
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (typeof gsap !== 'undefined') {
                    gsap.fromTo(entry.target, 
                        { y: 40, opacity: 0 }, 
                        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
                    );
                } else {
                    entry.target.style.opacity = 1;
                }
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => {
        el.style.opacity = '0'; // Hide initially
        fadeObserver.observe(el);
    });

    // 2. Hero entrance handled by loader finishLoading sequence

    // 3. Skills Progress Bars
    const skillCards = document.querySelectorAll('.skill-card-3d');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const percent = entry.target.getAttribute('data-percent');
                const fill = entry.target.querySelector('.progress-fill');
                if (fill && percent) {
                    fill.style.width = percent + '%';
                }
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillCards.forEach(card => skillObserver.observe(card));

    
    // =========================================
    // 3D TILT EFFECT FOR CARDS
    // =========================================
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top;  
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -15; 
            const rotateY = ((x - centerX) / centerX) * 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.zIndex = "10";
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform 0.5s ease, z-index 0.5s ease';
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.zIndex = "1";
            
            setTimeout(() => {
                card.style.transition = '';
            }, 500);
        });
    });

    // =========================================
    // PROJECT FILTERS
    // =========================================
    const filterBtns = document.querySelectorAll('.filter-btn-nav');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hide');
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 50);
                } else {
                    card.classList.add('hide');
                    card.style.opacity = '0';
                }
            });
        });
    });

    // =========================================
    // TABS LOGIC
    // =========================================
    window.opentab = function(tabname, event) {
        const tablinks = document.getElementsByClassName("tab-btn");
        const tabcontents = document.getElementsByClassName("tab-content");
        
        for (let tablink of tablinks) {
            tablink.classList.remove("active");
        }
        for (let tabcontent of tabcontents) {
            tabcontent.classList.remove("active");
            tabcontent.style.animation = 'none'; 
            tabcontent.offsetHeight; 
        }
        
        event.currentTarget.classList.add("active");
        const targetContent = document.getElementById(tabname);
        if (targetContent) {
            targetContent.classList.add("active");
            targetContent.style.animation = 'fadeIn 0.5s ease forwards';
        }
    };
    
    document.getElementById("year").textContent = new Date().getFullYear();
    

    // =========================================
    // THREE.JS PARTICLES BACKGROUND
    // =========================================
    initThreeJS();

    function initThreeJS() {
        const canvas = document.querySelector('#webgl-canvas');
        if (!canvas || typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 30;

        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 700;
        const posArray = new Float32Array(particlesCount * 3);
        
        for(let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 100;
        }
        
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.1,
            color: 0x6366f1, 
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
        
        const particleMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particleMesh);

        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener('mousemove', (event) => {
            mouseX = event.clientX / window.innerWidth - 0.5;
            mouseY = event.clientY / window.innerHeight - 0.5;
        });

        const clock = new THREE.Clock();
        
        function tick() {
            const elapsedTime = clock.getElapsedTime();
            
            particleMesh.rotation.y = elapsedTime * 0.05;
            particleMesh.rotation.x = elapsedTime * 0.02;

            // Optional mouse parallax
            // particleMesh.rotation.y += mouseX * 0.1;
            // particleMesh.rotation.x += mouseY * 0.1;

            renderer.render(scene, camera);
            requestAnimationFrame(tick);
        }
        
        tick();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        });
    }

    // =========================================
    // SCROLL SPY & SLIDING INDICATOR
    // =========================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const indicator = document.querySelector('.nav-indicator');
    const navLinksContainer = document.querySelector('.nav-links');

    function moveIndicator(element) {
        if (!element || !indicator) return;
        
        const rect = element.getBoundingClientRect();
        const containerRect = navLinksContainer.getBoundingClientRect();
        
        // Calculate relative position inside the container
        const left = rect.left - containerRect.left;
        const width = rect.width;
        
        indicator.style.left = `${left}px`;
        indicator.style.width = `${width}px`;
    }

    // Initialize indicator on active link
    const initialActive = document.querySelector('.nav-link.nav-active');
    if (initialActive) {
        setTimeout(() => moveIndicator(initialActive), 100);
    }

    const scrollSpyOptions = {
        threshold: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8],
        rootMargin: "-20% 0px -50% 0px"
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                const targetLink = document.querySelector(`.nav-link[href="#${id}"]`);
                
                if (targetLink) {
                    navLinks.forEach(link => link.classList.remove('nav-active'));
                    targetLink.classList.add('nav-active');
                    moveIndicator(targetLink);
                }
            }
        });
    }, scrollSpyOptions);

    sections.forEach(section => scrollSpyObserver.observe(section));

    // Handle clicks explicitly to ensure instant feedback
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // No need to prevent default, let anchor handle scroll
            navLinks.forEach(l => l.classList.remove('nav-active'));
            link.classList.add('nav-active');
            moveIndicator(link);
            window.closemenu();
        });
    });

    // Update indicator on resize to keep it aligned
    window.addEventListener('resize', () => {
        const activeLink = document.querySelector('.nav-link.nav-active');
        if (activeLink) moveIndicator(activeLink);
    });


    // =========================================
    // CONTACT FORM SUBMISSION
    // =========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const status = document.getElementById('status');
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                status.style.color = '#10b981';
                status.textContent = 'Message sent successfully! I will get back to you soon.';
                contactForm.reset();
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                
                setTimeout(() => { status.textContent = ''; }, 5000);
            }, 1500);
        });
    }
});
