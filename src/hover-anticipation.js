/**
 * Hover Anticipation Module
 * Calculates proximity distance from cursor to target card bounding boxes.
 * If cursor is within 15px, triggers anticipation styles (scale/lift).
 * Also drives local cursor coordinates for the radial glow overlay.
 */
export function initHoverAnticipation() {
  const cards = document.querySelectorAll('.anticipate-card');

  window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      
      // Calculate relative coordinates inside the card for the glow effect
      const relativeX = mouseX - rect.left;
      const relativeY = mouseY - rect.top;
      card.style.setProperty('--mouse-x', `${relativeX}px`);
      card.style.setProperty('--mouse-y', `${relativeY}px`);

      // Calculate shortest distance from mouse to card's rectangle bounding box
      let dx = 0;
      if (mouseX < rect.left) {
        dx = rect.left - mouseX;
      } else if (mouseX > rect.right) {
        dx = mouseX - rect.right;
      }

      let dy = 0;
      if (mouseY < rect.top) {
        dy = rect.top - mouseY;
      } else if (mouseY > rect.bottom) {
        dy = mouseY - rect.bottom;
      }

      const distance = Math.hypot(dx, dy);

      // Trigger anticipation state if within 15px boundary
      if (distance < 15) {
        card.classList.add('anticipate-hover');
      } else {
        card.classList.remove('anticipate-hover');
      }
    });
  });
}
