/* ============================================================
   PRERNA OJHA — Portfolio Scripts (js/scripts.js)

   Features:
   1. Navbar scroll effect (shadow on scroll)
   2. Active nav link highlighting based on scroll position
   3. Mobile menu toggle (hamburger)
   4. Fade-in on scroll (IntersectionObserver)
   5. Smooth close of mobile menu when a link is clicked
   6. Contact form demo handler
   ============================================================ */


/* ── 1. NAVBAR SCROLL EFFECT ─────────────────────────────── */

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


/* ── 2. ACTIVE NAV LINK ON SCROLL ────────────────────────── */
/*
  Watches each section and highlights the matching nav link
  when that section is in the viewport.
  TO EDIT: If you add a new section, give it an id that matches
           the href of its nav link (e.g. id="projects" ↔ href="#projects").
*/

const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav-link[href^="#"]');
const navHeight  = parseInt(getComputedStyle(document.documentElement)
                            .getPropertyValue('--nav-height'));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Remove active from all links
        navLinks.forEach(link => link.classList.remove('active'));

        // Add active to the matching link
        const activeLink = document.querySelector(
          `.nav-link[href="#${entry.target.id}"]`
        );
        if (activeLink) activeLink.classList.add('active');
      }
    });
  },
  {
    rootMargin: `-${navHeight}px 0px -55% 0px`,
    threshold: 0,
  }
);

sections.forEach(section => sectionObserver.observe(section));


/* ── 3. MOBILE MENU TOGGLE ───────────────────────────────── */

const navToggle = document.getElementById('navToggle');
const navLinksEl = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinksEl.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);

  // Animate hamburger to × shape
  const spans = navToggle.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

/* Close mobile menu when any nav link is clicked */
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  });
});


/* ── 4. FADE-IN ON SCROLL (IntersectionObserver) ─────────── */
/*
  Any element with the class "fade-in" will animate into view
  when it enters the viewport. The CSS handles the actual transition.
  TO EDIT: Add class="fade-in" to any new element you want animated.
*/

const fadeElements = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Once visible, stop observing to save resources
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  }
);

// Make cards and interest items animate with stagger by observing individually
document.querySelectorAll('.card, .interest-card').forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = `${i * 0.07}s`;
  fadeObserver.observe(el);
});

fadeElements.forEach(el => fadeObserver.observe(el));


/* ── 5. CONTACT FORM DEMO HANDLER ────────────────────────── */
/*
  This only shows a success message locally.
  TO ENABLE REAL SENDING:
    Option A (free) — Formspree:
      1. Go to formspree.io and create a free form.
      2. Change the <form> action to your Formspree endpoint URL.
      3. Add method="POST" to the form tag.
      4. Remove the e.preventDefault() line below.

    Option B — EmailJS (client-side, no server needed):
      See emailjs.com for setup instructions.
*/

const contactForm = document.getElementById('contactForm');
const formNote    = document.getElementById('formNote');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Remove this line if using Formspree / real backend

    // Show success message
    if (formNote) {
      formNote.style.display = 'block';
      // Auto-hide after 4 seconds
      setTimeout(() => { formNote.style.display = 'none'; }, 4000);
    }

    // Clear form fields
    contactForm.reset();
  });
}
