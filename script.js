/* ============================================
   EJAZ ALI PORTFOLIO — script.js
   ============================================ */

   document.addEventListener('DOMContentLoaded', () => {

    /* ──────────────────────────────────────────
       1. CUSTOM CURSOR
    ────────────────────────────────────────── */
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursorFollower');
  
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
  
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
    });
  
    // Smooth follower animation
    function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + 'px';
      follower.style.top  = followerY + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();
  
    // Cursor scale on hover
    const hoverTargets = document.querySelectorAll('a, button, .skill-card, .service-item, .cert-card');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%,-50%) scale(2)';
        follower.style.width   = '60px';
        follower.style.height  = '60px';
        follower.style.opacity = '0.2';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%,-50%) scale(1)';
        follower.style.width   = '36px';
        follower.style.height  = '36px';
        follower.style.opacity = '0.5';
      });
    });
  
  
    /* ──────────────────────────────────────────
       2. NAVBAR SCROLL EFFECT
    ────────────────────────────────────────── */
    const navbar = document.getElementById('navbar');
  
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  
  
    /* ──────────────────────────────────────────
       3. HAMBURGER / MOBILE MENU
    ────────────────────────────────────────── */
    const hamburger   = document.getElementById('hamburger');
    const mobileMenu  = document.getElementById('mobileMenu');
    const mobLinks    = document.querySelectorAll('.mob-link');
  
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  
    mobLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  
  
    /* ──────────────────────────────────────────
       4. SCROLL REVEAL  (IntersectionObserver)
    ────────────────────────────────────────── */
    const revealEls = document.querySelectorAll('[data-reveal]');
  
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings within the same parent
          const siblings = [...entry.target.parentElement.querySelectorAll('[data-reveal]')];
          const siblingIdx = siblings.indexOf(entry.target);
          const delay = siblingIdx * 80;
  
          setTimeout(() => {
            entry.target.classList.add('revealed');
          }, delay);
  
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  
    revealEls.forEach(el => revealObserver.observe(el));
  
  
    /* ──────────────────────────────────────────
       5. ANIMATED COUNTER (About stats)
    ────────────────────────────────────────── */
    const counters = document.querySelectorAll('.stat-number[data-count]');
  
    function animateCounter(el) {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const duration = 1600;
      const start = performance.now();
  
      function update(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased    = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(update);
      }
  
      requestAnimationFrame(update);
    }
  
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
  
    counters.forEach(c => counterObserver.observe(c));
  
  
    /* ──────────────────────────────────────────
       6. SKILL BARS (triggered on reveal)
    ────────────────────────────────────────── */
    // Skill bars animate via CSS once .revealed is added to .skill-card
    // (handled in CSS: .skill-card.revealed .skill-fill { width: var(--w); })
    // Observe skill cards separately so bars animate when card appears
    const skillCards = document.querySelectorAll('.skill-card');
  
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          skillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
  
    skillCards.forEach(card => skillObserver.observe(card));
  
  
    /* ──────────────────────────────────────────
       7. CONTACT FORM — WhatsApp redirect
    ────────────────────────────────────────── */
    const contactForm = document.getElementById('contactForm');
  
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
  
        const name    = document.getElementById('name').value.trim();
        const email   = document.getElementById('email').value.trim();
        const service = document.getElementById('service').value.trim();
        const message = document.getElementById('message').value.trim();
  
        if (!name || !email || !message) {
          showToast('Please fill in all required fields.', 'error');
          return;
        }
  
        if (!isValidEmail(email)) {
          showToast('Please enter a valid email address.', 'error');
          return;
        }
  
        // Build WhatsApp message
        const wa_message =
          `Hello Ejaz Ali! I found your portfolio and I am interested in your services.%0A%0A` +
          `*Name:* ${encodeURIComponent(name)}%0A` +
          `*Email:* ${encodeURIComponent(email)}%0A` +
          `*Service Needed:* ${encodeURIComponent(service || 'Not specified')}%0A` +
          `*Message:* ${encodeURIComponent(message)}`;
  
        const waUrl = `https://wa.me/923132713158?text=${wa_message}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
  
        showToast('Redirecting to WhatsApp...', 'success');
        contactForm.reset();
      });
    }
  
    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
  
  
    /* ──────────────────────────────────────────
       8. TOAST NOTIFICATION
    ────────────────────────────────────────── */
    function showToast(message, type = 'success') {
      // Remove existing toast
      const existing = document.querySelector('.toast');
      if (existing) existing.remove();
  
      const toast = document.createElement('div');
      toast.className = 'toast toast--' + type;
      toast.textContent = message;
  
      // Toast styles injected inline for portability
      Object.assign(toast.style, {
        position:      'fixed',
        bottom:        '2rem',
        right:         '2rem',
        background:    type === 'success' ? '#C8F026' : '#FF5252',
        color:         type === 'success' ? '#0A0A0A' : '#fff',
        padding:       '0.9rem 1.6rem',
        borderRadius:  '100px',
        fontSize:      '0.88rem',
        fontWeight:    '600',
        fontFamily:    "'Outfit', sans-serif",
        zIndex:        '9999',
        boxShadow:     '0 8px 30px rgba(0,0,0,0.3)',
        transform:     'translateY(16px)',
        opacity:       '0',
        transition:    'opacity 0.3s ease, transform 0.3s ease',
      });
  
      document.body.appendChild(toast);
  
      // Trigger animation
      requestAnimationFrame(() => {
        toast.style.opacity   = '1';
        toast.style.transform = 'translateY(0)';
      });
  
      // Auto remove
      setTimeout(() => {
        toast.style.opacity   = '0';
        toast.style.transform = 'translateY(16px)';
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    }
  
  
    /* ──────────────────────────────────────────
       9. SMOOTH ACTIVE NAV HIGHLIGHTING
    ────────────────────────────────────────── */
    const sections  = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');
  
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(a => {
            a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--accent)' : '';
          });
        }
      });
    }, { threshold: 0.4 });
  
    sections.forEach(s => sectionObserver.observe(s));
  
  
    /* ──────────────────────────────────────────
       10. HERO TEXT STAGGER ON LOAD
    ────────────────────────────────────────── */
    const heroRevealEls = document.querySelectorAll('.hero [data-reveal]');
    heroRevealEls.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('revealed');
      }, 200 + i * 120);
    });
  
  }); // end DOMContentLoaded