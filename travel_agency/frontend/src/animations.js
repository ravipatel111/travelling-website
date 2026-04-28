/**
 * Scroll Reveal — IntersectionObserver
 * Adds `.revealed` to any [data-reveal] element when it enters the viewport.
 * Stagger children with [data-reveal="stagger"] on the parent.
 */
export function initScrollReveal() {
  if (typeof window === 'undefined') return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('revealed');

        // Stagger direct children
        if (el.dataset.reveal === 'stagger') {
          Array.from(el.children).forEach((child, i) => {
            child.style.transitionDelay = `${i * 0.1}s`;
            child.style.animationDelay = `${i * 0.1}s`;
            child.classList.add('revealed');
          });
        }

        observer.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  const attach = () => {
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (!el.classList.contains('revealed')) observer.observe(el);
    });
  };

  attach();
  // Re-run after React renders new routes
  const mo = new MutationObserver(attach);
  mo.observe(document.body, { childList: true, subtree: true });
}

/**
 * 3-D card tilt on mouse-move
 * Call on any element with class .tilt-card
 */
export function initTilt() {
  const apply = () => {
    document.querySelectorAll('.tilt-card:not([data-tilt-init])').forEach((card) => {
      card.dataset.tiltInit = '1';
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width  - 0.5) * 14;
        const y = ((e.clientY - r.top)  / r.height - 0.5) * -14;
        card.style.transform = `perspective(700px) rotateY(${x}deg) rotateX(${y}deg) translateY(-8px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  };
  apply();
  const mo = new MutationObserver(apply);
  mo.observe(document.body, { childList: true, subtree: true });
}
