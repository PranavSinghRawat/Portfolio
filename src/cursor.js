/**
 * Custom Cursor Module
 * Implements a dual-stage lerping cursor.
 * - Dot: Moves instantly to match mouse coordinates.
 * - Ring: Lags elastically using Linear Interpolation (lerp).
 */
export function initCustomCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  
  if (!dot || !ring) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  
  let dotX = mouseX;
  let dotY = mouseY;
  let ringX = mouseX;
  let ringY = mouseY;
  
  // Track mouse movements
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  // Hide cursor when leaving window, show when entering
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });
  
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
  });
  
  // Hover states using event delegation
  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest('a, button, .magnetic-target, .btn, .exp-card, .project-glass-card');
    if (target) {
      ring.classList.add('cursor-hovering');
    }
  });
  
  document.addEventListener('mouseout', (e) => {
    const target = e.target.closest('a, button, .magnetic-target, .btn, .exp-card, .project-glass-card');
    if (target) {
      const relatedTarget = e.relatedTarget ? e.relatedTarget.closest('a, button, .magnetic-target, .btn, .exp-card, .project-glass-card') : null;
      if (relatedTarget !== target) {
        ring.classList.remove('cursor-hovering');
      }
    }
  });

  // Smooth lerp rendering loop
  function updateCursor() {
    // Dot follows fast
    dotX += (mouseX - dotX) * 0.3;
    dotY += (mouseY - dotY) * 0.3;
    
    // Ring follows slower (elastic lag)
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    
    dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    
    requestAnimationFrame(updateCursor);
  }
  
  // Start loop
  updateCursor();
}
