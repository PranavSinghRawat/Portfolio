import './style.css';
import { initCustomCursor } from './cursor.js';
import { initScroller } from './scroller.js';
import { initMagneticButtons } from './magnetic.js';
import { initHoverAnticipation } from './hover-anticipation.js';
import { initThreeScene } from './three-scene.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin globally
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize custom interactions
  initCustomCursor();
  const lenis = initScroller();
  initMagneticButtons();
  initHoverAnticipation();

  // 2. Initialize 3D Background scene
  const threeScene = initThreeScene();
  
  // 3. Page Load Hero Entrances
  const heroTl = gsap.timeline();
  heroTl.from('.hero-title', {
    opacity: 0,
    y: 40,
    duration: 1.4,
    ease: 'power4.out',
    delay: 0.3
  })
  .from('.hero-subtitle', {
    opacity: 0,
    y: 20,
    duration: 1.2,
    ease: 'power4.out',
  }, '-=1.0')
  .from('.hero-scroll-indicator', {
    opacity: 0,
    y: 15,
    duration: 1.0,
    ease: 'power4.out',
  }, '-=0.8');

  // 4. Coordinates scroll-pinning and 3D camera timeline
  if (threeScene) {
    const { animState, nodePositions } = threeScene;

    // Set slides display initial settings
    gsap.set('.tech-slide', { opacity: 0, y: 50, visibility: 'hidden' });

    // Build scroll timeline
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#tech-portfolio',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1, // Smooth scrub delay
        pin: true,
        invalidateOnRefresh: true
      }
    });

    // Step 1: Fade in the Core Stack Slide
    scrollTl.to('#slide-core', {
      opacity: 1,
      y: 0,
      visibility: 'visible',
      duration: 1.5,
      ease: 'power4.out'
    });

    // Step 2: Transition from Core Stack -> Next.js Node
    scrollTl.to('#slide-core', {
      opacity: 0,
      y: -50,
      visibility: 'hidden',
      duration: 1.5,
      ease: 'power4.in'
    })
    .to(animState, {
      cameraX: 1.5,
      cameraY: 2.2,
      cameraZ: 1.0,
      lookAtX: nodePositions.next.x,
      lookAtY: nodePositions.next.y,
      lookAtZ: nodePositions.next.z,
      autoRotateSpeed: 0, // Stop background rotation for direct focus
      duration: 3.5,
      ease: 'power3.inOut'
    }, '-=1.0')
    .to('#slide-nextjs', {
      opacity: 1,
      y: 0,
      visibility: 'visible',
      duration: 2.0,
      ease: 'power4.out'
    }, '-=1.2');

    // Step 3: Transition Next.js Node -> React Node
    scrollTl.to('#slide-nextjs', {
      opacity: 0,
      y: -50,
      visibility: 'hidden',
      duration: 1.5,
      ease: 'power4.in'
    })
    .to(animState, {
      cameraX: -7.0,
      cameraY: -0.8,
      cameraZ: -0.5,
      lookAtX: nodePositions.python.x,
      lookAtY: nodePositions.python.y,
      lookAtZ: nodePositions.python.z,
      duration: 3.5,
      ease: 'power3.inOut'
    }, '-=1.0')
    .to('#slide-python', {
      opacity: 1,
      y: 0,
      visibility: 'visible',
      duration: 2.0,
      ease: 'power4.out'
    }, '-=1.2');

    // Step 4: Transition React Node -> Flutter Node
    scrollTl.to('#slide-python', {
      opacity: 0,
      y: -50,
      visibility: 'hidden',
      duration: 1.5,
      ease: 'power4.in'
    })
    .to(animState, {
      cameraX: 0.0,
      cameraY: -2.8,
      cameraZ: 1.5,
      lookAtX: nodePositions.three.x,
      lookAtY: nodePositions.three.y,
      lookAtZ: nodePositions.three.z,
      duration: 3.5,
      ease: 'power3.inOut'
    }, '-=1.0')
    .to('#slide-three', {
      opacity: 1,
      y: 0,
      visibility: 'visible',
      duration: 2.0,
      ease: 'power4.out'
    }, '-=1.2');

    // Step 5: Zoom out back to default core state at the end of scroll section
    scrollTl.to('#slide-three', {
      opacity: 0,
      y: -50,
      visibility: 'hidden',
      duration: 1.5,
      ease: 'power4.in'
    })
    .to(animState, {
      cameraX: 0,
      cameraY: 0,
      cameraZ: 7,
      lookAtX: 0,
      lookAtY: 0,
      lookAtZ: 0,
      autoRotateSpeed: 0.005,
      duration: 3.0,
      ease: 'power3.inOut'
    }, '-=1.0');
  }

  // 5. Skills Grid Columns Entrance
  gsap.from('.skills-column', {
    scrollTrigger: {
      trigger: '.skills-section',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    x: -30,
    duration: 1.0,
    stagger: 0.15,
    ease: 'power4.out'
  });

  // 6. Experience Section Cards Entrance
  gsap.from('.exp-card', {
    scrollTrigger: {
      trigger: '.experience-section',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 40,
    duration: 1.2,
    stagger: 0.2,
    ease: 'power4.out'
  });

  // 7. Contact Section Staggered Entrance
  gsap.from('.contact-title', {
    scrollTrigger: {
      trigger: '.contact-section',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 35,
    duration: 1.2,
    ease: 'power4.out'
  });

  gsap.from('.contact-text', {
    scrollTrigger: {
      trigger: '.contact-section',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 20,
    duration: 1.2,
    ease: 'power4.out',
    delay: 0.2
  });

  gsap.from('.contact-cta', {
    scrollTrigger: {
      trigger: '.contact-section',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    scale: 0.75,
    opacity: 0,
    duration: 1.2,
    ease: 'elastic.out(1, 0.45)',
    delay: 0.4
  });
});
