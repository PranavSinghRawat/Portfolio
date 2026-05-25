import { gsap } from 'gsap';

/**
 * Magnetic Buttons Module
 * Calculates proximity force and shifts target containers.
 * Restores position with a spring rebound (elastic ease) on exit.
 */
export function initMagneticButtons() {
  const magneticElements = document.querySelectorAll('.magnetic-target');

  magneticElements.forEach((el) => {
    const inner = el.querySelector('.cta-inner') || el.querySelector('span') || el;
    
    // Configurable thresholds
    const proximityThreshold = 100; // Activation distance (px)
    const containerPullRatio = 0.35; // How much the outer container moves
    const innerPullRatio = 0.55;     // How much the inner text/content moves

    const onMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const elCenterX = rect.left + rect.width / 2;
      const elCenterY = rect.top + rect.height / 2;
      
      const dx = e.clientX - elCenterX;
      const dy = e.clientY - elCenterY;
      const distance = Math.hypot(dx, dy);

      if (distance < proximityThreshold) {
        const factor = (proximityThreshold - distance) / proximityThreshold;
        
        // Move container
        gsap.to(el, {
          x: dx * containerPullRatio * factor,
          y: dy * containerPullRatio * factor,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto'
        });

        // Move inner text (stronger pull for parallax)
        if (inner && inner !== el) {
          gsap.to(inner, {
            x: dx * innerPullRatio * factor,
            y: dy * innerPullRatio * factor,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        }
      } else {
        snapBack();
      }
    };

    const snapBack = () => {
      // Return container with a spring/elastic rebound
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'elastic.out(1.1, 0.4)',
        overwrite: 'auto'
      });

      // Return inner text
      if (inner && inner !== el) {
        gsap.to(inner, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: 'elastic.out(1.1, 0.4)',
          overwrite: 'auto'
        });
      }
    };

    // Attach listeners
    window.addEventListener('mousemove', onMouseMove);
    el.addEventListener('mouseleave', snapBack);
  });
}
