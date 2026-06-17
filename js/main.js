/* ═══════════════════════════════════════════
   Gicela Murillo DMC — Main JavaScript
═══════════════════════════════════════════ */

AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true,
  offset: 60,
});

// ── Navbar Scroll ───────────────────────────
const navbar = document.getElementById('navbar');
const handleScroll = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
};
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

// ── Mobile Nav Toggle ───────────────────────
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
});

navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── Active Nav Link on Scroll ────────────────
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// ── Smooth Scroll ───────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 12;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── Service Compact Cards Hover ──────────────
document.querySelectorAll('.service-compact').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 4;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 4;
    card.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── WhatsApp Float ──────────────────────────
const waFloat = document.getElementById('whatsappFloat');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  const currentY = window.scrollY;
  if (currentY > 300) {
    waFloat.style.opacity   = '1';
    waFloat.style.transform = currentY > lastScrollY ? 'scale(0.9)' : 'scale(1)';
  } else {
    waFloat.style.opacity = '0.7';
  }
  lastScrollY = currentY;
}, { passive: true });

// ── Nav active link styles ──────────────────
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  .nav-link.active {
    color: var(--primary) !important;
    background: var(--accent) !important;
  }
  .navbar:not(.scrolled) .nav-link.active {
    color: var(--white) !important;
    background: rgba(255,255,255,0.15) !important;
  }
`;
document.head.appendChild(styleSheet);
