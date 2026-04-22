/* ===== THEME (auto dark/light by time) ===== */
    function applyTheme() {
      const hour = new Date().getHours();
      const isDark = hour < 6 || hour >= 18;
      document.body.classList.toggle('dark', isDark);
      document.body.classList.toggle('light', !isDark);
    }
    applyTheme();
    setInterval(applyTheme, 60 * 1000);

    /* ===== CLOCKS ===== */
    function updateClocks() {
      const now = new Date();
      const userClockEl = document.getElementById('userClock');
      const userDateEl  = document.getElementById('userDate');
      const userZoneEl  = document.getElementById('userZone');
      if (userClockEl) userClockEl.textContent = now.toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true });
      if (userDateEl)  userDateEl.textContent  = now.toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric' });
      if (userZoneEl)  userZoneEl.textContent  = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const nepalClockEl = document.getElementById('nepalClock');
      const nepalDateEl  = document.getElementById('nepalDate');
      if (nepalClockEl) nepalClockEl.textContent = now.toLocaleTimeString('en-US', { timeZone:'Asia/Kathmandu', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true });
      if (nepalDateEl)  nepalDateEl.textContent  = now.toLocaleDateString('en-US', { timeZone:'Asia/Kathmandu', weekday:'short', month:'short', day:'numeric' });
    }
    updateClocks();
    setInterval(updateClocks, 1000);

    /* ===== NAVBAR SCROLL ===== */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    /* ===== ACTIVE NAV LINK ON SCROLL ===== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
      });
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
      });
    }, { passive: true });

    /* ===== HAMBURGER ===== */
    const hamburger  = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
      });
      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('open');
          mobileMenu.classList.remove('open');
          document.body.style.overflow = '';
        });
      });
    }

    /* ===== RIPPLE ===== */
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px;`;
        btn.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
      });
    });

    /* ===== SCROLL REVEAL ===== */
    const revealTargets = document.querySelectorAll('.fade-in-up, .section-label');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(el => observer.observe(el));

    /* ===== CONTACT FORM ===== */
    const form       = document.getElementById('contactForm');
    const submitBtn  = document.getElementById('submitBtn');
    const btnText    = document.getElementById('btnText');
    const successMsg = document.getElementById('formSuccess');
    const errorMsg   = document.getElementById('formError');
    if (form) {
      form.addEventListener('submit', async function(e) {
        e.preventDefault();
        submitBtn.disabled = true;
        btnText.textContent = 'Sending…';
        successMsg.style.display = 'none';
        errorMsg.style.display   = 'none';
        try {
          const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
          });
          if (response.ok) { successMsg.style.display = 'block'; form.reset(); }
          else { errorMsg.style.display = 'block'; }
        } catch (err) {
          errorMsg.style.display = 'block';
        }
        submitBtn.disabled = false;
        btnText.textContent = 'Send Message ✈';
      });
    }
