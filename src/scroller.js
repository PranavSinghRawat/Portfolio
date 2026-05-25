import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

/**
 * Scroller Module
 * Integrates Lenis smooth scrolling with GSAP ScrollTrigger ticker.
 */
export function initScroller() {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential deceleration
    smoothWheel: true,
    wheelMultiplier: 1.0,
    touchMultiplier: 1.5,
    infinite: false,
  });

  // Update ScrollTrigger on every scroll tick
  lenis.on('scroll', () => {
    ScrollTrigger.update();
  });

  // Bind Lenis animation frame updates to GSAP ticker
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000); // Lenis expects milliseconds
  });

  // Turn off GSAP's lag smoothing to prevent animation desync during scrolls
  gsap.ticker.lagSmoothing(0);

  // Add navigation click smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        lenis.scrollTo(target);
      }
    });
  });

  return lenis;
}
