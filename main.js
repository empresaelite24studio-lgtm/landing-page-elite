import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

    // 🎞️ 0.1 WATERMARK ROTATION
    gsap.to('.hero-watermark img', {
        rotation: 360,
        duration: 300,
        repeat: -1,
        ease: 'none'
    });

    // 🎯 0. CUSTOM LUXURY CURSOR & TRAIL
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.cursor-follower');
    
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
        gsap.to(follower, { x: e.clientX - 15, y: e.clientY - 15, duration: 0.3, ease: 'power2.out' });
        
        // Trail physics
        if (Math.random() > 0.8) {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.left = e.clientX + 'px';
            trail.style.top = e.clientY + 'px';
            document.body.appendChild(trail);
            gsap.to(trail, {
                y: (Math.random() - 0.5) * 40,
                x: (Math.random() - 0.5) * 40,
                opacity: 0,
                scale: 0.1,
                duration: 1.2,
                onComplete: () => trail.remove()
            });
        }
    });

    document.querySelectorAll('a, button, input, select, textarea, .btn-magnetic, .p-step').forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(follower, { scale: 2.2, backgroundColor: 'rgba(212, 175, 55, 0.1)', duration: 0.3 });
            gsap.to(cursor, { scale: 0.5, duration: 0.3 });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(follower, { scale: 1, backgroundColor: 'transparent', duration: 0.3 });
            gsap.to(cursor, { scale: 1, duration: 0.3 });
        });
    });

    // 🎞️ 1. CINEMATIC ENTRANCE (HERO WOW)
    const tl = gsap.timeline();
    tl.to('body', { opacity: 1, duration: 1.5 })
      .from('.hud-nav', { y: -50, opacity: 0, duration: 1.5, ease: 'expo.out' }, "-=1")
      .from('.eyebrow-vision', { 
           opacity: 0, 
           letterSpacing: '2em', 
           duration: 2.5, 
           ease: 'power4.out' 
      }, "-=1.2")
      .from('.hero-title', { 
           y: 150, 
           opacity: 0, 
           skewY: 7, 
           duration: 2.5, 
           ease: 'power4.out' 
      }, "-=2")
      .from('.hero-sub span', { 
           opacity: 0, 
           duration: 2,
           y: 20,
           ease: 'power3.out'
      }, "-=1.8")
      .from('.hero-cta-wrap', { 
           scaleX: 0, 
           opacity: 0, 
           duration: 1.5, 
           ease: 'power4.inOut' 
      }, "-=1.5");

    // 🌊 2. DYNAMIC BACKGROUND WAVES
    const canvas = document.getElementById('waves-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let w, h;
        function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
        window.addEventListener('resize', resize);
        resize();

        let count = 0;
        function draw() {
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = 'rgba(212, 175, 55, 0.08)';
            ctx.lineWidth = 1;
            for (let i = 0; i < 10; i++) {
                ctx.beginPath();
                const yBase = h * 0.5 + i * 45 - 220;
                ctx.moveTo(0, yBase);
                for (let x = 0; x < w; x += 220) {
                    const y = yBase + Math.sin(x * 0.0003 + count + i * 0.4) * (120 + i * 8);
                    ctx.lineTo(x, y);
                }
                ctx.stroke();
            }
            count += 0.0012;
            requestAnimationFrame(draw);
        }
        draw();
    }


    // 🚀 2. CONVERSION FLOW (FORM)
    const eliteForm = document.getElementById('elite-form');
    const successOverlay = document.getElementById('form-success');

    if (eliteForm) {
        eliteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // 1. Show Overlay & Initial Loader
            successOverlay.classList.remove('hidden');
            gsap.from('.success-content', { opacity: 0, scale: 0.9, y: 30, duration: 1, ease: 'expo.out' });
            
            // 2. Sequence the "Success" Event
            setTimeout(() => {
                // Hide Loader
                document.getElementById('success-loader').classList.add('hidden');
                
                // Show Checkmark Icon
                const successIcon = document.getElementById('success-icon');
                successIcon.classList.remove('hidden');
                
                // Update Title
                const title = document.getElementById('success-title');
                title.innerText = "¡PROYECTO RECIBIDO!";
                
                // Show Button & Details
                setTimeout(() => {
                    document.getElementById('success-next-steps').classList.remove('hidden');
                    gsap.from('#success-next-steps', { opacity: 0, y: 20, duration: 1, ease: 'power2.out' });
                }, 1000);

            }, 2500); // 2.5s of "Premium Processing"
            
            console.log("Lead captured. Processing conversion...");
        });
    }

    // 🎬 3. SCROLL REVEALS (DOMINANTPACING)
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                end: 'bottom 12%',
                toggleActions: 'play none none reverse'
            },
            y: 80,
            opacity: 0,
            duration: 2,
            ease: 'expo.out'
        });
    });

    // 🧲 4. MAGNETIC ELEMENTS
    const magnets = document.querySelectorAll('.btn-magnetic');
    magnets.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            // Disable magnetic effect on video if it's playing
            if (el.id === 'vsl-video-container' && el.classList.contains('is-playing')) return;
            
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(el, { x: x * 0.35, y: y * 0.35, scale: 1.05, duration: 1, ease: 'power3.out' });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(el, { x: 0, y: 0, scale: 1, duration: 1.5, ease: 'elastic.out(1, 0.4)' });
        });
    });

    // 🎡 6. FINAL REVEALS STAGGERED
    gsap.from('.reveal-stagger > *', {
        scrollTrigger: {
            trigger: '.reveal-stagger',
            start: 'top 85%'
        },
        y: 40,
        opacity: 0,
        stagger: 0.3,
        duration: 1.5,
        ease: 'power3.out'
    });

    gsap.from('.reveal-item', {
        scrollTrigger: {
            trigger: '.reveal-stagger',
            start: 'top 70%'
        },
        y: 60,
        opacity: 0,
        stagger: 0.5,
        duration: 2,
        ease: 'expo.out',
        delay: 0.8
    });

    // 🎥 7. VSL VIDEO LOGIC (Sincronizado)
    const vslContainer = document.getElementById('vsl-video-container');
    const vslVideo = document.getElementById('vsl-video');

    if (vslContainer && vslVideo) {
        // Toggle play/pause on container click (only if clicking the video surface)
        vslContainer.addEventListener('click', (e) => {
            // If controls are visible, the browser might handle the click. 
            // But we want a reliable toggle on the video area.
            if (e.target === vslVideo || e.target.closest('.play-trigger-fluid')) {
                if (vslVideo.paused) {
                    vslVideo.play();
                } else {
                    vslVideo.pause();
                }
            }
        });

        // Sync UI with video state
        vslVideo.addEventListener('play', () => {
            vslContainer.classList.add('is-playing');
            vslVideo.setAttribute('controls', 'true');
        });

        vslVideo.addEventListener('pause', () => {
            vslContainer.classList.remove('is-playing');
        });

        vslVideo.addEventListener('ended', () => {
            vslContainer.classList.remove('is-playing');
            vslVideo.removeAttribute('controls');
            vslVideo.load(); // Reset to show poster/first frame
        });
    }
});


/**
 * 🔥 EXTRA CONVERSION DELIVERABLES
 * 
 * 3 CTAs Alternativos:
 * 1. "Validar mi proyecto ahora"
 * 2. "Asegurar el diseño de mi legado"
 * 3. "Entrar en consultoría de élite"
 * 
 * 3 Microcopys para botones:
 * 1. "Sólo 2 cupos disponibles este mes."
 * 2. "Respuesta en menos de 24 horas."
 * 3. "Acceso directo a Santiago Folleco."
 * 
 * 3 Mensajes para reforzar urgencia:
 * 1. "Cada día que improvisas es un día que pierdes visión."
 * 2. "Tu patrimonio no admite decisiones de último minuto."
 * 3. "La arquitectura del futuro tiene una fecha límite. Asegura la tuya."
 */
