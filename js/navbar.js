    (function () {
      const BREAKPOINT = 900;
      const navbar  = document.getElementById('navbar');
      const toggle  = document.getElementById('menuToggle');
      const menu    = document.getElementById('navLinks');
      const overlay = document.getElementById('navOverlay');
      const links   = menu.querySelectorAll('a');

      function openMenu() {
        menu.classList.add('open');
        overlay.classList.add('show');
        document.body.classList.add('menu-open');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Close menu');
      }
      function closeMenu() {
        menu.classList.remove('open');
        overlay.classList.remove('show');
        document.body.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
      function isOpen() { return menu.classList.contains('open'); }

      toggle.addEventListener('click', () => (isOpen() ? closeMenu() : openMenu()));
      overlay.addEventListener('click', closeMenu);
      links.forEach(a => a.addEventListener('click', closeMenu));

      // Escape closes the menu
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen()) { closeMenu(); toggle.focus(); }
      });

      // Reset when growing to desktop
      window.addEventListener('resize', () => {
        if (window.innerWidth > BREAKPOINT && isOpen()) closeMenu();
      });

      // Shadow on scroll
      const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 10);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      // Highlight the active section link (scroll spy)
      const sections = document.querySelectorAll('main section[id]');
      const setActive = (id) => {
        menu.querySelectorAll('.nav-item:not(.nav-cta-mobile) a').forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      };
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach(s => observer.observe(s));
    })();